import type { BatchModuleSpec } from '../batch3/composer';
import { BATCH4_D01A } from './d01a';
import { BATCH4_D01B } from './d01b';
import { BATCH4_D02A } from './d02a';
import { BATCH4_D02B } from './d02b';
import { BATCH4_D03A } from './d03a';
import { BATCH4_D03B } from './d03b';
import { BATCH4_D04A } from './d04a';
import { BATCH4_D04B } from './d04b';
import { BATCH4_D05A } from './d05a';
import { BATCH4_D05B } from './d05b';
import { BATCH4_D06A } from './d06a';
import { BATCH4_D06B } from './d06b';

export const BATCH4_SPECS: BatchModuleSpec[] = [
  ...BATCH4_D01A,
  ...BATCH4_D01B,
  ...BATCH4_D02A,
  ...BATCH4_D02B,
  ...BATCH4_D03A,
  ...BATCH4_D03B,
  ...BATCH4_D04A,
  ...BATCH4_D04B,
  ...BATCH4_D05A,
  ...BATCH4_D05B,
  ...BATCH4_D06A,
  ...BATCH4_D06B,
].sort((a, b) => a.id - b.id);

export const BATCH4_SPEC_MAP = new Map<number, BatchModuleSpec>(
  BATCH4_SPECS.map((spec) => [spec.id, spec])
);
