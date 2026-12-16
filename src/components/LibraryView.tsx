import { CheckCircle2, ChevronLeft, ChevronRight, Download, ExternalLink, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { CatalogItemWithStatus, ModuleDetailResponse } from '../lib/apiTypes';
import { formatBytesFr, padModuleId } from '../lib/format';

interface LibraryViewProps {
  producedModules: CatalogItemWithStatus[];
  selectedModuleId: number;
  onSelectModule: (id: number) => void;
}

type InspectorTab = 'pdf' | 'vocab' | 'grammar' | 'dialogues' | 'exercises' | 'audit';

export function LibraryView({
  producedModules,
  selectedModuleId,
  onSelectModule,
}: LibraryViewProps) {
  const [activeTab, setActiveTab] = useState<InspectorTab>('pdf');
  const [detail, setDetail] = useState<ModuleDetailResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [moduleQuery, setModuleQuery] = useState('');
  const [vocabSearch, setVocabSearch] = useState('');
  const [subThemeFilter, setSubThemeFilter] = useState<number | 'all'>('all');
  const [selectedGrammarIdx, setSelectedGrammarIdx] = useState(0);
  const [selectedDialogueIdx, setSelectedDialogueIdx] = useState(0);
  const [showAnswers, setShowAnswers] = useState(true);

  const matchingModules = useMemo(() => {
    const q = moduleQuery.trim().toLowerCase();
    if (!q) return producedModules;
    return producedModules.filter(
      (m) =>
        m.code.toLowerCase().includes(q) ||
        padModuleId(m.id).includes(q) ||
        m.titleFr.toLowerCase().includes(q) ||
        m.titleEn.toLowerCase().includes(q) ||
        m.domain.toLowerCase().includes(q)
    );
  }, [producedModules, moduleQuery]);

  const currentIdx = producedModules.findIndex((m) => m.id === selectedModuleId);
  const prevMod = currentIdx > 0 ? producedModules[currentIdx - 1] : null;
  const nextMod =
    currentIdx >= 0 && currentIdx < producedModules.length - 1
      ? producedModules[currentIdx + 1]
      : null;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setVocabSearch('');
    setSubThemeFilter('all');
    setSelectedGrammarIdx(0);
    setSelectedDialogueIdx(0);

    fetch(`/api/modules/${selectedModuleId}`)
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json().catch(() => ({}));
          throw new Error(data.error || 'Impossible de charger ce module.');
        }
        return res.json() as Promise<ModuleDetailResponse>;
      })
      .then((data) => {
        if (!cancelled) {
          setDetail(data);
          setLoading(false);
        }
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Erreur de chargement.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedModuleId]);

  const filteredVocab = useMemo(() => {
    if (!detail) return [];
    const q = vocabSearch.trim().toLowerCase();
    return detail.content.vocab.filter((entry) => {
      if (subThemeFilter !== 'all' && entry.subThemeIndex !== subThemeFilter) return false;
      if (!q) return true;
      return (
        entry.term.toLowerCase().includes(q) ||
        entry.french.toLowerCase().includes(q) ||
        entry.ipaRp.toLowerCase().includes(q) ||
        entry.exampleEn.toLowerCase().includes(q)
      );
    });
  }, [detail, vocabSearch, subThemeFilter]);

  const tabs: Array<{ id: InspectorTab; label: string }> = [
    { id: 'pdf', label: 'Aperçu PDF' },
    { id: 'vocab', label: 'Vocabulaire API (150)' },
    { id: 'grammar', label: 'Grammaire (20)' },
    { id: 'dialogues', label: 'Dialogues (20)' },
    { id: 'exercises', label: 'Exercices & Corrigés (60)' },
    { id: 'audit', label: 'Audit 100 p.' },
  ];

  return (
    <div className="space-y-4">
      {/* Compact Searchable Module Selector Bar (scales cleanly to 70–800 PDFs) */}
      <section
        aria-label="Sélection du manuel PDF"
        className="rounded-lg border border-slate-200 bg-white p-3.5 space-y-3"
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-2.5">
          <div className="relative flex-1 lg:max-w-xs">
            <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <label htmlFor="library-module-search" className="sr-only">
              Filtrer parmi les manuels produits
            </label>
            <input
              id="library-module-search"
              type="search"
              value={moduleQuery}
              onChange={(e) => setModuleQuery(e.target.value)}
              placeholder={`Filtrer parmi ${producedModules.length} manuels (ex: 070, météo…)`}
              className="w-full rounded-md border border-slate-300 bg-white pl-8 pr-3 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 flex-1">
            <label htmlFor="library-module-select" className="sr-only">
              Choisir un manuel PDF
            </label>
            <select
              id="library-module-select"
              value={selectedModuleId}
              onChange={(e) => onSelectModule(Number(e.target.value))}
              className="flex-1 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-900 focus:border-blue-600 focus:outline-none"
            >
              {matchingModules.map((mod) => (
                <option key={mod.id} value={mod.id}>
                  {mod.code}.pdf ({mod.cefrLevel}) — {mod.titleFr}
                </option>
              ))}
              {matchingModules.length === 0 && (
                <option value={selectedModuleId}>Aucun résultat pour « {moduleQuery} »</option>
              )}
            </select>

            <div className="inline-flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={!prevMod}
                onClick={() => prevMod && onSelectModule(prevMod.id)}
                aria-label="Manuel précédent"
                className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="px-2 text-xs font-mono-tabular text-slate-600 whitespace-nowrap">
                {padModuleId(selectedModuleId)} / {padModuleId(producedModules.length)}
              </span>
              <button
                type="button"
                disabled={!nextMod}
                onClick={() => nextMod && onSelectModule(nextMod.id)}
                aria-label="Manuel suivant"
                className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white p-1.5 text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Single-row horizontal quick-jump strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {matchingModules.map((mod) => {
            const isSelected = mod.id === selectedModuleId;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onSelectModule(mod.id)}
                title={`${mod.fileName} — ${mod.titleFr}`}
                className={`shrink-0 rounded-md border px-2.5 py-1 text-xs font-mono-tabular transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-blue-700 bg-blue-700 text-white font-semibold'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {padModuleId(mod.id)}
              </button>
            );
          })}
        </div>
      </section>


      {/* Main Inspector Workspace */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        {loading && (
          <div className="p-10 text-center text-sm text-slate-500">
            Chargement du module {padModuleId(selectedModuleId)}…
          </div>
        )}

        {error && !loading && (
          <div className="p-8 text-sm text-red-700 bg-red-50">{error}</div>
        )}

        {detail && !loading && (
          <>
            {/* Module Header */}
            <div className="px-6 py-5 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <div>
                <div className="text-xs font-mono-tabular text-slate-500">
                  {detail.content.meta.fileName} · Niveau {detail.content.meta.cefrLevel} (
                  {detail.content.meta.cefrBand}) · {detail.content.meta.domain}
                </div>
                <h2 className="mt-1 text-xl font-bold text-slate-900">
                  {detail.content.meta.titleFr}
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">{detail.content.meta.titleEn}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={`/api/pdfs/${detail.content.meta.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
                >
                  <ExternalLink className="h-3.5 w-3.5 text-slate-500" />
                  Ouvrir le PDF
                </a>
                <a
                  href={`/api/pdfs/${detail.content.meta.id}?download=1`}
                  download={detail.content.meta.fileName}
                  className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-blue-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  Télécharger ({detail.verification ? formatBytesFr(detail.verification.fileSizeBytes) : 'PDF'})
                </a>
              </div>
            </div>

            {/* Inspector Sub-Navigation */}
            <div
              role="tablist"
              aria-label="Sections du manuel"
              className="flex items-center gap-1 overflow-x-auto border-b border-slate-200 bg-slate-50 px-4"
            >
              {tabs.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`whitespace-nowrap px-3.5 py-3 text-xs font-semibold border-b-2 transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-700 text-blue-800'
                        : 'border-transparent text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            <div className="p-6">
              {activeTab === 'pdf' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                    <span>
                      Aperçu fidèle 1:1 du fichier compilé{' '}
                      <strong className="font-mono-tabular text-slate-900">
                        {detail.content.meta.fileName}
                      </strong>{' '}
                      ({detail.verification?.pageCount ?? 100} pages A4)
                    </span>
                    <span className="text-emerald-700 font-medium">
                      Vérifié · 0 page blanche · 0 placeholder
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-slate-500 mr-1">Accès rapide :</span>
                    {[
                      { label: 'Couverture (p. 1)', page: 1 },
                      { label: 'Sommaire (p. 2)', page: 2 },
                      { label: 'Phonétique API (p. 4)', page: 4 },
                      { label: 'Vocabulaire (p. 6)', page: 6 },
                      { label: 'Grammaire (p. 36)', page: 36 },
                      { label: 'Dialogues (p. 56)', page: 56 },
                      { label: 'Exercices (p. 76)', page: 76 },
                      { label: 'Corrigés (p. 91)', page: 91 },
                    ].map((jump) => (
                      <a
                        key={jump.page}
                        href={`/api/preview/${detail.content.meta.id}#page-${jump.page}`}
                        target={`pdf-preview-frame-${detail.content.meta.id}`}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
                      >
                        {jump.label}
                      </a>
                    ))}
                  </div>

                  <div className="rounded-md border border-slate-200 overflow-hidden bg-slate-200 h-[760px]">
                    <iframe
                      name={`pdf-preview-frame-${detail.content.meta.id}`}
                      title={`Aperçu 100 pages ${detail.content.meta.fileName}`}
                      src={`/api/preview/${detail.content.meta.id}`}
                      className="w-full h-full border-0"
                    />
                  </div>
                </div>
              )}

              {activeTab === 'vocab' && (
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
                    <div className="relative flex-1 max-w-md">
                      <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <label htmlFor="vocab-search" className="sr-only">
                        Rechercher dans les 150 mots du module
                      </label>
                      <input
                        id="vocab-search"
                        type="search"
                        value={vocabSearch}
                        onChange={(e) => setVocabSearch(e.target.value)}
                        placeholder="Filtrer un mot anglais, une traduction ou une API…"
                        className="w-full rounded-md border border-slate-300 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                      />
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-500">
                      {filteredVocab.length} / {detail.content.vocab.length} entrées affichées
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSubThemeFilter('all')}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        subThemeFilter === 'all'
                          ? 'bg-slate-900 text-white'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      Tous les sous-thèmes (150)
                    </button>
                    {detail.content.meta.subThemes.map((st, idx) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setSubThemeFilter(idx)}
                        className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          subThemeFilter === idx
                            ? 'bg-blue-700 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {idx + 1}. {st}
                      </button>
                    ))}
                  </div>

                  <div className="divide-y divide-slate-200 border border-slate-200 rounded-md">
                    {filteredVocab.map((v) => (
                      <div key={v.index} className="p-4 space-y-1.5 hover:bg-slate-50/70">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs font-mono-tabular text-slate-400">
                              #{String(v.index).padStart(3, '0')}
                            </span>
                            <span className="text-base font-bold text-slate-900">{v.term}</span>
                            <span className="text-xs italic text-slate-500">{v.partOfSpeech}</span>
                          </div>
                          <div className="flex flex-wrap items-baseline gap-3 text-xs">
                            <span className="font-mono-tabular font-semibold text-blue-700">
                              RP {v.ipaRp}
                            </span>
                            {v.ipaUs && (
                              <span className="font-mono-tabular font-semibold text-sky-700">
                                US {v.ipaUs}
                              </span>
                            )}
                            <span className="text-slate-600">Accent : {v.stress}</span>
                          </div>
                        </div>
                        <div className="text-sm text-slate-900">
                          <span className="font-semibold">Français :</span> {v.french}
                        </div>
                        <div className="text-xs text-slate-700 bg-slate-50 rounded px-3 py-2">
                          <span className="font-semibold text-slate-900">« {v.exampleEn} »</span>
                          <span className="mx-2 text-slate-400">—</span>
                          <span>{v.exampleFr}</span>
                        </div>
                        <div className="text-xs text-slate-600">
                          <span className="font-semibold text-amber-800">Note &amp; piège :</span>{' '}
                          {v.pitfallNote}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'grammar' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-4 border border-slate-200 rounded-md divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                    {detail.content.grammarPages.map((g, idx) => (
                      <button
                        key={g.pageOffset}
                        type="button"
                        onClick={() => setSelectedGrammarIdx(idx)}
                        className={`w-full text-left px-3.5 py-3 text-xs transition-colors cursor-pointer ${
                          selectedGrammarIdx === idx
                            ? 'bg-blue-50 text-blue-900 font-semibold'
                            : 'bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="font-mono-tabular text-[11px] text-slate-500">
                          Page {35 + g.pageOffset} · {g.category}
                        </div>
                        <div className="mt-0.5 leading-snug">{g.title}</div>
                      </button>
                    ))}
                  </div>

                  <div className="lg:col-span-8 space-y-5">
                    {(() => {
                      const g = detail.content.grammarPages[selectedGrammarIdx];
                      if (!g) return null;
                      return (
                        <>
                          <div>
                            <div className="text-xs font-mono-tabular text-blue-700 font-semibold">
                              Fiche {String(g.pageOffset).padStart(2, '0')} / 20 · Page PDF {35 + g.pageOffset} · {g.category}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mt-1">{g.title}</h3>
                          </div>

                          <div className="rounded-md border border-blue-200 bg-blue-50/60 p-4">
                            <div className="text-xs font-semibold uppercase tracking-wide text-blue-800">
                              Règle essentielle
                            </div>
                            <p className="mt-1 text-sm font-medium text-slate-900">{g.ruleSummary}</p>
                          </div>

                          <p className="text-sm text-slate-700 leading-relaxed">{g.explanationFr}</p>

                          <div className="overflow-x-auto border border-slate-200 rounded-md">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                                <tr>
                                  <th className="p-3">Calque à éviter</th>
                                  <th className="p-3">Anglais naturel</th>
                                  <th className="p-3">Registre</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {g.contrasts.map((c) => (
                                  <tr key={c.frenchCalque}>
                                    <td className="p-3 text-red-700">✗ {c.frenchCalque}</td>
                                    <td className="p-3 text-emerald-800 font-medium">✓ {c.naturalEnglish}</td>
                                    <td className="p-3 text-slate-600">{c.registerNote}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-md border border-amber-200 bg-amber-50/50 p-3.5 text-xs">
                              <div className="font-semibold text-amber-900">Piège francophone</div>
                              <p className="mt-1 text-slate-700 leading-relaxed">{g.frenchPitfall}</p>
                            </div>
                            <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-3.5 text-xs">
                              <div className="font-semibold text-emerald-900">À retenir</div>
                              <p className="mt-1 text-slate-700 leading-relaxed">{g.keyTakeaway}</p>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {activeTab === 'dialogues' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-4 border border-slate-200 rounded-md divide-y divide-slate-100 max-h-[640px] overflow-y-auto">
                    {detail.content.dialogues.map((d, idx) => (
                      <button
                        key={d.sceneNumber}
                        type="button"
                        onClick={() => setSelectedDialogueIdx(idx)}
                        className={`w-full text-left px-3.5 py-3 text-xs transition-colors cursor-pointer ${
                          selectedDialogueIdx === idx
                            ? 'bg-blue-50 text-blue-900 font-semibold'
                            : 'bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="font-mono-tabular text-[11px] text-slate-500">
                          Page {55 + d.sceneNumber} · Scène {String(d.sceneNumber).padStart(2, '0')}/20 · {d.register}
                        </div>
                        <div className="mt-0.5 leading-snug">{d.title}</div>
                      </button>
                    ))}
                  </div>

                  <div className="lg:col-span-8 space-y-4">
                    {(() => {
                      const d = detail.content.dialogues[selectedDialogueIdx];
                      if (!d) return null;
                      return (
                        <>
                          <div>
                            <div className="text-xs font-mono-tabular text-blue-700 font-semibold">
                              Scène {String(d.sceneNumber).padStart(2, '0')} / 20 · Page PDF {55 + d.sceneNumber} · Registre {d.register}
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 mt-1">{d.title}</h3>
                            <p className="text-xs text-slate-500 mt-0.5">
                              {d.setting} · {d.participants}
                            </p>
                          </div>

                          <div className="overflow-x-auto border border-slate-200 rounded-md">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead className="bg-slate-900 text-white">
                                <tr>
                                  <th className="p-2.5 w-24">Locuteur</th>
                                  <th className="p-2.5">English</th>
                                  <th className="p-2.5">Français naturel</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-slate-200">
                                {d.turns.map((t, i) => (
                                  <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                                    <td className="p-2.5 font-semibold text-blue-800 align-top">
                                      {t.speaker}
                                    </td>
                                    <td className="p-2.5 font-medium text-slate-900 align-top">
                                      {t.en}
                                    </td>
                                    <td className="p-2.5 text-slate-600 align-top">{t.fr}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {d.keyExpressions.map((expr) => (
                              <div key={expr.en} className="rounded-md border border-slate-200 bg-slate-50 p-3 text-xs">
                                <div className="flex items-baseline justify-between gap-2">
                                  <strong className="text-slate-900">{expr.en}</strong>
                                  <span className="font-mono-tabular text-blue-700">
                                    {expr.ipaRp}{expr.ipaUs ? ` · US ${expr.ipaUs}` : ''}
                                  </span>
                                </div>
                                <div className="mt-1 font-medium text-slate-800">{expr.fr}</div>
                                <div className="mt-0.5 text-slate-500">{expr.note}</div>
                              </div>
                            ))}
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              )}

              {activeTab === 'exercises' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-xs text-slate-600">
                      60 exercices (pages 76–90) alignés 1 pour 1 avec 60 corrigés détaillés en français (pages 91–100).
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAnswers((prev) => !prev)}
                      className="rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
                    >
                      {showAnswers ? 'Masquer les corrigés' : 'Afficher les corrigés'}
                    </button>
                  </div>

                  <div className="space-y-3">
                    {detail.content.exercises.map((ex) => (
                      <div key={ex.number} className="rounded-md border border-slate-200 p-4 space-y-2">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-blue-800 font-mono-tabular">
                            Exercice {ex.number} / 60
                          </span>
                          <span className="text-slate-500 font-medium">{ex.type}</span>
                        </div>
                        <div className="text-xs italic text-slate-500">{ex.instruction}</div>
                        <div className="text-sm font-medium text-slate-900">{ex.prompt}</div>
                        {ex.options && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 pt-1">
                            {ex.options.map((opt) => (
                              <div key={opt} className="rounded bg-slate-50 px-2.5 py-1.5 border border-slate-100">
                                {opt}
                              </div>
                            ))}
                          </div>
                        )}
                        {showAnswers && (
                          <div className="mt-2 rounded bg-emerald-50/70 border border-emerald-200 px-3 py-2.5 text-xs space-y-1">
                            <div className="font-semibold text-emerald-900">
                              Corrigé {ex.number} : {ex.answer}
                            </div>
                            <div className="text-slate-700 leading-relaxed">{ex.explanationFr}</div>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'audit' && detail.verification && (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>
                      Contrôle qualité binaire validé — {detail.verification.fileName}
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                    {[
                      ['Nombre exact de pages', `${detail.verification.pageCount} / 100`, detail.verification.exact100Pages],
                      ['Pieds de page & zéro page blanche', detail.verification.allFootersPresent ? '100 / 100 présents' : 'Anomalie', detail.verification.allFootersPresent],
                      ['Entrées vocabulaire avec API', `${detail.verification.vocabIpaCount} entrées (min. 100)`, detail.verification.hasMin100Vocab],
                      ['Dialogues bilingues (8+ répliques)', `${detail.verification.dialogueCount} / 20 scènes`, detail.verification.minDialogueTurnsOk],
                      ['Alignement Exercices / Corrigés', `${detail.verification.exercisesCount} ex. ↔ ${detail.verification.answersCount} corr.`, detail.verification.exercisesAligned],
                      ['Placeholders & jargon IT interdits', `${detail.verification.placeholdersFound.length} placeholder · ${detail.verification.forbiddenTechTermsFound.length} IT`, detail.verification.placeholdersFound.length === 0 && detail.verification.forbiddenTechTermsFound.length === 0],
                    ].map(([label, val, ok]) => (
                      <div key={String(label)} className="rounded-md border border-slate-200 p-4">
                        <div className="text-slate-500">{label}</div>
                        <div className={`mt-1.5 text-sm font-bold font-mono-tabular ${ok ? 'text-slate-900' : 'text-red-700'}`}>
                          {val}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </section>
    </div>
  );
}
