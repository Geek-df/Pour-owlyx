import type { BatchModuleSpec } from '../batch3/composer';
import { BATCH7_C1_END_B2C1 } from './c1_end_b2c1';
import { BATCH7_C2_ARTS } from './c2_d12_arts';
import { BATCH7_C2_ETHICS } from './c2_d11_ethics';
import { BATCH7_C2_LEADERSHIP } from './c2_d13_leadership';
import { BATCH7_C2_RHETORIC } from './c2_d10_rhetoric';

export const BATCH7_SPECS: BatchModuleSpec[] = [
  ...BATCH7_C1_END_B2C1,
  ...BATCH7_C2_RHETORIC,
  ...BATCH7_C2_ETHICS,
  ...BATCH7_C2_ARTS,
  ...BATCH7_C2_LEADERSHIP,
].sort((a, b) => a.id - b.id);

export const BATCH7_SPEC_MAP: Map<number, BatchModuleSpec> = new Map(
  BATCH7_SPECS.map((spec) => [spec.id, spec])
);
