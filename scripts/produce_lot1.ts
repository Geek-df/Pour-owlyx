import { CURATED_MODULE_IDS } from '../src/curriculum/modules/registry';
import {
  ARCHIVE_ZIP_PATH,
  OUTPUT_DIR,
  compileAndVerifyModule,
  readProgression,
  rebuildZipArchive,
  saveProgression,
} from '../src/pdf/pipeline';

async function main() {
  console.log(`=== Owlyx AI — Production Étape 1 (Lot 1 : PDF 001 à 005) ===`);
  console.log(`Dossier de sortie : ${OUTPUT_DIR}`);

  let allPassed = true;
  for (const id of CURATED_MODULE_IDS) {
    const start = Date.now();
    const { verification } = await compileAndVerifyModule(id, { rebuildZip: false });
    const sec = ((Date.now() - start) / 1000).toFixed(1);
    const kb = (verification.fileSizeBytes / 1024).toFixed(0);
    console.log(
      `[${verification.passed ? 'OK' : 'ECHEC'}] ${verification.fileName} — ` +
        `${verification.pageCount} pages · ${kb} Ko · Vocab API: ${verification.vocabIpaCount} · ` +
        `Dialogues: ${verification.dialogueCount} · Ex/Corr: ${verification.exercisesCount}/${verification.answersCount} · ` +
        `Placeholders: ${verification.placeholdersFound.length} · Tech: ${verification.forbiddenTechTermsFound.length} · ` +
        `(${sec}s)`
    );
    if (!verification.passed) {
      allPassed = false;
      console.error('Détails échec :', JSON.stringify(verification, null, 2));
    }
  }

  const zipSize = await rebuildZipArchive();
  const prog = readProgression();
  prog.taille_archive_octets = zipSize;
  saveProgression(prog);

  console.log(
    `Archive ZIP générée : ${ARCHIVE_ZIP_PATH} (${(zipSize / (1024 * 1024)).toFixed(2)} Mo)`
  );

  if (!allPassed) {
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
