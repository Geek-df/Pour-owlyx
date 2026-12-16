import { CURATED_MODULE_IDS } from '../src/curriculum/modules/registry';
import {
  ARCHIVE_ZIP_PATH,
  OUTPUT_DIR,
  compileAndVerifyBatch,
  readProgression,
} from '../src/pdf/pipeline';

function parseCliIds(args: string[]): number[] {
  const out: number[] = [];
  for (const arg of args) {
    if (arg.startsWith('--')) continue;
    const rangeMatch = arg.match(/^(\d+)-(\d+)$/);
    if (rangeMatch) {
      const start = Number(rangeMatch[1]);
      const end = Number(rangeMatch[2]);
      if (start >= 1 && end <= 800 && start <= end) {
        for (let i = start; i <= end; i++) {
          out.push(i);
        }
      }
      continue;
    }
    const n = Number(arg);
    if (Number.isInteger(n) && n >= 1 && n <= 800) {
      out.push(n);
    }
  }
  return Array.from(new Set(out)).sort((a, b) => a - b);
}

async function main() {
  const cliIds = parseCliIds(process.argv.slice(2));
  const concurrencyArg = process.argv.find((a) => a.startsWith('--concurrency='));
  const concurrency = concurrencyArg ? Number(concurrencyArg.split('=')[1]) || 3 : 3;
  const noZip = process.argv.includes('--no-zip');

  const existing = new Set(readProgression().pdfs_termines);
  const targetIds =
    cliIds.length > 0
      ? cliIds
      : CURATED_MODULE_IDS.filter((id) => !existing.has(id));

  if (targetIds.length === 0) {
    console.log('Tous les modules rédigés sont déjà compilés et vérifiés.');
    return;
  }

  const first = String(Math.min(...targetIds)).padStart(3, '0');
  const last = String(Math.max(...targetIds)).padStart(3, '0');
  console.log(
    `=== Owlyx AI — Production de lot : PDF ${first} à ${last} (${targetIds.length} PDFs, parallélisme=${concurrency}) ===`
  );
  console.log(`Dossier de sortie : ${OUTPUT_DIR}`);

  const batchStart = Date.now();
  const { progression, allPassed } = await compileAndVerifyBatch(targetIds, {
    concurrency,
    rebuildZip: !noZip,
    onModuleDone: (verification, doneCount, totalCount, elapsedSec) => {
      const kb = (verification.fileSizeBytes / 1024).toFixed(0);
      console.log(
        `[${verification.passed ? 'OK' : 'ECHEC'}] (${doneCount}/${totalCount}) ${verification.fileName} — ` +
          `${verification.pageCount} pages · ${kb} Ko · Vocab API: ${verification.vocabIpaCount} · ` +
          `Dialogues: ${verification.dialogueCount} · Ex/Corr: ${verification.exercisesCount}/${verification.answersCount} · ` +
          `Placeholders: ${verification.placeholdersFound.length} · Tech: ${verification.forbiddenTechTermsFound.length} · ` +
          `(${elapsedSec.toFixed(1)}s)`
      );
      if (!verification.passed) {
        console.error('Détails échec :', JSON.stringify(verification, null, 2));
      }
    },
  });

  const totalSec = ((Date.now() - batchStart) / 1000).toFixed(1);
  console.log(
    `Archive ZIP mise à jour : ${ARCHIVE_ZIP_PATH} (${(
      progression.taille_archive_octets /
      (1024 * 1024)
    ).toFixed(2)} Mo) · Total PDFs validés : ${progression.nombre_termines}/800 · Durée totale : ${totalSec}s`
  );

  if (!allPassed) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
