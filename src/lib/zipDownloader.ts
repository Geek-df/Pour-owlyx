export interface ZipChunkEntryMeta {
  name: string;
  crc32: number;
  compressedSize: number;
  uncompressedSize: number;
  dosTime: number;
  dosDate: number;
  chunkLocalOffset: number;
}

export interface AssembledCentralEntry {
  nameBytes: Uint8Array;
  crc32: number;
  compressedSize: number;
  uncompressedSize: number;
  dosTime: number;
  dosDate: number;
  localHeaderOffset: number;
}

export interface ZipDownloadProgress {
  completedFiles: number;
  totalFiles: number;
  downloadedBytes: number;
  speedBytesPerSec: number;
  percent: number;
  label: string;
}

const TEXT_DECODER = new TextDecoder('utf-8');
const TEXT_ENCODER = new TextEncoder();

/**
 * Parses a single OWLX binary chunk returned by /api/zip-chunk, verifying the magic header
 * so an HTML auth/proxy error page can never be silently saved as a corrupted ZIP.
 */
export function parseOwlxChunk(buffer: ArrayBuffer): {
  entries: ZipChunkEntryMeta[];
  payload: Uint8Array;
} {
  if (buffer.byteLength < 8) {
    throw new Error('Bloc ZIP incomplet reçu du serveur.');
  }
  const view = new DataView(buffer);
  const b0 = view.getUint8(0);
  const b1 = view.getUint8(1);
  const b2 = view.getUint8(2);
  const b3 = view.getUint8(3);
  if (b0 !== 0x4f || b1 !== 0x57 || b2 !== 0x4c || b3 !== 0x58) {
    throw new Error(
      'Réponse serveur inattendue (bloc non binaire). Rechargez la page et réessayez.'
    );
  }
  const metaLen = view.getUint32(4, true);
  if (8 + metaLen > buffer.byteLength) {
    throw new Error('Métadonnées du bloc ZIP corrompues.');
  }
  const metaJson = TEXT_DECODER.decode(new Uint8Array(buffer, 8, metaLen));
  const parsed = JSON.parse(metaJson) as { entries?: ZipChunkEntryMeta[] };
  if (!Array.isArray(parsed.entries)) {
    throw new Error('Liste des entrées ZIP manquante dans le bloc.');
  }
  const payload = new Uint8Array(buffer, 8 + metaLen);
  return { entries: parsed.entries, payload };
}

/**
 * Builds the standard PKZIP Central Directory + End of Central Directory (EOCD) record
 * for all appended local entries.
 */
export function buildCentralDirectoryAndEocd(
  entries: AssembledCentralEntry[],
  centralDirOffset: number,
): Uint8Array<ArrayBuffer> {
  let centralDirSize = 0;
  for (const e of entries) {
    centralDirSize += 46 + e.nameBytes.length;
  }

  const out = new Uint8Array(centralDirSize + 22);
  const view = new DataView(out.buffer);
  let pos = 0;

  for (const e of entries) {
    view.setUint32(pos, 0x02014b50, true);
    view.setUint16(pos + 4, 20, true);
    view.setUint16(pos + 6, 20, true);
    view.setUint16(pos + 8, 0x0808, true);
    view.setUint16(pos + 10, 8, true);
    view.setUint16(pos + 12, e.dosTime, true);
    view.setUint16(pos + 14, e.dosDate, true);
    view.setUint32(pos + 16, e.crc32 >>> 0, true);
    view.setUint32(pos + 20, e.compressedSize >>> 0, true);
    view.setUint32(pos + 24, e.uncompressedSize >>> 0, true);
    view.setUint16(pos + 28, e.nameBytes.length, true);
    view.setUint16(pos + 30, 0, true);
    view.setUint16(pos + 32, 0, true);
    view.setUint16(pos + 34, 0, true);
    view.setUint16(pos + 36, 0, true);
    view.setUint32(pos + 38, 0, true);
    view.setUint32(pos + 42, e.localHeaderOffset >>> 0, true);
    out.set(e.nameBytes, pos + 46);
    pos += 46 + e.nameBytes.length;
  }

  view.setUint32(pos, 0x06054b50, true);
  view.setUint16(pos + 4, 0, true);
  view.setUint16(pos + 6, 0, true);
  view.setUint16(pos + 8, entries.length, true);
  view.setUint16(pos + 10, entries.length, true);
  view.setUint32(pos + 12, centralDirSize >>> 0, true);
  view.setUint32(pos + 16, centralDirOffset >>> 0, true);
  view.setUint16(pos + 20, 0, true);

  return out;
}

/**
 * Pure helper (used by unit tests) that stitches multiple OWLX binary chunks into
 * Uint8Array parts forming a complete valid PKZIP archive.
 */
export function assembleZipPartsFromChunks(chunkBuffers: ArrayBuffer[]): {
  parts: Uint8Array[];
  totalEntries: number;
  totalBytes: number;
} {
  const parts: Uint8Array[] = [];
  const centralEntries: AssembledCentralEntry[] = [];
  let offset = 0;

  for (const buf of chunkBuffers) {
    const { entries, payload } = parseOwlxChunk(buf);
    for (const entry of entries) {
      centralEntries.push({
        nameBytes: TEXT_ENCODER.encode(entry.name),
        crc32: entry.crc32,
        compressedSize: entry.compressedSize,
        uncompressedSize: entry.uncompressedSize,
        dosTime: entry.dosTime,
        dosDate: entry.dosDate,
        localHeaderOffset: offset + entry.chunkLocalOffset,
      });
    }
    parts.push(payload);
    offset += payload.byteLength;
  }

  const trailer = buildCentralDirectoryAndEocd(centralEntries, offset);
  parts.push(trailer);
  return {
    parts,
    totalEntries: centralEntries.length,
    totalBytes: offset + trailer.byteLength,
  };
}

/**
 * Fetches one OWLX chunk with an idle-stall timeout (resets every time bytes arrive)
 * and streams bytes through ReadableStream so mobile progress updates smoothly every 100ms
 * and stalled 5G sockets automatically abort & retry instead of hanging forever.
 */
async function fetchChunkStreamingWithRetry(
  url: string,
  options: {
    signal?: AbortSignal;
    maxAttempts?: number;
    stallTimeoutMs?: number;
    onBytesDelta?: (delta: number) => void;
  },
): Promise<ArrayBuffer> {
  const { signal, maxAttempts = 4, stallTimeoutMs = 18_000, onBytesDelta } = options;
  let lastError: unknown = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let attemptBytesReported = 0;
    const attemptController = new AbortController();
    let timedOut = false;

    const onParentAbort = () => attemptController.abort();
    signal?.addEventListener('abort', onParentAbort, { once: true });

    let timer: ReturnType<typeof setTimeout> | null = null;
    const resetStallTimer = () => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => {
        timedOut = true;
        attemptController.abort();
      }, stallTimeoutMs);
    };

    try {
      resetStallTimer();
      const res = await fetch(url, {
        credentials: 'include',
        signal: attemptController.signal,
      });
      if (!res.ok) {
        throw new Error(`Erreur HTTP ${res.status} lors du téléchargement d’un bloc.`);
      }
      const ct = res.headers.get('content-type') ?? '';
      if (ct.includes('text/html')) {
        throw new Error('La session a expiré. Rechargez la page puis réessayez.');
      }

      let buf: ArrayBuffer;
      if (res.body && typeof res.body.getReader === 'function') {
        const reader = res.body.getReader();
        const pieces: Uint8Array[] = [];
        let totalLen = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          if (value && value.byteLength > 0) {
            resetStallTimer();
            pieces.push(value);
            totalLen += value.byteLength;
            attemptBytesReported += value.byteLength;
            onBytesDelta?.(value.byteLength);
          }
        }
        const merged = new Uint8Array(totalLen);
        let cursor = 0;
        for (const p of pieces) {
          merged.set(p, cursor);
          cursor += p.byteLength;
        }
        buf = merged.buffer;
      } else {
        buf = await res.arrayBuffer();
        attemptBytesReported = buf.byteLength;
        onBytesDelta?.(buf.byteLength);
      }

      if (timer) clearTimeout(timer);
      signal?.removeEventListener('abort', onParentAbort);
      parseOwlxChunk(buf);
      return buf;
    } catch (err) {
      if (timer) clearTimeout(timer);
      signal?.removeEventListener('abort', onParentAbort);
      // Roll back bytes reported by this failed attempt
      if (attemptBytesReported > 0) {
        onBytesDelta?.(-attemptBytesReported);
      }
      if (signal?.aborted) {
        throw new DOMException('Téléchargement annulé.', 'AbortError');
      }
      lastError = timedOut
        ? new Error('Connexion lente ou bloquée sur un bloc — nouvelle tentative…')
        : err;
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error('Impossible de récupérer un bloc de l’archive ZIP.');
}

function triggerBlobDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.rel = 'noopener';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  setTimeout(() => {
    link.remove();
  }, 5_000);
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 180_000);
}

export interface DownloadZipRangeOptions {
  fromId: number;
  toId: number;
  includeIndexJson?: boolean;
  fileName: string;
  chunkSize?: number;
  concurrency?: number;
  signal?: AbortSignal;
  onProgress?: (progress: ZipDownloadProgress) => void;
}

interface ChunkJob {
  index: number;
  url: string;
  pdfCount: number;
}

interface ParsedChunkResult {
  entries: ZipChunkEntryMeta[];
  payload: Uint8Array<ArrayBuffer>;
}

/**
 * Downloads a verified ZIP archive using small (~2.8 MB) pre-cached chunks fetched in parallel
 * (4 concurrent connections by default) with live byte-level streaming progress and automatic
 * stall recovery — optimized for fast, reliable downloads on mobile 5G and Chromebook.
 */
export async function downloadVerifiedZipRange(
  options: DownloadZipRangeOptions,
): Promise<{ totalEntries: number; totalBytes: number }> {
  const {
    fromId,
    toId,
    includeIndexJson = false,
    fileName,
    chunkSize = 2,
    concurrency = 4,
    signal,
    onProgress,
  } = options;

  const totalPdfs = toId - fromId + 1;
  const jobs: ChunkJob[] = [];
  let idx = 0;

  if (includeIndexJson) {
    jobs.push({ index: idx++, url: '/api/zip-chunk?meta=1', pdfCount: 0 });
  }
  for (let start = fromId; start <= toId; start += chunkSize) {
    const end = Math.min(toId, start + chunkSize - 1);
    jobs.push({
      index: idx++,
      url: `/api/zip-chunk?from=${start}&to=${end}`,
      pdfCount: end - start + 1,
    });
  }

  const results: Array<ParsedChunkResult | null> = new Array(jobs.length).fill(null);
  const startedAt = Date.now();
  let liveBytes = 0;
  let completedPdfs = 0;
  let lastEmitAt = 0;

  const emitProgress = (force = false) => {
    const now = Date.now();
    if (!force && now - lastEmitAt < 120) return;
    lastEmitAt = now;
    const elapsedSec = Math.max(0.25, (now - startedAt) / 1000);
    const speedBytesPerSec = Math.round(liveBytes / elapsedSec);
    // Blend byte-level estimate (~1.38 MB/PDF) with completed PDFs so bar moves smoothly from second 0
    const estimatedTotalBytes = totalPdfs * 1_380_000;
    const bytePct = Math.min(98, Math.round((liveBytes / estimatedTotalBytes) * 100));
    const countPct = Math.min(99, Math.round((completedPdfs / totalPdfs) * 100));
    const percent = Math.max(bytePct, countPct);
    onProgress?.({
      completedFiles: completedPdfs,
      totalFiles: totalPdfs,
      downloadedBytes: Math.max(0, liveBytes),
      speedBytesPerSec,
      percent,
      label: `Téléchargement : ${completedPdfs} / ${totalPdfs} PDF`,
    });
  };

  onProgress?.({
    completedFiles: 0,
    totalFiles: totalPdfs,
    downloadedBytes: 0,
    speedBytesPerSec: 0,
    percent: 1,
    label: `Connexion au serveur (${totalPdfs} PDF)…`,
  });

  // Run worker pool with bounded concurrency
  let nextJobCursor = 0;
  const workerCount = Math.min(concurrency, jobs.length);
  const workers = Array.from({ length: workerCount }, async () => {
    while (true) {
      if (signal?.aborted) {
        throw new DOMException('Téléchargement annulé.', 'AbortError');
      }
      const current = nextJobCursor++;
      if (current >= jobs.length) return;
      const job = jobs[current];
      const buf = await fetchChunkStreamingWithRetry(job.url, {
        signal,
        maxAttempts: 4,
        stallTimeoutMs: 18_000,
        onBytesDelta: (delta) => {
          liveBytes = Math.max(0, liveBytes + delta);
          emitProgress(false);
        },
      });
      const parsed = parseOwlxChunk(buf);
      // Copy payload into tight ArrayBuffer so original chunk metadata bytes can be GC'd
      const compactPayload = new Uint8Array(parsed.payload.byteLength);
      compactPayload.set(parsed.payload);
      results[job.index] = { entries: parsed.entries, payload: compactPayload };
      completedPdfs = Math.min(totalPdfs, completedPdfs + job.pdfCount);
      emitProgress(true);
    }
  });

  await Promise.all(workers);

  // Stitch chunks in exact sorted order
  const blobParts: BlobPart[] = [];
  const centralEntries: AssembledCentralEntry[] = [];
  let globalOffset = 0;

  for (const chunk of results) {
    if (!chunk) continue;
    for (const entry of chunk.entries) {
      centralEntries.push({
        nameBytes: TEXT_ENCODER.encode(entry.name),
        crc32: entry.crc32,
        compressedSize: entry.compressedSize,
        uncompressedSize: entry.uncompressedSize,
        dosTime: entry.dosTime,
        dosDate: entry.dosDate,
        localHeaderOffset: globalOffset + entry.chunkLocalOffset,
      });
    }
    blobParts.push(chunk.payload);
    globalOffset += chunk.payload.byteLength;
  }

  const trailer = buildCentralDirectoryAndEocd(centralEntries, globalOffset);
  blobParts.push(trailer);
  const finalBlob = new Blob(blobParts, { type: 'application/zip' });
  const totalBytes = finalBlob.size;

  const elapsedSec = Math.max(0.25, (Date.now() - startedAt) / 1000);
  onProgress?.({
    completedFiles: totalPdfs,
    totalFiles: totalPdfs,
    downloadedBytes: totalBytes,
    speedBytesPerSec: Math.round(totalBytes / elapsedSec),
    percent: 100,
    label: `Archive prête (${centralEntries.length} PDF) — enregistrement…`,
  });

  triggerBlobDownload(finalBlob, fileName);
  return { totalEntries: centralEntries.length, totalBytes };
}

/**
 * Downloads a single compiled PDF via authenticated fetch() so CHIPS iframe cookies
 * are preserved and the real ~2.4 MB PDF binary is always saved.
 */
export async function downloadVerifiedSinglePdf(id: number, fileName: string): Promise<number> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 30_000);
  try {
    const res = await fetch(`/api/pdfs/${id}?download=1`, {
      credentials: 'include',
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Impossible de télécharger ${fileName} (HTTP ${res.status}).`);
    }
    const ct = res.headers.get('content-type') ?? '';
    if (!ct.includes('application/pdf')) {
      throw new Error(`Réponse inattendue pour ${fileName} (non PDF).`);
    }
    const blob = await res.blob();
    if (blob.size < 10_000) {
      throw new Error(`${fileName} semble incomplet (${blob.size} octets).`);
    }
    triggerBlobDownload(blob, fileName);
    return blob.size;
  } finally {
    clearTimeout(timer);
  }
}
