import type { BatchModuleSpec } from '../batch3/composer';
import { BATCH6_B2_WORK } from './b2_end_d1_work';
import { BATCH6_B2_HOME } from './b2_end_d2_home';
import { BATCH6_B2_TRAVEL } from './b2_end_d3_travel';
import { BATCH6_B2_CULTURE } from './b2_end_d4_culture';
import { BATCH6_B2_SOCIETY } from './b2_end_d5_society';
import { BATCH6_C1_DEBATE } from './c1_d6_debate';
import { BATCH6_C1_DIPLOMACY } from './c1_d7_diplomacy';
import { BATCH6_C1_HUMOUR } from './c1_d8_humour';
import { BATCH6_C1_CULTURE } from './c1_d9_culture';

export const BATCH6_SPECS: BatchModuleSpec[] = [
  ...BATCH6_B2_WORK,
  ...BATCH6_B2_HOME,
  ...BATCH6_B2_TRAVEL,
  ...BATCH6_B2_CULTURE,
  ...BATCH6_B2_SOCIETY,
  ...BATCH6_C1_DEBATE,
  ...BATCH6_C1_DIPLOMACY,
  ...BATCH6_C1_HUMOUR,
  ...BATCH6_C1_CULTURE,
].sort((a, b) => a.id - b.id);

export const BATCH6_SPEC_MAP: Map<number, BatchModuleSpec> = new Map(
  BATCH6_SPECS.map((s) => [s.id, s])
);
