import {
  Check,
  ChevronDown,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  Search,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type {
  CatalogItemWithStatus,
  CatalogResponse,
} from './lib/apiTypes';
import { formatBytesFr, padModuleId } from './lib/format';
import {
  downloadVerifiedSinglePdf,
  downloadVerifiedZipRange,
  type ZipDownloadProgress,
} from './lib/zipDownloader';

const PAGE_SIZE = 20;
const STORAGE_KEY = 'owlyx_downloaded_parts_6_7_v1';
const FOLDER_NAME = 'anglais owlyx anglais ai';

interface ZipVolumeSpec {
  part: 6 | 7;
  title: string;
  from: number;
  to: number;
  count: number;
  levelLabel: string;
  approxLabel: string;
  fileName: string;
}

const ZIP_VOLUMES: ZipVolumeSpec[] = [
  {
    part: 6,
    title: 'Partie 6 : modules 501 à 600',
    from: 501,
    to: 600,
    count: 100,
    levelLabel: 'Niveau C1',
    approxLabel: '~136 Mo',
    fileName: 'anglais_owlyx_Partie_6_PDF_501-600.zip',
  },
  {
    part: 7,
    title: 'Partie 7 : modules 601 à 700',
    from: 601,
    to: 700,
    count: 100,
    levelLabel: 'Niveau C1–C2',
    approxLabel: '~136 Mo',
    fileName: 'anglais_owlyx_Partie_7_PDF_601-700.zip',
  },
];

function readSavedParts(): number[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((n): n is number => n === 6 || n === 7)
      : [];
  } catch {
    return [];
  }
}

function FolderArtwork() {
  return (
    <svg
      viewBox="0 0 88 72"
      fill="none"
      aria-hidden="true"
      className="h-16 w-20 shrink-0 sm:h-20 sm:w-24"
    >
      <path
        d="M6 14C6 9.58172 9.58172 6 14 6H31.1716C33.2933 6 35.3281 6.84285 36.8284 8.34315L41.6569 13.1716C42.407 13.9217 43.4244 14.3431 44.4853 14.3431H74C78.4183 14.3431 82 17.9249 82 22.3431V58C82 62.4183 78.4183 66 74 66H14C9.58172 66 6 62.4183 6 58V14Z"
        fill="#1D4ED8"
      />
      <rect x="14" y="16" width="60" height="36" rx="4" fill="#EFF6FF" />
      <rect x="18" y="12" width="52" height="34" rx="4" fill="#FFFFFF" stroke="#BFDBFE" strokeWidth="1.2" />
      <line x1="25" y1="20" x2="55" y2="20" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      <line x1="25" y1="26" x2="47" y2="26" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M4 27C4 23.6863 6.68629 21 10 21H78C81.3137 21 84 23.6863 84 27L81.4 58.6C81.08 62.78 77.59 66 73.4 66H14.6C10.41 66 6.92 62.78 6.6 58.6L4 27Z"
        fill="#2563EB"
      />
      <path
        d="M5 27.5C5 24.4624 7.46243 22 10.5 22H77.5C80.5376 22 83 24.4624 83 27.5"
        stroke="#60A5FA"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <text
        x="44"
        y="48"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="11"
        fontWeight="700"
        fontFamily="IBM Plex Mono, monospace"
        letterSpacing="0.04em"
      >
        200 PDF
      </text>
    </svg>
  );
}

export default function App() {
  const [catalog, setCatalog] = useState<CatalogItemWithStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [downloadedParts, setDownloadedParts] = useState<number[]>(() => readSavedParts());
  const [activePart, setActivePart] = useState<number | null>(null);
  const [zipProgress, setZipProgress] = useState<ZipDownloadProgress | null>(null);
  const [completedNotice, setCompletedNotice] = useState<string | null>(null);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadingPdfId, setDownloadingPdfId] = useState<number | null>(null);

  const [folderOpen, setFolderOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const abortRef = useRef<AbortController | null>(null);

  const loadData = useCallback(async () => {
    try {
      const catRes = await fetch('/api/catalog', { credentials: 'include' });
      if (!catRes.ok) {
        throw new Error('Impossible de charger les dossiers des Parties 6 et 7.');
      }
      const catJson = (await catRes.json()) as CatalogResponse;
      setCatalog(catJson.items);
      setError(null);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Erreur de chargement.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
    return () => {
      abortRef.current?.abort();
    };
  }, [loadData]);

  const markPartDownloaded = useCallback((part: number) => {
    setDownloadedParts((prev) => {
      const next = prev.includes(part) ? prev : [...prev, part].sort((a, b) => a - b);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      return next;
    });
  }, []);

  const retainedFiles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((item) => {
      if (item.id < 501 || item.id > 700 || !item.isProduced) return false;
      if (!q) return true;
      const num = padModuleId(item.id);
      return (
        num.includes(q) ||
        `owlyx_ai_${num}.pdf`.includes(q) ||
        item.titleFr.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.cefrLevel.toLowerCase().includes(q)
      );
    });
  }, [catalog, query]);

  const totalPages = Math.max(1, Math.ceil(retainedFiles.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visibleFiles = retainedFiles.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const nextPendingVolume =
    ZIP_VOLUMES.find((v) => !downloadedParts.includes(v.part)) ?? ZIP_VOLUMES[0];
  const allPartsDone = downloadedParts.length === ZIP_VOLUMES.length;

  const handleDownloadVolume = async (vol: {
    key: string;
    part: 6 | 7;
    title: string;
    from: number;
    to: number;
    count: number;
    fileName: string;
    markComplete?: boolean;
  }) => {
    if (activePart !== null) return;
    const controller = new AbortController();
    abortRef.current = controller;
    setActivePart(vol.part);
    setDownloadError(null);
    setCompletedNotice(null);
    setZipProgress({
      completedFiles: 0,
      totalFiles: vol.count,
      downloadedBytes: 0,
      speedBytesPerSec: 0,
      percent: 1,
      label: `Connexion au serveur (${vol.title})…`,
    });

    try {
      const result = await downloadVerifiedZipRange({
        fromId: vol.from,
        toId: vol.to,
        includeIndexJson: false,
        fileName: vol.fileName,
        chunkSize: 2,
        concurrency: 4,
        signal: controller.signal,
        onProgress: (p) =>
          setZipProgress({
            ...p,
            label: `Partie ${vol.part} · ${p.label}`,
          }),
      });
      if (vol.markComplete !== false) {
        markPartDownloaded(vol.part);
      }
      setCompletedNotice(
        `${vol.title} enregistrée (${vol.fileName} · ${result.totalEntries} PDF · ${formatBytesFr(result.totalBytes)}).`
      );
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setDownloadError('Téléchargement annulé.');
      } else {
        setDownloadError(
          err instanceof Error
            ? err.message
            : 'Erreur lors de la création de l’archive ZIP.'
        );
      }
    } finally {
      abortRef.current = null;
      setActivePart(null);
      setZipProgress(null);
    }
  };

  const handleCancelDownload = () => {
    abortRef.current?.abort();
  };

  const handleDownloadSinglePdf = async (id: number, fileName: string) => {
    if (downloadingPdfId !== null) return;
    setDownloadingPdfId(id);
    setDownloadError(null);
    try {
      await downloadVerifiedSinglePdf(id, fileName);
    } catch (err: unknown) {
      setDownloadError(
        err instanceof Error ? err.message : `Impossible de télécharger ${fileName}.`
      );
    } finally {
      setDownloadingPdfId(null);
    }
  };

  const isBusy = activePart !== null;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Minimal clean top bar */}
      <header className="h-16 border-b border-slate-200 bg-white">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          <span className="text-base font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0">
            Owlyx AI
          </span>
          <span className="font-mono-tabular text-xs text-slate-500 truncate">
            {downloadedParts.length} / 2 dossiers téléchargés
          </span>
        </div>
      </header>

      {/* Main centered workspace with strictly Parts 6 & 7 */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-14">
        {error && (
          <div
            role="alert"
            className="mb-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          >
            {error}
          </div>
        )}

        {loading ? (
          <div className="rounded-xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
            Préparation des dossiers…
          </div>
        ) : (
          <section
            aria-label="Dossiers ZIP Parties 6 et 7"
            className="rounded-xl border border-slate-200 bg-white"
          >
            {/* Primary Folder Showcase + Guided Next-Volume CTA */}
            <div className="p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-7 sm:gap-8">
              <div className="flex items-start sm:items-center gap-4 sm:gap-6 min-w-0">
                <FolderArtwork />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500 mb-1.5">
                    2 dossiers conservés · téléchargement accéléré (4 flux parallèles)
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance break-words">
                    {FOLDER_NAME}
                  </h1>
                  <p className="mt-2 text-sm text-slate-600 tabular-nums">
                    <span>200 fichiers PDF (modules 501 à 700)</span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span>100 pages / PDF</span>
                    <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
                    <span className="font-mono-tabular font-medium text-slate-800">~275 Mo</span>
                  </p>
                </div>
              </div>

              <div className="shrink-0 flex flex-col items-stretch lg:items-end gap-2">
                <button
                  type="button"
                  disabled={isBusy}
                  onClick={() =>
                    void handleDownloadVolume({
                      key: `p${nextPendingVolume.part}`,
                      part: nextPendingVolume.part,
                      title: nextPendingVolume.title,
                      from: nextPendingVolume.from,
                      to: nextPendingVolume.to,
                      count: nextPendingVolume.count,
                      fileName: nextPendingVolume.fileName,
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-5 sm:px-6 py-3.5 text-sm sm:text-base font-semibold text-white hover:bg-blue-800 disabled:bg-blue-500 disabled:cursor-wait focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isBusy ? (
                    <Loader2 className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 animate-spin" />
                  ) : (
                    <Download className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                  )}
                  <span>
                    {isBusy
                      ? `Partie ${activePart}… ${zipProgress?.percent ?? 0} %`
                      : allPartsDone
                        ? 'Re-télécharger Partie 6 (501–600)'
                        : `Télécharger Partie ${nextPendingVolume.part} (${nextPendingVolume.from}–${nextPendingVolume.to})`}
                  </span>
                </button>
                <span className="font-mono-tabular text-xs text-slate-500 text-center lg:text-right">
                  {nextPendingVolume.count} PDF · {nextPendingVolume.approxLabel} · téléchargement rapide mobile
                </span>
              </div>
            </div>

            {/* Live parallel streaming progress bar with MB/s speed */}
            {zipProgress && (
              <div
                role="status"
                aria-live="polite"
                className="mx-6 sm:mx-10 mb-6 sm:mb-8 rounded-lg border border-blue-200 bg-blue-50/70 px-4 py-4"
              >
                <div className="flex items-center justify-between gap-4 text-sm">
                  <div className="min-w-0">
                    <p className="font-medium text-slate-900">{zipProgress.label}</p>
                    <p className="mt-0.5 text-xs text-slate-600 font-mono-tabular">
                      {formatBytesFr(zipProgress.downloadedBytes)} transférés · {zipProgress.percent} %
                      {zipProgress.speedBytesPerSec > 0 && (
                        <span> · {formatBytesFr(zipProgress.speedBytesPerSec)}/s</span>
                      )}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleCancelDownload}
                    className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
                  >
                    <X className="h-3.5 w-3.5" />
                    <span>Annuler</span>
                  </button>
                </div>
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-blue-100">
                  <div
                    className="h-full bg-blue-700 transition-[width] duration-150"
                    style={{ width: `${Math.max(2, zipProgress.percent)}%` }}
                  />
                </div>
              </div>
            )}

            {completedNotice && (
              <div
                role="status"
                className="mx-6 sm:mx-10 mb-6 sm:mb-8 flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900"
              >
                <Check className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>{completedNotice}</span>
              </div>
            )}

            {downloadError && (
              <div
                role="alert"
                className="mx-6 sm:mx-10 mb-6 sm:mb-8 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {downloadError}
              </div>
            )}

            {/* Strictly the 2 Kept Folders: Partie 6 (501–600) & Partie 7 (601–700) */}
            <div className="border-t border-slate-200 px-6 sm:px-10 py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {ZIP_VOLUMES.map((vol) => {
                  const isDone = downloadedParts.includes(vol.part);
                  const isCurrent = activePart === vol.part;
                  const mid = vol.from + 49;
                  return (
                    <div
                      key={vol.part}
                      className={`rounded-lg border px-5 py-4 transition-colors ${
                        isCurrent
                          ? 'border-blue-600 bg-blue-50/70'
                          : isDone
                            ? 'border-emerald-200 bg-emerald-50/40'
                            : 'border-slate-200 bg-white'
                      }`}
                    >
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() =>
                          void handleDownloadVolume({
                            key: `p${vol.part}`,
                            part: vol.part,
                            title: vol.title,
                            from: vol.from,
                            to: vol.to,
                            count: vol.count,
                            fileName: vol.fileName,
                          })
                        }
                        className="w-full text-left cursor-pointer disabled:cursor-wait"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-slate-900">
                            {vol.title}
                          </span>
                          {isCurrent ? (
                            <Loader2 className="h-4 w-4 text-blue-700 animate-spin shrink-0" />
                          ) : isDone ? (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700">
                              <Check className="h-3.5 w-3.5" />
                              <span>Reçu</span>
                            </span>
                          ) : (
                            <Download className="h-4 w-4 text-blue-700 shrink-0" />
                          )}
                        </div>
                        <p className="mt-1.5 font-mono-tabular text-xs text-slate-600">
                          Owlyx_AI_{padModuleId(vol.from)}.pdf → Owlyx_AI_{padModuleId(vol.to)}.pdf
                        </p>
                        <p className="mt-1 text-xs text-slate-500 font-mono-tabular">
                          {vol.count} PDF · {vol.levelLabel} · {vol.approxLabel}
                        </p>
                      </button>

                      {/* Optional ultra-light 50-PDF mobile split (~69 Mo each) */}
                      <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                        <span className="text-slate-500">Mode rapide mobile :</span>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handleDownloadVolume({
                              key: `p${vol.part}a`,
                              part: vol.part,
                              title: `Partie ${vol.part}A (${vol.from}–${mid})`,
                              from: vol.from,
                              to: mid,
                              count: 50,
                              fileName: `anglais_owlyx_Partie_${vol.part}A_PDF_${vol.from}-${mid}.zip`,
                              markComplete: false,
                            })
                          }
                          className="font-mono-tabular font-medium text-blue-700 hover:underline disabled:opacity-40 cursor-pointer"
                        >
                          {vol.from}–{mid} (~69 Mo)
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() =>
                            void handleDownloadVolume({
                              key: `p${vol.part}b`,
                              part: vol.part,
                              title: `Partie ${vol.part}B (${mid + 1}–${vol.to})`,
                              from: mid + 1,
                              to: vol.to,
                              count: 50,
                              fileName: `anglais_owlyx_Partie_${vol.part}B_PDF_${mid + 1}-${vol.to}.zip`,
                              markComplete: false,
                            })
                          }
                          className="font-mono-tabular font-medium text-blue-700 hover:underline disabled:opacity-40 cursor-pointer"
                        >
                          {mid + 1}–{vol.to} (~69 Mo)
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Collapsible folder content inspector (strictly modules 501–700) */}
            <div className="border-t border-slate-200">
              <button
                type="button"
                aria-expanded={folderOpen}
                onClick={() => setFolderOpen((prev) => !prev)}
                className="w-full px-6 sm:px-10 py-4 flex items-center justify-between text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2">
                  {folderOpen ? (
                    <ChevronDown className="h-4 w-4 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-slate-500 shrink-0" />
                  )}
                  <span>
                    {folderOpen
                      ? 'Masquer les 200 fichiers (modules 501 à 700)'
                      : 'Ouvrir le dossier pour voir les 200 PDF (501 à 700)'}
                  </span>
                </span>
                <span className="font-mono-tabular text-xs text-slate-500">
                  200 PDF conservés
                </span>
              </button>

              {folderOpen && (
                <div className="border-t border-slate-200 px-6 sm:px-10 py-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
                    <div className="relative flex-1 max-w-md">
                      <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="search"
                        value={query}
                        onChange={(e) => {
                          setQuery(e.target.value);
                          setPage(1);
                        }}
                        placeholder="Filtrer par n° (501 à 700), niveau ou thème…"
                        aria-label="Filtrer les fichiers PDF des modules 501 à 700"
                        className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <p className="text-xs text-slate-500 font-mono-tabular">
                      {retainedFiles.length} fichier{retainedFiles.length > 1 ? 's' : ''} trouvé
                      {retainedFiles.length > 1 ? 's' : ''}
                    </p>
                  </div>

                  {visibleFiles.length === 0 ? (
                    <p className="py-8 text-center text-sm text-slate-500">
                      Aucun fichier PDF ne correspond à cette recherche.
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-100 border-t border-b border-slate-200">
                      {visibleFiles.map((item) => {
                        const fileName = `Owlyx_AI_${padModuleId(item.id)}.pdf`;
                        const bytes = item.verification?.fileSizeBytes ?? 0;
                        const isItemDownloading = downloadingPdfId === item.id;
                        return (
                          <li
                            key={item.id}
                            className="py-3 flex items-center justify-between gap-4 text-sm hover:bg-slate-50/70 transition-colors"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <FileText className="h-4 w-4 text-blue-700 shrink-0" />
                              <div className="min-w-0">
                                <p className="font-mono-tabular font-medium text-slate-900 truncate">
                                  {fileName}
                                </p>
                                <p className="text-xs text-slate-500 truncate">
                                  {item.titleFr} · {item.cefrLevel} · 100 p.
                                </p>
                              </div>
                            </div>

                            <div className="flex items-center gap-4 shrink-0">
                              {bytes > 0 && (
                                <span className="hidden sm:inline font-mono-tabular text-xs text-slate-500">
                                  {formatBytesFr(bytes)}
                                </span>
                              )}
                              <button
                                type="button"
                                disabled={downloadingPdfId !== null}
                                onClick={() => void handleDownloadSinglePdf(item.id, fileName)}
                                className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50 transition-colors whitespace-nowrap cursor-pointer"
                              >
                                {isItemDownloading ? (
                                  <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                                ) : (
                                  <Download className="h-3.5 w-3.5 shrink-0" />
                                )}
                                <span>PDF</span>
                              </button>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {totalPages > 1 && (
                    <div className="mt-5 flex items-center justify-between text-xs text-slate-600">
                      <span className="font-mono-tabular">
                        Page {safePage} / {totalPages}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={safePage <= 1}
                          onClick={() => setPage((p) => Math.max(1, p - 1))}
                          className="rounded-md border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          Précédent
                        </button>
                        <button
                          type="button"
                          disabled={safePage >= totalPages}
                          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                          className="rounded-md border border-slate-200 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                        >
                          Suivant
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
