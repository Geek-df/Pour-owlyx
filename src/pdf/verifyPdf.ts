import fs from 'fs';
import { PDFDocument } from 'pdf-lib';
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import { FORBIDDEN_TECH_TERMS } from '../curriculum/catalog800';
import type { IndexThemeRecord, PdfVerificationResult } from '../curriculum/types';

const PLACEHOLDER_PATTERNS: Array<{ label: string; regex: RegExp }> = [
  { label: 'Lorem ipsum', regex: /\blorem\s+ipsum\b/i },
  { label: 'TBD', regex: /\bTBD\b/ },
  { label: 'À compléter', regex: /à\s+compléter/i },
  { label: 'Exemple ici', regex: /exemple\s+ici/i },
  { label: 'TODO', regex: /\bTODO\b/ },
];

export async function verifyPdfFile(
  id: number,
  fileName: string,
  filePath: string,
  existingIndex: IndexThemeRecord[] = []
): Promise<PdfVerificationResult> {
  const verifiedAt = new Date().toISOString();

  if (!fs.existsSync(filePath)) {
    return {
      id,
      fileName,
      filePath,
      exists: false,
      fileSizeBytes: 0,
      pageCount: 0,
      exact100Pages: false,
      vocabIpaCount: 0,
      hasMin100Vocab: false,
      dialogueCount: 0,
      minDialogueTurnsOk: false,
      exercisesCount: 0,
      answersCount: 0,
      exercisesAligned: false,
      placeholdersFound: ['FILE_MISSING'],
      forbiddenTechTermsFound: [],
      duplicateIssues: [],
      allFootersPresent: false,
      passed: false,
      verifiedAt,
    };
  }

  const bytes = fs.readFileSync(filePath);
  const fileSizeBytes = bytes.byteLength;

  // 1. Structural binary PDF verification with pdf-lib
  const pdfDoc = await PDFDocument.load(bytes);
  const pageCount = pdfDoc.getPageCount();
  const exact100Pages = pageCount === 100;

  // 2. Full text extraction across all pages with pdfjs-dist
  const loadingTask = getDocument({
    data: new Uint8Array(bytes),
    useSystemFonts: true,
    disableFontFace: true,
    verbosity: 0,
  });
  const doc = await loadingTask.promise;

  const pageTexts: string[] = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim();
    pageTexts.push(text);
  }
  await loadingTask.destroy();

  const fullText = pageTexts.join('\n');

  // Check footers Page 1 / 100 .. Page 100 / 100 and zero blank pages
  let allFootersPresent = pageTexts.length === 100;
  if (allFootersPresent) {
    for (let p = 1; p <= 100; p++) {
      const txt = pageTexts[p - 1];
      if (!txt || txt.length < 80 || !txt.includes(`Page ${p} / 100`)) {
        allFootersPresent = false;
        break;
      }
    }
  }

  // Count vocabulary entries with IPA on pages 6..35 (indices 5..34)
  const vocabSectionText = pageTexts.slice(5, 35).join('\n');
  const vocabEntryMatches = vocabSectionText.match(/#\d{3}\b/g) ?? [];
  const ipaMatches = vocabSectionText.match(/RP\s+\/[^/]+\//g) ?? [];
  const vocabIpaCount = Math.min(vocabEntryMatches.length, ipaMatches.length);
  const hasMin100Vocab = vocabIpaCount >= 100;

  // Count dialogues on pages 56..75 (indices 55..74)
  const dialoguePages = pageTexts.slice(55, 75);
  let dialogueCount = 0;
  let minDialogueTurnsOk = true;
  for (let i = 0; i < dialoguePages.length; i++) {
    const txt = dialoguePages[i];
    if (/scène\s+\d{1,2}\s*\/\s*20/i.test(txt)) {
      dialogueCount++;
    }
    if (txt.length < 400) {
      minDialogueTurnsOk = false;
    }
  }
  if (dialogueCount !== 20) {
    minDialogueTurnsOk = false;
  }

  // Verify exact 1:1 alignment of Exercice 1..60 (pages 76..90) and Corrigé 1..60 (pages 91..100)
  const exercisesSectionText = pageTexts.slice(75, 90).join('\n');
  const answersSectionText = pageTexts.slice(90, 100).join('\n');

  const exNums = new Set<number>();
  for (const m of exercisesSectionText.matchAll(/\bExercice\s+(\d{1,2})\b/g)) {
    const n = Number(m[1]);
    if (n >= 1 && n <= 60) exNums.add(n);
  }
  const ansNums = new Set<number>();
  for (const m of answersSectionText.matchAll(/\bCorrigé\s+(\d{1,2})\b/g)) {
    const n = Number(m[1]);
    if (n >= 1 && n <= 60) ansNums.add(n);
  }

  const exercisesCount = exNums.size;
  const answersCount = ansNums.size;
  let exercisesAligned = exercisesCount === 60 && answersCount === 60;
  if (exercisesAligned) {
    for (let n = 1; n <= 60; n++) {
      if (!exNums.has(n) || !ansNums.has(n)) {
        exercisesAligned = false;
        break;
      }
    }
  }

  // Check forbidden placeholders
  const placeholdersFound: string[] = [];
  for (const pat of PLACEHOLDER_PATTERNS) {
    if (pat.regex.test(fullText)) {
      placeholdersFound.push(pat.label);
    }
  }

  // Check forbidden cybersecurity/IT jargon
  const forbiddenTechTermsFound: string[] = [];
  for (const term of FORBIDDEN_TECH_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(`\\b${escaped}\\b`, 'i');
    if (regex.test(fullText)) {
      forbiddenTechTermsFound.push(term);
    }
  }

  // Check anti-duplicate against existing registry entries (other module IDs)
  const duplicateIssues: string[] = [];
  const ownRecord = existingIndex.find((r) => r.numero === id);
  if (ownRecord) {
    for (const other of existingIndex) {
      if (other.numero === id) continue;
      if (other.titre.toLowerCase() === ownRecord.titre.toLowerCase()) {
        duplicateIssues.push(`Titre identique au module ${other.numero}`);
      }
      if (other.titre_en.toLowerCase() === ownRecord.titre_en.toLowerCase()) {
        duplicateIssues.push(`Titre anglais identique au module ${other.numero}`);
      }
    }
  }

  const passed =
    exact100Pages &&
    allFootersPresent &&
    hasMin100Vocab &&
    dialogueCount === 20 &&
    minDialogueTurnsOk &&
    exercisesAligned &&
    placeholdersFound.length === 0 &&
    forbiddenTechTermsFound.length === 0 &&
    duplicateIssues.length === 0;

  return {
    id,
    fileName,
    filePath,
    exists: true,
    fileSizeBytes,
    pageCount,
    exact100Pages,
    vocabIpaCount,
    hasMin100Vocab,
    dialogueCount,
    minDialogueTurnsOk,
    exercisesCount,
    answersCount,
    exercisesAligned,
    placeholdersFound,
    forbiddenTechTermsFound,
    duplicateIssues,
    allFootersPresent,
    passed,
    verifiedAt,
  };
}
