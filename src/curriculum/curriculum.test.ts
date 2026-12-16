import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { Writable } from 'node:stream';
import test from 'node:test';
import { CATALOG_800, FORBIDDEN_TECH_TERMS } from './catalog800';
import { CURATED_MODULE_IDS, getModuleContent } from './modules/registry';
import { renderModuleHtml } from '../pdf/renderHtml';
import { OUTPUT_DIR, readIndexThemes, readProgression } from '../pdf/pipeline';
import { buildZipChunkBuffer, streamDirectoryAsZip } from '../pdf/streamZip';
import { assembleZipPartsFromChunks } from '../lib/zipDownloader';

const FORBIDDEN_TECH_REGEX = new RegExp(
  `\\b(${FORBIDDEN_TECH_TERMS.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})\\b`,
  'i'
);

test('CATALOG_800 has exactly 800 unique General English themes with exact CEFR distribution', () => {
  assert.equal(CATALOG_800.length, 800);

  const frSet = new Set<string>();
  const enSet = new Set<string>();
  const bandCounts = {
    'A1–A2': 0,
    'B1–B2': 0,
    'B2–C1': 0,
    'C1–C2': 0,
  };

  for (const item of CATALOG_800) {
    assert.ok(!frSet.has(item.titleFr.toLowerCase()), `Duplicate French title: ${item.titleFr}`);
    assert.ok(!enSet.has(item.titleEn.toLowerCase()), `Duplicate English title: ${item.titleEn}`);
    frSet.add(item.titleFr.toLowerCase());
    enSet.add(item.titleEn.toLowerCase());
    bandCounts[item.cefrBand]++;

    const combined = `${item.titleFr} ${item.titleEn} ${item.summaryFr} ${item.domain}`.toLowerCase();
    const match = FORBIDDEN_TECH_REGEX.exec(combined);
    assert.ok(!match, `Forbidden tech term "${match?.[1]}" found in catalog item ${item.id}`);
  }

  assert.deepEqual(bandCounts, {
    'A1–A2': 150,
    'B1–B2': 250,
    'B2–C1': 200,
    'C1–C2': 200,
  });
});

test('All 800 curated modules (001–800) satisfy 100-page structure, IPA phonetics, 1:1 exercises/answers, and zero placeholders', () => {
  const expectedIds = Array.from({ length: 800 }, (_, idx) => idx + 1);
  assert.deepEqual(CURATED_MODULE_IDS, expectedIds);

  const placeholderRegex = /\b(lorem\s+ipsum|TBD|TODO)\b|à\s+compléter|exemple\s+ici/i;

  for (const id of CURATED_MODULE_IDS) {
    const mod = getModuleContent(id);
    assert.ok(mod, `Module ${id} should exist`);
    assert.equal(mod.vocab.length, 150, `Module ${id} must have 150 vocab entries`);
    assert.equal(mod.grammarPages.length, 20, `Module ${id} must have 20 grammar pages`);
    assert.equal(mod.dialogues.length, 20, `Module ${id} must have 20 dialogues`);
    assert.equal(mod.exercises.length, 60, `Module ${id} must have 60 exercises`);

    for (const v of mod.vocab) {
      assert.match(v.ipaRp, /^\/.+\/$/, `Invalid RP IPA on module ${id} term "${v.term}": ${v.ipaRp}`);
      assert.ok(v.stress.length > 0, `Missing stress on module ${id} term "${v.term}"`);
      assert.ok(v.french.length > 0, `Missing French translation on module ${id} term "${v.term}"`);
      assert.ok(v.exampleEn.length > 5 && v.exampleFr.length > 5);
    }

    for (const d of mod.dialogues) {
      assert.ok(d.turns.length >= 8, `Module ${id} dialogue ${d.sceneNumber} must have >= 8 turns`);
      assert.equal(d.keyExpressions.length, 4);
    }

    for (let i = 0; i < 60; i++) {
      assert.equal(mod.exercises[i].number, i + 1);
      assert.ok(mod.exercises[i].answer.length > 0);
      assert.ok(mod.exercises[i].explanationFr.length > 10);
    }

    const html = renderModuleHtml(mod);
    const pageMatches = html.match(/class="pdf-page/g) ?? [];
    assert.equal(pageMatches.length, 100, `Module ${id} HTML must render exactly 100 pages`);
    assert.ok(html.includes('Page 1 / 100') && html.includes('Page 100 / 100'));
    assert.ok(!placeholderRegex.test(html), `Placeholder text found in module ${id} HTML`);

    const forbiddenMatch = FORBIDDEN_TECH_REGEX.exec(html);
    assert.ok(!forbiddenMatch, `Forbidden tech term "${forbiddenMatch?.[1]}" found in module ${id}`);
  }
});

test('Retained Parts 6 & 7 PDFs (501–700), JSON registries, and chunked ZIP assembly pass QA on disk', async () => {
  assert.ok(fs.existsSync(OUTPUT_DIR), 'Output folder "anglais owlyx anglais ai" must exist');

  const index = readIndexThemes();
  const prog = readProgression();

  assert.equal(index.length, 800);
  assert.equal(prog.nombre_termines, 800);

  // Confirm strictly modules 501–700 remain on disk (200 PDFs total)
  const pdfFilesOnDisk = fs
    .readdirSync(OUTPUT_DIR)
    .filter((f) => /^Owlyx_AI_\d{3}\.pdf$/.test(f))
    .sort();
  assert.equal(pdfFilesOnDisk.length, 200);
  assert.equal(pdfFilesOnDisk[0], 'Owlyx_AI_501.pdf');
  assert.equal(pdfFilesOnDisk[pdfFilesOnDisk.length - 1], 'Owlyx_AI_700.pdf');

  for (let id = 501; id <= 700; id++) {
    const fileName = `Owlyx_AI_${String(id).padStart(3, '0')}.pdf`;
    const filePath = path.join(OUTPUT_DIR, fileName);
    assert.ok(fs.existsSync(filePath), `${fileName} must exist on disk`);
    assert.ok(fs.statSync(filePath).size > 500_000, `${fileName} must be a non-empty compiled PDF`);
    const ver = prog.verifications[String(id)];
    assert.ok(ver && ver.passed, `${fileName} must have passed QA verification`);
    assert.equal(ver.pageCount, 100, `${fileName} must be exactly 100 pages`);
  }

  // Verify constant-memory streaming ZIP writer on retained Parts 6 & 7 PDFs
  const sampleChunks: Buffer[] = [];
  const sink = new Writable({
    write(chunk: Buffer, _enc, cb) {
      sampleChunks.push(Buffer.from(chunk));
      cb();
    },
  });
  const result = await streamDirectoryAsZip(OUTPUT_DIR, 'anglais owlyx anglais ai', sink, {
    fileNames: ['Owlyx_AI_501.pdf', 'Owlyx_AI_600.pdf', 'Owlyx_AI_601.pdf', 'Owlyx_AI_700.pdf'],
    level: 1,
  });
  const zipBuf = Buffer.concat(sampleChunks);
  assert.equal(result.entriesCount, 4);
  assert.equal(result.totalBytes, zipBuf.length);
  assert.equal(zipBuf.readUInt32LE(0), 0x04034b50, 'ZIP stream must start with PK local header signature');
  assert.equal(zipBuf.readUInt32LE(zipBuf.length - 22), 0x06054b50, 'ZIP stream must end with EOCD signature');
  assert.equal(zipBuf.readUInt16LE(zipBuf.length - 12), 4, 'EOCD must list all 4 entries');

  // Verify chunked OWLX binary framing + client-side ZIP assembly for Part 6 & Part 7
  const chunkPart6 = await buildZipChunkBuffer(OUTPUT_DIR, 'anglais owlyx anglais ai', [
    'Owlyx_AI_501.pdf',
    'Owlyx_AI_600.pdf',
  ]);
  const chunkPart7 = await buildZipChunkBuffer(OUTPUT_DIR, 'anglais owlyx anglais ai', [
    'Owlyx_AI_601.pdf',
    'Owlyx_AI_700.pdf',
  ]);
  const toArrayBuffer = (b: Buffer): ArrayBuffer =>
    b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength) as ArrayBuffer;
  const assembled = assembleZipPartsFromChunks([toArrayBuffer(chunkPart6), toArrayBuffer(chunkPart7)]);
  const assembledBuf = Buffer.concat(assembled.parts.map((u) => Buffer.from(u)));
  assert.equal(assembled.totalEntries, 4);
  assert.equal(assembled.totalBytes, assembledBuf.length);
  assert.equal(assembledBuf.readUInt32LE(0), 0x04034b50);
  assert.equal(assembledBuf.readUInt32LE(assembledBuf.length - 22), 0x06054b50);
  assert.equal(assembledBuf.readUInt16LE(assembledBuf.length - 12), 4);
  assert.ok(assembledBuf.length > 5_000_000, 'Assembled ZIP with 4 real 100-page PDFs must be > 5 MB');
});

