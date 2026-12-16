import type { BatchModuleSpec } from '../batch3/composer';
import type { VocabTuple } from '../modules/builder';

export type SpotTuple = [word: string, ipaRp: string, ipaUs: string, focusSound: string, tipFr: string];
export type UkUsTuple = [uk: string, ukIpa: string, us: string, usIpa: string, fr: string];
export type FalseFriendTuple = [calque: string, natural: string, note: string];

export interface CompactSpecInput {
  id: number;
  domain: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  subThemes: [string, string, string, string, string, string];
  place: [en: string, fr: string];
  role: [en: string, fr: string];
  action: [en: string, fr: string];
  topic: [en: string, fr: string];
  objectives: string[];
  spots: SpotTuple[];
  ukUs: [UkUsTuple, UkUsTuple, UkUsTuple];
  ff: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple];
  vocab: VocabTuple[];
}

export function mkSpec(input: CompactSpecInput): BatchModuleSpec {
  return {
    id: input.id,
    domain: input.domain,
    titleFr: input.titleFr,
    titleEn: input.titleEn,
    summaryFr: input.summaryFr,
    subThemes: input.subThemes,
    placeEn: input.place[0],
    placeFr: input.place[1],
    roleEn: input.role[0],
    roleFr: input.role[1],
    actionEn: input.action[0],
    actionFr: input.action[1],
    topicNounEn: input.topic[0],
    topicNounFr: input.topic[1],
    objectives: input.objectives,
    phoneticSpotlights: input.spots.map(([word, ipaRp, ipaUs, focusSound, tipFr]) => ({
      word,
      ipaRp,
      ...(ipaUs ? { ipaUs } : {}),
      focusSound,
      tipFr,
    })),
    ukUsPairs: input.ukUs,
    falseFriends: input.ff,
    coreVocab: input.vocab,
  };
}

export type RawVocab = [
  term: string,
  pos: string,
  ipaRp: string,
  ipaUs: string,
  stress: string,
  french: string,
  exampleEn: string,
  exampleFr: string,
  pitfallNote: string,
];

export function assembleVocab(
  packs: [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]
): VocabTuple[] {
  const out: VocabTuple[] = [];
  for (let subIdx = 0; subIdx < 6; subIdx++) {
    const pack = packs[subIdx];
    if (pack.length !== 5) {
      throw new Error(`Expected 5 vocab entries in sub-theme pack ${subIdx}, got ${pack.length}`);
    }
    for (const item of pack) {
      out.push([subIdx, ...item]);
    }
  }
  return out;
}
