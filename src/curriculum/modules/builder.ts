import type {
  DialogueKeyExpression,
  DialoguePage,
  DialogueTurn,
  ExerciseItem,
  FullModuleContent,
  GrammarContrastRow,
  GrammarPage,
  PhoneticSpotlight,
  ThemeCatalogEntry,
  VocabEntry,
} from '../types';

export type VocabTuple = [
  subThemeIndex: number,
  term: string,
  partOfSpeech: string,
  ipaRp: string,
  ipaUs: string,
  stress: string,
  french: string,
  exampleEn: string,
  exampleFr: string,
  pitfallNote: string,
];

export type GrammarSeed = {
  category: GrammarPage['category'];
  title: string;
  ruleSummary: string;
  explanationFr: string;
  contrasts: GrammarContrastRow[];
  examples: Array<{ en: string; fr: string; highlight: string }>;
  frenchPitfall: string;
  keyTakeaway: string;
};

export type DialogueSeed = {
  title: string;
  setting: string;
  register: DialoguePage['register'];
  participants: string;
  turns: Array<[speaker: string, en: string, fr: string]>;
  keyExpressions: [
    [en: string, ipaRp: string, ipaUs: string, fr: string, note: string],
    [en: string, ipaRp: string, ipaUs: string, fr: string, note: string],
    [en: string, ipaRp: string, ipaUs: string, fr: string, note: string],
    [en: string, ipaRp: string, ipaUs: string, fr: string, note: string],
  ];
};

export interface ModuleBlueprint {
  meta: ThemeCatalogEntry;
  objectives: string[];
  phoneticSpotlights: PhoneticSpotlight[];
  vocabTuples: VocabTuple[]; // 150 entries (25 per sub-theme)
  grammarSeeds: GrammarSeed[]; // 20 pages
  dialogueSeeds: DialogueSeed[]; // 20 scenes
  customExercises?: ExerciseItem[]; // Optional hand-written overrides for any slots
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function maskTermInSentence(sentence: string, term: string): string {
  const cleanTerm = term.replace(/\s*\([^)]*\)/g, '').trim();
  const baseWord = cleanTerm.replace(/^to\s+/i, '').trim();
  if (baseWord.length >= 2) {
    const regex = new RegExp(`\\b${escapeRegExp(baseWord)}\\w*`, 'i');
    if (regex.test(sentence)) {
      return sentence.replace(regex, '__________');
    }
  }
  const tokens = baseWord.split(/\s+/).filter((w) => w.length > 2);
  for (const tok of tokens) {
    const regex = new RegExp(`\\b${escapeRegExp(tok)}\\w*`, 'i');
    if (regex.test(sentence)) {
      return sentence.replace(regex, '__________');
    }
  }
  return `${sentence} [Complétez avec : « ${cleanTerm} »]`;
}

function scrambleWords(sentence: string, seed: number): string {
  const clean = sentence.replace(/[.!?]+$/, '').trim();
  const words = clean.split(/\s+/);
  if (words.length <= 3) return words.reverse().join(' / ');
  const arr = [...words];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = (seed * 31 + i * 17) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (arr.join(' ') === words.join(' ')) {
    [arr[0], arr[arr.length - 1]] = [arr[arr.length - 1], arr[0]];
  }
  return arr.join('  /  ');
}

function buildExercisesFromModule(
  vocab: VocabEntry[],
  grammarPages: GrammarPage[],
  dialogues: DialoguePage[],
  moduleId: number
): ExerciseItem[] {
  const items: ExerciseItem[] = [];
  let num = 1;

  // 1..15: QCM de vocabulaire en contexte (15 exercices couvrant les 6 sous-thèmes)
  for (let i = 0; i < 15; i++) {
    const vIdx = (i * 10 + (moduleId % 3)) % vocab.length;
    const target = vocab[vIdx];
    const d1 = vocab[(vIdx + 17) % vocab.length];
    const d2 = vocab[(vIdx + 43) % vocab.length];
    const d3 = vocab[(vIdx + 79) % vocab.length];
    const rawOpts = [target.term, d1.term, d2.term, d3.term];
    const rot = (i + moduleId) % 4;
    const rotated = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
    const letters = ['A', 'B', 'C', 'D'];
    const correctLetter = letters[rotated.indexOf(target.term)];

    items.push({
      number: num++,
      type: 'QCM',
      instruction: 'Choisissez l’expression anglaise qui correspond exactement au sens demandé.',
      prompt: `Comment dire « ${target.french} » en anglais naturel ? Contexte : ${target.exampleFr}`,
      options: rotated.map((opt, idx) => `${letters[idx]}. ${opt}`),
      answer: `${correctLetter}. ${target.term} (${target.ipaRp})`,
      explanationFr: `« ${target.term} » (${target.ipaRp}, accent : ${target.stress}) traduit exactement « ${target.french} ». Exemple complet : « ${target.exampleEn} ». ${target.pitfallNote}`,
    });
  }

  // 16..30: Phrases à trous (15 exercices sur le vocabulaire et les prépositions du module)
  for (let i = 0; i < 15; i++) {
    const vIdx = (i * 10 + 4) % vocab.length;
    const target = vocab[vIdx];
    const gapped = maskTermInSentence(target.exampleEn, target.term);
    items.push({
      number: num++,
      type: 'Phrase à trous',
      instruction: 'Complétez la phrase anglaise à l’aide du mot ou de l’expression approprié(e).',
      prompt: `${gapped}  (Sens visé : « ${target.exampleFr} »)`,
      answer: `${target.term} → ${target.exampleEn}`,
      explanationFr: `On attend « ${target.term} » (${target.ipaRp}${target.ipaUs ? ` · US ${target.ipaUs}` : ''}) qui signifie « ${target.french} ». ${target.pitfallNote}`,
    });
  }

  // 31..40: Pièges francophones & Reformulations grammaticales (10 exercices issus des pages 36..55)
  for (let i = 0; i < 10; i++) {
    const g = grammarPages[(i * 2) % grammarPages.length];
    const contrast = g.contrasts[0];
    items.push({
      number: num++,
      type: 'Piège francophone',
      instruction: 'Corrigez ce calque du français pour obtenir une phrase anglaise naturelle.',
      prompt: `Formule maladroite à corriger : « ${contrast.frenchCalque} »  (Point étudié : ${g.title})`,
      answer: contrast.naturalEnglish,
      explanationFr: `${g.frenchPitfall} La tournure idiomatique attendue est « ${contrast.naturalEnglish} » (${contrast.registerNote}). ${g.keyTakeaway}`,
    });
  }

  // 41..50: Nuance, registre & reformulation (10 exercices issus des pages 36..55 impairs + dialogues)
  for (let i = 0; i < 10; i++) {
    const g = grammarPages[(i * 2 + 1) % grammarPages.length];
    const ex = g.examples[0];
    const contrast = g.contrasts[g.contrasts.length - 1] ?? g.contrasts[0];
    items.push({
      number: num++,
      type: i % 2 === 0 ? 'Reformulation' : 'Nuance & expression',
      instruction:
        i % 2 === 0
          ? 'Reformulez cette idée en anglais idiomatique en appliquant la règle du module.'
          : 'Choisissez la formulation la plus naturelle et justifiez le registre.',
      prompt: `Traduisez / reformulez en anglais naturel : « ${ex.fr} »  (Évitez : « ${contrast.frenchCalque} »)`,
      answer: ex.en,
      explanationFr: `La structure clé est « ${ex.highlight} ». ${g.ruleSummary} En pratique : « ${ex.en} ». ${g.keyTakeaway}`,
    });
  }

  // 51..60: Remise en ordre de phrases authentiques issues des dialogues (10 exercices)
  for (let i = 0; i < 10; i++) {
    const d = dialogues[(i * 2) % dialogues.length];
    const turn = d.turns.find((t) => t.en.split(/\s+/).length >= 5 && t.en.split(/\s+/).length <= 12) ?? d.turns[1];
    const scrambled = scrambleWords(turn.en, moduleId * 13 + i + 7);
    items.push({
      number: num++,
      type: 'Remise en ordre',
      instruction: 'Remettez les mots dans le bon ordre pour reconstituer une réplique naturelle.',
      prompt: `Mots en désordre : ${scrambled}  —  Contexte (${d.title}) : « ${turn.fr} »`,
      answer: turn.en,
      explanationFr: `Ordre canonique anglais (sujet + verbe + complément / auxiliaire en question) : « ${turn.en} ». Cette réplique apparaît dans la scène « ${d.title} » (registre : ${d.register}).`,
    });
  }

  return items;
}

export function buildFullModule(bp: ModuleBlueprint): FullModuleContent {
  if (bp.vocabTuples.length !== 150) {
    throw new Error(`Module ${bp.meta.id} must have 150 vocab entries, got ${bp.vocabTuples.length}`);
  }
  if (bp.grammarSeeds.length !== 20) {
    throw new Error(`Module ${bp.meta.id} must have 20 grammar pages, got ${bp.grammarSeeds.length}`);
  }
  if (bp.dialogueSeeds.length !== 20) {
    throw new Error(`Module ${bp.meta.id} must have 20 dialogues, got ${bp.dialogueSeeds.length}`);
  }

  const vocab: VocabEntry[] = bp.vocabTuples.map((t, idx) => ({
    index: idx + 1,
    subThemeIndex: t[0],
    term: t[1],
    partOfSpeech: t[2],
    ipaRp: t[3],
    ipaUs: t[4],
    stress: t[5],
    french: t[6],
    exampleEn: t[7],
    exampleFr: t[8],
    pitfallNote: t[9],
  }));

  const grammarPages: GrammarPage[] = bp.grammarSeeds.map((g, idx) => ({
    pageOffset: idx + 1,
    ...g,
  }));

  const dialogues: DialoguePage[] = bp.dialogueSeeds.map((d, idx) => {
    if (d.turns.length < 8) {
      throw new Error(`Module ${bp.meta.id} dialogue ${idx + 1} has fewer than 8 turns (${d.turns.length})`);
    }
    const turns: DialogueTurn[] = d.turns.map(([speaker, en, fr]) => ({ speaker, en, fr }));
    const keyExpressions = d.keyExpressions.map(([en, ipaRp, ipaUs, fr, note]) => ({
      en,
      ipaRp,
      ipaUs: ipaUs || undefined,
      fr,
      note,
    })) as [DialogueKeyExpression, DialogueKeyExpression, DialogueKeyExpression, DialogueKeyExpression];
    return {
      sceneNumber: idx + 1,
      title: d.title,
      setting: d.setting,
      register: d.register,
      participants: d.participants,
      turns,
      keyExpressions,
    };
  });

  const exercises = bp.customExercises ?? buildExercisesFromModule(vocab, grammarPages, dialogues, bp.meta.id);

  const studyPlan = [
    { day: 'Jours 1–2', focus: 'Prise en main, objectifs, phonétique API (RP & US) et sous-thèmes 1 à 2', pages: 'Pages 1–15', duration: '35 min / jour' },
    { day: 'Jours 3–4', focus: 'Vocabulaire actif et expressions clés des sous-thèmes 3 à 6 (répétition à voix haute)', pages: 'Pages 16–35', duration: '40 min / jour' },
    { day: 'Jours 5–6', focus: 'Grammaire pratique, nuances de registre, prépositions et pièges francophones', pages: 'Pages 36–55', duration: '35 min / jour' },
    { day: 'Jours 7–8', focus: 'Lecture jouée des 20 dialogues bilingues (jeu de rôle + prononciation des 80 expressions)', pages: 'Pages 56–75', duration: '30 min / jour' },
    { day: 'Jours 9–10', focus: 'Résolution des 60 exercices progressifs puis auto-correction détaillée avec le corrigé', pages: 'Pages 76–100', duration: '45 min / jour' },
  ];

  return {
    meta: bp.meta,
    objectives: bp.objectives,
    studyPlan,
    phoneticSpotlights: bp.phoneticSpotlights,
    vocab,
    grammarPages,
    dialogues,
    exercises,
  };
}
