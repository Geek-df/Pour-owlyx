import type { FullModuleContent, PhoneticSpotlight, ThemeCatalogEntry } from '../types';
import { buildFullModule, type DialogueSeed, type GrammarSeed, type VocabTuple } from '../modules/builder';

export interface BatchModuleSpec {
  id: number;
  domain: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  subThemes: [string, string, string, string, string, string];
  placeEn: string;
  placeFr: string;
  roleEn: string;
  roleFr: string;
  actionEn: string;
  actionFr: string;
  topicNounEn: string;
  topicNounFr: string;
  objectives: string[];
  phoneticSpotlights: PhoneticSpotlight[];
  ukUsPairs: [
    [uk: string, ukIpa: string, us: string, usIpa: string, fr: string],
    [uk: string, ukIpa: string, us: string, usIpa: string, fr: string],
    [uk: string, ukIpa: string, us: string, usIpa: string, fr: string],
  ];
  falseFriends: [
    [calque: string, natural: string, note: string],
    [calque: string, natural: string, note: string],
    [calque: string, natural: string, note: string],
  ];
  // Exactly 30 core bespoke vocabulary entries (5 per sub-theme 0..5)
  coreVocab: VocabTuple[];
}

function primaryHead(term: string): string {
  return term.split('/')[0].replace(/\s*\([^)]*\)/g, '').trim();
}

function stripIpa(ipa: string): string {
  const first = ipa.split('·')[0].trim();
  return first.replace(/^\/+|\/+$/g, '').trim();
}

function wrapIpa(inner: string): string {
  return `/${inner.replace(/\/+/g, '').replace(/\s+/g, ' ').trim()}/`;
}

function indefiniteArticle(word: string): 'a' | 'an' {
  const w = word.toLowerCase().trim();
  if (/^(hour|honest|honour|heir)/.test(w)) return 'an';
  if (/^(uni|use|eur|one|once|uk)/.test(w)) return 'a';
  return /^[aeiou]/.test(w) ? 'an' : 'a';
}

function artIpa(art: 'a' | 'an'): string {
  return art === 'an' ? 'ən' : 'ə';
}

function isVerb(pos: string, term: string): boolean {
  return /^v\.|^phr\.\s*v\./i.test(pos) || /^to\s+/i.test(term);
}

function isAdj(pos: string): boolean {
  return /^adj\./i.test(pos);
}

function isPlural(pos: string): boolean {
  return /n\.\s*pl\./i.test(pos);
}

function isUncountable(pos: string): boolean {
  return /uncount/i.test(pos);
}

function isSingularNoun(pos: string, term: string): boolean {
  return /^n\./i.test(pos) && !isPlural(pos) && !isUncountable(pos) && !isVerb(pos, term);
}

function stripTo(term: string): string {
  return primaryHead(term).replace(/^to\s+/i, '').trim();
}

function stripToIpa(ipa: string): string {
  return stripIpa(ipa).replace(/^t[əuː]+\s+/, '').trim();
}

function cleanFr(fr: string): string {
  return fr.split(',')[0].split('/')[0].replace(/\s*\([^)]*\)/g, '').trim();
}

function lowerFirst(s: string): string {
  if (!s) return s;
  if (/^[A-Z]{2,}/.test(s)) return s;
  return s.charAt(0).toLowerCase() + s.slice(1);
}

function buildDerivedEntriesForSubTheme(
  spec: BatchModuleSpec,
  subIdx: number,
  cores: VocabTuple[],
  usedTerms: Set<string>
): VocabTuple[] {
  const out: VocabTuple[] = [];
  const pushUnique = (tuple: VocabTuple) => {
    const key = tuple[1].toLowerCase().trim();
    if (!usedTerms.has(key)) {
      usedTerms.add(key);
      out.push(tuple);
    }
  };

  // 1. First, all 5 hand-authored core entries for this sub-theme
  for (const c of cores) {
    pushUnique(c);
  }

  // 2. Build 4 natural, grammatically tailored contextual entries per core term (5 × 4 = 20 → total 25/sub-theme)
  for (let i = 0; i < cores.length; i++) {
    const [, rawTerm, pos, rawIpaRp, rawIpaUs, stress, rawFr] = cores[i];
    const head = primaryHead(rawTerm);
    const ipa = stripIpa(rawIpaRp);
    const usIpa = rawIpaUs ? stripIpa(rawIpaUs) : '';
    const fr = cleanFr(rawFr);
    const placeEn = spec.placeEn;
    const placeFr = spec.placeFr;

    if (isVerb(pos, head)) {
      const base = stripTo(head);
      const vIpa = stripToIpa(rawIpaRp);
      const vUs = usIpa ? stripToIpa(usIpa) : '';

      pushUnique([
        subIdx,
        `Can I ${base} here?`,
        'phr.',
        wrapIpa(`kæn aɪ ${vIpa} hɪə`),
        vUs ? wrapIpa(`kæn aɪ ${vUs} hɪr`) : '',
        `can I ${stress}`,
        `Puis-je ${lowerFirst(fr)} ici ?`,
        `Excuse me, can I ${base} here ${placeEn}?`,
        `Excusez-moi, puis-je ${lowerFirst(fr)} ici ${placeFr} ?`,
        `Après « can », utilisez toujours la base verbale sans « to » (« can I ${base} »).`,
      ]);

      pushUnique([
        subIdx,
        `I need to ${base}`,
        'phr.',
        wrapIpa(`aɪ niːd tə ${vIpa}`),
        vUs ? wrapIpa(`aɪ niːd tə ${vUs}`) : '',
        `NEED to ${stress}`,
        `J’ai besoin de ${lowerFirst(fr)}`,
        `I need to ${base} before we leave ${placeEn}.`,
        `J’ai besoin de ${lowerFirst(fr)} avant que nous partions ${placeFr}.`,
        `« Need to + base verbale » exprime une nécessité pratique très courante au quotidien.`,
      ]);

      pushUnique([
        subIdx,
        `Could you help me ${base}?`,
        'phr.',
        wrapIpa(`kʊd juː help miː ${vIpa}`),
        vUs ? wrapIpa(`kʊd juː help miː ${vUs}`) : '',
        `HELP me ${stress}`,
        `Pourriez-vous m’aider à ${lowerFirst(fr)} ?`,
        `Excuse me, could you help me ${base}, please?`,
        `Excusez-moi, pourriez-vous m’aider à ${lowerFirst(fr)}, s’il vous plaît ?`,
        `En anglais moderne, « help someone + base verbale » s’utilise très souvent sans « to ».`,
      ]);

      pushUnique([
        subIdx,
        `Don’t forget to ${base}`,
        'phr.',
        wrapIpa(`dəʊnt fəˈɡet tə ${vIpa}`),
        vUs ? wrapIpa(`doʊnt fɚˈɡet tə ${vUs}`) : wrapIpa(`doʊnt fɚˈɡet tə ${vIpa}`),
        `for-GET to ${stress}`,
        `N’oubliez pas de ${lowerFirst(fr)}`,
        `Don’t forget to ${base} when you are ${placeEn}.`,
        `N’oubliez pas de ${lowerFirst(fr)} quand vous êtes ${placeFr}.`,
        `« Forget to + V » = penser à faire une action à venir.`,
      ]);
    } else if (isAdj(pos)) {
      const adj = lowerFirst(head);
      pushUnique([
        subIdx,
        `really ${adj}`,
        'adj. phr.',
        wrapIpa(`ˈrɪə.li ${ipa}`),
        usIpa ? wrapIpa(`ˈrɪ.li ${usIpa}`) : wrapIpa(`ˈrɪ.li ${ipa}`),
        `REAL-ly ${stress}`,
        `vraiment ${lowerFirst(fr)}`,
        `Everything feels really ${adj} ${placeEn} today.`,
        `Tout semble vraiment ${lowerFirst(fr)} ${placeFr} aujourd’hui.`,
        `« Really » est plus naturel et vivant que « very » à l’oral familier et courant.`,
      ]);

      pushUnique([
        subIdx,
        `a bit too ${adj}`,
        'adj. phr.',
        wrapIpa(`ə bɪt tuː ${ipa}`),
        usIpa ? wrapIpa(`ə bɪt tuː ${usIpa}`) : '',
        `too ${stress}`,
        `un peu trop ${lowerFirst(fr)}`,
        `I’m afraid this option is a bit too ${adj} for me.`,
        `Je crains que cette option ne soit un peu trop ${lowerFirst(fr)} pour moi.`,
        `« A bit too + adjectif » adoucit poliment une critique ou un refus.`,
      ]);

      pushUnique([
        subIdx,
        `quite ${adj}`,
        'adj. phr.',
        wrapIpa(`kwaɪt ${ipa}`),
        usIpa ? wrapIpa(`kwaɪt ${usIpa}`) : '',
        `QUITE ${stress}`,
        `assez / plutôt ${lowerFirst(fr)}`,
        `It’s usually quite ${adj} ${placeEn} in the morning.`,
        `C’est en général assez ${lowerFirst(fr)} ${placeFr} le matin.`,
        `Faux ami fréquent : « quite » (/kwaɪt/, assez) ≠ « quiet » (/ˈkwaɪ.ət/, calme).`,
      ]);

      pushUnique([
        subIdx,
        `Is it ${adj} enough?`,
        'phr.',
        wrapIpa(`ɪz ɪt ${ipa} ɪˈnʌf`),
        usIpa ? wrapIpa(`ɪz ɪt ${usIpa} ɪˈnʌf`) : '',
        `${stress} e-NOUGH`,
        `Est-ce assez ${lowerFirst(fr)} ?`,
        `Just to check, is it ${adj} enough for today?`,
        `Juste pour vérifier, est-ce assez ${lowerFirst(fr)} pour aujourd’hui ?`,
        `Retenez l’ordre : adjectif + « enough » (jamais « enough ${adj} » !).`,
      ]);
    } else if (isPlural(pos)) {
      const noun = lowerFirst(head);
      pushUnique([
        subIdx,
        `these ${noun}`,
        'n. phr.',
        wrapIpa(`ðiːz ${ipa}`),
        usIpa ? wrapIpa(`ðiːz ${usIpa}`) : '',
        `THESE ${stress}`,
        `ces ${lowerFirst(fr)}`,
        `Could you check these ${noun} for me, please?`,
        `Pourriez-vous vérifier ces ${lowerFirst(fr)} pour moi, s’il vous plaît ?`,
        `« These » (/ðiːz/, voyelle longue) s’emploie uniquement devant un pluriel proche.`,
      ]);

      pushUnique([
        subIdx,
        `any ${noun} available`,
        'n. phr.',
        wrapIpa(`ˈen.i ${ipa} əˈveɪ.lə.bəl`),
        usIpa ? wrapIpa(`ˈen.i ${usIpa} əˈveɪ.lə.bəl`) : '',
        `AN-y ${stress}`,
        `des ${lowerFirst(fr)} disponibles`,
        `Do you have any ${noun} available ${placeEn} today?`,
        `Avez-vous des ${lowerFirst(fr)} disponibles ${placeFr} aujourd’hui ?`,
        `Dans une question ouverte sur la disponibilité, employez « any » + pluriel.`,
      ]);

      pushUnique([
        subIdx,
        `how many ${noun}`,
        'interrog.',
        wrapIpa(`haʊ ˈmen.i ${ipa}`),
        usIpa ? wrapIpa(`haʊ ˈmen.i ${usIpa}`) : '',
        `how MA-ny ${stress}`,
        `combien de ${lowerFirst(fr)}`,
        `How many ${noun} do we need for ${spec.topicNounEn}?`,
        `De combien de ${lowerFirst(fr)} avons-nous besoin pour ${spec.topicNounFr} ?`,
        `Devant un nom pluriel dénombrable, utilisez toujours « how many » (jamais « how much »).`,
      ]);

      pushUnique([
        subIdx,
        `some extra ${noun}`,
        'n. phr.',
        wrapIpa(`sʌm ˈek.strə ${ipa}`),
        usIpa ? wrapIpa(`sʌm ˈek.strə ${usIpa}`) : '',
        `EX-tra ${stress}`,
        `quelques ${lowerFirst(fr)} supplémentaires`,
        `Could we have some extra ${noun}, please?`,
        `Pourrions-nous avoir quelques ${lowerFirst(fr)} supplémentaires, s’il vous plaît ?`,
        `Dans une demande polie (« Could we have…? »), on emploie « some » (et non « any »).`,
      ]);
    } else if (isUncountable(pos)) {
      const noun = lowerFirst(head);
      pushUnique([
        subIdx,
        `some ${noun}`,
        'n. phr.',
        wrapIpa(`sʌm ${ipa}`),
        usIpa ? wrapIpa(`sʌm ${usIpa}`) : '',
        `some ${stress}`,
        `un peu de / du ${lowerFirst(fr)}`,
        `I’d like some ${noun} when I’m ${placeEn}.`,
        `J’aimerais un peu de ${lowerFirst(fr)} quand je suis ${placeFr}.`,
        `Nom indénombrable : pas d’article « a/an » ni de « -s » final (« some ${noun} »).`,
      ]);

      pushUnique([
        subIdx,
        `how much ${noun}`,
        'interrog.',
        wrapIpa(`haʊ mʌtʃ ${ipa}`),
        usIpa ? wrapIpa(`haʊ mʌtʃ ${usIpa}`) : '',
        `how MUCH ${stress}`,
        `combien de ${lowerFirst(fr)}`,
        `How much ${noun} do I need to plan for?`,
        `Combien de ${lowerFirst(fr)} dois-je prévoir ?`,
        `Avec un nom indénombrable, on pose toujours la question avec « how much ».`,
      ]);

      pushUnique([
        subIdx,
        `enough ${noun}`,
        'n. phr.',
        wrapIpa(`ɪˈnʌf ${ipa}`),
        usIpa ? wrapIpa(`ɪˈnʌf ${usIpa}`) : '',
        `e-NOUGH ${stress}`,
        `assez de ${lowerFirst(fr)}`,
        `Do we have enough ${noun} for today?`,
        `Avons-nous assez de ${lowerFirst(fr)} pour aujourd’hui ?`,
        `« Enough » se place AVANT un nom, sans préposition « of » (« enough ${noun} »).`,
      ]);

      pushUnique([
        subIdx,
        `no ${noun} left`,
        'phr.',
        wrapIpa(`nəʊ ${ipa} left`),
        usIpa ? wrapIpa(`noʊ ${usIpa} left`) : wrapIpa(`noʊ ${ipa} left`),
        `no ${stress} LEFT`,
        `plus de ${lowerFirst(fr)} disponible`,
        `I’m sorry, there is no ${noun} left right now.`,
        `Je suis désolé, il n’y a plus de ${lowerFirst(fr)} en ce moment.`,
        `« There is no … left » traduit très naturellement « il n’y a plus de… ».`,
      ]);
    } else if (isSingularNoun(pos, head)) {
      const noun = head;
      const art = indefiniteArticle(noun);
      const aIpa = artIpa(art);

      pushUnique([
        subIdx,
        `Could I have ${art} ${lowerFirst(noun)}?`,
        'phr.',
        wrapIpa(`kʊd aɪ hæv ${aIpa} ${ipa}`),
        usIpa ? wrapIpa(`kʊd aɪ hæv ${aIpa} ${usIpa}`) : '',
        `COULD I have ${stress}`,
        `Puis-je avoir un(e) ${lowerFirst(fr)} ?`,
        `Excuse me, could I have ${art} ${lowerFirst(noun)}, please?`,
        `Excusez-moi, puis-je avoir un(e) ${lowerFirst(fr)}, s’il vous plaît ?`,
        `Formule de politesse n° 1 au comptoir ; vérifiez bien « ${art} » devant « ${lowerFirst(noun)} ».`,
      ]);

      pushUnique([
        subIdx,
        `this ${lowerFirst(noun)}`,
        'n. phr.',
        wrapIpa(`ðɪs ${ipa}`),
        usIpa ? wrapIpa(`ðɪs ${usIpa}`) : '',
        `THIS ${stress}`,
        `ce / cette ${lowerFirst(fr)}`,
        `How much is this ${lowerFirst(noun)} ${placeEn}?`,
        `Combien coûte ce/cette ${lowerFirst(fr)} ${placeFr} ?`,
        `Prononcez « this » avec /ð/ sonore et /ɪ/ bref (jamais /ziːs/).`,
      ]);

      pushUnique([
        subIdx,
        `the right ${lowerFirst(noun)}`,
        'n. phr.',
        wrapIpa(`ðə raɪt ${ipa}`),
        usIpa ? wrapIpa(`ðə raɪt ${usIpa}`) : '',
        `RIGHT ${stress}`,
        `le bon / la bonne ${lowerFirst(fr)}`,
        `Could you help me choose the right ${lowerFirst(noun)}?`,
        `Pourriez-vous m’aider à choisir le/la bon(ne) ${lowerFirst(fr)} ?`,
        `« The right + nom » traduit « le bon / la bonne » (adapté à la situation).`,
      ]);

      pushUnique([
        subIdx,
        `another ${lowerFirst(noun)}`,
        'n. phr.',
        wrapIpa(`əˈnʌð.ə ${ipa}`),
        usIpa ? wrapIpa(`əˈnʌð.ɚ ${usIpa}`) : wrapIpa(`əˈnʌð.ɚ ${ipa}`),
        `a-NO-ther ${stress}`,
        `un(e) autre ${lowerFirst(fr)}`,
        `Is there another ${lowerFirst(noun)} we could try?`,
        `Y a-t-il un(e) autre ${lowerFirst(fr)} que nous pourrions essayer ?`,
        `« Another » s’emploie uniquement au singulier ; au pluriel on utilise « other ».`,
      ]);
    } else {
      // Expressions / phrases / adverbs
      pushUnique([
        subIdx,
        `Excuse me, ${lowerFirst(head)}`,
        'phr.',
        wrapIpa(`ɪkˈskjuːz miː ${ipa}`),
        usIpa ? wrapIpa(`ɪkˈskjuːz miː ${usIpa}`) : '',
        `ex-CUSE me ${stress}`,
        `Excusez-moi, ${lowerFirst(fr)}`,
        `Excuse me, ${lowerFirst(head)} — could you help me ${placeEn}?`,
        `Excusez-moi, ${lowerFirst(fr)} — pourriez-vous m’aider ${placeFr} ?`,
        `Commencer par « Excuse me » rend immédiatement votre demande chaleureuse et polie.`,
      ]);

      pushUnique([
        subIdx,
        `Actually, ${lowerFirst(head)}`,
        'phr.',
        wrapIpa(`ˈæk.tʃu.ə.li ${ipa}`),
        usIpa ? wrapIpa(`ˈæk.tʃu.ə.li ${usIpa}`) : '',
        `AC-tual-ly ${stress}`,
        `En fait, ${lowerFirst(fr)}`,
        `Actually, ${lowerFirst(head)} works better for me today.`,
        `En fait, « ${lowerFirst(fr)} » me convient mieux aujourd’hui.`,
        `Faux ami : « actually » signifie « en fait » (et jamais « actuellement » = currently).`,
      ]);

      pushUnique([
        subIdx,
        `Of course, ${lowerFirst(head)}`,
        'phr.',
        wrapIpa(`əv kɔːs ${ipa}`),
        usIpa ? wrapIpa(`əv kɔːrs ${usIpa}`) : wrapIpa(`əv kɔːrs ${ipa}`),
        `of COURSE ${stress}`,
        `Bien sûr, ${lowerFirst(fr)}`,
        `Of course, ${lowerFirst(head)} — thank you for asking!`,
        `Bien sûr, ${lowerFirst(fr)} — merci d’avoir demandé !`,
        `Réponse naturelle et bienveillante dans un échange quotidien.`,
      ]);

      pushUnique([
        subIdx,
        `Just to check: ${lowerFirst(head)}`,
        'phr.',
        wrapIpa(`dʒʌst tə tʃek ${ipa}`),
        usIpa ? wrapIpa(`dʒʌst tə tʃek ${usIpa}`) : '',
        `just to CHECK ${stress}`,
        `Juste pour vérifier : ${lowerFirst(fr)}`,
        `Just to check: ${lowerFirst(head)} when we are ${placeEn}?`,
        `Juste pour vérifier : ${lowerFirst(fr)} quand nous sommes ${placeFr} ?`,
        `« Just to check » est idéal pour reformuler poliment sans paraître brusque.`,
      ]);
    }
  }

  return out;
}

export function buildVocab150(spec: BatchModuleSpec): VocabTuple[] {
  const all: VocabTuple[] = [];
  const usedTerms = new Set<string>();

  for (let subIdx = 0; subIdx < 6; subIdx++) {
    const cores = spec.coreVocab.filter((c) => c[0] === subIdx);
    if (cores.length !== 5) {
      throw new Error(
        `Module ${spec.id} sub-theme ${subIdx} must have exactly 5 coreVocab entries (got ${cores.length})`
      );
    }
    const derived = buildDerivedEntriesForSubTheme(spec, subIdx, cores, usedTerms);
    // Guarantee exact 25 entries per sub-theme
    let padCounter = 0;
    const fallbacks: Array<[string, string, string, string, string, string]> = [
      ['Could you repeat that, please?', '/kʊd juː rɪˈpiːt ðæt pliːz/', '/kʊd juː rɪˈpiːt ðæt pliːz/', 're-PEAT', 'Pourriez-vous répéter, s’il vous plaît ?', 'Demande polie pour faire répéter sans gêne.'],
      ['Could you speak more slowly?', '/kʊd juː spiːk mɔː ˈsləʊ.li/', '/kʊd juː spiːk mɔːr ˈsloʊ.li/', 'SLOW-ly', 'Pourriez-vous parler plus lentement ?', 'Indispensable dès que votre interlocuteur parle vite.'],
      ['That’s very helpful, thank you!', '/ðæts ˈver.i ˈhelp.fəl θæŋk juː/', '', 'HELP-ful', 'C’est très utile, merci !', 'Remerciement chaleureux et naturel.'],
      ['Let me check that for you.', '/let miː tʃek ðæt fɔː juː/', '/let miː tʃek ðæt fɔːr juː/', 'CHECK', 'Laissez-moi vérifier cela pour vous.', 'Expression fréquente de la part du personnel.'],
      ['Take your time, no rush!', '/teɪk jɔː taɪm nəʊ rʌʃ/', '/teɪk jʊr taɪm noʊ rʌʃ/', 'NO rush', 'Prenez votre temps, rien ne presse !', 'Formule courtoise pour mettre à l’aise.'],
    ];
    while (derived.length < 25 && padCounter < fallbacks.length) {
      const [en, rp, us, st, fr, note] = fallbacks[padCounter++];
      const term = `${en} (${spec.subThemes[subIdx].split(':')[0].trim().slice(0, 18)})`;
      if (!usedTerms.has(term.toLowerCase())) {
        usedTerms.add(term.toLowerCase());
        derived.push([
          subIdx,
          en,
          'phr.',
          rp,
          us,
          st,
          fr,
          `${en} I’m still practising English ${spec.placeEn}.`,
          `${fr} Je pratique encore l’anglais ${spec.placeFr}.`,
          note,
        ]);
      }
    }
    all.push(...derived.slice(0, 25));
  }

  return all;
}

function pickExamples(spec: BatchModuleSpec, indices: number[]): VocabTuple[] {
  return indices.map((idx) => spec.coreVocab[idx % spec.coreVocab.length]);
}

function buildGrammar20(spec: BatchModuleSpec): GrammarSeed[] {
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19] =
    pickExamples(spec, [0, 1, 2, 3, 5, 6, 7, 10, 11, 12, 15, 16, 17, 20, 21, 22, 25, 26, 27, 28]);

  const [uk0, uk1, uk2] = spec.ukUsPairs;
  const [ff0, ff1, ff2] = spec.falseFriends;
  const n0 = primaryHead(c0[1]);
  const n1 = primaryHead(c1[1]);
  const n4 = primaryHead(c4[1]);
  const n7 = primaryHead(c7[1]);
  const n10 = primaryHead(c10[1]);
  const n13 = primaryHead(c13[1]);

  return [
    {
      category: 'Tournures naturelles',
      title: `Demander poliment ${spec.placeFr} : Could I / I’d like / Would it be possible`,
      ruleSummary: 'Évitez « I want » trop sec ; utilisez « I’d like… », « Could I…? » ou « Would it be possible to…? » + « please ».',
      explanationFr: `Dans les échanges liés à « ${spec.titleFr} », la politesse anglaise passe par les auxiliaires « could » et « would » plutôt que par le présent direct.`,
      contrasts: [
        { frenchCalque: `I want ${spec.topicNounEn}.`, naturalEnglish: `I’d like some help with ${spec.topicNounEn}, please.`, registerNote: 'Poli et naturel' },
        { frenchCalque: `Give me information ${spec.placeEn}.`, naturalEnglish: `Could you give me some information ${spec.placeEn}, please?`, registerNote: 'Formule au comptoir' },
        { frenchCalque: 'Can you to help me?', naturalEnglish: 'Could you help me for a second?', registerNote: 'Jamais de « to » après can/could' },
      ],
      examples: [
        { en: c0[7], fr: c0[8], highlight: n0 },
        { en: `Excuse me, could I ask a quick question ${spec.placeEn}?`, fr: `Excusez-moi, puis-je poser une petite question ${spec.placeFr} ?`, highlight: 'Could I ask' },
      ],
      frenchPitfall: 'N’utilisez jamais « to » après « can / could / would » : dites « Could you help me? », jamais « Could you to help me? ».',
      keyTakeaway: 'Demande polie = I’d like… / Could I…? / Could you…? + please.',
    },
    {
      category: 'Grammaire pratique',
      title: `Le présent simple pour parler de ses habitudes (${spec.titleFr})`,
      ruleSummary: 'I / you / we / they + base verbale · He / she / it + base verbale + -s · Question : Do / Does + sujet + base verbale.',
      explanationFr: `Pour expliquer vos habitudes et démarches régulières ${spec.placeFr}, le présent simple est le temps de référence.`,
      contrasts: [
        { frenchCalque: `She go ${spec.placeEn} every Friday.`, naturalEnglish: `She goes ${spec.placeEn} every Friday.`, registerNote: '3e pers. sg. = -s / -es' },
        { frenchCalque: `Where you go for ${spec.topicNounEn}?`, naturalEnglish: `Where do you go for ${spec.topicNounEn}?`, registerNote: 'Auxiliaire DO obligatoire' },
        { frenchCalque: 'He don’t know the opening hours.', naturalEnglish: 'He doesn’t know the opening hours.', registerNote: 'Négatif 3e pers. = doesn’t' },
      ],
      examples: [
        { en: c1[7], fr: c1[8], highlight: n1 },
        { en: `What time does it usually open ${spec.placeEn}?`, fr: `À quelle heure cela ouvre-t-il en général ${spec.placeFr} ?`, highlight: 'does it usually open' },
      ],
      frenchPitfall: 'À la 3e personne du singulier, quand « does / doesn’t » porte déjà le « -s », le verbe principal reste nu (« Does it open? », jamais « Does it opens? »).',
      keyTakeaway: 'Habitudes = présent simple · He/She/It = +s · Questions = Do / Does + V.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Poser des questions précises : What, Where, When, How much, How long',
      ruleSummary: 'Mot interrogatif + auxiliaire (do / does / is / are / can) + sujet + verbe principal.',
      explanationFr: `Savoir construire rapidement une question claire devant le ${spec.roleFr} évite tout malentendu sur les horaires, prix ou modalités.`,
      contrasts: [
        { frenchCalque: `How many costs ${spec.topicNounEn}?`, naturalEnglish: `How much does ${spec.topicNounEn} cost?`, registerNote: 'Prix = How much' },
        { frenchCalque: 'How many time does it take?', naturalEnglish: 'How long does it take?', registerNote: 'Durée = How long' },
        { frenchCalque: 'Where is located the desk?', naturalEnglish: 'Where is the desk?', registerNote: 'Simple et direct' },
      ],
      examples: [
        { en: c2[7], fr: c2[8], highlight: primaryHead(c2[1]) },
        { en: `How long does it usually take ${spec.placeEn}?`, fr: `Combien de temps cela prend-il en général ${spec.placeFr} ?`, highlight: 'How long does it take' },
      ],
      frenchPitfall: 'Ne confondez jamais « How much » (prix ou quantité indénombrable) et « How many » (nombre d’éléments comptables au pluriel).',
      keyTakeaway: 'Prix = How much · Nombre = How many · Durée = How long.',
    },
    {
      category: 'Grammaire pratique',
      title: `Dire ce qui existe ou est disponible : There is / There are ${spec.placeFr}`,
      ruleSummary: 'Singulier ou indénombrable → « There is / Is there…? » · Pluriel → « There are / Are there…? ».',
      explanationFr: `Pour vérifier si un service, un guichet ou un produit existe ${spec.placeFr}, l’anglais utilise toujours « There is / There are » (jamais « It has »).`,
      contrasts: [
        { frenchCalque: `It has a desk near the entrance.`, naturalEnglish: `There is a desk near the entrance.`, registerNote: 'Il y a = There is / are' },
        { frenchCalque: 'There is two options available.', naturalEnglish: 'There are two options available.', registerNote: 'Pluriel = There are' },
        { frenchCalque: 'Is there any seats left?', naturalEnglish: 'Are there any seats left?', registerNote: 'Accord avec « seats »' },
      ],
      examples: [
        { en: c3[7], fr: c3[8], highlight: primaryHead(c3[1]) },
        { en: `Is there a quiet corner ${spec.placeEn}?`, fr: `Y a-t-il un coin calme ${spec.placeFr} ?`, highlight: 'Is there' },
      ],
      frenchPitfall: 'Ne traduisez jamais « Il y a » par « It has » ! Dites toujours « There is » (sg.) ou « There are » (pl.).',
      keyTakeaway: 'Il y a = There is (sg.) / There are (pl.) · Questions = Is there / Are there…?',
    },
    {
      category: 'Prépositions',
      title: `Prépositions de lieu et de mouvement : at, in, on, to, near (${spec.placeFr})`,
      ruleSummary: 'AT = lieu/point précis · IN = intérieur d’un espace ou d’une ville · ON = surface/étage/rue · TO = destination.',
      explanationFr: `Employer la bonne préposition pour parler de « ${spec.placeEn} » rend immédiatement vos phrases beaucoup plus idiomatiques.`,
      contrasts: [
        { frenchCalque: `I’m going at ${spec.placeEn.replace(/^(at|in|on)\s+/i, '')}.`, naturalEnglish: `I’m heading ${spec.placeEn} right now.`, registerNote: 'Destination = TO / lieu = AT/IN' },
        { frenchCalque: 'It’s on the ground floor in the left.', naturalEnglish: 'It’s on the ground floor, on the left.', registerNote: 'Étage et côté = ON' },
        { frenchCalque: 'Wait me in the entrance.', naturalEnglish: 'Wait for me at the entrance.', registerNote: 'Wait FOR + AT the entrance' },
      ],
      examples: [
        { en: c4[7], fr: c4[8], highlight: n4 },
        { en: `Let’s meet just outside, right near the main entrance.`, fr: `Retrouvons-nous juste dehors, tout près de l’entrée principale.`, highlight: 'outside / near' },
      ],
      frenchPitfall: 'Le verbe « wait » exige toujours la préposition « for » devant un complément : « Wait for me » (jamais « Wait me »).',
      keyTakeaway: 'AT (point précis) · IN (dedans) · ON (étage/gauche/droite) · TO (direction).',
    },
    {
      category: 'Prépositions',
      title: 'Prépositions de temps : at, on, in, from… to…, until, for',
      ruleSummary: 'AT + heure (at 9:30) · ON + jour/date (on Monday) · IN + mois/moment (in the morning) · FOR + durée (for two days).',
      explanationFr: `Pour fixer un horaire, comprendre des heures d’ouverture ou indiquer une durée ${spec.placeFr}, ces six prépositions suffisent.`,
      contrasts: [
        { frenchCalque: 'Open the Monday at 9h.', naturalEnglish: 'Open on Monday at 9 a.m.', registerNote: 'ON + jour · AT + heure' },
        { frenchCalque: 'I’ll be here during three days.', naturalEnglish: 'I’ll be here for three days.', registerNote: 'Durée chiffrée = FOR' },
        { frenchCalque: 'Open from 9h until 18h (à l’oral).', naturalEnglish: 'Open from 9 a.m. to 6 p.m.', registerNote: 'From … to …' },
      ],
      examples: [
        { en: c5[7], fr: c5[8], highlight: primaryHead(c5[1]) },
        { en: `We’re open on weekdays from nine to five-thirty.`, fr: `Nous sommes ouverts en semaine de neuf heures à dix-sept heures trente.`, highlight: 'on weekdays / from … to' },
      ],
      frenchPitfall: 'On dit « in the morning / in the afternoon / in the evening », mais « AT night » et « AT the weekend » (UK).',
      keyTakeaway: 'AT + heure · ON + jour · IN + mois/matin · FOR + durée chiffrée.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Les articles en anglais : a, an, the ou article zéro (Ø)',
      ruleSummary: 'A + son consonne · AN + son voyelle · THE = précis/déjà connu · Ø (pas d’article) = généralités au pluriel ou indénombrables.',
      explanationFr: `Le français met un article presque partout (« j’aime le… »), alors que l’anglais l’omet dès qu’on parle d’une chose en général.`,
      contrasts: [
        { frenchCalque: 'I have an useful question.', naturalEnglish: 'I have a useful question.', registerNote: 'Son /juː/ = consonne → « a »' },
        { frenchCalque: 'I need an information.', naturalEnglish: 'I need some information.', registerNote: 'Indénombrable = pas de « an »' },
        { frenchCalque: 'It takes a hour.', naturalEnglish: 'It takes an hour.', registerNote: '« h » muet → « an hour »' },
      ],
      examples: [
        { en: c6[7], fr: c6[8], highlight: primaryHead(c6[1]) },
        { en: `Could you give me a quick hand ${spec.placeEn}?`, fr: `Pourriez-vous me donner un petit coup de main ${spec.placeFr} ?`, highlight: 'a quick hand' },
      ],
      frenchPitfall: 'Le choix entre « a » et « an » dépend du SON initial, pas de la lettre écrite : « an hour » (/aʊə/), « a university » (/juː/).',
      keyTakeaway: 'A/an selon le SON · THE = précis · Ø = généralité plurielle/indénombrable.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Dénombrables, indénombrables et emploi naturel de some / any',
      ruleSummary: 'Phrases affirmatives et demandes polies → « some » · Négations et questions ouvertes → « any ».',
      explanationFr: `En anglais, plusieurs mots très fréquents (information, advice, help, time, money, luggage) sont indénombrables et restent toujours au singulier.`,
      contrasts: [
        { frenchCalque: 'I need some advices.', naturalEnglish: 'I need some advice. / a piece of advice.', registerNote: 'Advice = toujours singulier' },
        { frenchCalque: 'I don’t have some change.', naturalEnglish: 'I don’t have any change.', registerNote: 'Négatif = any' },
        { frenchCalque: 'Could I have any help?', naturalEnglish: 'Could I have some help, please?', registerNote: 'Demande polie = some' },
      ],
      examples: [
        { en: c7[7], fr: c7[8], highlight: n7 },
        { en: `Do you have any questions about ${spec.topicNounEn}?`, fr: `Avez-vous des questions au sujet de ${spec.topicNounFr} ?`, highlight: 'any questions' },
      ],
      frenchPitfall: 'Ne mettez jamais « -s » à « information, advice, money, furniture, luggage » : utilisez un verbe au singulier (« This information is helpful »).',
      keyTakeaway: 'Affirmatif / demande polie = some · Négatif / question = any · Indénombrables = singulier.',
    },
    {
      category: 'Modaux',
      title: `Les modaux essentiels ${spec.placeFr} : can, could, should, must, have to`,
      ruleSummary: 'Can (possible/autorisé) · Could (poli) · Should (conseil) · Must / Have to (obligation) · Don’t have to (pas obligé).',
      explanationFr: `Maîtriser ces cinq modaux vous permet de comprendre une règle, demander une autorisation ou suivre un conseil sans hésitation.`,
      contrasts: [
        { frenchCalque: 'You must to bring your ID.', naturalEnglish: 'You have to bring your ID.', registerNote: 'Pas de « to » après must' },
        { frenchCalque: 'You mustn’t pay now (pour dire « pas obligé »).', naturalEnglish: 'You don’t have to pay right now.', registerNote: 'Pas obligé = don’t have to' },
        { frenchCalque: 'Should I booking in advance?', naturalEnglish: 'Should I book in advance?', registerNote: 'Modal + base verbale' },
      ],
      examples: [
        { en: c8[7], fr: c8[8], highlight: primaryHead(c8[1]) },
        { en: `Should we arrive a little early ${spec.placeEn}?`, fr: `Devrions-nous arriver un peu en avance ${spec.placeFr} ?`, highlight: 'Should we arrive' },
      ],
      frenchPitfall: 'Attention à la différence : « mustn’t » = c’est interdit ; « don’t have to » = ce n’est pas obligatoire.',
      keyTakeaway: 'Modal + base verbale (sans « to », sans « -s ») · Pas obligé = don’t have to.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Exprimer ce qui se passe maintenant : le présent continu (BE + V-ing)',
      ruleSummary: 'Action en cours au moment où l’on parle ou rendez-vous déjà fixé = am / is / are + verbe-ing.',
      explanationFr: `Pour décrire ce que vous êtes en train de faire ${spec.placeFr} ou un projet déjà planifié cette semaine, utilisez BE + V-ing.`,
      contrasts: [
        { frenchCalque: 'I wait for my turn right now.', naturalEnglish: 'I’m waiting for my turn right now.', registerNote: 'En cours = BE + V-ing' },
        { frenchCalque: 'I’m knowing the answer.', naturalEnglish: 'I know the answer.', registerNote: 'Verbes d’état (know, want, like) = présent simple' },
        { frenchCalque: 'What you are doing?', naturalEnglish: 'What are you doing?', registerNote: 'Inversion : are you' },
      ],
      examples: [
        { en: c9[7], fr: c9[8], highlight: primaryHead(c9[1]) },
        { en: `I’m just checking the details before we go ${spec.placeEn}.`, fr: `Je suis juste en train de vérifier les détails avant d’aller ${spec.placeFr}.`, highlight: 'I’m just checking' },
      ],
      frenchPitfall: 'Les verbes d’état (« know, want, need, prefer, understand ») ne se mettent pas en « -ing » : dites « I need help », jamais « I’m needing help ».',
      keyTakeaway: 'Action en cours = am/is/are + V-ing · Verbes d’état (need/want/know) = présent simple.',
    },
    {
      category: 'Grammaire pratique',
      title: `Raconter une expérience passée ${spec.placeFr} : le prétérit simple`,
      ruleSummary: 'Action terminée et datée (yesterday, last week, this morning) = V-ed (réguliers) ou forme irrégulière · Négatif/Question = did / didn’t + base verbale.',
      explanationFr: `Dès qu’un moment précis du passé est mentionné (« hier », « la semaine dernière »), utilisez le prétérit simple — jamais le Present Perfect.`,
      contrasts: [
        { frenchCalque: `I have been ${spec.placeEn} yesterday.`, naturalEnglish: `I went ${spec.placeEn} yesterday.`, registerNote: 'Yesterday = prétérit simple' },
        { frenchCalque: 'Did you found it easily?', naturalEnglish: 'Did you find it easily?', registerNote: 'Après did, verbe à la base !' },
        { frenchCalque: 'I didn’t knew that.', naturalEnglish: 'I didn’t know that.', registerNote: 'Didn’t + base verbale' },
      ],
      examples: [
        { en: c10[7], fr: c10[8], highlight: n10 },
        { en: `The ${spec.roleEn} was really kind and explained everything clearly.`, fr: `Le/La ${spec.roleFr} a été vraiment aimable et a tout expliqué clairement.`, highlight: 'was / explained' },
      ],
      frenchPitfall: 'Après « did » ou « didn’t », le verbe perd toujours sa marque du passé : « Did you go? », « I didn’t see it ».',
      keyTakeaway: 'Date passée précise = Prétérit simple · Question/Négatif = did / didn’t + base verbale.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Parler de ses projets et décisions : going to vs will',
      ruleSummary: 'Projet déjà décidé = « I’m going to + V » · Décision spontanée ou promesse sur le moment = « I’ll + V ».',
      explanationFr: `Quand vous annoncez ce que vous comptez faire ${spec.placeFr}, utilisez « going to » ; quand vous réagissez sur l’instant (« D’accord, je prends celui-ci ! »), utilisez « I’ll » !`,
      contrasts: [
        { frenchCalque: 'Okay, I take this one!', naturalEnglish: 'Okay, I’ll take this one!', registerNote: 'Décision sur le moment = I’ll' },
        { frenchCalque: `Tomorrow I will go ${spec.placeEn} (projet déjà prévu).`, naturalEnglish: `Tomorrow I’m going to go ${spec.placeEn}.`, registerNote: 'Intention prévue = going to' },
        { frenchCalque: 'I will to call you back.', naturalEnglish: 'I’ll call you back in ten minutes.', registerNote: 'Pas de « to » après will' },
      ],
      examples: [
        { en: c11[7], fr: c11[8], highlight: primaryHead(c11[1]) },
        { en: `Great, I’ll check my diary and get back to you this afternoon.`, fr: `Super, je vais vérifier mon agenda et revenir vers vous cet après-midi.`, highlight: 'I’ll check' },
      ],
      frenchPitfall: 'Au comptoir, ne traduisez pas « Je prends celui-ci » par « I take this one » : les anglophones disent toujours « I’ll take this one » !',
      keyTakeaway: 'Intention déjà décidée = be going to + V · Décision immédiate / promesse = I’ll + V.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Comparer deux options facilement : comparatifs (-er / more) et préférences',
      ruleSummary: 'Adjectif court → +er + than (« faster than, cheaper than ») · Adjectif long → more + adj. + than (« more convenient than ») · Irréguliers : good → better, bad → worse.',
      explanationFr: `Pour comparer deux formules, deux horaires ou deux choix ${spec.placeFr}, les comparatifs simples rendent votre décision limpide.`,
      contrasts: [
        { frenchCalque: 'This one is more cheap than that one.', naturalEnglish: 'This one is cheaper than that one.', registerNote: 'Adjectif court = -er' },
        { frenchCalque: 'It’s more good in the morning.', naturalEnglish: 'It’s better in the morning.', registerNote: 'Irrégulier : good → better' },
        { frenchCalque: 'Cheaper that the other option.', naturalEnglish: 'Cheaper than the other option.', registerNote: 'Comparaison = THAN (jamais « that »)' },
      ],
      examples: [
        { en: c12[7], fr: c12[8], highlight: primaryHead(c12[1]) },
        { en: `Going early is usually faster and much quieter than going at noon.`, fr: `Y aller tôt est en général plus rapide et bien plus calme qu’à midi.`, highlight: 'faster / quieter than' },
      ],
      frenchPitfall: 'Le « que » de comparaison est toujours « THAN » (/ðæn/), jamais « that » ni « as ».',
      keyTakeaway: 'Court = -er than · Long = more … than · Good → better · Bad → worse.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Comprendre et donner des consignes simples : l’impératif poli',
      ruleSummary: 'Affirmatif : « Please + base verbale » · Négatif : « Please don’t + base verbale » · Suggestion partagée : « Let’s + base verbale ».',
      explanationFr: `Panneaux, formulaires et conseils du ${spec.roleFr} utilisent l’impératif direct adouci par « please » pour aller droit au but.`,
      contrasts: [
        { frenchCalque: 'Please to sign here.', naturalEnglish: 'Please sign here.', registerNote: 'Pas de « to » après please' },
        { frenchCalque: 'Not forget your receipt.', naturalEnglish: 'Don’t forget your receipt.', registerNote: 'Négatif = Don’t + V' },
        { frenchCalque: 'Let’s to check the notice.', naturalEnglish: 'Let’s check the notice together.', registerNote: 'Let’s + base verbale' },
      ],
      examples: [
        { en: c13[7], fr: c13[8], highlight: n13 },
        { en: `Please keep your confirmation handy until everything is finished.`, fr: `Veuillez garder votre confirmation à portée de main jusqu’à la fin.`, highlight: 'Please keep' },
      ],
      frenchPitfall: 'En anglais, l’impératif négatif commence toujours par « Don’t » (oral) ou « Do not » (écrit officiel), jamais par « Not » seul.',
      keyTakeaway: 'Consigne = Please + V · Interdiction = Don’t / Do not + V · Ensemble = Let’s + V.',
    },
    {
      category: 'Tournures naturelles',
      title: 'Questions indirectes très polies : « Could you tell me where / if…? »',
      ruleSummary: 'Après « Could you tell me… » ou « Do you know… », remettez l’ordre affirmatif (SUJET + VERBE) et supprimez « do / does » !',
      explanationFr: `Transformer une question directe en question indirecte est la marque d’un anglais courtois et naturel, très apprécié ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'Could you tell me where is the counter?', naturalEnglish: 'Could you tell me where the counter is?', registerNote: 'Sujet avant verbe' },
        { frenchCalque: 'Do you know what time does it close?', naturalEnglish: 'Do you know what time it closes?', registerNote: 'Pas de « does » dans la 2e partie' },
        { frenchCalque: 'Could you tell me is it open today?', naturalEnglish: 'Could you tell me if it’s open today?', registerNote: 'Question fermée = IF' },
      ],
      examples: [
        { en: c14[7], fr: c14[8], highlight: primaryHead(c14[1]) },
        { en: `Do you happen to know if card payments are accepted here?`, fr: `Savez-vous par hasard si les paiements par carte sont acceptés ici ?`, highlight: 'if card payments are' },
      ],
      frenchPitfall: 'N’inversez jamais le sujet et le verbe dans la deuxième partie : « where it is », jamais « where is it » après « Could you tell me ».',
      keyTakeaway: 'Could you tell me / Do you know + mot interrogatif (ou IF) + SUJET + VERBE.',
    },
    {
      category: 'Tournures naturelles',
      title: `Verbes à particule utiles du quotidien (${spec.titleFr})`,
      ruleSummary: 'Fill in (remplir) · Pick up (récupérer) · Find out (se renseigner) · Look for (chercher) · Come back (revenir) · Sort out (régler un souci).',
      explanationFr: `Les anglophones préfèrent ces petits verbes à particule (« phrasal verbs ») aux longs mots latins. En utiliser quelques-uns rend votre anglais immédiatement vivant.`,
      contrasts: [
        { frenchCalque: 'I search my keys.', naturalEnglish: 'I’m looking for my keys.', registerNote: 'Chercher = look for' },
        { frenchCalque: 'I will recuperate it tomorrow.', naturalEnglish: 'I’ll pick it up tomorrow.', registerNote: 'Récupérer = pick up' },
        { frenchCalque: 'Complete this paper.', naturalEnglish: 'Please fill in / fill out this form.', registerNote: 'Remplir = fill in (UK) / fill out (US)' },
      ],
      examples: [
        { en: c15[7], fr: c15[8], highlight: primaryHead(c15[1]) },
        { en: `Let’s find out the opening hours before we head out.`, fr: `Renseignons-nous sur les horaires d’ouverture avant de sortir.`, highlight: 'find out / head out' },
      ],
      frenchPitfall: 'Avec un pronom (« it, them »), placez-le AU MILIEU du verbe à particule : « pick IT up », « fill IT in » (jamais « pick up it »).',
      keyTakeaway: 'Look for · Pick it up · Fill it in · Find out · Sort out · Come back.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Exprimer la fréquence et les quantités : always, usually, too much, enough',
      ruleSummary: 'Adverbe de fréquence AVANT le verbe principal (« I usually go ») mais APRÈS « be » (« It’s always busy ») · « Too + adj. » · « Enough + nom » · « Adj. + enough ».',
      explanationFr: `Ces petits marqueurs permettent de nuancer vos habitudes, votre budget et votre temps disponible avec précision.`,
      contrasts: [
        { frenchCalque: 'I go usually on Saturday morning.', naturalEnglish: 'I usually go on Saturday morning.', registerNote: 'Adverbe AVANT le verbe' },
        { frenchCalque: 'It always is friendly here.', naturalEnglish: 'It is always friendly here.', registerNote: 'Adverbe APRÈS « be »' },
        { frenchCalque: 'We don’t have time enough.', naturalEnglish: 'We don’t have enough time.', registerNote: 'Enough AVANT le nom' },
      ],
      examples: [
        { en: c16[7], fr: c16[8], highlight: primaryHead(c16[1]) },
        { en: `We usually have enough time if we leave ten minutes early.`, fr: `Nous avons en général assez de temps si nous partons dix minutes plus tôt.`, highlight: 'usually / enough time' },
      ],
      frenchPitfall: '« Often » se prononce /ˈɒf.ən/ (le « t » est souvent muet en RP moderne).',
      keyTakeaway: 'Usually + verbe · BE + always · Enough + nom · Adj. + enough.',
    },
    {
      category: 'Nuances de registre',
      title: `Anglais britannique (UK) vs américain (US) — ${spec.titleFr}`,
      ruleSummary: `UK vs US clés du thème : ${uk0[0]} / ${uk0[2]} · ${uk1[0]} / ${uk1[2]} · ${uk2[0]} / ${uk2[2]}.`,
      explanationFr: `Connaître les principaux équivalents entre Londres et New York dans ce domaine vous évite toute hésitation devant les panneaux ou dans une conversation internationale.`,
      contrasts: [
        { frenchCalque: `Sens : « ${uk0[4]} »`, naturalEnglish: `UK: ${uk0[0]} (${uk0[1]}) · US: ${uk0[2]} (${uk0[3]})`, registerNote: 'Variante UK / US' },
        { frenchCalque: `Sens : « ${uk1[4]} »`, naturalEnglish: `UK: ${uk1[0]} (${uk1[1]}) · US: ${uk1[2]} (${uk1[3]})`, registerNote: 'Variante UK / US' },
        { frenchCalque: `Sens : « ${uk2[4]} »`, naturalEnglish: `UK: ${uk2[0]} (${uk2[1]}) · US: ${uk2[2]} (${uk2[3]})`, registerNote: 'Variante UK / US' },
      ],
      examples: [
        { en: c17[7], fr: c17[8], highlight: primaryHead(c17[1]) },
        { en: `In the UK people say “${uk0[0]}”, whereas in the US they usually say “${uk0[2]}”.`, fr: `Au Royaume-Uni on dit « ${uk0[0]} », tandis qu’aux États-Unis on dit plutôt « ${uk0[2]} ».`, highlight: `${uk0[0]} / ${uk0[2]}` },
      ],
      frenchPitfall: 'Les deux variantes sont comprises partout : choisissez simplement celle qui vous semble la plus naturelle et restez cohérent.',
      keyTakeaway: `Retenez le trio UK/US : ${uk0[0]}/${uk0[2]}, ${uk1[0]}/${uk1[2]}, ${uk2[0]}/${uk2[2]}.`,
    },
    {
      category: 'Faux amis',
      title: `Pièges francophones et faux amis à éviter (${spec.titleFr})`,
      ruleSummary: 'Évitez les calques directs du français : vérifiez le sens exact, la préposition et la prononciation des mots transparents.',
      explanationFr: `Certains mots anglais ressemblent trompeusement au français mais ont un sens ou un emploi très différent dans le contexte de « ${spec.titleFr} ».`,
      contrasts: [
        { frenchCalque: ff0[0], naturalEnglish: ff0[1], registerNote: ff0[2] },
        { frenchCalque: ff1[0], naturalEnglish: ff1[1], registerNote: ff1[2] },
        { frenchCalque: ff2[0], naturalEnglish: ff2[1], registerNote: ff2[2] },
      ],
      examples: [
        { en: c18[7], fr: c18[8], highlight: primaryHead(c18[1]) },
        { en: `Actually, I’m currently looking for a simpler option ${spec.placeEn}.`, fr: `En fait, je cherche actuellement une option plus simple ${spec.placeFr}.`, highlight: 'Actually / currently' },
      ],
      frenchPitfall: `${ff0[2]} — pensez aussi à « actually » (en fait) vs « currently » (actuellement).`,
      keyTakeaway: `Bannissez les 3 calques du module : préférez « ${ff0[1]} » et « ${ff1[1]} ».`,
    },
    {
      category: 'Connecteurs logiques',
      title: 'Relier ses idées avec naturel : and, but, because, so, if, however',
      ruleSummary: 'Cause = because (+ phrase) / because of (+ nom) · Conséquence = so · Contraste = but / though · Condition = if (+ présent, jamais will !).',
      explanationFr: `Dès le niveau A1–A2, enchaîner deux phrases courtes avec « because », « so », « but » ou « if » donne immédiatement de la fluidité à votre discours.`,
      contrasts: [
        { frenchCalque: 'If it will be closed, I come tomorrow.', naturalEnglish: 'If it’s closed, I’ll come back tomorrow.', registerNote: 'Présent après IF (jamais will)' },
        { frenchCalque: 'I came early because the queue.', naturalEnglish: 'I came early because of the queue.', registerNote: 'Because OF + nom' },
        { frenchCalque: 'It was busy, because I waited.', naturalEnglish: 'It was busy, so I waited a few minutes.', registerNote: 'Conséquence = SO' },
      ],
      examples: [
        { en: c19[7], fr: c19[8], highlight: primaryHead(c19[1]) },
        { en: `It’s a bit busy today, so let’s check the details calmly.`, fr: `Il y a un peu de monde aujourd’hui, vérifions donc les détails calmement.`, highlight: 'so' },
      ],
      frenchPitfall: 'Ne mettez jamais « will » juste après « if » ou « when » pour parler du futur : « When I arrive, I’ll call you ».',
      keyTakeaway: 'Because (+ phrase) · Because of (+ nom) · So (donc) · If + présent, … will.',
    },
  ];
}

const SPEAKER_PAIRS: Array<[string, string]> = [
  ['Camille', 'Mark'],
  ['Lucas', 'Priya'],
  ['Nadia', 'Sam'],
  ['Hugo', 'Emma'],
  ['Claire', 'Ben'],
  ['Thomas', 'Sarah'],
  ['Élodie', 'David'],
  ['Julien', 'Rachel'],
  ['Marc', 'Chloe'],
  ['Sofia', 'Owen'],
  ['Manon', 'Grace'],
  ['Olivier', 'Liam'],
  ['Inès', 'Hannah'],
  ['Léa', 'Fiona'],
  ['Benoît', 'Daniel'],
  ['Pauline', 'Mia'],
  ['Romain', 'Tom'],
  ['Françoise', 'Sophie'],
  ['Nicolas', 'Alex'],
  ['Antoine', 'Laura'],
];

function buildDialogues20(spec: BatchModuleSpec): DialogueSeed[] {
  const scenes: Array<{
    titleFr: string;
    settingFr: string;
    register: 'Courant' | 'Formel' | 'Informel' | 'Poli / Standard';
    roleA: string;
    roleB: string;
    vocabIdx: [number, number, number, number];
    angle: 'arrival' | 'advice' | 'price' | 'time' | 'request' | 'spelling' | 'choice' | 'rule' | 'issue' | 'alternative' | 'family' | 'location' | 'payment' | 'phone' | 'compare' | 'preference' | 'clarify' | 'recommend' | 'friend' | 'wrapup';
  }> = [
    { titleFr: `Arriver et exposer sa demande (${spec.subThemes[0]})`, settingFr: `Accueil, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'visiteur', roleB: spec.roleFr, vocabIdx: [0, 1, 2, 3], angle: 'arrival' },
    { titleFr: `Demander conseil sur les options (${spec.subThemes[0]})`, settingFr: `Comptoir principal, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [1, 2, 4, 5], angle: 'advice' },
    { titleFr: `Vérifier les tarifs et son budget (${spec.subThemes[1]})`, settingFr: `Espace accueil, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [5, 6, 7, 8], angle: 'price' },
    { titleFr: `Confirmer les horaires et délais (${spec.subThemes[1]})`, settingFr: `Près du panneau d’information, ${spec.placeFr}`, register: 'Courant', roleA: 'visiteur', roleB: spec.roleFr, vocabIdx: [6, 7, 8, 9], angle: 'time' },
    { titleFr: `Formuler une demande précise avec politesse (${spec.subThemes[2]})`, settingFr: `Guichet, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [10, 11, 12, 13], angle: 'request' },
    { titleFr: `Épeler son nom et vérifier ses coordonnées (${spec.subThemes[2]})`, settingFr: `Bureau d’enregistrement, ${spec.placeFr}`, register: 'Formel', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [11, 12, 13, 14], angle: 'spelling' },
    { titleFr: `Hésiter entre deux options pratiques (${spec.subThemes[3]})`, settingFr: `Sur place, ${spec.placeFr}`, register: 'Courant', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [15, 16, 17, 18], angle: 'choice' },
    { titleFr: `Vérifier une règle ou une condition (${spec.subThemes[3]})`, settingFr: `Point d’information, ${spec.placeFr}`, register: 'Formel', roleA: 'usager', roleB: spec.roleFr, vocabIdx: [16, 17, 18, 19], angle: 'rule' },
    { titleFr: `Gérer un petit imprévu calmement (${spec.subThemes[4]})`, settingFr: `Service d’aide, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [20, 21, 22, 23], angle: 'issue' },
    { titleFr: `Demander une alternative plus adaptée (${spec.subThemes[4]})`, settingFr: `Comptoir conseil, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [21, 22, 23, 24], angle: 'alternative' },
    { titleFr: `S’organiser en famille ou pour un proche (${spec.subThemes[5]})`, settingFr: `Entrée, ${spec.placeFr}`, register: 'Courant', roleA: 'parent', roleB: spec.roleFr, vocabIdx: [25, 26, 27, 28], angle: 'family' },
    { titleFr: `Demander où se trouve un espace précis (${spec.subThemes[0]})`, settingFr: `Hall principal, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'visiteur', roleB: spec.roleFr, vocabIdx: [0, 3, 4, 29], angle: 'location' },
    { titleFr: `Payer par carte sans contact et demander un reçu (${spec.subThemes[1]})`, settingFr: `Caisse / règlement, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [5, 8, 9, 10], angle: 'payment' },
    { titleFr: `Passer un appel rapide pour se renseigner (${spec.subThemes[2]})`, settingFr: `Conversation téléphonique avec ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'appelant(e)', roleB: spec.roleFr, vocabIdx: [10, 12, 14, 15], angle: 'phone' },
    { titleFr: `Comparer la rapidité et le confort (${spec.subThemes[3]})`, settingFr: `Espace attente, ${spec.placeFr}`, register: 'Courant', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [15, 17, 19, 20], angle: 'compare' },
    { titleFr: `Expliquer clairement sa préférence personnelle (${spec.subThemes[4]})`, settingFr: `Échange direct, ${spec.placeFr}`, register: 'Courant', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [20, 22, 24, 25], angle: 'preference' },
    { titleFr: `Faire répéter et clarifier un détail (${spec.subThemes[5]})`, settingFr: `Au guichet, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'voyageur', roleB: spec.roleFr, vocabIdx: [25, 26, 28, 29], angle: 'clarify' },
    { titleFr: `Demander une recommandation locale (${spec.subThemes[5]})`, settingFr: `À la sortie, ${spec.placeFr}`, register: 'Courant', roleA: 'visiteur', roleB: spec.roleFr, vocabIdx: [2, 7, 12, 27], angle: 'recommend' },
    { titleFr: `Partager un bon plan avec un ami (${spec.subThemes[3]})`, settingFr: `Discussion informelle entre amis après une visite ${spec.placeFr}`, register: 'Informel', roleA: 'ami(e)', roleB: 'ami(e)', vocabIdx: [4, 9, 14, 19], angle: 'friend' },
    { titleFr: `Conclure, remercier et prendre congé (${spec.subThemes[5]})`, settingFr: `Fin d’échange, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [24, 27, 28, 29], angle: 'wrapup' },
  ];

  return scenes.map((sc, idx) => {
    const [a, b] = SPEAKER_PAIRS[idx % SPEAKER_PAIRS.length];
    const [v0, v1, v2, v3] = sc.vocabIdx.map((i) => spec.coreVocab[i % spec.coreVocab.length]);

    const t0 = primaryHead(v0[1]);
    const t1 = primaryHead(v1[1]);
    const t2 = primaryHead(v2[1]);
    const t3 = primaryHead(v3[1]);

    const f0 = cleanFr(v0[6]);
    const f1 = cleanFr(v1[6]);
    const f2 = cleanFr(v2[6]);
    const f3 = cleanFr(v3[6]);

    let turns: Array<[string, string, string]>;
    if (sc.angle === 'friend') {
      turns = [
        [a, `Hey ${b}! I went ${spec.placeEn} earlier today—it was so much easier than I expected!`, `Salut ${b} ! Je suis passé(e) ${spec.placeFr} plus tôt aujourd’hui : c’était bien plus simple que prévu !`],
        [b, `Oh nice! Was it busy, or did you get everything sorted quickly?`, `Oh super ! Il y avait du monde, ou tu as pu tout régler rapidement ?`],
        [a, `Pretty quiet actually! ${v0[7]}`, `Assez calme en fait ! ${v0[8]}`],
        [b, `That’s brilliant. Did you ask about “${t1}” too?`, `C’est génial. As-tu aussi demandé pour « ${f1} » ?`],
        [a, `Yes! ${v1[7]}`, `Oui ! ${v1[8]}`],
        [b, `Good to know—I need to go there later this week for ${spec.topicNounEn}.`, `Bon à savoir : je dois y aller plus tard cette semaine pour ${spec.topicNounFr}.`],
        [a, `Top tip: ${v2[7]}`, `Petit conseil : ${v2[8]}`],
        [b, `Thanks a lot, ${a}! I’ll definitely remember “${t3}” when I go.`, `Merci beaucoup ${a} ! Je penserai vraiment à « ${f3} » quand j’irai.`],
      ];
    } else if (sc.angle === 'phone') {
      turns = [
        [b, `Good morning, ${spec.placeEn.replace(/^(at|in|on)\s+/i, '')}, ${b} speaking. How can I help you?`, `Bonjour, ici ${spec.placeFr.replace(/^(à la|au|chez le|chez la|dans le|dans la|à l’)\s*/i, '')}, ${b} à l’appareil. Comment puis-je vous aider ?`],
        [a, `Hello ${b}! I’m calling to ask a quick question about ${spec.topicNounEn}.`, `Bonjour ${b} ! J’appelle pour poser une petite question au sujet de ${spec.topicNounFr}.`],
        [b, `Of course, go ahead! What would you like to check?`, `Bien sûr, je vous écoute ! Que souhaitez-vous vérifier ?`],
        [a, `${v0[7]}`, `${v0[8]}`],
        [b, `Let me check for you right now… Yes, that’s completely fine! ${v1[7]}`, `Laissez-moi vérifier tout de suite… Oui, c’est tout à fait possible ! ${v1[8]}`],
        [a, `Brilliant! And could you confirm one more detail? ${v2[7]}`, `Génial ! Et pourriez-vous confirmer un dernier détail ? ${v2[8]}`],
        [b, `Certainly—we’re open from nine to six on weekdays, and you don’t need to book ahead.`, `Certainement : nous sommes ouverts de neuf heures à dix-huit heures en semaine, sans besoin de réserver.`],
        [a, `Thank you so much for your help, ${b}. Have a lovely day!`, `Merci beaucoup pour votre aide, ${b}. Passez une excellente journée !`],
      ];
    } else if (sc.angle === 'issue' || sc.angle === 'alternative') {
      turns = [
        [a, `Excuse me, I wonder if you could help me? I have a small issue with ${spec.topicNounEn}.`, `Excusez-moi, pourriez-vous m’aider ? J’ai un petit souci concernant ${spec.topicNounFr}.`],
        [b, `Of course—don’t worry, let’s sort it out together. What happened?`, `Bien sûr, ne vous inquiétez pas, nous allons régler cela ensemble. Que s’est-il passé ?`],
        [a, `${v0[7]}`, `${v0[8]}`],
        [b, `I see—thank you for telling me straight away. ${v1[7]}`, `Je vois : merci de m’avoir prévenu(e) tout de suite. ${v1[8]}`],
        [a, `Would there be a simpler alternative today? ${v2[7]}`, `Y aurait-il une alternative plus simple aujourd’hui ? ${v2[8]}`],
        [b, `Yes, absolutely! We can arrange that right now at no extra cost.`, `Oui, tout à fait ! Nous pouvons organiser cela tout de suite sans frais supplémentaires.`],
        [a, `Oh, what a relief! ${v3[7]}`, `Oh, quel soulagement ! ${v3[8]}`],
        [b, `You’re very welcome—let me know if you need anything else!`, `Je vous en prie : dites-moi si vous avez besoin d’autre chose !`],
      ];
    } else if (sc.angle === 'payment' || sc.angle === 'price') {
      turns = [
        [a, `Good afternoon! Could you tell me how much this comes to ${spec.placeEn}?`, `Bonjour ! Pourriez-vous me dire combien cela coûte ${spec.placeFr} ?`],
        [b, `Certainly! Let me check the exact price for you. ${v0[7]}`, `Certainement ! Laissez-moi vérifier le tarif exact pour vous. ${v0[8]}`],
        [a, `That sounds very reasonable. ${v1[7]}`, `Cela semble très raisonnable. ${v1[8]}`],
        [b, `Yes, everything is included—no hidden fees at all.`, `Oui, tout est compris : aucun frais caché du tout.`],
        [a, `Great, I’ll go with that option! Can I pay by contactless card?`, `Super, je choisis cette option ! Puis-je payer par carte sans contact ?`],
        [b, `Of course—just tap your card on the reader whenever you’re ready. ${v2[7]}`, `Bien sûr : passez simplement votre carte sur le lecteur quand vous êtes prêt(e). ${v2[8]}`],
        [a, `All done! Could I also have a printed receipt, please?`, `C’est fait ! Puis-je aussi avoir un reçu imprimé, s’il vous plaît ?`],
        [b, `Here is your receipt! ${v3[7]} Have a great day!`, `Voici votre reçu ! ${v3[8]} Passez une très belle journée !`],
      ];
    } else if (sc.angle === 'spelling' || sc.angle === 'clarify') {
      turns = [
        [b, `Hello! To complete your request ${spec.placeEn}, could I take your full name and details?`, `Bonjour ! Pour finaliser votre demande ${spec.placeFr}, puis-je noter votre nom complet et vos coordonnées ?`],
        [a, `Of course! My surname is Laurent—that’s L-A-U-R-E-N-T.`, `Bien sûr ! Mon nom de famille est Laurent : L-A-U-R-E-N-T.`],
        [b, `Thank you, got it! ${v0[7]}`, `Merci, c’est noté ! ${v0[8]}`],
        [a, `Sorry, could you repeat that a little more slowly, please?`, `Désolé(e), pourriez-vous répéter cela un peu plus lentement, s’il vous plaît ?`],
        [b, `Of course! ${v1[7]}`, `Bien sûr ! ${v1[8]}`],
        [a, `Ah, much clearer now! ${v2[7]}`, `Ah, c’est beaucoup plus clair maintenant ! ${v2[8]}`],
        [b, `Let me read everything back to make sure it’s completely accurate.`, `Laissez-moi tout relire pour vérifier que c’est parfaitement exact.`],
        [a, `Spot on—thank you so much for your patience! ${v3[7]}`, `Exactement ça : merci beaucoup pour votre patience ! ${v3[8]}`],
      ];
    } else {
      turns = [
        [b, `Good morning! Welcome ${spec.placeEn}. How can I help you today?`, `Bonjour ! Bienvenue ${spec.placeFr}. Comment puis-je vous aider aujourd’hui ?`],
        [a, `Hello! I’d like a bit of help with ${spec.topicNounEn}, please. ${v0[7]}`, `Bonjour ! J’aimerais un peu d’aide pour ${spec.topicNounFr}, s’il vous plaît. ${v0[8]}`],
        [b, `I’d be happy to help with that! ${v1[7]}`, `Je serais ravi(e) de vous aider pour cela ! ${v1[8]}`],
        [a, `That’s really clear. Could I also ask about “${t2}”?`, `C’est vraiment clair. Puis-je aussi me renseigner sur « ${f2} » ?`],
        [b, `Of course! ${v2[7]}`, `Bien sûr ! ${v2[8]}`],
        [a, `Perfect—that’s exactly what I needed to know. ${v3[7]}`, `Parfait : c’est exactement ce que j’avais besoin de savoir. ${v3[8]}`],
        [b, `Is there anything else I can check for you while you’re here?`, `Y a-t-il autre chose que je puisse vérifier pour vous pendant que vous êtes ici ?`],
        [a, `No, that’s everything for today—thank you very much for your help!`, `Non, c’est tout pour aujourd’hui : merci beaucoup pour votre aide !`],
      ];
    }

    return {
      title: sc.titleFr,
      setting: sc.settingFr,
      register: sc.register,
      participants: `${a} (${sc.roleA}) & ${b} (${sc.roleB})`,
      turns,
      keyExpressions: [
        [t0, v0[3], v0[4], f0, v0[9]],
        [t1, v1[3], v1[4], f1, v1[9]],
        [t2, v2[3], v2[4], f2, v2[9]],
        [t3, v3[3], v3[4], f3, v3[9]],
      ],
    };
  });
}

export function composeBatchModule(
  spec: BatchModuleSpec,
  catalogMeta: ThemeCatalogEntry
): FullModuleContent {
  const vocabTuples = buildVocab150(spec);
  const grammarSeeds = buildGrammar20(spec);
  const dialogueSeeds = buildDialogues20(spec);

  return buildFullModule({
    meta: catalogMeta,
    objectives: spec.objectives,
    phoneticSpotlights: spec.phoneticSpotlights,
    vocabTuples,
    grammarSeeds,
    dialogueSeeds,
  });
}
