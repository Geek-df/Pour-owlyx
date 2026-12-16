import { composeBatchModule } from '../batch3/composer';
import { BATCH3_SPEC_MAP } from '../batch3/specs';
import { BATCH4_SPEC_MAP } from '../batch4/specs';
import { composeB1BatchModule } from '../batch5/b1Composer';
import { composeB2BatchModule } from '../batch5/b2Composer';
import { BATCH5_SPEC_MAP } from '../batch5/specs';
import { composeC1BatchModule } from '../batch6/c1Composer';
import { BATCH6_SPEC_MAP } from '../batch6/specs';
import { composeC2BatchModule } from '../batch7/c2Composer';
import { BATCH7_SPEC_MAP } from '../batch7/specs';
import { getCatalogEntry } from '../catalog800';
import type { FullModuleContent } from '../types';
import { MODULE_001 } from './module001';
import { MODULE_002 } from './module002';
import { MODULE_003 } from './module003';
import { MODULE_004 } from './module004';
import { MODULE_005 } from './module005';
import { MODULE_006 } from './module006';
import { MODULE_007 } from './module007';
import { MODULE_008 } from './module008';
import { MODULE_009 } from './module009';
import { MODULE_010 } from './module010';

const STATIC_MODULES: Record<number, FullModuleContent> = {
  1: MODULE_001,
  2: MODULE_002,
  3: MODULE_003,
  4: MODULE_004,
  5: MODULE_005,
  6: MODULE_006,
  7: MODULE_007,
  8: MODULE_008,
  9: MODULE_009,
  10: MODULE_010,
};

const MAX_COMPOSED_CACHE = 16;
const COMPOSED_CACHE = new Map<number, FullModuleContent>();

export const CURATED_MODULE_IDS: number[] = Array.from(
  new Set([
    ...Object.keys(STATIC_MODULES).map((k) => Number(k)),
    ...Array.from(BATCH3_SPEC_MAP.keys()),
    ...Array.from(BATCH4_SPEC_MAP.keys()),
    ...Array.from(BATCH5_SPEC_MAP.keys()),
    ...Array.from(BATCH6_SPEC_MAP.keys()),
    ...Array.from(BATCH7_SPEC_MAP.keys()),
  ]),
).sort((a, b) => a - b);

export function getModuleContent(id: number): FullModuleContent | null {
  if (STATIC_MODULES[id]) {
    return STATIC_MODULES[id];
  }
  const cached = COMPOSED_CACHE.get(id);
  if (cached) {
    return cached;
  }
  const spec =
    BATCH3_SPEC_MAP.get(id) ??
    BATCH4_SPEC_MAP.get(id) ??
    BATCH5_SPEC_MAP.get(id) ??
    BATCH6_SPEC_MAP.get(id) ??
    BATCH7_SPEC_MAP.get(id);
  if (!spec) {
    return null;
  }
  const meta = getCatalogEntry(id);
  const composed =
    id >= 601
      ? composeC2BatchModule(spec, meta)
      : id >= 401
        ? composeC1BatchModule(spec, meta)
        : id >= 276
          ? composeB2BatchModule(spec, meta)
          : id >= 151
            ? composeB1BatchModule(spec, meta)
            : composeBatchModule(spec, meta);
  if (COMPOSED_CACHE.size >= MAX_COMPOSED_CACHE) {
    const oldestKey = COMPOSED_CACHE.keys().next().value;
    if (oldestKey !== undefined) {
      COMPOSED_CACHE.delete(oldestKey);
    }
  }
  COMPOSED_CACHE.set(id, composed);
  return composed;
}
