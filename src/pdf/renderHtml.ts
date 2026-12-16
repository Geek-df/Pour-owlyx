import {
  PHONETICS_PAGE_4_SECTIONS,
  PHONETICS_PAGE_5_SECTIONS,
  type PhoneticRuleSection,
} from '../curriculum/phoneticsGuide';
import type {
  DialoguePage,
  ExerciseItem,
  FullModuleContent,
  GrammarPage,
  VocabEntry,
} from '../curriculum/types';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function pad3(n: number): string {
  return String(n).padStart(3, '0');
}

function renderPageFrame(
  metaCode: string,
  moduleNum: number,
  cefrLevel: string,
  sectionLabel: string,
  pageNumber: number,
  bodyHtml: string
): string {
  return `<section class="pdf-page" data-page="${pageNumber}">
  <header class="running-header">
    <div class="rh-left"><strong>OWLYX AI</strong> · Module ${pad3(moduleNum)} / 800 · ${esc(cefrLevel)}</div>
    <div class="rh-right">${esc(sectionLabel)}</div>
  </header>
  <div class="page-body">
    ${bodyHtml}
  </div>
  <footer class="running-footer">
    <span>${esc(metaCode)}.pdf — Anglais Général · Collection Owlyx AI</span>
    <span class="page-counter">Page ${pageNumber} / 100</span>
  </footer>
</section>`;
}

function renderCoverPage(mod: FullModuleContent): string {
  const { meta } = mod;
  return `<section class="pdf-page cover-page" data-page="1">
  <div class="cover-top">
    <div class="cover-brand">
      <div class="brand-mark">OA</div>
      <div>
        <div class="brand-name">OWLYX AI</div>
        <div class="brand-sub">Collection Officielle · Anglais Général pour Francophones</div>
      </div>
    </div>
    <div class="cover-code">${esc(meta.code)}.pdf</div>
  </div>

  <div class="cover-hero">
    <div class="cover-meta-line">
      <span>MODULE ${pad3(meta.id)} SUR 800</span>
      <span>·</span>
      <span>NIVEAU CECRL ${esc(meta.cefrLevel)} (PALIER ${esc(meta.cefrBand)})</span>
      <span>·</span>
      <span>100 PAGES</span>
    </div>
    <h1 class="cover-title-fr">${esc(meta.titleFr)}</h1>
    <div class="cover-title-en">${esc(meta.titleEn)}</div>
    <p class="cover-summary">${esc(meta.summaryFr)}</p>
    <div class="cover-domain-bar">
      <div><strong>Domaine :</strong> ${esc(meta.domain)}</div>
      <div><strong>Accent enseigné :</strong> Anglais britannique (RP) &amp; variantes américaines (US)</div>
    </div>
  </div>

  <div class="cover-architecture">
    <div class="arch-heading">Architecture pédagogique complète sur 100 pages</div>
    <div class="arch-grid">
      <div class="arch-item">
        <div class="arch-pages">Pages 1–5</div>
        <div class="arch-title">Cadrage &amp; Phonétique API</div>
        <div class="arch-desc">Sommaire détaillé, objectifs, plan d’étude sur 10 jours et guide d’accent anglais pour francophones.</div>
      </div>
      <div class="arch-item">
        <div class="arch-pages">Pages 6–35</div>
        <div class="arch-title">150 Mots &amp; Expressions clés</div>
        <div class="arch-desc">6 sous-thèmes progressifs avec API RP/US, accent tonique, exemples bilingues et notes de pièges.</div>
      </div>
      <div class="arch-item">
        <div class="arch-pages">Pages 36–55</div>
        <div class="arch-title">20 Fiches Grammaire &amp; Usage</div>
        <div class="arch-desc">Structures utiles, nuances de registre, prépositions, modaux, connecteurs et faux amis.</div>
      </div>
      <div class="arch-item">
        <div class="arch-pages">Pages 56–75</div>
        <div class="arch-title">20 Dialogues bilingues réalistes</div>
        <div class="arch-desc">Scènes authentiques de 8 répliques en regard EN/FR + 80 expressions phonétisées en contexte.</div>
      </div>
      <div class="arch-item">
        <div class="arch-pages">Pages 76–90</div>
        <div class="arch-title">60 Exercices progressifs</div>
        <div class="arch-desc">QCM, phrases à trous, pièges francophones, reformulations, nuances et remise en ordre.</div>
      </div>
      <div class="arch-item">
        <div class="arch-pages">Pages 91–100</div>
        <div class="arch-title">Corrigé intégral expliqué</div>
        <div class="arch-desc">Aligné 1 pour 1 avec les 60 exercices, avec justification pédagogique précise en français.</div>
      </div>
    </div>
  </div>

  <footer class="running-footer cover-footer">
    <span>${esc(meta.code)}.pdf — Série 001 à 800 · Anglais Général</span>
    <span class="page-counter">Page 1 / 100</span>
  </footer>
</section>`;
}

function renderTocPage(mod: FullModuleContent): string {
  const { meta, grammarPages, dialogues } = mod;
  const vocabRows = meta.subThemes
    .map((st, idx) => {
      const pStart = 6 + idx * 5;
      const pEnd = pStart + 4;
      const vStart = idx * 25 + 1;
      const vEnd = vStart + 24;
      return `<div class="toc-sub-row">
        <span>Sous-thème ${idx + 1} · ${esc(st)} (entrées ${vStart}–${vEnd})</span>
        <span class="toc-pg">p. ${pStart}–${pEnd}</span>
      </div>`;
    })
    .join('');

  const grammarList = grammarPages
    .map((g) => `<div class="toc-mini-row"><span>${g.pageOffset}. ${esc(g.title)}</span><span class="toc-pg">p. ${35 + g.pageOffset}</span></div>`)
    .join('');

  const dialogueList = dialogues
    .map((d) => `<div class="toc-mini-row"><span>Scène ${d.sceneNumber} · ${esc(d.title)}</span><span class="toc-pg">p. ${55 + d.sceneNumber}</span></div>`)
    .join('');

  const body = `
    <h2 class="section-h2">Sommaire détaillé du module ${pad3(meta.id)}</h2>
    <p class="lead-p">Ce manuel autonome de 100 pages couvre l’ensemble du thème « ${esc(meta.titleFr)} » (niveau ${esc(meta.cefrLevel)}). Chaque section correspond à une étape précise d’acquisition active.</p>

    <div class="toc-block">
      <div class="toc-major"><span>1. Présentation, objectifs, plan d’étude &amp; guide d’accent API</span><span class="toc-pg">Pages 1–5</span></div>
      <div class="toc-sub-row"><span>Couverture du module &amp; architecture pédagogique</span><span class="toc-pg">p. 1</span></div>
      <div class="toc-sub-row"><span>Sommaire détaillé</span><span class="toc-pg">p. 2</span></div>
      <div class="toc-sub-row"><span>Objectifs concrets, plan d’étude sur 10 jours &amp; méthode active</span><span class="toc-pg">p. 3</span></div>
      <div class="toc-sub-row"><span>Guide pratique de l’accent anglais et de la phonétique API (RP &amp; US)</span><span class="toc-pg">p. 4–5</span></div>
    </div>

    <div class="toc-block">
      <div class="toc-major"><span>2. Vocabulaire &amp; expressions clés (150 entrées phonétisées)</span><span class="toc-pg">Pages 6–35</span></div>
      ${vocabRows}
    </div>

    <div class="toc-two-col">
      <div class="toc-block">
        <div class="toc-major"><span>3. Grammaire, tournures &amp; pièges (20 fiches)</span><span class="toc-pg">Pages 36–55</span></div>
        ${grammarList}
      </div>
      <div class="toc-block">
        <div class="toc-major"><span>4. Dialogues bilingues (20 scènes)</span><span class="toc-pg">Pages 56–75</span></div>
        ${dialogueList}
      </div>
    </div>

    <div class="toc-block">
      <div class="toc-major"><span>5. Entraînement progressif (60 exercices) &amp; Corrigé détaillé</span><span class="toc-pg">Pages 76–100</span></div>
      <div class="toc-sub-row"><span>Exercices 1–15 : QCM de vocabulaire en contexte</span><span class="toc-pg">p. 76–79</span></div>
      <div class="toc-sub-row"><span>Exercices 16–30 : Phrases à trous et collocations</span><span class="toc-pg">p. 79–83</span></div>
      <div class="toc-sub-row"><span>Exercices 31–50 : Pièges francophones, reformulations &amp; nuances</span><span class="toc-pg">p. 83–88</span></div>
      <div class="toc-sub-row"><span>Exercices 51–60 : Remise en ordre de répliques authentiques</span><span class="toc-pg">p. 88–90</span></div>
      <div class="toc-sub-row"><span>Corrigés 1–60 : Réponses exactes et explications pédagogiques en français</span><span class="toc-pg">p. 91–100</span></div>
    </div>
  `;

  return renderPageFrame(meta.code, meta.id, meta.cefrLevel, 'Sommaire détaillé', 2, body);
}

function renderObjectivesPage(mod: FullModuleContent): string {
  const { meta, objectives, studyPlan } = mod;
  const objList = objectives
    .map((o, idx) => `<li><span class="obj-num">0${idx + 1}</span><span>${esc(o)}</span></li>`)
    .join('');

  const planRows = studyPlan
    .map(
      (step) => `<tr>
      <td><strong>${esc(step.day)}</strong></td>
      <td>${esc(step.focus)}</td>
      <td class="mono">${esc(step.pages)}</td>
      <td class="mono">${esc(step.duration)}</td>
    </tr>`
    )
    .join('');

  const body = `
    <h2 class="section-h2">Objectifs pédagogiques &amp; plan d’étude conseillé</h2>
    <p class="lead-p">À l’issue de ce module ${pad3(meta.id)} (« ${esc(meta.titleFr)} »), vous maîtriserez un socle immédiatement mobilisable à l’oral comme à l’écrit en anglais général.</p>

    <div class="panel-box">
      <div class="panel-title">Ce que vous saurez faire concrètement</div>
      <ul class="obj-list">${objList}</ul>
    </div>

    <div class="panel-box">
      <div class="panel-title">Plan d’étude recommandé sur 10 jours (rythme progressif)</div>
      <table class="clean-table">
        <thead>
          <tr>
            <th style="width: 15%">Étape</th>
            <th style="width: 53%">Programme de travail</th>
            <th style="width: 16%">Pages</th>
            <th style="width: 16%">Durée</th>
          </tr>
        </thead>
        <tbody>${planRows}</tbody>
      </table>
    </div>

    <div class="method-grid">
      <div class="method-card">
        <div class="method-title">1. Lire à voix haute dès le premier jour</div>
        <p>Prononcez chaque terme des pages 6 à 35 à voix haute en respectant la syllabe accentuée (indiquée en MAJUSCULES) et la transcription API. En anglais, le rythme accentuel prime sur la prononciation lettre par lettre.</p>
      </div>
      <div class="method-card">
        <div class="method-title">2. Comparer RP (britannique) et US (américain)</div>
        <p>Choisissez un accent cible cohérent pour parler, tout en apprenant à reconnaître l’autre à l’écoute. Les variantes US sont indiquées systématiquement lorsqu’elles diffèrent de la prononciation britannique RP.</p>
      </div>
      <div class="method-card">
        <div class="method-title">3. Jouer les 20 dialogues en deux temps</div>
        <p>Lisez d’abord la colonne anglaise en cachant le français pour tester votre compréhension, puis cachez l’anglais et essayez de restituer chaque réplique à voix haute à partir du français naturel.</p>
      </div>
      <div class="method-card">
        <div class="method-title">4. Auto-correction active (pages 76–100)</div>
        <p>Rédigez vos réponses aux 60 exercices sans regarder le corrigé, puis vérifiez chaque numéro 1 pour 1 dans les pages 91 à 100 en notant vos points de vigilance pour une révision rapide à J+7.</p>
      </div>
    </div>
  `;

  return renderPageFrame(meta.code, meta.id, meta.cefrLevel, 'Objectifs & Plan d’étude', 3, body);
}

function renderPhoneticsSections(sections: PhoneticRuleSection[]): string {
  return sections
    .map(
      (sec) => `<div class="phon-section">
      <div class="phon-head">
        <span class="phon-title">${esc(sec.title)}</span>
        <span class="phon-sym">${esc(sec.symbols)}</span>
      </div>
      <p class="phon-exp">${esc(sec.explanationFr)}</p>
      <table class="clean-table compact-table">
        <thead>
          <tr>
            <th style="width: 24%">Mots clés</th>
            <th style="width: 25%">API Britannique (RP)</th>
            <th style="width: 20%">Variante US</th>
            <th style="width: 31%">Repère pratique</th>
          </tr>
        </thead>
        <tbody>
          ${sec.examples
            .map(
              (ex) => `<tr>
            <td><strong>${esc(ex.word)}</strong></td>
            <td class="ipa">${esc(ex.rp)}</td>
            <td class="ipa">${ex.us ? esc(ex.us) : 'Identique'}</td>
            <td>${esc(ex.noteFr)}</td>
          </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`
    )
    .join('');
}

function renderPhoneticsPage4(mod: FullModuleContent): string {
  const { meta } = mod;
  const body = `
    <h2 class="section-h2">Guide pratique de l’accent anglais &amp; API (1/2)</h2>
    <p class="lead-p">L’Alphabet Phonétique International (API / IPA) est votre boussole pour prononcer l’anglais sans vous laisser piéger par l’orthographe. Voici les 3 piliers vocaliques et rythmiques essentiels pour un francophone.</p>
    ${renderPhoneticsSections(PHONETICS_PAGE_4_SECTIONS)}
  `;
  return renderPageFrame(meta.code, meta.id, meta.cefrLevel, 'Guide Phonétique API (1/2)', 4, body);
}

function renderPhoneticsPage5(mod: FullModuleContent): string {
  const { meta, phoneticSpotlights } = mod;
  const spotsHtml = phoneticSpotlights
    .map(
      (s) => `<div class="spot-card">
      <div class="spot-top">
        <strong>${esc(s.word)}</strong>
        <span class="ipa">RP ${esc(s.ipaRp)}${s.ipaUs ? ` · US ${esc(s.ipaUs)}` : ''}</span>
      </div>
      <div class="spot-focus">${esc(s.focusSound)}</div>
      <div class="spot-tip">${esc(s.tipFr)}</div>
    </div>`
    )
    .join('');

  const body = `
    <h2 class="section-h2">Guide pratique de l’accent anglais &amp; API (2/2)</h2>
    ${renderPhoneticsSections(PHONETICS_PAGE_5_SECTIONS)}
    <div class="spotlight-wrap">
      <div class="panel-title">Zoom prononciation propre au module ${pad3(meta.id)} : « ${esc(meta.titleFr)} »</div>
      <div class="spot-grid">${spotsHtml}</div>
    </div>
  `;
  return renderPageFrame(meta.code, meta.id, meta.cefrLevel, 'Guide Phonétique API (2/2)', 5, body);
}

function renderVocabPage(
  mod: FullModuleContent,
  pageNumber: number,
  subThemeIdx: number,
  entries: VocabEntry[]
): string {
  const { meta } = mod;
  const subThemeTitle = meta.subThemes[subThemeIdx];
  const cardsHtml = entries
    .map((v) => {
      const usBadge = v.ipaUs ? `<span class="ipa-us">US ${esc(v.ipaUs)}</span>` : '';
      return `<article class="vocab-card">
      <div class="vocab-top">
        <div class="vocab-term-group">
          <span class="vocab-idx">#${String(v.index).padStart(3, '0')}</span>
          <span class="vocab-term">${esc(v.term)}</span>
          <span class="vocab-pos">${esc(v.partOfSpeech)}</span>
        </div>
        <div class="vocab-phon">
          <span class="ipa">RP ${esc(v.ipaRp)}</span>
          ${usBadge}
          <span class="stress-tag">Accent : ${esc(v.stress)}</span>
        </div>
      </div>
      <div class="vocab-fr"><strong>Traduction :</strong> ${esc(v.french)}</div>
      <div class="vocab-ex">
        <span class="ex-en">« ${esc(v.exampleEn)} »</span>
        <span class="ex-sep">—</span>
        <span class="ex-fr">${esc(v.exampleFr)}</span>
      </div>
      <div class="vocab-note"><strong>Note &amp; nuance :</strong> ${esc(v.pitfallNote)}</div>
    </article>`;
    })
    .join('');

  const body = `
    <div class="subtheme-banner">
      <span class="subtheme-kicker">Vocabulaire · Sous-thème ${subThemeIdx + 1} / 6</span>
      <span class="subtheme-title">${esc(subThemeTitle)}</span>
    </div>
    <div class="vocab-stack">${cardsHtml}</div>
  `;

  return renderPageFrame(
    meta.code,
    meta.id,
    meta.cefrLevel,
    `Vocabulaire · Sous-thème ${subThemeIdx + 1}/6`,
    pageNumber,
    body
  );
}

function renderGrammarPage(mod: FullModuleContent, g: GrammarPage, pageNumber: number): string {
  const { meta } = mod;
  const contrastRows = g.contrasts
    .map(
      (c) => `<tr>
      <td class="calque-cell">✗ ${esc(c.frenchCalque)}</td>
      <td class="natural-cell">✓ ${esc(c.naturalEnglish)}</td>
      <td>${esc(c.registerNote)}</td>
    </tr>`
    )
    .join('');

  const examplesHtml = g.examples
    .map(
      (ex) => `<div class="gram-ex-card">
      <div class="gram-ex-en">${esc(ex.en)}</div>
      <div class="gram-ex-fr">${esc(ex.fr)}</div>
      <div class="gram-ex-hl">Structure clé : <strong>${esc(ex.highlight)}</strong></div>
    </div>`
    )
    .join('');

  const body = `
    <div class="gram-header">
      <div class="gram-kicker">Fiche ${String(g.pageOffset).padStart(2, '0')} / 20 · ${esc(g.category)}</div>
      <h2 class="section-h2 gram-title">${esc(g.title)}</h2>
    </div>

    <div class="rule-callout">
      <div class="callout-label">Règle essentielle</div>
      <p>${esc(g.ruleSummary)}</p>
    </div>

    <div class="gram-section">
      <div class="panel-title">Explication pédagogique détaillée</div>
      <p class="gram-text">${esc(g.explanationFr)}</p>
    </div>

    <div class="gram-section">
      <div class="panel-title">Calques francophones à éviter vs anglais naturel</div>
      <table class="clean-table">
        <thead>
          <tr>
            <th style="width: 36%">Erreur / calque fréquent</th>
            <th style="width: 40%">Formule anglaise naturelle</th>
            <th style="width: 24%">Registre / Repère</th>
          </tr>
        </thead>
        <tbody>${contrastRows}</tbody>
      </table>
    </div>

    <div class="gram-section">
      <div class="panel-title">Exemples commentés en contexte</div>
      <div class="gram-ex-grid">${examplesHtml}</div>
    </div>

    <div class="pitfall-grid">
      <div class="pitfall-box">
        <div class="callout-label">Piège fréquent des francophones</div>
        <p>${esc(g.frenchPitfall)}</p>
      </div>
      <div class="takeaway-box">
        <div class="callout-label">À retenir d’un seul coup d’œil</div>
        <p>${esc(g.keyTakeaway)}</p>
      </div>
    </div>
  `;

  return renderPageFrame(
    meta.code,
    meta.id,
    meta.cefrLevel,
    `Grammaire & Usage · Fiche ${g.pageOffset}/20`,
    pageNumber,
    body
  );
}

function renderDialoguePage(mod: FullModuleContent, d: DialoguePage, pageNumber: number): string {
  const { meta } = mod;
  const turnsRows = d.turns
    .map(
      (t, idx) => `<tr class="${idx % 2 === 0 ? 'turn-a' : 'turn-b'}">
      <td class="spk-col">${esc(t.speaker)}</td>
      <td class="en-col">${esc(t.en)}</td>
      <td class="fr-col">${esc(t.fr)}</td>
    </tr>`
    )
    .join('');

  const exprCards = d.keyExpressions
    .map(
      (expr) => `<div class="dlg-expr-card">
      <div class="dlg-expr-top">
        <strong>${esc(expr.en)}</strong>
        <span class="ipa">${esc(expr.ipaRp)}${expr.ipaUs ? ` · US ${esc(expr.ipaUs)}` : ''}</span>
      </div>
      <div class="dlg-expr-fr">${esc(expr.fr)}</div>
      <div class="dlg-expr-note">${esc(expr.note)}</div>
    </div>`
    )
    .join('');

  const body = `
    <div class="dlg-header">
      <div class="dlg-kicker">Mise en situation · Scène ${String(d.sceneNumber).padStart(2, '0')} / 20 · Registre : ${esc(d.register)}</div>
      <h2 class="section-h2 gram-title">${esc(d.title)}</h2>
      <div class="dlg-meta"><strong>Contexte :</strong> ${esc(d.setting)} &nbsp;·&nbsp; <strong>Interlocuteurs :</strong> ${esc(d.participants)}</div>
    </div>

    <table class="dialogue-table">
      <thead>
        <tr>
          <th style="width: 14%">Locuteur</th>
          <th style="width: 44%">Dialogue authentique (English)</th>
          <th style="width: 42%">Traduction naturelle (Français)</th>
        </tr>
      </thead>
      <tbody>${turnsRows}</tbody>
    </table>

    <div class="dlg-expr-wrap">
      <div class="panel-title">4 expressions clés de la scène à retenir et prononcer</div>
      <div class="dlg-expr-grid">${exprCards}</div>
    </div>
  `;

  return renderPageFrame(
    meta.code,
    meta.id,
    meta.cefrLevel,
    `Dialogues bilingues · Scène ${d.sceneNumber}/20`,
    pageNumber,
    body
  );
}

function renderExercisesPage(
  mod: FullModuleContent,
  items: ExerciseItem[],
  pageNumber: number
): string {
  const { meta } = mod;
  const firstNum = items[0].number;
  const lastNum = items[items.length - 1].number;

  const cardsHtml = items
    .map((ex) => {
      const optionsHtml = ex.options
        ? `<div class="qcm-options">${ex.options.map((o) => `<div class="qcm-opt">☐ ${esc(o)}</div>`).join('')}</div>`
        : `<div class="answer-lines"><div class="write-line">Votre réponse : ________________________________________________________________________</div></div>`;

      return `<article class="ex-card">
      <div class="ex-head">
        <span class="ex-num">Exercice ${ex.number}</span>
        <span class="ex-type">${esc(ex.type)}</span>
      </div>
      <div class="ex-instr">${esc(ex.instruction)}</div>
      <div class="ex-prompt">${esc(ex.prompt)}</div>
      ${optionsHtml}
    </article>`;
    })
    .join('');

  const body = `
    <div class="subtheme-banner">
      <span class="subtheme-kicker">Exercices progressifs · Pages 76–90</span>
      <span class="subtheme-title">Exercices ${firstNum} à ${lastNum} sur 60 (corrigé aligné pages 91–100)</span>
    </div>
    <div class="ex-stack">${cardsHtml}</div>
  `;

  return renderPageFrame(
    meta.code,
    meta.id,
    meta.cefrLevel,
    `Exercices ${firstNum}–${lastNum} / 60`,
    pageNumber,
    body
  );
}

function renderAnswersPage(
  mod: FullModuleContent,
  items: ExerciseItem[],
  pageNumber: number
): string {
  const { meta } = mod;
  const firstNum = items[0].number;
  const lastNum = items[items.length - 1].number;

  const cardsHtml = items
    .map(
      (ex) => `<article class="ans-card">
      <div class="ans-head">
        <span class="ans-num">Corrigé ${ex.number}</span>
        <span class="ans-type">${esc(ex.type)}</span>
        <span class="ans-val">Réponse : ${esc(ex.answer)}</span>
      </div>
      <div class="ans-exp">${esc(ex.explanationFr)}</div>
    </article>`
    )
    .join('');

  const body = `
    <div class="subtheme-banner">
      <span class="subtheme-kicker">Corrigé complet &amp; expliqué · Pages 91–100</span>
      <span class="subtheme-title">Corrigés ${firstNum} à ${lastNum} sur 60 (alignement 1 pour 1)</span>
    </div>
    <div class="ans-stack">${cardsHtml}</div>
  `;

  return renderPageFrame(
    meta.code,
    meta.id,
    meta.cefrLevel,
    `Corrigé détaillé · ${firstNum}–${lastNum} / 60`,
    pageNumber,
    body
  );
}

export function renderModuleHtml(mod: FullModuleContent): string {
  const pages: string[] = [];

  // Pages 1..5
  pages.push(renderCoverPage(mod));
  pages.push(renderTocPage(mod));
  pages.push(renderObjectivesPage(mod));
  pages.push(renderPhoneticsPage4(mod));
  pages.push(renderPhoneticsPage5(mod));

  // Pages 6..35 (30 pages x 5 vocab = 150 entries)
  for (let p = 0; p < 30; p++) {
    const subThemeIdx = Math.floor(p / 5);
    const slice = mod.vocab.slice(p * 5, p * 5 + 5);
    pages.push(renderVocabPage(mod, 6 + p, subThemeIdx, slice));
  }

  // Pages 36..55 (20 grammar pages)
  for (let i = 0; i < 20; i++) {
    pages.push(renderGrammarPage(mod, mod.grammarPages[i], 36 + i));
  }

  // Pages 56..75 (20 dialogue pages)
  for (let i = 0; i < 20; i++) {
    pages.push(renderDialoguePage(mod, mod.dialogues[i], 56 + i));
  }

  // Pages 76..90 (15 pages x 4 exercises = 60 exercises)
  for (let p = 0; p < 15; p++) {
    const slice = mod.exercises.slice(p * 4, p * 4 + 4);
    pages.push(renderExercisesPage(mod, slice, 76 + p));
  }

  // Pages 91..100 (10 pages x 6 answers = 60 answers)
  for (let p = 0; p < 10; p++) {
    const slice = mod.exercises.slice(p * 6, p * 6 + 6);
    pages.push(renderAnswersPage(mod, slice, 91 + p));
  }

  if (pages.length !== 100) {
    throw new Error(`Expected 100 rendered pages, got ${pages.length}`);
  }

  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="UTF-8" />
<title>${esc(mod.meta.code)} — ${esc(mod.meta.titleFr)}</title>
<style>
  @page {
    size: A4 portrait;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 210mm;
    background: #FFFFFF;
    color: #0F172A;
    font-family: "Noto Sans", "DejaVu Sans", sans-serif;
    font-size: 9pt;
    line-height: 1.38;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .pdf-page {
    width: 210mm;
    height: 297mm;
    max-height: 297mm;
    padding: 11mm 13mm 10mm 13mm;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #FFFFFF;
  }
  .pdf-page:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .running-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 0.8pt solid #CBD5E1;
    padding-bottom: 2.2mm;
    margin-bottom: 3.5mm;
    font-size: 7.5pt;
    color: #475569;
    flex-shrink: 0;
  }
  .rh-left strong {
    color: #0F172A;
    letter-spacing: 0.04em;
  }
  .rh-right {
    font-weight: 600;
    color: #1D4ED8;
  }
  .page-body {
    flex: 1;
    min-height: 0;
    display: flex;
    flex-direction: column;
  }
  .running-footer {
    margin-top: auto;
    padding-top: 2.2mm;
    border-top: 0.6pt solid #E2E8F0;
    display: flex;
    justify-content: space-between;
    font-size: 7.3pt;
    color: #64748B;
    flex-shrink: 0;
  }
  .page-counter {
    font-family: "JetBrains Mono", "DejaVu Sans Mono", monospace;
    font-weight: 600;
    color: #0F172A;
  }
  .ipa, .mono {
    font-family: "DejaVu Sans", "Noto Sans", sans-serif;
  }

  /* Cover Page */
  .cover-page {
    padding: 16mm 16mm 11mm 16mm;
    background: linear-gradient(180deg, #F8FAFC 0%, #FFFFFF 38%, #FFFFFF 100%);
  }
  .cover-top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-bottom: 5mm;
    border-bottom: 1.5pt solid #0F172A;
  }
  .cover-brand {
    display: flex;
    align-items: center;
    gap: 3.5mm;
  }
  .brand-mark {
    width: 11mm;
    height: 11mm;
    background: #1D4ED8;
    color: #FFFFFF;
    font-weight: 800;
    font-size: 11pt;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 2mm;
  }
  .brand-name {
    font-size: 13pt;
    font-weight: 800;
    letter-spacing: 0.06em;
    color: #0F172A;
  }
  .brand-sub {
    font-size: 8pt;
    color: #475569;
  }
  .cover-code {
    font-family: "JetBrains Mono", "DejaVu Sans Mono", monospace;
    font-size: 9pt;
    font-weight: 700;
    color: #1D4ED8;
    border: 0.8pt solid #BFDBFE;
    background: #EFF6FF;
    padding: 1.8mm 3.5mm;
    border-radius: 1.5mm;
  }
  .cover-hero {
    margin-top: 12mm;
    padding: 8mm 8mm;
    background: #0F172A;
    color: #FFFFFF;
    border-radius: 3mm;
  }
  .cover-meta-line {
    display: flex;
    gap: 2.5mm;
    font-size: 8pt;
    font-weight: 700;
    letter-spacing: 0.07em;
    color: #93C5FD;
    margin-bottom: 4mm;
  }
  .cover-title-fr {
    font-size: 21pt;
    line-height: 1.18;
    font-weight: 800;
    margin-bottom: 3mm;
    color: #FFFFFF;
  }
  .cover-title-en {
    font-size: 12pt;
    font-weight: 500;
    color: #CBD5E1;
    margin-bottom: 5mm;
  }
  .cover-summary {
    font-size: 9.5pt;
    line-height: 1.48;
    color: #E2E8F0;
    margin-bottom: 5.5mm;
  }
  .cover-domain-bar {
    display: flex;
    justify-content: space-between;
    gap: 4mm;
    padding-top: 4mm;
    border-top: 0.6pt solid #334155;
    font-size: 8pt;
    color: #CBD5E1;
  }
  .cover-domain-bar strong { color: #FFFFFF; }
  .cover-architecture {
    margin-top: 9mm;
  }
  .arch-heading {
    font-size: 10pt;
    font-weight: 700;
    color: #0F172A;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-bottom: 4mm;
  }
  .arch-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3.5mm;
  }
  .arch-item {
    border: 0.7pt solid #E2E8F0;
    border-radius: 2mm;
    padding: 3.5mm 4mm;
    background: #F8FAFC;
  }
  .arch-pages {
    font-family: "JetBrains Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.5pt;
    font-weight: 700;
    color: #1D4ED8;
    margin-bottom: 1mm;
  }
  .arch-title {
    font-size: 9pt;
    font-weight: 700;
    color: #0F172A;
    margin-bottom: 1mm;
  }
  .arch-desc {
    font-size: 7.8pt;
    line-height: 1.35;
    color: #475569;
  }

  /* Headings & common blocks */
  .section-h2 {
    font-size: 13pt;
    font-weight: 800;
    color: #0F172A;
    margin-bottom: 2mm;
    letter-spacing: -0.01em;
  }
  .lead-p {
    font-size: 8.4pt;
    color: #334155;
    margin-bottom: 3.2mm;
    line-height: 1.4;
  }
  .panel-box {
    border: 0.7pt solid #E2E8F0;
    border-radius: 2mm;
    padding: 3.5mm 4mm;
    margin-bottom: 3.5mm;
    background: #FFFFFF;
  }
  .panel-title {
    font-size: 8.2pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    color: #1D4ED8;
    margin-bottom: 2mm;
  }

  /* TOC Page */
  .toc-block {
    border: 0.6pt solid #E2E8F0;
    border-radius: 1.8mm;
    padding: 2.3mm 3mm;
    margin-bottom: 2.4mm;
    background: #F8FAFC;
  }
  .toc-major {
    display: flex;
    justify-content: space-between;
    font-weight: 700;
    font-size: 8.3pt;
    color: #0F172A;
    border-bottom: 0.5pt solid #CBD5E1;
    padding-bottom: 1mm;
    margin-bottom: 1.2mm;
  }
  .toc-sub-row {
    display: flex;
    justify-content: space-between;
    font-size: 7.6pt;
    color: #334155;
    padding: 0.55mm 0;
  }
  .toc-two-col {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5mm;
  }
  .toc-mini-row {
    display: flex;
    justify-content: space-between;
    gap: 2mm;
    font-size: 6.7pt;
    line-height: 1.25;
    color: #334155;
    padding: 0.35mm 0;
    border-bottom: 0.3pt dotted #E2E8F0;
  }
  .toc-pg {
    font-family: "JetBrains Mono", "DejaVu Sans Mono", monospace;
    font-weight: 600;
    color: #1D4ED8;
    white-space: nowrap;
  }

  /* Objectives Page */
  .obj-list {
    list-style: none;
    display: flex;
    flex-direction: column;
    gap: 2mm;
  }
  .obj-list li {
    display: flex;
    gap: 2.8mm;
    align-items: flex-start;
    font-size: 8.5pt;
    color: #1E293B;
  }
  .obj-num {
    font-family: "JetBrains Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.5pt;
    font-weight: 700;
    color: #1D4ED8;
    background: #EFF6FF;
    padding: 0.5mm 1.8mm;
    border-radius: 1mm;
    flex-shrink: 0;
  }
  .method-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3mm;
  }
  .method-card {
    border: 0.6pt solid #E2E8F0;
    border-radius: 2mm;
    padding: 3mm 3.5mm;
    background: #F8FAFC;
  }
  .method-title {
    font-size: 8.3pt;
    font-weight: 700;
    color: #0F172A;
    margin-bottom: 1.2mm;
  }
  .method-card p {
    font-size: 7.7pt;
    line-height: 1.38;
    color: #334155;
  }

  /* Tables */
  .clean-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 7.9pt;
  }
  .clean-table th {
    background: #F1F5F9;
    color: #0F172A;
    text-align: left;
    padding: 1.6mm 2.2mm;
    border-bottom: 0.8pt solid #CBD5E1;
    font-weight: 700;
  }
  .clean-table td {
    padding: 1.5mm 2.2mm;
    border-bottom: 0.5pt solid #E2E8F0;
    vertical-align: top;
    color: #1E293B;
  }
  .compact-table th, .compact-table td {
    padding: 1.1mm 1.8mm;
    font-size: 7.4pt;
  }

  /* Phonetics Pages 4-5 */
  .phon-section {
    border: 0.6pt solid #E2E8F0;
    border-radius: 1.8mm;
    padding: 2.5mm 3mm;
    margin-bottom: 2.6mm;
    background: #FFFFFF;
  }
  .phon-head {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 2mm;
    margin-bottom: 1mm;
  }
  .phon-title {
    font-size: 8.4pt;
    font-weight: 700;
    color: #0F172A;
  }
  .phon-sym {
    font-size: 7.4pt;
    font-weight: 600;
    color: #1D4ED8;
    white-space: nowrap;
  }
  .phon-exp {
    font-size: 7.5pt;
    line-height: 1.34;
    color: #334155;
    margin-bottom: 1.5mm;
  }
  .spotlight-wrap {
    margin-top: 1.5mm;
    border: 0.7pt solid #BFDBFE;
    background: #F8FAFC;
    border-radius: 2mm;
    padding: 2.4mm 3mm;
  }
  .spot-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2mm;
  }
  .spot-card {
    background: #FFFFFF;
    border: 0.5pt solid #E2E8F0;
    border-radius: 1.4mm;
    padding: 1.6mm 2.2mm;
  }
  .spot-top {
    display: flex;
    justify-content: space-between;
    font-size: 7.7pt;
    margin-bottom: 0.5mm;
  }
  .spot-focus {
    font-size: 7pt;
    font-weight: 600;
    color: #1D4ED8;
    margin-bottom: 0.4mm;
  }
  .spot-tip {
    font-size: 6.9pt;
    line-height: 1.28;
    color: #334155;
  }

  /* Subtheme banner */
  .subtheme-banner {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0F172A;
    color: #FFFFFF;
    padding: 2mm 3.5mm;
    border-radius: 1.8mm;
    margin-bottom: 3mm;
    flex-shrink: 0;
  }
  .subtheme-kicker {
    font-size: 7.4pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #93C5FD;
  }
  .subtheme-title {
    font-size: 8.6pt;
    font-weight: 700;
    color: #FFFFFF;
  }

  /* Vocab Pages 6..35 */
  .vocab-stack {
    display: flex;
    flex-direction: column;
    gap: 2.8mm;
  }
  .vocab-card {
    border: 0.65pt solid #CBD5E1;
    border-radius: 2mm;
    padding: 2.6mm 3.4mm;
    background: #FFFFFF;
  }
  .vocab-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 2mm;
    border-bottom: 0.5pt solid #E2E8F0;
    padding-bottom: 1.3mm;
    margin-bottom: 1.4mm;
  }
  .vocab-term-group {
    display: flex;
    align-items: baseline;
    gap: 1.8mm;
  }
  .vocab-idx {
    font-family: "JetBrains Mono", "DejaVu Sans Mono", monospace;
    font-size: 7.2pt;
    font-weight: 700;
    color: #64748B;
  }
  .vocab-term {
    font-size: 10.2pt;
    font-weight: 800;
    color: #0F172A;
  }
  .vocab-pos {
    font-size: 7.4pt;
    font-style: italic;
    color: #475569;
  }
  .vocab-phon {
    display: flex;
    align-items: baseline;
    gap: 2mm;
    font-size: 7.8pt;
    flex-wrap: wrap;
    justify-content: flex-end;
  }
  .vocab-phon .ipa {
    font-weight: 600;
    color: #1D4ED8;
  }
  .ipa-us {
    color: #0369A1;
    font-weight: 600;
  }
  .stress-tag {
    font-size: 7.2pt;
    color: #334155;
    background: #F1F5F9;
    padding: 0.3mm 1.5mm;
    border-radius: 1mm;
  }
  .vocab-fr {
    font-size: 8.6pt;
    color: #0F172A;
    margin-bottom: 1.1mm;
  }
  .vocab-ex {
    font-size: 8.1pt;
    background: #F8FAFC;
    padding: 1.3mm 2.2mm;
    border-radius: 1.2mm;
    margin-bottom: 1.2mm;
    line-height: 1.34;
  }
  .ex-en {
    font-weight: 600;
    color: #0F172A;
  }
  .ex-sep {
    color: #94A3B8;
    margin: 0 1.2mm;
  }
  .ex-fr {
    color: #475569;
  }
  .vocab-note {
    font-size: 7.6pt;
    color: #334155;
    line-height: 1.32;
  }
  .vocab-note strong {
    color: #B45309;
  }

  /* Grammar Pages 36..55 */
  .gram-header {
    margin-bottom: 3mm;
  }
  .gram-kicker {
    font-size: 7.6pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #1D4ED8;
    margin-bottom: 1mm;
  }
  .gram-title {
    margin-bottom: 0;
  }
  .rule-callout {
    background: #EFF6FF;
    border: 0.8pt solid #BFDBFE;
    border-radius: 2mm;
    padding: 3mm 4mm;
    margin-bottom: 3.5mm;
  }
  .callout-label {
    font-size: 7.4pt;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #1D4ED8;
    margin-bottom: 1mm;
  }
  .rule-callout p {
    font-size: 9pt;
    font-weight: 600;
    color: #0F172A;
    line-height: 1.4;
  }
  .gram-section {
    margin-bottom: 3.8mm;
  }
  .gram-text {
    font-size: 8.6pt;
    line-height: 1.48;
    color: #1E293B;
  }
  .calque-cell {
    color: #B91C1C;
    font-weight: 500;
  }
  .natural-cell {
    color: #047857;
    font-weight: 600;
  }
  .gram-ex-grid {
    display: flex;
    flex-direction: column;
    gap: 2.2mm;
  }
  .gram-ex-card {
    border: 0.6pt solid #E2E8F0;
    border-radius: 1.8mm;
    padding: 2.5mm 3.2mm;
    background: #F8FAFC;
  }
  .gram-ex-en {
    font-size: 8.9pt;
    font-weight: 700;
    color: #0F172A;
    margin-bottom: 0.6mm;
  }
  .gram-ex-fr {
    font-size: 8.3pt;
    color: #475569;
    margin-bottom: 0.8mm;
  }
  .gram-ex-hl {
    font-size: 7.6pt;
    color: #1D4ED8;
  }
  .pitfall-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3mm;
    margin-top: 1mm;
  }
  .pitfall-box {
    border: 0.7pt solid #FDE68A;
    background: #FFFBEB;
    border-radius: 2mm;
    padding: 2.8mm 3.4mm;
  }
  .pitfall-box .callout-label { color: #B45309; }
  .takeaway-box {
    border: 0.7pt solid #A7F3D0;
    background: #ECFDF5;
    border-radius: 2mm;
    padding: 2.8mm 3.4mm;
  }
  .takeaway-box .callout-label { color: #047857; }
  .pitfall-box p, .takeaway-box p {
    font-size: 8pt;
    line-height: 1.4;
    color: #1E293B;
  }

  /* Dialogues Pages 56..75 */
  .dlg-header {
    margin-bottom: 2.8mm;
  }
  .dlg-kicker {
    font-size: 7.4pt;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #1D4ED8;
    margin-bottom: 0.8mm;
  }
  .dlg-meta {
    font-size: 7.9pt;
    color: #475569;
    margin-top: 1mm;
  }
  .dialogue-table {
    width: 100%;
    border-collapse: collapse;
    font-size: 8pt;
    margin-bottom: 3.5mm;
    border: 0.6pt solid #CBD5E1;
  }
  .dialogue-table th {
    background: #0F172A;
    color: #FFFFFF;
    text-align: left;
    padding: 1.8mm 2.4mm;
    font-size: 7.6pt;
  }
  .dialogue-table td {
    padding: 2mm 2.4mm;
    border-bottom: 0.5pt solid #E2E8F0;
    vertical-align: top;
    line-height: 1.35;
  }
  .turn-a { background: #FFFFFF; }
  .turn-b { background: #F8FAFC; }
  .spk-col {
    font-weight: 700;
    color: #1D4ED8;
    white-space: nowrap;
  }
  .en-col {
    font-weight: 600;
    color: #0F172A;
  }
  .fr-col {
    color: #334155;
  }
  .dlg-expr-wrap {
    margin-top: auto;
    border: 0.7pt solid #BFDBFE;
    background: #F8FAFC;
    border-radius: 2mm;
    padding: 2.5mm 3mm;
  }
  .dlg-expr-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.2mm;
  }
  .dlg-expr-card {
    background: #FFFFFF;
    border: 0.5pt solid #CBD5E1;
    border-radius: 1.5mm;
    padding: 2mm 2.5mm;
  }
  .dlg-expr-top {
    display: flex;
    justify-content: space-between;
    gap: 1.5mm;
    font-size: 7.8pt;
    margin-bottom: 0.6mm;
  }
  .dlg-expr-top .ipa {
    color: #1D4ED8;
    font-size: 7.2pt;
    font-weight: 600;
  }
  .dlg-expr-fr {
    font-size: 7.6pt;
    font-weight: 600;
    color: #0F172A;
    margin-bottom: 0.4mm;
  }
  .dlg-expr-note {
    font-size: 7pt;
    color: #475569;
    line-height: 1.28;
  }

  /* Exercises Pages 76..90 */
  .ex-stack {
    display: flex;
    flex-direction: column;
    gap: 3.5mm;
  }
  .ex-card {
    border: 0.7pt solid #CBD5E1;
    border-radius: 2mm;
    padding: 3.2mm 3.8mm;
    background: #FFFFFF;
  }
  .ex-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.4mm;
  }
  .ex-num {
    font-size: 9pt;
    font-weight: 800;
    color: #1D4ED8;
  }
  .ex-type {
    font-size: 7.4pt;
    font-weight: 700;
    color: #334155;
    background: #F1F5F9;
    padding: 0.5mm 2mm;
    border-radius: 1mm;
  }
  .ex-instr {
    font-size: 7.9pt;
    font-style: italic;
    color: #475569;
    margin-bottom: 1.4mm;
  }
  .ex-prompt {
    font-size: 8.8pt;
    font-weight: 600;
    color: #0F172A;
    margin-bottom: 2.2mm;
    line-height: 1.4;
  }
  .qcm-options {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.6mm 4mm;
    font-size: 8.4pt;
    color: #1E293B;
  }
  .answer-lines {
    margin-top: 2mm;
    padding-top: 1.5mm;
    font-size: 8pt;
    color: #64748B;
  }
  .write-line {
    letter-spacing: 0.02em;
  }

  /* Answer Keys Pages 91..100 */
  .ans-stack {
    display: flex;
    flex-direction: column;
    gap: 2.6mm;
  }
  .ans-card {
    border: 0.65pt solid #CBD5E1;
    border-radius: 1.8mm;
    padding: 2.4mm 3.2mm;
    background: #F8FAFC;
  }
  .ans-head {
    display: flex;
    align-items: baseline;
    gap: 2.2mm;
    flex-wrap: wrap;
    margin-bottom: 1mm;
  }
  .ans-num {
    font-size: 8.5pt;
    font-weight: 800;
    color: #047857;
    white-space: nowrap;
  }
  .ans-type {
    font-size: 7pt;
    color: #64748B;
    font-weight: 600;
  }
  .ans-val {
    font-size: 8.3pt;
    font-weight: 700;
    color: #0F172A;
  }
  .ans-exp {
    font-size: 7.7pt;
    line-height: 1.35;
    color: #334155;
  }
</style>
</head>
<body>
${pages.join('\n')}
</body>
</html>`;
}
