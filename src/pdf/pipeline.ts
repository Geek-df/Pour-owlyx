import { execFile } from 'child_process';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { promisify } from 'util';
import { getModuleContent } from '../curriculum/modules/registry';
import type {
  IndexThemeRecord,
  PdfVerificationResult,
  ProgressionState,
} from '../curriculum/types';
import { renderModuleHtml } from './renderHtml';
import { verifyPdfFile } from './verifyPdf';

const execFileAsync = promisify(execFile);

export const OUTPUT_FOLDER_NAME = 'anglais owlyx anglais ai';
export const ARCHIVE_ZIP_NAME = 'anglais owlyx anglais ai.zip';

export const PROJECT_ROOT = process.cwd();
export const OUTPUT_DIR = path.join(PROJECT_ROOT, OUTPUT_FOLDER_NAME);
export const ARCHIVE_ZIP_PATH = path.join(os.tmpdir(), ARCHIVE_ZIP_NAME);
export const INDEX_JSON_PATH = path.join(OUTPUT_DIR, 'index_800_themes.json');
export const PROGRESSION_JSON_PATH = path.join(OUTPUT_DIR, 'progression_800.json');

const CHROMIUM_CANDIDATES = [
  '/ms-playwright/chrome-headless-shell-linux64/chrome-headless-shell',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
  '/usr/bin/google-chrome',
];

function resolveChromiumBinary(): string {
  for (const candidate of CHROMIUM_CANDIDATES) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }
  throw new Error('Aucun binaire Chromium headless trouvé pour la compilation PDF.');
}

export function ensureOutputDir(): void {
  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }
}

export function readIndexThemes(): IndexThemeRecord[] {
  if (!fs.existsSync(INDEX_JSON_PATH)) {
    return [];
  }
  try {
    const parsed = JSON.parse(fs.readFileSync(INDEX_JSON_PATH, 'utf-8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function readProgression(): ProgressionState {
  if (fs.existsSync(PROGRESSION_JSON_PATH)) {
    try {
      return JSON.parse(fs.readFileSync(PROGRESSION_JSON_PATH, 'utf-8')) as ProgressionState;
    } catch {
      // Fall through to clean initial state
    }
  }
  return {
    collection: 'Owlyx AI — 800 PDF Anglais Général',
    dossier_sortie: OUTPUT_FOLDER_NAME,
    archive_zip: ARCHIVE_ZIP_NAME,
    total_objectif: 800,
    pdfs_termines: [],
    nombre_termines: 0,
    prochain_numero: 1,
    etape_courante: 1,
    derniere_mise_a_jour: new Date().toISOString(),
    taille_archive_octets: fs.existsSync(ARCHIVE_ZIP_PATH)
      ? fs.statSync(ARCHIVE_ZIP_PATH).size
      : 0,
    verifications: {},
  };
}

export function saveIndexThemes(records: IndexThemeRecord[]): void {
  ensureOutputDir();
  const sorted = [...records].sort((a, b) => a.numero - b.numero);
  fs.writeFileSync(INDEX_JSON_PATH, JSON.stringify(sorted, null, 2), 'utf-8');
}

export function saveProgression(state: ProgressionState): void {
  ensureOutputDir();
  fs.writeFileSync(PROGRESSION_JSON_PATH, JSON.stringify(state, null, 2), 'utf-8');
}

export async function rebuildZipArchive(): Promise<number> {
  ensureOutputDir();
  const pythonScript = `
import os, zipfile
root_dir = ${JSON.stringify(PROJECT_ROOT)}
folder_name = ${JSON.stringify(OUTPUT_FOLDER_NAME)}
target_dir = os.path.join(root_dir, folder_name)
zip_path = ${JSON.stringify(ARCHIVE_ZIP_PATH)}
tmp_zip = zip_path + ".tmp"
with zipfile.ZipFile(tmp_zip, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=1) as zf:
    for entry in sorted(os.listdir(target_dir)):
        full = os.path.join(target_dir, entry)
        if os.path.isfile(full):
            zf.write(full, arcname=os.path.join(folder_name, entry))
os.replace(tmp_zip, zip_path)
print(os.path.getsize(zip_path))
`;
  const { stdout } = await execFileAsync('python3', ['-c', pythonScript], {
    cwd: PROJECT_ROOT,
    maxBuffer: 10 * 1024 * 1024,
    timeout: 240000,
  });
  const size = Number(stdout.trim()) || fs.statSync(ARCHIVE_ZIP_PATH).size;
  return size;
}

export function computeEtapeCourante(completedCount: number): number {
  if (completedCount <= 5) return 1;
  if (completedCount <= 10) return 2;
  if (completedCount <= 130) return 2 + Math.ceil((completedCount - 10) / 60);
  if (completedCount <= 530) return 4 + Math.ceil((completedCount - 130) / 200);
  return 7;
}

async function renderPdfToDisk(id: number): Promise<{
  pdfOutPath: string;
  indexRecord: IndexThemeRecord;
}> {
  const mod = getModuleContent(id);
  if (!mod) {
    throw new Error(
      `Le module ${String(id).padStart(3, '0')} n'est pas encore rédigé dans l'étape courante.`
    );
  }

  ensureOutputDir();
  const html = renderModuleHtml(mod);
  const nonce = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const tmpHtmlPath = path.join(os.tmpdir(), `${mod.meta.code}_${nonce}.html`);
  const pdfOutPath = path.join(OUTPUT_DIR, mod.meta.fileName);

  fs.writeFileSync(tmpHtmlPath, html, 'utf-8');

  try {
    const chromium = resolveChromiumBinary();
    await execFileAsync(
      chromium,
      [
        '--no-sandbox',
        '--disable-gpu',
        '--disable-dev-shm-usage',
        '--no-pdf-header-footer',
        `--print-to-pdf=${pdfOutPath}`,
        `file://${tmpHtmlPath}`,
      ],
      { timeout: 120000, maxBuffer: 10 * 1024 * 1024 }
    );
  } finally {
    if (fs.existsSync(tmpHtmlPath)) {
      fs.unlinkSync(tmpHtmlPath);
    }
  }

  const indexRecord: IndexThemeRecord = {
    numero: mod.meta.id,
    code: mod.meta.code,
    fichier: mod.meta.fileName,
    niveau: mod.meta.cefrLevel,
    palier: mod.meta.cefrBand,
    domaine: mod.meta.domain,
    titre: mod.meta.titleFr,
    titre_en: mod.meta.titleEn,
    resume: mod.meta.summaryFr,
    mots_cles: mod.vocab.slice(0, 24).map((v) => v.term),
    pages: 100,
    verifie: false,
    date_production: new Date().toISOString(),
  };

  return { pdfOutPath, indexRecord };
}

export async function compileAndVerifyModule(
  id: number,
  options: { rebuildZip?: boolean } = { rebuildZip: true }
): Promise<{ verification: PdfVerificationResult; indexRecord: IndexThemeRecord }> {
  const { pdfOutPath, indexRecord } = await renderPdfToDisk(id);

  const existingIndex = readIndexThemes();
  const mergedIndex = [
    ...existingIndex.filter((r) => r.numero !== id),
    indexRecord,
  ];

  const verification = await verifyPdfFile(id, indexRecord.fichier, pdfOutPath, mergedIndex);
  indexRecord.pages = verification.pageCount;
  indexRecord.verifie = verification.passed;

  saveIndexThemes(mergedIndex);

  const prog = readProgression();
  const completedSet = new Set(prog.pdfs_termines);
  if (verification.passed) {
    completedSet.add(id);
  } else {
    completedSet.delete(id);
  }
  const pdfsTermines = Array.from(completedSet).sort((a, b) => a - b);
  let nextNum = 1;
  while (completedSet.has(nextNum) && nextNum <= 800) {
    nextNum++;
  }

  prog.pdfs_termines = pdfsTermines;
  prog.nombre_termines = pdfsTermines.length;
  prog.prochain_numero = nextNum;
  prog.etape_courante = computeEtapeCourante(pdfsTermines.length);
  prog.derniere_mise_a_jour = new Date().toISOString();
  prog.verifications[String(id)] = verification;

  saveProgression(prog);

  if (options.rebuildZip) {
    const zipSize = await rebuildZipArchive();
    prog.taille_archive_octets = zipSize;
    saveProgression(prog);
  }

  return { verification, indexRecord };
}

export async function compileAndVerifyBatch(
  ids: number[],
  options: {
    concurrency?: number;
    rebuildZip?: boolean;
    onModuleDone?: (
      verification: PdfVerificationResult,
      doneCount: number,
      totalCount: number,
      elapsedSec: number
    ) => void;
  } = {}
): Promise<{
  results: PdfVerificationResult[];
  progression: ProgressionState;
  allPassed: boolean;
}> {
  const uniqueIds = Array.from(new Set(ids)).sort((a, b) => a - b);
  const concurrency = Math.max(1, Math.min(options.concurrency ?? 3, 4));

  const renderedMap = new Map<number, { pdfOutPath: string; indexRecord: IndexThemeRecord; elapsedSec: number }>();

  // Phase 1: Render PDFs in parallel with bounded concurrency (no shared JSON writes)
  let cursor = 0;
  async function renderWorker() {
    while (cursor < uniqueIds.length) {
      const idx = cursor++;
      const id = uniqueIds[idx];
      const t0 = Date.now();
      const rendered = await renderPdfToDisk(id);
      const elapsedSec = (Date.now() - t0) / 1000;
      renderedMap.set(id, { ...rendered, elapsedSec });
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, uniqueIds.length) }, () => renderWorker()));

  // Build full merged index before cross-module verification
  const existingIndex = readIndexThemes();
  const idSet = new Set(uniqueIds);
  const batchRecords = uniqueIds.map((id) => renderedMap.get(id)!.indexRecord);
  const mergedIndex = [
    ...existingIndex.filter((r) => !idSet.has(r.numero)),
    ...batchRecords,
  ].sort((a, b) => a.numero - b.numero);

  // Phase 2: Binary verify all compiled PDFs in parallel against the complete merged index
  const resultsMap = new Map<number, PdfVerificationResult>();
  let verifyCursor = 0;
  let doneCount = 0;

  async function verifyWorker() {
    while (verifyCursor < uniqueIds.length) {
      const idx = verifyCursor++;
      const id = uniqueIds[idx];
      const item = renderedMap.get(id)!;
      const t0 = Date.now();
      const verification = await verifyPdfFile(id, item.indexRecord.fichier, item.pdfOutPath, mergedIndex);
      item.indexRecord.pages = verification.pageCount;
      item.indexRecord.verifie = verification.passed;
      resultsMap.set(id, verification);
      doneCount++;
      options.onModuleDone?.(
        verification,
        doneCount,
        uniqueIds.length,
        item.elapsedSec + (Date.now() - t0) / 1000
      );
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, uniqueIds.length) }, () => verifyWorker()));

  // Phase 3: Atomic single write of index, progression, and ZIP archive
  saveIndexThemes(mergedIndex);

  const prog = readProgression();
  const completedSet = new Set(prog.pdfs_termines);
  const results: PdfVerificationResult[] = [];
  let allPassed = true;

  for (const id of uniqueIds) {
    const verification = resultsMap.get(id)!;
    results.push(verification);
    prog.verifications[String(id)] = verification;
    if (verification.passed) {
      completedSet.add(id);
    } else {
      completedSet.delete(id);
      allPassed = false;
    }
  }

  const pdfsTermines = Array.from(completedSet).sort((a, b) => a - b);
  let nextNum = 1;
  while (completedSet.has(nextNum) && nextNum <= 800) {
    nextNum++;
  }

  prog.pdfs_termines = pdfsTermines;
  prog.nombre_termines = pdfsTermines.length;
  prog.prochain_numero = nextNum;
  prog.etape_courante = computeEtapeCourante(pdfsTermines.length);
  prog.derniere_mise_a_jour = new Date().toISOString();

  saveProgression(prog);

  if (options.rebuildZip !== false) {
    const zipSize = await rebuildZipArchive();
    prog.taille_archive_octets = zipSize;
    saveProgression(prog);
  }

  return { results, progression: prog, allPassed };
}

export async function verifyAllCompiledPdfs(): Promise<{
  progression: ProgressionState;
  results: PdfVerificationResult[];
}> {
  ensureOutputDir();
  const indexRecords = readIndexThemes();
  const files = fs
    .readdirSync(OUTPUT_DIR)
    .filter((f) => /^Owlyx_AI_\d{3}\.pdf$/.test(f))
    .sort();

  const results: PdfVerificationResult[] = [];
  const prog = readProgression();
  const completedSet = new Set<number>();

  for (const fileName of files) {
    const match = fileName.match(/^Owlyx_AI_(\d{3})\.pdf$/);
    if (!match) continue;
    const id = Number(match[1]);
    const filePath = path.join(OUTPUT_DIR, fileName);
    const res = await verifyPdfFile(id, fileName, filePath, indexRecords);
    results.push(res);
    prog.verifications[String(id)] = res;
    if (res.passed) {
      completedSet.add(id);
    }
    const rec = indexRecords.find((r) => r.numero === id);
    if (rec) {
      rec.pages = res.pageCount;
      rec.verifie = res.passed;
    }
  }

  saveIndexThemes(indexRecords);

  const pdfsTermines = Array.from(completedSet).sort((a, b) => a - b);
  let nextNum = 1;
  while (completedSet.has(nextNum) && nextNum <= 800) {
    nextNum++;
  }
  prog.pdfs_termines = pdfsTermines;
  prog.nombre_termines = pdfsTermines.length;
  prog.prochain_numero = nextNum;
  prog.etape_courante = computeEtapeCourante(pdfsTermines.length);
  prog.derniere_mise_a_jour = new Date().toISOString();
  prog.taille_archive_octets = fs.existsSync(ARCHIVE_ZIP_PATH)
    ? fs.statSync(ARCHIVE_ZIP_PATH).size
    : 0;
  saveProgression(prog);

  return { progression: prog, results };
}
