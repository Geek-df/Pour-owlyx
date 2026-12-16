import type { BatchModuleSpec } from '../batch3/composer';
import { BATCH5_A2_1 } from './a2_1';
import { BATCH5_A2_2 } from './a2_2';
import { BATCH5_A2_3 } from './a2_3';
import { BATCH5_A2_4 } from './a2_4';
import { BATCH5_B1_WORK } from './b1_d1_modules';
import { BATCH5_B1_HOME } from './b1_d2_modules';
import { BATCH5_B1_TRAVEL } from './b1_d3_modules';
import { BATCH5_B1_CULTURE } from './b1_d4_modules';
import { BATCH5_B1_SOCIETY } from './b1_d5_modules';
import { BATCH5_B2_WORK } from './b2_d1_work';
import { BATCH5_B2_HOME } from './b2_d2_home';
import { BATCH5_B2_TRAVEL } from './b2_d3_travel';
import { BATCH5_B2_CULTURE } from './b2_d4_culture';
import { BATCH5_B2_SOCIETY } from './b2_d5_society';

export const BATCH5_SPECS: BatchModuleSpec[] = [
  ...BATCH5_A2_1,
  ...BATCH5_A2_2,
  ...BATCH5_A2_3,
  ...BATCH5_A2_4,
  ...BATCH5_B1_WORK,
  ...BATCH5_B1_HOME,
  ...BATCH5_B1_TRAVEL,
  ...BATCH5_B1_CULTURE,
  ...BATCH5_B1_SOCIETY,
  ...BATCH5_B2_WORK,
  ...BATCH5_B2_HOME,
  ...BATCH5_B2_TRAVEL,
  ...BATCH5_B2_CULTURE,
  ...BATCH5_B2_SOCIETY,
].sort((a, b) => a.id - b.id);

export const BATCH5_SPEC_MAP: Map<number, BatchModuleSpec> = new Map(
  BATCH5_SPECS.map((s) => [s.id, s])
);
