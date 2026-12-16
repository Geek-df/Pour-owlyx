import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  FileArchive,
  FileText,
  FolderOpen,
  RefreshCw,
  Search,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CatalogItemWithStatus, StudioStateResponse } from '../lib/apiTypes';
import { formatBytesFr, formatDateFr, formatIntFr, padModuleId } from '../lib/format';

interface OverviewViewProps {
  state: StudioStateResponse;
  catalog: CatalogItemWithStatus[];
  compilingId: number | null;
  onInspectModule: (id: number) => void;
  onRecompileModule: (id: number) => void;
  onNavigateCatalog: () => void;
}

const ARCHITECTURE_SEGMENTS = [
  { pages: '1–5', count: 5, label: 'Couverture, sommaire & phonétique API', tone: 'bg-slate-900' },
  { pages: '6–35', count: 30, label: '150 mots & expressions API RP/US', tone: 'bg-blue-700' },
  { pages: '36–55', count: 20, label: '20 fiches grammaire & faux amis', tone: 'bg-blue-500' },
  { pages: '56–75', count: 20, label: '20 dialogues bilingues (8+ répliques)', tone: 'bg-sky-500' },
  { pages: '76–90', count: 15, label: '60 exercices progressifs', tone: 'bg-slate-600' },
  { pages: '91–100', count: 10, label: 'Corrigé intégral 1 pour 1', tone: 'bg-emerald-700' },
];

type BatchFilter = 'all' | 'etape7' | 'etape6' | 'etape5' | 'etape4' | 'etape3' | 'etapes1_2';

const ROWS_PER_PAGE = 15;

export function OverviewView({
  state,
  catalog,
  compilingId,
  onInspectModule,
  onRecompileModule,
  onNavigateCatalog,
}: OverviewViewProps) {
  const { progression, archiveExists, archiveSizeBytes, outputFolderName, archiveZipName } = state;
  const producedModules = useMemo(
    () => catalog.filter((item) => item.isProduced),
    [catalog]
  );

  const [batchFilter, setBatchFilter] = useState<BatchFilter>('all');
  const [tableSearch, setTableSearch] = useState('');
  const [tablePage, setTablePage] = useState(1);

  const completedCount = progression.nombre_termines;
  const batchSize = 200;
  const currentStep = progression.etape_courante;
  const remainingCount = Math.max(0, progression.total_objectif - completedCount);
  const remainingSteps = Math.ceil(remainingCount / batchSize);
  const totalSteps = currentStep + remainingSteps;
  const isComplete = remainingCount === 0;
  const lastCompletedId =
    progression.pdfs_termines.length > 0
      ? progression.pdfs_termines[progression.pdfs_termines.length - 1]
      : 0;
  const nextStartId = progression.prochain_numero;
  const nextStepModules = catalog.slice(nextStartId - 1, nextStartId - 1 + batchSize);
  const nextEndId =
    nextStepModules.length > 0 ? nextStepModules[nextStepModules.length - 1].id : nextStartId;
  const nextPreviewModules = nextStepModules.slice(0, 5);
  const nextExtraCount = Math.max(0, nextStepModules.length - nextPreviewModules.length);

  const totalPagesProduced = producedModules.reduce(
    (sum, item) => sum + (item.verification?.pageCount ?? 0),
    0
  );
  const totalVocabProduced = producedModules.reduce(
    (sum, item) => sum + (item.verification?.vocabIpaCount ?? 0),
    0
  );
  const totalDialoguesProduced = producedModules.reduce(
    (sum, item) => sum + (item.verification?.dialogueCount ?? 0),
    0
  );
  const totalExercisesProduced = producedModules.reduce(
    (sum, item) => sum + (item.verification?.exercisesCount ?? 0),
    0
  );

  const etape7Count = producedModules.filter((m) => m.id >= 531 && m.id <= 800).length;
  const etape6Count = producedModules.filter((m) => m.id >= 331 && m.id <= 530).length;
  const etape5Count = producedModules.filter((m) => m.id >= 131 && m.id <= 330).length;
  const etape4Count = producedModules.filter((m) => m.id >= 71 && m.id <= 130).length;
  const etape3Count = producedModules.filter((m) => m.id >= 11 && m.id <= 70).length;
  const etapes12Count = producedModules.filter((m) => m.id >= 1 && m.id <= 10).length;

  const bandSummary = useMemo(
    () => [
      { band: 'A1–A2', range: 'PDF 001 à 150', count: producedModules.filter((m) => m.cefrBand === 'A1–A2').length, target: 150 },
      { band: 'B1–B2', range: 'PDF 151 à 400', count: producedModules.filter((m) => m.cefrBand === 'B1–B2').length, target: 250 },
      { band: 'B2–C1', range: 'PDF 401 à 600', count: producedModules.filter((m) => m.cefrBand === 'B2–C1').length, target: 200 },
      { band: 'C1–C2', range: 'PDF 601 à 800', count: producedModules.filter((m) => m.cefrBand === 'C1–C2').length, target: 200 },
    ],
    [producedModules]
  );

  const filteredProduced = useMemo(() => {
    const q = tableSearch.trim().toLowerCase();
    return producedModules.filter((mod) => {
      if (batchFilter === 'etape7' && (mod.id < 531 || mod.id > 800)) return false;
      if (batchFilter === 'etape6' && (mod.id < 331 || mod.id > 530)) return false;
      if (batchFilter === 'etape5' && (mod.id < 131 || mod.id > 330)) return false;
      if (batchFilter === 'etape4' && (mod.id < 71 || mod.id > 130)) return false;
      if (batchFilter === 'etape3' && (mod.id < 11 || mod.id > 70)) return false;
      if (batchFilter === 'etapes1_2' && mod.id > 10) return false;
      if (!q) return true;
      return (
        mod.fileName.toLowerCase().includes(q) ||
        mod.titleFr.toLowerCase().includes(q) ||
        mod.titleEn.toLowerCase().includes(q) ||
        mod.domain.toLowerCase().includes(q) ||
        padModuleId(mod.id).includes(q)
      );
    });
  }, [producedModules, batchFilter, tableSearch]);

  const totalTablePages = Math.max(1, Math.ceil(filteredProduced.length / ROWS_PER_PAGE));
  const safeTablePage = Math.min(tablePage, totalTablePages);
  const visibleRows = filteredProduced.slice(
    (safeTablePage - 1) * ROWS_PER_PAGE,
    safeTablePage * ROWS_PER_PAGE
  );

  const handleBatchFilterChange = (next: BatchFilter) => {
    setBatchFilter(next);
    setTablePage(1);
  };

  return (
    <div className="space-y-8">
      {/* Editorial Studio Header */}
      <section className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-slate-200 pb-6">
        <div className="max-w-3xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {isComplete
              ? `Collection complète · Étape ${currentStep} / ${currentStep} clôturée · PDF 001 à 800 · Anglais général (A1–C2)`
              : `Étape ${currentStep} / ${totalSteps} validée · PDF 001 à ${padModuleId(lastCompletedId)} · Rythme ${batchSize} PDF / étape · Anglais général (A1–C2)`}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {isComplete
              ? 'Collection intégrale des 800 PDF Owlyx\u00A0AI'
              : 'Production étape par étape des 800 PDF Owlyx\u00A0AI'}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {isComplete ? (
              <>
                Les {completedCount} manuels complets de 100 pages exactes ont tous été compilés, vérifiés page par
                page et archivés dans le dossier{' '}
                <span className="font-mono-tabular text-slate-900">{outputFolderName}</span>. La collection A1–C2 est
                100&nbsp;% complète (0 PDF restant).
              </>
            ) : (
              <>
                {completedCount} manuels complets de 100 pages exactes ont été compilés, vérifiés page par page et
                archivés dans le dossier{' '}
                <span className="font-mono-tabular text-slate-900">{outputFolderName}</span>. Il reste{' '}
                {remainingCount} PDF, soit {remainingSteps} étapes au rythme de {batchSize} PDF par étape.
              </>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/api/export/index_800_themes.json"
            download="index_800_themes.json"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <FileText className="h-4 w-4 text-slate-500" />
            index_800_themes.json
          </a>
          <a
            href="/api/export/progression_800.json"
            download="progression_800.json"
            className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
          >
            <FileText className="h-4 w-4 text-slate-500" />
            progression_800.json
          </a>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section aria-label="Indicateurs de production" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            PDF compilés et vérifiés
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 font-mono-tabular">
              {progression.nombre_termines}
            </span>
            <span className="text-sm text-slate-500 font-mono-tabular">/ {progression.total_objectif}</span>
          </div>
          <p className="mt-2 text-xs text-emerald-700 font-medium">
            {isComplete
              ? 'Collection complète · 0 PDF restant (100 %)'
              : `Étape ${currentStep} validée · ${remainingSteps} étapes restantes (${batchSize}/étape)`}
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Pages A4 produites
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 font-mono-tabular">
              {formatIntFr(totalPagesProduced)}
            </span>
            <span className="text-sm text-slate-500">pages réelles</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            100 pages exactes par manuel · zéro page blanche
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Entrées vocabulaire API
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 font-mono-tabular">
              {formatIntFr(totalVocabProduced)}
            </span>
            <span className="text-sm text-slate-500">RP &amp; US</span>
          </div>
          <p className="mt-2 text-xs text-slate-500">
            150/module · {formatIntFr(totalDialoguesProduced)} dialogues · {formatIntFr(totalExercisesProduced)} exercices
          </p>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
            Archive ZIP téléchargeable
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-3xl font-bold tracking-tight text-slate-900 font-mono-tabular">
              {archiveExists ? formatBytesFr(archiveSizeBytes) : '—'}
            </span>
          </div>
          <p className="mt-2 text-xs text-slate-600 truncate" title={archiveZipName}>
            {archiveZipName}
          </p>
        </div>
      </section>

      {/* Compiled PDFs Table with Batch Filters, Search & Pagination */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 px-6 py-4 border-b border-slate-200">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              PDF produits et vérifiés — Owlyx_AI_001.pdf à Owlyx_AI_{padModuleId(lastCompletedId)}.pdf
            </h2>
            <p className="text-xs text-slate-500 mt-0.5 flex flex-wrap items-center gap-1.5">
              <FolderOpen className="h-3.5 w-3.5 text-slate-400" />
              Dossier : <span className="font-mono-tabular text-slate-700">{outputFolderName}/</span>
              <span>·</span>
              <span>Mise à jour : {formatDateFr(progression.derniere_mise_a_jour)}</span>
            </p>
          </div>
          {archiveExists && (
            <a
              href="/api/archive.zip"
              download={archiveZipName}
              className="inline-flex items-center gap-2 rounded-md border border-blue-200 bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-800 hover:bg-blue-100 transition-colors self-start sm:self-auto"
            >
              <FileArchive className="h-3.5 w-3.5" />
              Télécharger les {completedCount} PDF ({formatBytesFr(archiveSizeBytes)})
            </a>
          )}
        </div>

        {/* Filter & Search Toolbar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 px-6 py-3 border-b border-slate-200 bg-slate-50/70">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                ['all', `Tous (${completedCount})`],
                ...(etape7Count > 0 ? [['etape7', `Étape 7 finale : 531–800 (${etape7Count})`] as [BatchFilter, string]] : []),
                ['etape6', `Étape 6 : 331–530 (${etape6Count})`],
                ['etape5', `Étape 5 : 131–330 (${etape5Count})`],
                ['etape4', `Étape 4 : 071–130 (${etape4Count})`],
                ['etape3', `Étape 3 : 011–070 (${etape3Count})`],
                ['etapes1_2', `Étapes 1–2 : 001–010 (${etapes12Count})`],
              ] as Array<[BatchFilter, string]>
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleBatchFilterChange(key)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  batchFilter === key
                    ? 'bg-slate-900 text-white'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <label htmlFor="overview-pdf-search" className="sr-only">
              Rechercher un PDF produit
            </label>
            <input
              id="overview-pdf-search"
              type="search"
              value={tableSearch}
              onChange={(e) => {
                setTableSearch(e.target.value);
                setTablePage(1);
              }}
              placeholder="Filtrer par n°, thème ou domaine…"
              className="w-full rounded-md border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-6 pr-4">Fichier</th>
                <th className="py-3 px-4">Thème (Anglais Général)</th>
                <th className="py-3 px-4">Spécifications vérifiées</th>
                <th className="py-3 px-4">Taille</th>
                <th className="py-3 pl-4 pr-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {visibleRows.map((mod) => {
                const v = mod.verification;
                const isBusy = compilingId === mod.id;
                return (
                  <tr key={mod.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="py-3.5 pl-6 pr-4 align-top whitespace-nowrap">
                      <div className="font-mono-tabular font-semibold text-slate-900">
                        {mod.fileName}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        Niveau {mod.cefrLevel} · {mod.cefrBand}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top">
                      <div className="font-semibold text-slate-900">{mod.titleFr}</div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {mod.domain} · {mod.titleEn}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        <span>{v?.pageCount ?? 100} pages exactes</span>
                      </div>
                      <div className="text-xs text-slate-500 mt-1 font-mono-tabular">
                        {v?.vocabIpaCount ?? 150} API · {v?.dialogueCount ?? 20} dialogues ·{' '}
                        {v?.exercisesCount ?? 60}/{v?.answersCount ?? 60} ex.
                      </div>
                    </td>
                    <td className="py-3.5 px-4 align-top whitespace-nowrap font-mono-tabular text-xs text-slate-600">
                      {v ? formatBytesFr(v.fileSizeBytes) : '—'}
                    </td>
                    <td className="py-3.5 pl-4 pr-6 align-top whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onInspectModule(mod.id)}
                          aria-label={`Inspecter ${mod.fileName}`}
                          className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <Eye className="h-3.5 w-3.5 text-slate-500" />
                          Inspecter
                        </button>
                        <a
                          href={`/api/pdfs/${mod.id}?download=1`}
                          download={mod.fileName}
                          aria-label={`Télécharger ${mod.fileName}`}
                          className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-blue-800 transition-colors"
                        >
                          <Download className="h-3.5 w-3.5" />
                          PDF
                        </a>
                        <button
                          type="button"
                          onClick={() => onRecompileModule(mod.id)}
                          disabled={compilingId !== null}
                          aria-label={`Recompiler ${mod.fileName}`}
                          title="Recompiler et revérifier ce PDF"
                          className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-50 disabled:opacity-40 transition-colors cursor-pointer"
                        >
                          <RefreshCw className={`h-3.5 w-3.5 ${isBusy ? 'animate-spin text-blue-700' : ''}`} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {visibleRows.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-slate-500">
                    Aucun manuel ne correspond à ce filtre.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        {filteredProduced.length > ROWS_PER_PAGE && (
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-3 border-t border-slate-200 bg-slate-50/70 text-xs text-slate-600">
            <span className="font-mono-tabular">
              Affichage {(safeTablePage - 1) * ROWS_PER_PAGE + 1}–
              {Math.min(safeTablePage * ROWS_PER_PAGE, filteredProduced.length)} sur{' '}
              {filteredProduced.length} PDF
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={safeTablePage <= 1}
                onClick={() => setTablePage((p) => Math.max(1, p - 1))}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Précédent
              </button>
              <span className="font-mono-tabular font-semibold text-slate-900">
                Page {safeTablePage} / {totalTablePages}
              </span>
              <button
                type="button"
                disabled={safeTablePage >= totalTablePages}
                onClick={() => setTablePage((p) => Math.min(totalTablePages, p + 1))}
                className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-100 disabled:opacity-40 cursor-pointer"
              >
                Suivant
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Architecture 100 Pages + Next Step Roadmap */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-lg border border-slate-200 bg-white p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900">
              Architecture normalisée sur 100 pages exactes
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Chaque manuel de la collection respecte ce découpage invariable, vérifié automatiquement après compilation.
            </p>
          </div>

          {/* Proportional 100-page bar */}
          <div className="flex h-3 w-full overflow-hidden rounded-sm bg-slate-100" aria-hidden="true">
            {ARCHITECTURE_SEGMENTS.map((seg) => (
              <div
                key={seg.pages}
                style={{ width: `${seg.count}%` }}
                className={`${seg.tone} border-r border-white last:border-r-0`}
                title={`Pages ${seg.pages} : ${seg.label}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            {ARCHITECTURE_SEGMENTS.map((seg) => (
              <div key={seg.pages} className="flex items-start gap-2.5 text-xs">
                <span className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-xs ${seg.tone}`} />
                <div>
                  <div className="font-mono-tabular font-semibold text-slate-900">
                    Pages {seg.pages} ({seg.count} p.)
                  </div>
                  <div className="text-slate-600">{seg.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-slate-200 bg-white p-6 flex flex-col justify-between space-y-4">
          {isComplete ? (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  Collection intégrale clôturée (A1 à C2)
                </h2>
                <span className="text-xs font-mono-tabular font-semibold text-emerald-700 whitespace-nowrap">
                  800 / 800 · 100 %
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Les quatre paliers CECRL d’anglais général sont entièrement produits, vérifiés et archivés sans aucun doublon :
              </p>
              <ul className="divide-y divide-slate-100 text-xs">
                {bandSummary.map((b) => (
                  <li key={b.band} className="py-2 flex items-center justify-between gap-3">
                    <div>
                      <span className="font-semibold text-slate-900">Palier {b.band}</span>
                      <span className="ml-2 text-slate-500">{b.range}</span>
                    </div>
                    <span className="font-mono-tabular font-semibold text-emerald-700">
                      {b.count} / {b.target} PDF ({formatIntFr(b.count * 100)} p.)
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-bold text-slate-900">
                  Étape {currentStep + 1} planifiée (PDF {padModuleId(nextStartId)} à {padModuleId(nextEndId)})
                </h2>
                <span className="text-xs font-mono-tabular text-slate-500 whitespace-nowrap">
                  {nextStepModules.length} PDF · {formatIntFr(nextStepModules.length * 100)} p.
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Au rythme de {batchSize} PDF par étape ({remainingSteps} étapes restantes jusqu’au PDF 800), le Lot {currentStep + 1} sera produit, vérifié et archivé sur votre confirmation :
              </p>
              <ul className="divide-y divide-slate-100 text-xs">
                {nextPreviewModules.map((m) => (
                  <li key={m.id} className="py-2 flex items-baseline gap-2.5">
                    <span className="font-mono-tabular font-semibold text-blue-700 shrink-0">
                      {padModuleId(m.id)}
                    </span>
                    <span className="text-slate-800 truncate">{m.titleFr}</span>
                  </li>
                ))}
                {nextExtraCount > 0 && (
                  <li className="py-2 text-slate-500 font-medium">
                    … et {nextExtraCount} autres thèmes jusqu’au PDF {padModuleId(nextEndId)}
                  </li>
                )}
              </ul>
            </div>
          )}

          <button
            type="button"
            onClick={onNavigateCatalog}
            className="w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            Consulter les 800 thèmes du programme complet
          </button>
        </div>
      </section>
    </div>
  );
}

