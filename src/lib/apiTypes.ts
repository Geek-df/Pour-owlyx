import type {
  FullModuleContent,
  IndexThemeRecord,
  PdfVerificationResult,
  ProgressionState,
  ThemeCatalogEntry,
} from '../curriculum/types';

export interface StudioStateResponse {
  outputFolderName: string;
  archiveZipName: string;
  archiveExists: boolean;
  archiveSizeBytes: number;
  curatedModuleIds: number[];
  progression: ProgressionState;
  indexThemes: IndexThemeRecord[];
  bandTotals: {
    'A1–A2': number;
    'B1–B2': number;
    'B2–C1': number;
    'C1–C2': number;
    total: number;
  };
}

export interface CatalogItemWithStatus extends ThemeCatalogEntry {
  isProduced: boolean;
  verification: PdfVerificationResult | null;
}

export interface CatalogResponse {
  total: number;
  items: CatalogItemWithStatus[];
}

export interface ModuleDetailResponse {
  content: FullModuleContent;
  verification: PdfVerificationResult | null;
}
