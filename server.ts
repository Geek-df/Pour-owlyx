import express from 'express';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { CATALOG_800 } from './src/curriculum/catalog800';
import { CURATED_MODULE_IDS, getModuleContent } from './src/curriculum/modules/registry';
import {
  ARCHIVE_ZIP_NAME,
  ARCHIVE_ZIP_PATH,
  INDEX_JSON_PATH,
  OUTPUT_DIR,
  OUTPUT_FOLDER_NAME,
  PROGRESSION_JSON_PATH,
  compileAndVerifyModule,
  readIndexThemes,
  readProgression,
  verifyAllCompiledPdfs,
} from './src/pdf/pipeline';
import { renderModuleHtml } from './src/pdf/renderHtml';
import { buildZipChunkBuffer, streamDirectoryAsZip } from './src/pdf/streamZip';

const PORT = 3000;

async function startServer() {
  const app = express();
  app.use(express.json());
  app.get('/favicon.ico', (_req, res) => {
    res.status(204).end();
  });

  // 1. Studio state: progression, index, archive metadata, curated IDs
  app.get('/api/state', (_req, res) => {
    const progression = readProgression();
    const indexThemes = readIndexThemes();
    const zipOnDisk = fs.existsSync(ARCHIVE_ZIP_PATH);
    const archiveExists = zipOnDisk || progression.nombre_termines > 0;
    const archiveSizeBytes = zipOnDisk
      ? fs.statSync(ARCHIVE_ZIP_PATH).size
      : progression.taille_archive_octets;

    res.json({
      outputFolderName: OUTPUT_FOLDER_NAME,
      archiveZipName: ARCHIVE_ZIP_NAME,
      archiveExists,
      archiveSizeBytes,
      curatedModuleIds: CURATED_MODULE_IDS,
      progression: {
        ...progression,
        taille_archive_octets: archiveSizeBytes,
      },
      indexThemes,
      bandTotals: {
        'A1–A2': 150,
        'B1–B2': 250,
        'B2–C1': 200,
        'C1–C2': 200,
        total: CATALOG_800.length,
      },
    });
  });

  // 2. Full 800-theme General English catalog with live on-disk availability
  app.get('/api/catalog', (_req, res) => {
    const progression = readProgression();
    const existingFiles = new Set(
      fs.existsSync(OUTPUT_DIR) ? fs.readdirSync(OUTPUT_DIR) : []
    );
    const items = CATALOG_800.map((entry) => {
      const fileName = `Owlyx_AI_${String(entry.id).padStart(3, '0')}.pdf`;
      const isProduced = existingFiles.has(fileName);
      const verification = isProduced ? (progression.verifications[String(entry.id)] ?? null) : null;
      return {
        ...entry,
        isProduced,
        verification,
      };
    });
    res.json({ total: items.length, items });
  });

  // 3. Detailed pedagogical content + verification for a curated module
  app.get('/api/modules/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1 || id > 800) {
      res.status(400).json({ error: 'Numéro de module invalide (1 à 800).' });
      return;
    }
    const content = getModuleContent(id);
    if (!content) {
      res.status(404).json({
        error: `Le module ${String(id).padStart(3, '0')} est planifié dans le catalogue mais sera rédigé lors d'une étape ultérieure.`,
      });
      return;
    }
    const progression = readProgression();
    const verification = progression.verifications[String(id)] ?? null;
    res.json({ content, verification });
  });

  // 4. Serve compiled PDF (inline preview or ?download=1 attachment)
  app.get('/api/pdfs/:id', (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 1 || id > 800) {
      res.status(400).json({ error: 'Numéro de module invalide.' });
      return;
    }
    const fileName = `Owlyx_AI_${String(id).padStart(3, '0')}.pdf`;
    const filePath = path.join(OUTPUT_DIR, fileName);
    if (!fs.existsSync(filePath)) {
      res.status(404).json({ error: `Le fichier ${fileName} n'a pas encore été compilé.` });
      return;
    }
    const disposition = req.query.download === '1' ? 'attachment' : 'inline';
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `${disposition}; filename="${fileName}"`);
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Accel-Buffering', 'no');
    fs.createReadStream(filePath).pipe(res);
  });

  // 4b. High-fidelity 100-page A4 HTML preview matching the compiled PDF 1:1
  app.get('/api/preview/:id', (req, res) => {
    const id = Number(req.params.id);
    const content = Number.isInteger(id) ? getModuleContent(id) : null;
    if (!content) {
      res.status(404).send('Aperçu indisponible pour ce module.');
      return;
    }
    const rawHtml = renderModuleHtml(content);
    const withAnchors = rawHtml.replace(
      /<section class="pdf-page([^"]*)" data-page="(\d+)">/g,
      '<section id="page-$2" class="pdf-page$1" data-page="$2">'
    );
    const screenStyle = `<style>
      @media screen {
        html, body {
          width: 100% !important;
          background: #E2E8F0 !important;
          padding: 20px 12px 40px 12px !important;
        }
        .pdf-page {
          margin: 0 auto 20px auto !important;
          box-shadow: 0 4px 18px rgba(15, 23, 42, 0.14);
          border-radius: 3px;
        }
      }
    </style></head>`;
    const previewHtml = withAnchors.replace('</head>', screenStyle);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(previewHtml);
  });

  // 5a. Fast cached chunked ZIP binary endpoint (2 PDFs ≈ 2.8 MB per request for rapid parallel mobile downloads)
  const CHUNK_CACHE_DIR = path.join(os.tmpdir(), 'owlyx_zip_chunks_v1');
  if (!fs.existsSync(CHUNK_CACHE_DIR)) {
    fs.mkdirSync(CHUNK_CACHE_DIR, { recursive: true });
  }

  const getOrBuildChunkPath = async (
    cacheKey: string,
    fileNames: string[],
  ): Promise<string> => {
    const targetPath = path.join(CHUNK_CACHE_DIR, `${cacheKey}.owlx`);
    if (fs.existsSync(targetPath) && fs.statSync(targetPath).size > 8) {
      return targetPath;
    }
    const chunkBuf = await buildZipChunkBuffer(OUTPUT_DIR, OUTPUT_FOLDER_NAME, fileNames, 1);
    const tmpPath = `${targetPath}.${process.pid}.${Date.now()}.tmp`;
    await fs.promises.writeFile(tmpPath, chunkBuf);
    await fs.promises.rename(tmpPath, targetPath);
    return targetPath;
  };

  // Pre-warm 2-PDF chunks for Parts 6 & 7 (501–700) asynchronously in background without blocking boot
  setTimeout(() => {
    void (async () => {
      for (let id = 501; id <= 700; id += 2) {
        const end = Math.min(700, id + 1);
        const names: string[] = [];
        for (let k = id; k <= end; k++) {
          const fn = `Owlyx_AI_${String(k).padStart(3, '0')}.pdf`;
          if (fs.existsSync(path.join(OUTPUT_DIR, fn))) {
            names.push(fn);
          }
        }
        if (names.length > 0) {
          await getOrBuildChunkPath(`p_${id}_${end}`, names).catch(() => {});
        }
      }
    })();
  }, 500);

  app.get('/api/zip-chunk', async (req, res) => {
    try {
      if (!fs.existsSync(OUTPUT_DIR)) {
        res.status(404).json({ error: 'Dossier des PDF introuvable.' });
        return;
      }
      const isMeta = req.query.meta === '1';
      let fileNames: string[] = [];
      let cacheKey = '';
      if (isMeta) {
        fileNames = ['index_800_themes.json', 'progression_800.json'].filter((f) =>
          fs.existsSync(path.join(OUTPUT_DIR, f))
        );
        cacheKey = 'meta';
      } else {
        const from = Number(req.query.from);
        const to = Number(req.query.to);
        if (
          !Number.isInteger(from) ||
          !Number.isInteger(to) ||
          from < 1 ||
          to < from ||
          to > 800 ||
          to - from + 1 > 12
        ) {
          res.status(400).json({ error: 'Plage de chunk invalide (maximum 12 PDF par requête).' });
          return;
        }
        for (let id = from; id <= to; id++) {
          fileNames.push(`Owlyx_AI_${String(id).padStart(3, '0')}.pdf`);
        }
        cacheKey = `p_${from}_${to}`;
      }
      const chunkPath = await getOrBuildChunkPath(cacheKey, fileNames);
      const stat = await fs.promises.stat(chunkPath);
      res.setHeader('Content-Type', 'application/octet-stream');
      res.setHeader('Content-Length', String(stat.size));
      res.setHeader('Cache-Control', 'private, max-age=3600');
      res.setHeader('X-Accel-Buffering', 'no');
      res.setHeader('X-Owlyx-Chunk', '1');
      fs.createReadStream(chunkPath).pipe(res);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la création du bloc ZIP.';
      res.status(500).json({ error: message });
    }
  });

  // 5b. Stream real ZIP archive "anglais owlyx anglais ai.zip" on the fly (with X-Accel-Buffering: no)
  app.head('/api/archive.zip', (_req, res) => {
    const progression = readProgression();
    if (progression.nombre_termines === 0 || !fs.existsSync(OUTPUT_DIR)) {
      res.status(404).end();
      return;
    }
    res.setHeader('Content-Type', 'application/zip');
    res.setHeader('Content-Disposition', `attachment; filename="${ARCHIVE_ZIP_NAME}"`);
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('X-Accel-Buffering', 'no');
    if (progression.taille_archive_octets > 0) {
      res.setHeader('X-Archive-Estimated-Bytes', String(progression.taille_archive_octets));
    }
    res.status(200).end();
  });

  app.get('/api/archive.zip', async (_req, res) => {
    try {
      const progression = readProgression();
      if (progression.nombre_termines === 0 || !fs.existsSync(OUTPUT_DIR)) {
        res.status(404).json({ error: `L'archive ${ARCHIVE_ZIP_NAME} n'est pas encore générée.` });
        return;
      }
      res.setHeader('Content-Type', 'application/zip');
      res.setHeader('Content-Disposition', `attachment; filename="${ARCHIVE_ZIP_NAME}"`);
      res.setHeader('Cache-Control', 'no-cache');
      res.setHeader('X-Accel-Buffering', 'no');
      res.flushHeaders();
      await streamDirectoryAsZip(OUTPUT_DIR, OUTPUT_FOLDER_NAME, res, { level: 1 });
      if (!res.writableEnded) {
        res.end();
      }
    } catch (err) {
      if (!res.headersSent) {
        const message = err instanceof Error ? err.message : 'Erreur lors de la préparation de l’archive ZIP.';
        res.status(500).json({ error: message });
      } else if (!res.writableEnded) {
        res.end();
      }
    }
  });

  // 6. Export JSON trackers (index_800_themes.json or progression_800.json)
  app.get('/api/export/:name', (req, res) => {
    const { name } = req.params;
    const target =
      name === 'index_800_themes.json'
        ? INDEX_JSON_PATH
        : name === 'progression_800.json'
          ? PROGRESSION_JSON_PATH
          : null;
    if (!target || !fs.existsSync(target)) {
      res.status(404).json({ error: 'Fichier de registre introuvable.' });
      return;
    }
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
    fs.createReadStream(target).pipe(res);
  });

  // 7. Re-run real binary PDF QA verification on all compiled PDFs in output directory
  app.post('/api/verify', async (_req, res) => {
    try {
      const { progression, results } = await verifyAllCompiledPdfs();
      res.json({ ok: true, progression, results });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la vérification PDF.';
      res.status(500).json({ ok: false, error: message });
    }
  });

  // 8. Re-compile & verify a curated module via headless Chromium and refresh ZIP archive
  app.post('/api/compile/:id', async (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || !CURATED_MODULE_IDS.includes(id)) {
      res.status(400).json({
        ok: false,
        error: `Seuls les modules rédigés de l'étape validée (${CURATED_MODULE_IDS.map((n) => String(n).padStart(3, '0')).join(', ')}) peuvent être recompilés ici.`,
      });
      return;
    }
    try {
      const { verification, indexRecord } = await compileAndVerifyModule(id, { rebuildZip: true });
      const progression = readProgression();
      res.json({ ok: true, verification, indexRecord, progression });
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Erreur lors de la compilation PDF.';
      res.status(500).json({ ok: false, error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Owlyx AI Studio ready on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Owlyx AI Studio server:', err);
  process.exit(1);
});
