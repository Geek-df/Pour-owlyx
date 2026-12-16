import type { BatchModuleSpec } from './composer';
import { DOMAIN_01_SPECS } from './domain01';
import { DOMAIN_02_SPECS } from './domain02';
import { DOMAIN_03_SPECS } from './domain03';
import { DOMAIN_04_SPECS } from './domain04';
import { DOMAIN_05_SPECS } from './domain05';
import { DOMAIN_06_SPECS } from './domain06';

export const BATCH3_SPECS: BatchModuleSpec[] = [
  ...DOMAIN_01_SPECS,
  ...DOMAIN_02_SPECS,
  ...DOMAIN_03_SPECS,
  ...DOMAIN_04_SPECS,
  ...DOMAIN_05_SPECS,
  ...DOMAIN_06_SPECS,
].sort((a, b) => a.id - b.id);

export const BATCH3_SPEC_MAP: Map<number, BatchModuleSpec> = new Map(
  BATCH3_SPECS.map((spec) => [spec.id, spec]),
);
