import fs from 'fs';
import path from 'path';
import type { Writable } from 'stream';
import zlib from 'zlib';

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) !== 0 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function updateCrc32(crc: number, chunk: Buffer): number {
  let c = (crc ^ 0xffffffff) >>> 0;
  for (let i = 0; i < chunk.length; i++) {
    c = CRC32_TABLE[(c ^ chunk[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function toDosTimeDate(mtime: Date): { dosTime: number; dosDate: number } {
  const year = Math.max(1980, mtime.getFullYear());
  const dosDate = ((year - 1980) << 9) | ((mtime.getMonth() + 1) << 5) | mtime.getDate();
  const dosTime = (mtime.getHours() << 11) | (mtime.getMinutes() << 5) | (mtime.getSeconds() >> 1);
  return { dosTime, dosDate };
}

function writeBuffer(stream: Writable, buf: Buffer): Promise<void> {
  return new Promise((resolve, reject) => {
    if (stream.destroyed) {
      reject(new Error('Stream closed before completion.'));
      return;
    }
    const ok = stream.write(buf);
    if (ok) {
      resolve();
      return;
    }
    const onDrain = () => {
      cleanup();
      resolve();
    };
    const onError = (err: Error) => {
      cleanup();
      reject(err);
    };
    const onClose = () => {
      cleanup();
      reject(new Error('Stream closed while draining.'));
    };
    const cleanup = () => {
      stream.off('drain', onDrain);
      stream.off('error', onError);
      stream.off('close', onClose);
    };
    stream.once('drain', onDrain);
    stream.once('error', onError);
    stream.once('close', onClose);
  });
}

interface CentralEntry {
  nameBuf: Buffer;
  crc32: number;
  compressedSize: number;
  uncompressedSize: number;
  localHeaderOffset: number;
  dosTime: number;
  dosDate: number;
}

export interface StreamZipOptions {
  /** Optional explicit relative file list; defaults to sorted top-level files in sourceDir. */
  fileNames?: string[];
  /** Deflate compression level (1 = fast & compact). Defaults to 1. */
  level?: number;
}

/**
 * Streams a standard RFC-compliant ZIP archive directly into any Writable stream
 * (such as an Express HTTP response) using constant O(1) memory (~16 MB) with zero
 * temporary archive file on disk or in /tmp RAM.
 */
export async function streamDirectoryAsZip(
  sourceDir: string,
  folderPrefix: string,
  writable: Writable,
  options: StreamZipOptions = {},
): Promise<{ entriesCount: number; totalBytes: number }> {
  const names =
    options.fileNames ??
    fs
      .readdirSync(sourceDir)
      .filter((name) => {
        const full = path.join(sourceDir, name);
        return fs.statSync(full).isFile();
      })
      .sort((a, b) => a.localeCompare(b));

  const level = options.level ?? 1;
  const centralEntries: CentralEntry[] = [];
  let offset = 0;

  for (const name of names) {
    if (writable.destroyed) {
      break;
    }
    const fullPath = path.join(sourceDir, name);
    const stat = fs.statSync(fullPath);
    const { dosTime, dosDate } = toDosTimeDate(stat.mtime);
    const zipEntryName = `${folderPrefix}/${name}`;
    const nameBuf = Buffer.from(zipEntryName, 'utf-8');
    const localHeaderOffset = offset;

    // Local File Header with general purpose bit 3 (data descriptor) + bit 11 (UTF-8)
    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4); // version needed: 2.0
    localHeader.writeUInt16LE(0x0808, 6); // UTF-8 + data descriptor
    localHeader.writeUInt16LE(8, 8); // Deflate
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(0, 14); // crc32 in descriptor
    localHeader.writeUInt32LE(0, 18); // compressed size in descriptor
    localHeader.writeUInt32LE(0, 22); // uncompressed size in descriptor
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    await writeBuffer(writable, localHeader);
    await writeBuffer(writable, nameBuf);
    offset += localHeader.length + nameBuf.length;

    let crc32 = 0;
    let uncompressedSize = 0;
    let compressedSize = 0;

    await new Promise<void>((resolve, reject) => {
      const readStream = fs.createReadStream(fullPath, { highWaterMark: 128 * 1024 });
      const deflater = zlib.createDeflateRaw({ level });

      const cleanupListeners = () => {
        writable.off('error', onError);
        writable.off('close', onClientClose);
      };

      const onError = (err: Error) => {
        cleanupListeners();
        readStream.destroy();
        deflater.destroy();
        reject(err);
      };

      const onClientClose = () => {
        cleanupListeners();
        readStream.destroy();
        deflater.destroy();
        resolve();
      };

      readStream.on('data', (chunk: Buffer | string) => {
        const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
        crc32 = updateCrc32(crc32, buf);
        uncompressedSize += buf.length;
      });

      deflater.on('data', (chunk: Buffer) => {
        compressedSize += chunk.length;
        offset += chunk.length;
        if (!writable.destroyed && !writable.write(chunk)) {
          deflater.pause();
          writable.once('drain', () => {
            if (!deflater.destroyed) {
              deflater.resume();
            }
          });
        }
      });

      readStream.on('error', onError);
      deflater.on('error', onError);
      writable.once('error', onError);
      writable.once('close', onClientClose);
      deflater.once('end', () => {
        cleanupListeners();
        resolve();
      });

      readStream.pipe(deflater);
    });

    if (writable.destroyed) {
      return { entriesCount: centralEntries.length, totalBytes: offset };
    }

    // Data descriptor with optional signature 0x08074b50
    const descriptor = Buffer.alloc(16);
    descriptor.writeUInt32LE(0x08074b50, 0);
    descriptor.writeUInt32LE(crc32 >>> 0, 4);
    descriptor.writeUInt32LE(compressedSize >>> 0, 8);
    descriptor.writeUInt32LE(uncompressedSize >>> 0, 12);
    await writeBuffer(writable, descriptor);
    offset += descriptor.length;

    centralEntries.push({
      nameBuf,
      crc32,
      compressedSize,
      uncompressedSize,
      localHeaderOffset,
      dosTime,
      dosDate,
    });
  }

  const centralDirOffset = offset;
  let centralDirSize = 0;

  for (const entry of centralEntries) {
    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4); // version made by
    centralHeader.writeUInt16LE(20, 6); // version needed
    centralHeader.writeUInt16LE(0x0808, 8); // UTF-8 + data descriptor
    centralHeader.writeUInt16LE(8, 10); // Deflate
    centralHeader.writeUInt16LE(entry.dosTime, 12);
    centralHeader.writeUInt16LE(entry.dosDate, 14);
    centralHeader.writeUInt32LE(entry.crc32 >>> 0, 16);
    centralHeader.writeUInt32LE(entry.compressedSize >>> 0, 20);
    centralHeader.writeUInt32LE(entry.uncompressedSize >>> 0, 24);
    centralHeader.writeUInt16LE(entry.nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(entry.localHeaderOffset >>> 0, 42);

    await writeBuffer(writable, centralHeader);
    await writeBuffer(writable, entry.nameBuf);
    centralDirSize += centralHeader.length + entry.nameBuf.length;
    offset += centralHeader.length + entry.nameBuf.length;
  }

  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(centralEntries.length, 8);
  eocd.writeUInt16LE(centralEntries.length, 10);
  eocd.writeUInt32LE(centralDirSize >>> 0, 12);
  eocd.writeUInt32LE(centralDirOffset >>> 0, 16);
  eocd.writeUInt16LE(0, 20);

  await writeBuffer(writable, eocd);
  offset += eocd.length;

  return { entriesCount: centralEntries.length, totalBytes: offset };
}

export interface ZipChunkEntryMeta {
  name: string;
  crc32: number;
  compressedSize: number;
  uncompressedSize: number;
  dosTime: number;
  dosDate: number;
  chunkLocalOffset: number;
}

const CHUNK_MAGIC = Buffer.from('OWLX', 'ascii');

/**
 * Builds a compact framed binary chunk ("OWLX" + metaLen + JSON + raw ZIP local entries)
 * for a small slice of files (e.g. 8 PDFs ≈ 10.8 MB), staying well under proxy/Cloud Run
 * 32 MiB response caps so the browser can assemble a verified full 800-PDF ZIP reliably.
 */
export async function buildZipChunkBuffer(
  sourceDir: string,
  folderPrefix: string,
  fileNames: string[],
  level = 1,
): Promise<Buffer> {
  const entries: ZipChunkEntryMeta[] = [];
  const payloadParts: Buffer[] = [];
  let localOffset = 0;

  for (const name of fileNames) {
    const fullPath = path.join(sourceDir, name);
    if (!fs.existsSync(fullPath)) {
      continue;
    }
    const stat = fs.statSync(fullPath);
    if (!stat.isFile()) {
      continue;
    }
    const { dosTime, dosDate } = toDosTimeDate(stat.mtime);
    const zipEntryName = `${folderPrefix}/${name}`;
    const nameBuf = Buffer.from(zipEntryName, 'utf-8');
    const rawData = await fs.promises.readFile(fullPath);
    const crc32 = updateCrc32(0, rawData);
    const compressedData = await new Promise<Buffer>((resolve, reject) => {
      zlib.deflateRaw(rawData, { level }, (err, out) => {
        if (err) reject(err);
        else resolve(out);
      });
    });

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(0x0808, 6); // UTF-8 + data descriptor
    localHeader.writeUInt16LE(8, 8); // Deflate
    localHeader.writeUInt16LE(dosTime, 10);
    localHeader.writeUInt16LE(dosDate, 12);
    localHeader.writeUInt32LE(0, 14);
    localHeader.writeUInt32LE(0, 18);
    localHeader.writeUInt32LE(0, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);

    const descriptor = Buffer.alloc(16);
    descriptor.writeUInt32LE(0x08074b50, 0);
    descriptor.writeUInt32LE(crc32 >>> 0, 4);
    descriptor.writeUInt32LE(compressedData.length >>> 0, 8);
    descriptor.writeUInt32LE(rawData.length >>> 0, 12);

    entries.push({
      name: zipEntryName,
      crc32: crc32 >>> 0,
      compressedSize: compressedData.length >>> 0,
      uncompressedSize: rawData.length >>> 0,
      dosTime,
      dosDate,
      chunkLocalOffset: localOffset,
    });

    payloadParts.push(localHeader, nameBuf, compressedData, descriptor);
    localOffset += localHeader.length + nameBuf.length + compressedData.length + descriptor.length;
  }

  const metaJson = Buffer.from(JSON.stringify({ entries }), 'utf-8');
  const headerBuf = Buffer.alloc(8);
  CHUNK_MAGIC.copy(headerBuf, 0);
  headerBuf.writeUInt32LE(metaJson.length, 4);

  return Buffer.concat([headerBuf, metaJson, ...payloadParts]);
}

