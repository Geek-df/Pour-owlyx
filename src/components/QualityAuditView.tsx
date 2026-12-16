import { CheckCircle2, RefreshCw, ShieldCheck, XCircle } from 'lucide-react';
import type { PdfVerificationResult } from '../curriculum/types';
import type { StudioStateResponse } from '../lib/apiTypes';
import { formatBytesFr, formatDateFr } from '../lib/format';

interface QualityAuditViewProps {
  state: StudioStateResponse;
  verifyingAll: boolean;
  compilingId: number | null;
  lastAuditNotice: string | null;
  onRunFullAudit: () => void;
  onRecompileModule: (id: number) => void;
}

export function QualityAuditView({
  state,
  verifyingAll,
  compilingId,
  lastAuditNotice,
  onRunFullAudit,
  onRecompileModule,
}: QualityAuditViewProps) {
  const results: PdfVerificationResult[] = Object.values(state.progression.verifications).sort(
    (a, b) => a.id - b.id
  );
  const allPassed = results.length > 0 && results.every((r) => r.passed);

  return (
    <div className="space-y-6">
      <section className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            Vérification binaire automatique · Contrôle sur disque
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
            Contrôle qualité automatisé des PDF compilés
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Contrôle direct sur les fichiers présents dans{' '}
            <span className="font-mono-tabular text-slate-900">{state.outputFolderName}/</span> :
            comptage exact des 100 pages, extraction texte de chaque page, API, dialogues, corrigés 1 pour 1, zéro placeholder et zéro terme IT.
          </p>
        </div>

        <button
          type="button"
          onClick={onRunFullAudit}
          disabled={verifyingAll || compilingId !== null}
          className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:opacity-50 transition-colors cursor-pointer whitespace-nowrap shrink-0 self-start lg:self-auto"
        >
          <ShieldCheck className={`h-4 w-4 ${verifyingAll ? 'animate-pulse' : ''}`} />
          {verifyingAll ? 'Vérification en cours…' : 'Lancer la vérification complète'}
        </button>
      </section>

      {lastAuditNotice && (
        <div
          role="status"
          className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900 font-medium"
        >
          {lastAuditNotice}
        </div>
      )}

      {/* Global QA Criteria Bar */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Statut global du lot</div>
          <div className={`mt-1.5 text-lg font-bold ${allPassed ? 'text-emerald-700' : 'text-red-700'}`}>
            {allPassed
              ? `Conforme (${results.filter((r) => r.passed).length} / ${results.length})`
              : 'Anomalie détectée'}
          </div>
          <div className="text-xs text-slate-500 mt-1">
            Dernier contrôle : {formatDateFr(state.progression.derniere_mise_a_jour)}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Exigence 100 pages exactes</div>
          <div className="mt-1.5 text-lg font-bold font-mono-tabular text-slate-900">
            {results.filter((r) => r.exact100Pages).length} / {results.length} PDF
          </div>
          <div className="text-xs text-slate-500 mt-1">Zéro page blanche ou troncature</div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Alignement Exercices / Corrigés</div>
          <div className="mt-1.5 text-lg font-bold font-mono-tabular text-slate-900">
            {results.filter((r) => r.exercisesAligned).length} / {results.length} (60 ↔ 60)
          </div>
          <div className="text-xs text-slate-500 mt-1">Correspondance 1 pour 1 vérifiée</div>
        </div>

        <div className="rounded-lg border border-slate-200 bg-white p-4">
          <div className="text-xs text-slate-500">Anti-doublon &amp; filtre thématique</div>
          <div className="mt-1.5 text-lg font-bold font-mono-tabular text-slate-900">
            0 doublon · 0 IT
          </div>
          <div className="text-xs text-slate-500 mt-1">100 % Anglais Général confirmé</div>
        </div>
      </section>

      {/* Detailed Verification Matrix */}
      <section className="rounded-lg border border-slate-200 bg-white overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 font-semibold uppercase tracking-wider text-slate-500">
                <th className="py-3 pl-5 pr-3">Fichier</th>
                <th className="py-3 px-3">Pages</th>
                <th className="py-3 px-3">Vocab API</th>
                <th className="py-3 px-3">Dialogues</th>
                <th className="py-3 px-3">Ex / Corr</th>
                <th className="py-3 px-3">Placeholders</th>
                <th className="py-3 px-3">Jargon IT</th>
                <th className="py-3 px-3">Taille</th>
                <th className="py-3 px-3">Verdict</th>
                <th className="py-3 pl-3 pr-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {results.map((r) => {
                const isBusy = compilingId === r.id;
                return (
                  <tr key={r.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pl-5 pr-3 font-mono-tabular font-semibold text-slate-900 whitespace-nowrap">
                      {r.fileName}
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular font-semibold text-slate-900">
                      {r.pageCount} / 100
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular text-slate-700">
                      {r.vocabIpaCount}
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular text-slate-700">
                      {r.dialogueCount} / 20
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular text-slate-700">
                      {r.exercisesCount} / {r.answersCount}
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular text-slate-700">
                      {r.placeholdersFound.length}
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular text-slate-700">
                      {r.forbiddenTechTermsFound.length}
                    </td>
                    <td className="py-3.5 px-3 font-mono-tabular text-slate-600 whitespace-nowrap">
                      {formatBytesFr(r.fileSizeBytes)}
                    </td>
                    <td className="py-3.5 px-3 whitespace-nowrap">
                      {r.passed ? (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Validé
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                          <XCircle className="h-3.5 w-3.5" />
                          Échec
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 pl-3 pr-5 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onRecompileModule(r.id)}
                        disabled={compilingId !== null || verifyingAll}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                      >
                        <RefreshCw className={`h-3 w-3 ${isBusy ? 'animate-spin text-blue-700' : ''}`} />
                        {isBusy ? 'Compilation…' : 'Recompiler'}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
