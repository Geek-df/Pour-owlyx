import { CheckCircle2, ChevronLeft, ChevronRight, Download, Eye, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { CefrBand } from '../curriculum/types';
import type { CatalogItemWithStatus } from '../lib/apiTypes';
import { getStepForModuleId, padModuleId } from '../lib/format';

interface Catalog800ViewProps {
  catalog: CatalogItemWithStatus[];
  onInspectModule: (id: number) => void;
}

const BAND_FILTERS: Array<{ id: CefrBand | 'ALL'; label: string; count: number }> = [
  { id: 'ALL', label: 'Tous', count: 800 },
  { id: 'A1–A2', label: 'A1–A2 (001–150)', count: 150 },
  { id: 'B1–B2', label: 'B1–B2 (151–400)', count: 250 },
  { id: 'B2–C1', label: 'B2–C1 (401–600)', count: 200 },
  { id: 'C1–C2', label: 'C1–C2 (601–800)', count: 200 },
];

const PAGE_SIZE = 25;

export function Catalog800View({ catalog, onInspectModule }: Catalog800ViewProps) {
  const [bandFilter, setBandFilter] = useState<CefrBand | 'ALL'>('ALL');
  const [statusFilter, setStatusFilter] = useState<'all' | 'produced' | 'planned'>('all');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return catalog.filter((item) => {
      if (bandFilter !== 'ALL' && item.cefrBand !== bandFilter) return false;
      if (statusFilter === 'produced' && !item.isProduced) return false;
      if (statusFilter === 'planned' && item.isProduced) return false;
      if (!q) return true;
      return (
        item.code.toLowerCase().includes(q) ||
        item.titleFr.toLowerCase().includes(q) ||
        item.titleEn.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        String(item.id) === q
      );
    });
  }, [catalog, bandFilter, statusFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const producedCount = catalog.filter((c) => c.isProduced).length;

  return (
    <div className="space-y-6">
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Registre anti-doublon · 100 % Anglais Général
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Programme intégral des 800 thèmes (A1 à C2)
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            800 thèmes uniques, sans aucun doublon ni jargon informatique, répartis en 4 paliers CECRL.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href="/api/export/index_800_themes.json"
            download="index_800_themes.json"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            Exporter index_800_themes.json
          </a>
          <a
            href="/api/export/progression_800.json"
            download="progression_800.json"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <Download className="h-3.5 w-3.5 text-slate-500" />
            Exporter progression_800.json
          </a>
        </div>
      </section>

      {/* Filters Toolbar */}
      <section className="rounded-lg border border-slate-200 bg-white p-4 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrer par palier CECRL">
            {BAND_FILTERS.map((f) => {
              const active = bandFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => {
                    setBandFilter(f.id);
                    setPage(1);
                  }}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-md border border-slate-200 p-0.5 bg-slate-50" role="group" aria-label="Filtrer par statut">
              {[
                { id: 'all' as const, label: `Tous (${catalog.length})` },
                { id: 'produced' as const, label: `Produits (${producedCount})` },
                { id: 'planned' as const, label: `À produire (${catalog.length - producedCount})` },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(s.id);
                    setPage(1);
                  }}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    statusFilter === s.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <div className="relative flex-1 max-w-lg">
            <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <label htmlFor="catalog-search" className="sr-only">
              Rechercher parmi les 800 thèmes
            </label>
            <input
              id="catalog-search"
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder="Rechercher par numéro (ex. 005), titre, domaine ou mot-clé…"
              className="w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>
          <div className="text-xs font-mono-tabular text-slate-500">
            {filtered.length} thème{filtered.length > 1 ? 's' : ''} trouvé{filtered.length > 1 ? 's' : ''}
          </div>
        </div>
      </section>

      {/* 800-Theme High-Density Table */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-5 pr-3 w-36">Module</th>
                <th className="py-3 px-3 w-24">Niveau</th>
                <th className="py-3 px-3">Thème &amp; domaine</th>
                <th className="py-3 px-3 w-40">État</th>
                <th className="py-3 pl-3 pr-5 w-32 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {pageItems.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 pl-5 pr-3 font-mono-tabular text-xs font-semibold text-slate-900 whitespace-nowrap">
                    {item.code}.pdf
                  </td>
                  <td className="py-3 px-3 text-xs font-mono-tabular text-slate-600 whitespace-nowrap">
                    <span className="font-semibold text-slate-900">{item.cefrLevel}</span> · {item.cefrBand}
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-semibold text-slate-900 text-xs sm:text-sm">
                      {item.titleFr}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {item.domain} · {item.titleEn}
                    </div>
                  </td>
                  <td className="py-3 px-3 text-xs whitespace-nowrap">
                    {item.isProduced ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Compilé · 100 p.
                      </span>
                    ) : (
                      <span className="text-slate-500">Planifié · Étape {getStepForModuleId(item.id)}</span>
                    )}
                  </td>
                  <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                    {item.isProduced ? (
                      <button
                        type="button"
                        onClick={() => onInspectModule(item.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 text-slate-500" />
                        Ouvrir
                      </button>
                    ) : (
                      <span className="text-xs font-mono-tabular text-slate-400">
                        #{padModuleId(item.id)}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
              {pageItems.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-10 text-center text-sm text-slate-500">
                    Aucun thème ne correspond à votre recherche.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-slate-50 px-5 py-3 text-xs">
          <span className="font-mono-tabular text-slate-600">
            Page {safePage} / {totalPages}
          </span>
          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={safePage <= 1}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Précédent
            </button>
            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={safePage >= totalPages}
              className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
            >
              Suivant
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
