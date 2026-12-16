export type CefrBand = 'A1–A2' | 'B1–B2' | 'B2–C1' | 'C1–C2';

export type CefrLevel = 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2';

export interface ThemeCatalogEntry {
  id: number;
  code: string; // e.g. "Owlyx_AI_001"
  fileName: string; // e.g. "Owlyx_AI_001.pdf"
  cefrBand: CefrBand;
  cefrLevel: CefrLevel;
  domain: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  subThemes: [string, string, string, string, string, string];
  hasCuratedData: boolean;
}

export interface VocabEntry {
  index: number; // 1..150
  subThemeIndex: number; // 0..5
  term: string;
  partOfSpeech: string; // n., v., adj., expr., phr. v., adv.
  ipaRp: string;
  ipaUs: string; // empty string if identical to RP, otherwise US variant
  stress: string; // e.g. "ap-POINT-ment (syll. 2)"
  french: string;
  exampleEn: string;
  exampleFr: string;
  pitfallNote: string;
}

export interface GrammarContrastRow {
  frenchCalque: string;
  naturalEnglish: string;
  registerNote: string;
}

export interface GrammarPage {
  pageOffset: number; // 1..20 (maps to PDF pages 36..55)
  category:
    | 'Grammaire pratique'
    | 'Tournures naturelles'
    | 'Nuances de registre'
    | 'Prépositions'
    | 'Connecteurs logiques'
    | 'Modaux'
    | 'Faux amis';
  title: string;
  ruleSummary: string;
  explanationFr: string;
  contrasts: GrammarContrastRow[];
  examples: Array<{
    en: string;
    fr: string;
    highlight: string;
  }>;
  frenchPitfall: string;
  keyTakeaway: string;
}

export interface DialogueTurn {
  speaker: string;
  en: string;
  fr: string;
}

export interface DialogueKeyExpression {
  en: string;
  ipaRp: string;
  ipaUs?: string;
  fr: string;
  note: string;
}

export interface DialoguePage {
  sceneNumber: number; // 1..20 (maps to PDF pages 56..75)
  title: string;
  setting: string;
  register: 'Informel' | 'Courant' | 'Poli / Standard' | 'Formel';
  participants: string;
  turns: DialogueTurn[]; // >= 8 turns
  keyExpressions: [
    DialogueKeyExpression,
    DialogueKeyExpression,
    DialogueKeyExpression,
    DialogueKeyExpression,
  ];
}

export type ExerciseType =
  | 'QCM'
  | 'Phrase à trous'
  | 'Reformulation'
  | 'Nuance & expression'
  | 'Remise en ordre'
  | 'Piège francophone';

export interface ExerciseItem {
  number: number; // 1..60
  type: ExerciseType;
  instruction: string;
  prompt: string;
  options?: string[];
  answer: string;
  explanationFr: string;
}

export interface PhoneticSpotlight {
  word: string;
  ipaRp: string;
  ipaUs?: string;
  focusSound: string;
  tipFr: string;
}

export interface FullModuleContent {
  meta: ThemeCatalogEntry;
  objectives: string[];
  studyPlan: Array<{
    day: string;
    focus: string;
    pages: string;
    duration: string;
  }>;
  phoneticSpotlights: PhoneticSpotlight[];
  vocab: VocabEntry[]; // 150 entries (30 pages x 5)
  grammarPages: GrammarPage[]; // 20 pages
  dialogues: DialoguePage[]; // 20 scenes
  exercises: ExerciseItem[]; // 60 items (15 pages x 4 exercises, 10 pages x 6 answers)
}

export interface PdfVerificationResult {
  id: number;
  fileName: string;
  filePath: string;
  exists: boolean;
  fileSizeBytes: number;
  pageCount: number;
  exact100Pages: boolean;
  vocabIpaCount: number;
  hasMin100Vocab: boolean;
  dialogueCount: number;
  minDialogueTurnsOk: boolean;
  exercisesCount: number;
  answersCount: number;
  exercisesAligned: boolean;
  placeholdersFound: string[];
  forbiddenTechTermsFound: string[];
  duplicateIssues: string[];
  allFootersPresent: boolean;
  passed: boolean;
  verifiedAt: string;
}

export interface IndexThemeRecord {
  numero: number;
  code: string;
  fichier: string;
  niveau: CefrLevel;
  palier: CefrBand;
  domaine: string;
  titre: string;
  titre_en: string;
  resume: string;
  mots_cles: string[];
  pages: number;
  verifie: boolean;
  date_production: string;
}

export interface ProgressionState {
  collection: string;
  dossier_sortie: string;
  archive_zip: string;
  total_objectif: number;
  pdfs_termines: number[];
  nombre_termines: number;
  prochain_numero: number;
  etape_courante: number;
  derniere_mise_a_jour: string;
  taille_archive_octets: number;
  verifications: Record<string, PdfVerificationResult>;
}
