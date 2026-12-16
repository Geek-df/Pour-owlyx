import type { FullModuleContent, ThemeCatalogEntry } from '../types';
import { buildFullModule, type DialogueSeed, type GrammarSeed, type VocabTuple } from '../modules/builder';
import { buildVocab150, type BatchModuleSpec } from '../batch3/composer';

function primaryHead(term: string): string {
  return term.split('/')[0].replace(/\s*\([^)]*\)/g, '').trim();
}

function cleanFr(fr: string): string {
  return fr.split(',')[0].split('/')[0].replace(/\s*\([^)]*\)/g, '').trim();
}

function pickExamples(spec: BatchModuleSpec, indices: number[]): VocabTuple[] {
  return indices.map((idx) => spec.coreVocab[idx % spec.coreVocab.length]);
}

function buildB1Grammar20(spec: BatchModuleSpec): GrammarSeed[] {
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17, c18, c19] =
    pickExamples(spec, [0, 1, 2, 3, 5, 6, 7, 10, 11, 12, 15, 16, 17, 20, 21, 22, 25, 26, 27, 28]);

  const [uk0, uk1, uk2] = spec.ukUsPairs;
  const [ff0, ff1, ff2] = spec.falseFriends;

  return [
    {
      category: 'Grammaire pratique',
      title: `Present Perfect vs Past Simple — bilan et expériences (${spec.titleFr})`,
      ruleSummary: 'Expérience sans date précise ou lien avec le présent → « have/has + participe passé » · Moment daté et révolu → « Past Simple ».',
      explanationFr: `Au niveau B1, distinguer le Present Perfect du Past Simple est essentiel pour parler de votre parcours et de vos expériences liés à « ${spec.titleFr} ».`,
      contrasts: [
        { frenchCalque: `I have dealt with ${spec.topicNounEn} last year.`, naturalEnglish: `I dealt with ${spec.topicNounEn} last year.`, registerNote: 'Date révolue = Past Simple' },
        { frenchCalque: 'Since three years I work on this.', naturalEnglish: 'I’ve been working on this for three years.', registerNote: 'Durée en cours = Present Perfect' },
        { frenchCalque: 'Did you ever try this option?', naturalEnglish: 'Have you ever tried this option?', registerNote: 'Expérience de vie = ever + Present Perfect' },
      ],
      examples: [
        { en: c0[7], fr: c0[8], highlight: primaryHead(c0[1]) },
        { en: `I’ve already had several useful conversations about ${spec.topicNounEn} this month.`, fr: `J’ai déjà eu plusieurs échanges utiles au sujet de ${spec.topicNounFr} ce mois-ci.`, highlight: 'I’ve already had' },
      ],
      frenchPitfall: 'Ne traduisez jamais le passé composé français suivi d’une date (« hier », « en 2023 ») par un Present Perfect : utilisez toujours le Past Simple.',
      keyTakeaway: 'Daté et fini = Past Simple · Expérience, résultat actuel ou « for/since » = Present Perfect.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Raconter une situation au passé : Past Continuous vs Past Simple',
      ruleSummary: 'Décor ou action en cours → « was/were + V-ing » · Événement soudain qui interrompt → « Past Simple ».',
      explanationFr: `Pour raconter un imprévu ou une anecdote vivante ${spec.placeFr}, alternez le Past Continuous (arrière-plan) et le Past Simple (action clé).`,
      contrasts: [
        { frenchCalque: 'When I talked to him, the phone rang.', naturalEnglish: 'While I was talking to him, the phone rang.', registerNote: 'Action en cours interrompue' },
        { frenchCalque: 'I was knowing the answer immediately.', naturalEnglish: 'I knew the answer immediately.', registerNote: 'Verbes d’état = pas de -ing' },
        { frenchCalque: 'We waited when the message arrived.', naturalEnglish: 'We were still waiting when the message arrived.', registerNote: 'Décor = Past Continuous' },
      ],
      examples: [
        { en: c1[7], fr: c1[8], highlight: primaryHead(c1[1]) },
        { en: `While we were reviewing ${spec.topicNounEn}, a better solution came up.`, fr: `Pendant que nous passions en revue ${spec.topicNounFr}, une meilleure solution est apparue.`, highlight: 'were reviewing / came up' },
      ],
      frenchPitfall: 'Les verbes d’état (« know, understand, want, prefer, realise ») ne se mettent pas au Past Continuous.',
      keyTakeaway: 'While + was/were + V-ing (contexte) · When + Past Simple (déclic).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Habitudes passées et évolution : used to, be used to, get used to',
      ruleSummary: 'Ancienne habitude révolue → « used to + V » · Être habitué à → « be used to + V-ing / nom » · S’habituer à → « get used to + V-ing / nom ».',
      explanationFr: `Cette distinction classique du niveau B1 évite une confusion très fréquente chez les francophones lorsqu’on compare hier et aujourd’hui.`,
      contrasts: [
        { frenchCalque: 'I am used to go there every week before.', naturalEnglish: 'I used to go there every week.', registerNote: 'Ancienne habitude = used to + V' },
        { frenchCalque: 'I’m getting used to work at this pace.', naturalEnglish: 'I’m getting used to working at this pace.', registerNote: 'Get used to + V-ING' },
        { frenchCalque: 'Did you used to live nearby?', naturalEnglish: 'Did you use to live nearby?', registerNote: 'Sans -d après did / didn’t' },
      ],
      examples: [
        { en: c2[7], fr: c2[8], highlight: primaryHead(c2[1]) },
        { en: `It took me a few weeks to get used to handling ${spec.topicNounEn} in English.`, fr: `Il m’a fallu quelques semaines pour m’habituer à gérer ${spec.topicNounFr} en anglais.`, highlight: 'get used to handling' },
      ],
      frenchPitfall: 'Dans « be used to » et « get used to », le mot « to » est une préposition : il est donc obligatoirement suivi d’un nom ou d’un verbe en « -ing ».',
      keyTakeaway: 'Used to + V (avant) · Be/Get used to + V-ing (habitude actuelle).',
    },
    {
      category: 'Modaux',
      title: 'Conseiller et recommander avec tact : should, ought to, had better',
      ruleSummary: 'Conseil neutre → « should / ought to » · Conseil pressant ou mise en garde → « had better (’d better) + V ».',
      explanationFr: `Pour conseiller un proche ou un collègue ${spec.placeFr} sans paraître autoritaire, dosez la force du modal selon le degré d’urgence.`,
      contrasts: [
        { frenchCalque: 'You should to confirm in writing.', naturalEnglish: 'You should confirm in writing.', registerNote: 'Jamais de « to » après should' },
        { frenchCalque: 'You better check the terms first.', naturalEnglish: 'You’d better check the terms before signing.', registerNote: 'Had better + base verbale' },
        { frenchCalque: 'We should not to rush this decision.', naturalEnglish: 'We shouldn’t rush this decision.', registerNote: 'Négatif : shouldn’t + V' },
      ],
      examples: [
        { en: c3[7], fr: c3[8], highlight: primaryHead(c3[1]) },
        { en: `If you ask me, you ought to double-check all the details before deciding.`, fr: `Si tu veux mon avis, tu devrais revérifier tous les détails avant de décider.`, highlight: 'ought to double-check' },
      ],
      frenchPitfall: 'À la forme négative, « had better » devient « had better not » (« You’d better not leave it too late »), jamais « hadn’t better ».',
      keyTakeaway: 'Conseil = should / ought to · Alerte pratique = ’d better (+ not) + V.',
    },
    {
      category: 'Modaux',
      title: 'Obligation, absence d’obligation et interdiction : must, have to, don’t have to',
      ruleSummary: 'Interdit → « mustn’t » · Pas nécessaire → « don’t have to / don’t need to » · Règle extérieure → « have to ».',
      explanationFr: `La confusion entre « mustn’t » (interdiction) et « don’t have to » (facultatif) change complètement le sens d’une consigne ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'You mustn’t bring anything—it’s optional.', naturalEnglish: 'You don’t have to bring anything—it’s optional.', registerNote: 'Facultatif = don’t have to' },
        { frenchCalque: 'Yesterday I musted cancel our plan.', naturalEnglish: 'Yesterday I had to cancel our plan.', registerNote: 'Passé de must = had to' },
        { frenchCalque: 'We will must decide by Friday.', naturalEnglish: 'We’ll have to decide by Friday.', registerNote: 'Futur = will have to' },
      ],
      examples: [
        { en: c4[7], fr: c4[8], highlight: primaryHead(c4[1]) },
        { en: `You don’t have to answer straight away—take a day to think it over.`, fr: `Vous n’êtes pas obligé(e) de répondre tout de suite : prenez une journée pour y réfléchir.`, highlight: 'don’t have to' },
      ],
      frenchPitfall: '« Must » n’a ni passé ni futur : utilisez toujours « had to » au passé et « will have to » au futur.',
      keyTakeaway: 'Interdit = mustn’t · Pas obligé = don’t have to · Passé = had to.',
    },
    {
      category: 'Modaux',
      title: 'Déduction et hypothèses au présent : must be, might/could be, can’t be',
      ruleSummary: 'Quasi-certitude positive → « must be » · Possibilité → « might / may / could be » · Impossibilité logique → « can’t be ».',
      explanationFr: `Au niveau B1, ces modaux permettent d’exprimer une hypothèse nuancée face à un imprévu sans affirmer quelque chose dont on n’est pas sûr.`,
      contrasts: [
        { frenchCalque: 'That mustn’t be true—the figures don’t match.', naturalEnglish: 'That can’t be right—the details don’t match.', registerNote: 'Impossibilité = can’t be' },
        { frenchCalque: 'Maybe it will can work tomorrow.', naturalEnglish: 'It might / could work tomorrow.', registerNote: 'Jamais « will can »' },
        { frenchCalque: 'He musts be very tired after that.', naturalEnglish: 'He must be exhausted after that.', registerNote: 'Modal invariable (pas de -s)' },
      ],
      examples: [
        { en: c5[7], fr: c5[8], highlight: primaryHead(c5[1]) },
        { en: `There might be a slight misunderstanding—let’s clarify it calmly.`, fr: `Il y a peut-être un léger malentendu : clarifions cela calmement.`, highlight: 'might be' },
      ],
      frenchPitfall: 'Le contraire logique de « It must be true » est « It can’t be true » (jamais « It mustn’t be true »).',
      keyTakeaway: 'Quasi sûr = must be · Possible = might/could be · Impossible = can’t be.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Conditionnels 1 et 2 : scénarios réels vs hypothèses imaginaires',
      ruleSummary: 'Réel / probable → « If + présent, will / can + V » · Hypothétique / conseil → « If + Past Simple, would / could + V ».',
      explanationFr: `Maîtriser les deux premiers conditionnels vous permet de négocier, d’anticiper un imprévu et de formuler des suggestions constructives.`,
      contrasts: [
        { frenchCalque: 'If we will book early, we save money.', naturalEnglish: 'If we book early, we’ll save money.', registerNote: 'Présent après IF (1er cond.)' },
        { frenchCalque: 'If I would be you, I would ask first.', naturalEnglish: 'If I were you, I’d ask first.', registerNote: 'Past Simple après IF (2e cond.)' },
        { frenchCalque: 'Unless we don’t leave soon, we’ll be late.', naturalEnglish: 'Unless we leave soon, we’ll be late.', registerNote: 'Unless = if… not (verbe positif)' },
      ],
      examples: [
        { en: c6[7], fr: c6[8], highlight: primaryHead(c6[1]) },
        { en: `If we had a little more flexibility, we could find a compromise that suits everyone.`, fr: `Si nous avions un peu plus de souplesse, nous pourrions trouver un compromis qui convienne à tous.`, highlight: 'If we had / could find' },
      ],
      frenchPitfall: 'Ne mettez jamais « will » ni « would » directement dans la proposition introduite par « if ».',
      keyTakeaway: '1er cond. : If + présent → will · 2e cond. : If + prétérit → would.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Voix passive naturelle : mettre l’accent sur le fait ou le résultat',
      ruleSummary: '« be » conjugué au bon temps + participe passé (+ « by » uniquement si l’auteur apporte une info utile).',
      explanationFr: `En anglais courant et professionnel, la voix passive est très utilisée pour annoncer une règle, un service inclus ou un changement d’horaire.`,
      contrasts: [
        { frenchCalque: 'The confirmation was send this morning.', naturalEnglish: 'The confirmation was sent this morning.', registerNote: 'Participe passé irrégulier (sent)' },
        { frenchCalque: 'Everything is including in the fee.', naturalEnglish: 'Everything is included in the fee.', registerNote: 'Participe passé en -ed' },
        { frenchCalque: 'It has been confirm by the office.', naturalEnglish: 'It has been confirmed by the office.', registerNote: 'Present Perfect passif = has been + PP' },
      ],
      examples: [
        { en: c7[7], fr: c7[8], highlight: primaryHead(c7[1]) },
        { en: `All requests regarding ${spec.topicNounEn} are usually handled within two working days.`, fr: `Toutes les demandes concernant ${spec.topicNounFr} sont généralement traitées sous deux jours ouvrés.`, highlight: 'are usually handled' },
      ],
      frenchPitfall: 'En français on utilise souvent « on » (« On m’a dit que… ») ; en anglais, préférez le passif personnel : « I was told that… ».',
      keyTakeaway: 'Passif = BE (au bon temps) + Participe passé · « On m’a dit » = I was told.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Rapporter les paroles de quelqu’un : say vs tell & discours indirect',
      ruleSummary: '« Say (that)… » (sans personne directe) · « Tell + personne + (that)… » · « Ask + personne + to + V ».',
      explanationFr: `Pour résumer un échange passé avec un ${spec.roleFr} ou rapporter un conseil à un ami, le discours indirect suit des règles simples et régulières.`,
      contrasts: [
        { frenchCalque: 'She told that it was ready.', naturalEnglish: 'She told me (that) it was ready.', registerNote: 'Tell + PERSONNE obligatoire' },
        { frenchCalque: 'He said me to wait outside.', naturalEnglish: 'He told me / asked me to wait outside.', registerNote: 'Jamais « say + personne » direct' },
        { frenchCalque: 'She asked me where was the entrance.', naturalEnglish: 'She asked me where the entrance was.', registerNote: 'Ordre sujet + verbe' },
      ],
      examples: [
        { en: c8[7], fr: c8[8], highlight: primaryHead(c8[1]) },
        { en: `They told us they would get back to us as soon as possible.`, fr: `Ils nous ont dit qu’ils reviendraient vers nous dès que possible.`, highlight: 'told us / would get back' },
      ],
      frenchPitfall: 'Ne dites jamais « He said me… » : utilisez « He told me… » ou « He said to me… ».',
      keyTakeaway: 'Say + propos · Tell + personne + propos · Ask + personne + to V.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Propositions relatives précises : who, which, that, whose, where',
      ruleSummary: 'Personnes → « who / that » · Choses → « which / that » · Possession (« dont le/la ») → « whose » · Lieu → « where ».',
      explanationFr: `Les relatives permettent d’expliquer exactement de quel objet, lieu ou interlocuteur vous parlez sans hacher vos phrases en morceaux trop courts.`,
      contrasts: [
        { frenchCalque: 'The person which helped us was kind.', naturalEnglish: 'The person who helped us was really kind.', registerNote: 'Personne = WHO / THAT' },
        { frenchCalque: 'The colleague whom name I forgot…', naturalEnglish: 'The colleague whose name I forgot…', registerNote: 'Possession = WHOSE' },
        { frenchCalque: 'The place which we met was quiet.', naturalEnglish: 'The place where we met was very quiet.', registerNote: 'Lieu = WHERE' },
      ],
      examples: [
        { en: c9[7], fr: c9[8], highlight: primaryHead(c9[1]) },
        { en: `That’s the exact option that saves the most time ${spec.placeEn}.`, fr: `C’est précisément l’option qui fait gagner le plus de temps ${spec.placeFr}.`, highlight: 'that saves' },
      ],
      frenchPitfall: 'Dans une relative entre virgules (information supplémentaire), utilisez « which » ou « who », jamais « that ».',
      keyTakeaway: 'Who (personne) · Which (chose) · Whose (possession) · Where (lieu).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Gérondif (-ing) vs Infinitif (to + V) après les verbes courants',
      ruleSummary: 'Verbe en -ing après : enjoy, avoid, mind, suggest, finish, look forward to, prépositions · « to + V » après : decide, agree, promise, manage, afford, offer.',
      explanationFr: `Choisir entre « V-ing » et « to + V » est l’un des marqueurs les plus visibles d’un anglais B1 fluide et naturel.`,
      contrasts: [
        { frenchCalque: 'I suggest to compare both options.', naturalEnglish: 'I suggest comparing both options.', registerNote: 'Suggest + V-ING' },
        { frenchCalque: 'I look forward to hear from you.', naturalEnglish: 'I look forward to hearing from you.', registerNote: 'Look forward to + V-ING' },
        { frenchCalque: 'We managed finding a good solution.', naturalEnglish: 'We managed to find a good solution.', registerNote: 'Manage + TO + V' },
      ],
      examples: [
        { en: c10[7], fr: c10[8], highlight: primaryHead(c10[1]) },
        { en: `Would you mind checking one quick detail before we wrap up?`, fr: `Cela vous dérangerait-il de vérifier un petit détail avant que nous terminions ?`, highlight: 'mind checking' },
      ],
      frenchPitfall: 'Après TOUTE préposition (« before, after, without, by, about, interested in, good at »), le verbe prend toujours la forme « -ing ».',
      keyTakeaway: 'Préposition / enjoy / avoid / mind / suggest → V-ing · Decide / manage / offer → to + V.',
    },
    {
      category: 'Nuances de registre',
      title: 'Nuancer une comparaison : far better, slightly cheaper, not nearly as… as',
      ruleSummary: 'Grand écart → « much / far / a lot + comparatif » · Petit écart → « a bit / slightly + comparatif » · Égalité / écart → « (not) as + adj. + as ».',
      explanationFr: `Au lieu d’enchaîner des comparaisons brutes (« better / worse »), ajoutez ces modificateurs précis pour peser le pour et le contre avec finesse.`,
      contrasts: [
        { frenchCalque: 'This choice is more practical that the other.', naturalEnglish: 'This choice is far more practical than the other one.', registerNote: 'Comparatif + THAN' },
        { frenchCalque: 'It’s not as expensive like I thought.', naturalEnglish: 'It’s not nearly as expensive as I thought.', registerNote: 'As… AS (jamais like)' },
        { frenchCalque: 'The faster we start, the more soon we finish.', naturalEnglish: 'The sooner we start, the earlier we’ll finish.', registerNote: 'The + comp., the + comp.' },
      ],
      examples: [
        { en: c11[7], fr: c11[8], highlight: primaryHead(c11[1]) },
        { en: `In practice, the second approach is slightly slower but much more reliable.`, fr: `En pratique, la seconde approche est légèrement plus lente mais nettement plus fiable.`, highlight: 'slightly slower / much more' },
      ],
      frenchPitfall: 'N’écrivez jamais « more better » ou « more easier » : on renforce un comparatif court avec « much / far / a lot » (« much easier »).',
      keyTakeaway: 'Much / far (grand écart) · Slightly / a bit (petit écart) · As… as (égalité).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Choisir le bon futur : will, be going to, Present Continuous, might',
      ruleSummary: 'Décision spontanée / promesse → « will » · Intention déjà réfléchie → « be going to » · Rendez-vous calé → « Present Continuous » · Incertitude → « might ».',
      explanationFr: `En anglais, le futur ne se réduit pas à « will » : choisir la forme exacte montre immédiatement si un projet est déjà confirmé ou encore ouvert.`,
      contrasts: [
        { frenchCalque: 'I will meet Sara at six, we booked a table.', naturalEnglish: 'I’m meeting Sara at six—we’ve booked a table.', registerNote: 'Rendez-vous calé = Present Continuous' },
        { frenchCalque: 'Don’t worry, I’m going to send it right now.', naturalEnglish: 'Don’t worry, I’ll send it right now.', registerNote: 'Promesse spontanée = ’ll' },
        { frenchCalque: 'Perhaps I will going to join later.', naturalEnglish: 'I might join you a bit later.', registerNote: 'Possibilité = might + V' },
      ],
      examples: [
        { en: c12[7], fr: c12[8], highlight: primaryHead(c12[1]) },
        { en: `We’re planning to review ${spec.topicNounEn} next Tuesday, and I’ll send you the notes right afterwards.`, fr: `Nous prévoyons de revoir ${spec.topicNounFr} mardi prochain, et je vous enverrai les notes juste après.`, highlight: 'planning to / I’ll send' },
      ],
      frenchPitfall: 'Pour parler d’un agenda déjà fixé avec une autre personne, le Present Continuous (« I’m seeing the agency on Thursday ») est beaucoup plus naturel que « will ».',
      keyTakeaway: 'Spontané = ’ll · Intention = going to · Agenda fixé = be + V-ing · Incertain = might.',
    },
    {
      category: 'Tournures naturelles',
      title: 'Adoucir une demande ou un désaccord : diplomatie et « hedging »',
      ruleSummary: '« I was wondering if… » · « Would it be possible to… » · « I see your point, though… » · « To be honest, I’m not sure… ».',
      explanationFr: `Dans les pays anglophones, exprimer une réserve ou un refus de façon trop directe peut sembler sec. Ces formules d’atténuation (« hedging ») gardent le ton constructif.`,
      contrasts: [
        { frenchCalque: 'No, you are wrong about this.', naturalEnglish: 'I see what you mean, though I’d look at it slightly differently.', registerNote: 'Désaccord diplomatique' },
        { frenchCalque: 'I want you to change this today.', naturalEnglish: 'I was wondering if we could adjust this before the end of the day?', registerNote: 'Demande adoucie' },
        { frenchCalque: 'This is impossible for me.', naturalEnglish: 'I’m afraid that might be a bit tricky for me right now.', registerNote: 'Refus poli' },
      ],
      examples: [
        { en: c13[7], fr: c13[8], highlight: primaryHead(c13[1]) },
        { en: `I appreciate the suggestion, although I wonder if a simpler option might work better.`, fr: `J’apprécie la suggestion, même si je me demande si une option plus simple ne fonctionnerait pas mieux.`, highlight: 'I appreciate / I wonder if' },
      ],
      frenchPitfall: 'En anglais britannique, « I’m afraid… » ne signifie pas « j’ai peur », mais simplement « je suis désolé(e) de vous annoncer que… ».',
      keyTakeaway: 'I was wondering if… · I see your point, though… · I’m afraid that might be tricky.',
    },
    {
      category: 'Tournures naturelles',
      title: 'Questions indirectes et vérifications polies au niveau B1',
      ruleSummary: '« Do you happen to know…? » · « Could you let me know whether…? » · « I’d like to check when/how… » + ordre SUJET + VERBE.',
      explanationFr: `Les questions indirectes sont indispensables ${spec.placeFr}, par e-mail comme à l’oral, pour demander une information sensible ou vérifier un détail.`,
      contrasts: [
        { frenchCalque: 'Could you let me know what time does it start?', naturalEnglish: 'Could you let me know what time it starts?', registerNote: 'Ordre affirmatif sans « does »' },
        { frenchCalque: 'Do you happen to know is there a fee?', naturalEnglish: 'Do you happen to know whether there’s a fee?', registerNote: 'Question fermée = if / whether' },
        { frenchCalque: 'I’d like to know how much did it cost.', naturalEnglish: 'I’d like to know how much it cost.', registerNote: 'Pas de « did » dans l’indirecte' },
      ],
      examples: [
        { en: c14[7], fr: c14[8], highlight: primaryHead(c14[1]) },
        { en: `Could you let me know whether we need to prepare anything in advance?`, fr: `Pourriez-vous me dire si nous devons préparer quelque chose à l’avance ?`, highlight: 'let me know whether' },
      ],
      frenchPitfall: '« Whether » s’emploie volontiers à la place de « if » dans un e-mail soigné ou devant « or not ».',
      keyTakeaway: 'Amorce polie + mot interrogatif (ou if/whether) + SUJET + VERBE.',
    },
    {
      category: 'Tournures naturelles',
      title: `Verbes à particule essentiels B1 (${spec.titleFr})`,
      ruleSummary: 'Work out (trouver une solution) · Sort out (régler) · Carry on (continuer) · Put off (reporter) · Turn down (refuser) · Come up with (proposer une idée).',
      explanationFr: `Intégrer ces phrasal verbs fréquents dans vos phrases donne un anglais authentique, loin des traductions trop académiques issues du français.`,
      contrasts: [
        { frenchCalque: 'Let’s postpone the meeting to Friday.', naturalEnglish: 'Let’s put off the meeting until Friday.', registerNote: 'Reporter = put off (courant)' },
        { frenchCalque: 'We found a clever idea together.', naturalEnglish: 'We came up with a clever idea together.', registerNote: 'Trouver une idée = come up with' },
        { frenchCalque: 'Please sort out it today.', naturalEnglish: 'Please sort it out today.', registerNote: 'Pronom AU MILIEU : sort IT out' },
      ],
      examples: [
        { en: c15[7], fr: c15[8], highlight: primaryHead(c15[1]) },
        { en: `Don’t worry—we’ll work out a fair arrangement before the end of the week.`, fr: `Ne vous inquiétez pas : nous trouverons un arrangement équitable avant la fin de la semaine.`, highlight: 'work out' },
      ],
      frenchPitfall: 'Avec un pronom (« it, them, me »), les phrasal verbs séparables exigent le pronom au milieu : « turn it down », « put it off », « sort it out ».',
      keyTakeaway: 'Sort it out · Work out · Put off · Come up with · Turn down · Carry on.',
    },
    {
      category: 'Connecteurs logiques',
      title: 'Articuler un raisonnement : although, even though, despite, whereas, however',
      ruleSummary: '« Although / even though + sujet + verbe » · « Despite / in spite of + nom ou V-ing » · « Whereas » (opposition directe) · « However, … » (en début de phrase).',
      explanationFr: `Ces connecteurs B1 transforment une suite d’idées simples en une explication claire, équilibrée et convaincante.`,
      contrasts: [
        { frenchCalque: 'Despite it was late, we kept talking.', naturalEnglish: 'Although it was late, we kept talking. / Despite the late hour…', registerNote: 'Despite + NOM (pas de phrase)' },
        { frenchCalque: 'Although the rain, the event went well.', naturalEnglish: 'Despite the rain, the event went really well.', registerNote: 'Although + SUJET + VERBE' },
        { frenchCalque: 'Despite of the delay, everyone stayed calm.', naturalEnglish: 'Despite the delay / In spite of the delay, everyone stayed calm.', registerNote: 'Jamais « despite of » !' },
      ],
      examples: [
        { en: c16[7], fr: c16[8], highlight: primaryHead(c16[1]) },
        { en: `Although it took slightly longer than planned, the outcome was well worth the effort.`, fr: `Bien que cela ait pris un peu plus de temps que prévu, le résultat en valait vraiment la peine.`, highlight: 'Although' },
      ],
      frenchPitfall: 'Erreur n° 1 à bannir : on écrit « despite + nom » (SANS « of ») ou « in spite of + nom » (AVEC « of »).',
      keyTakeaway: 'Although + S+V · Despite + nom/V-ing · In spite of + nom/V-ing · However, …',
    },
    {
      category: 'Nuances de registre',
      title: `Anglais britannique (UK) vs américain (US) — ${spec.titleFr}`,
      ruleSummary: `Repères UK / US du thème : ${uk0[0]} / ${uk0[2]} · ${uk1[0]} / ${uk1[2]} · ${uk2[0]} / ${uk2[2]}.`,
      explanationFr: `Au niveau B1, identifier les variantes lexicales et phonétiques entre Royaume-Uni et États-Unis rend vos échanges internationaux nettement plus fluides.`,
      contrasts: [
        { frenchCalque: `Sens : « ${uk0[4]} »`, naturalEnglish: `UK: ${uk0[0]} (${uk0[1]}) · US: ${uk0[2]} (${uk0[3]})`, registerNote: 'Variante UK / US' },
        { frenchCalque: `Sens : « ${uk1[4]} »`, naturalEnglish: `UK: ${uk1[0]} (${uk1[1]}) · US: ${uk1[2]} (${uk1[3]})`, registerNote: 'Variante UK / US' },
        { frenchCalque: `Sens : « ${uk2[4]} »`, naturalEnglish: `UK: ${uk2[0]} (${uk2[1]}) · US: ${uk2[2]} (${uk2[3]})`, registerNote: 'Variante UK / US' },
      ],
      examples: [
        { en: c17[7], fr: c17[8], highlight: primaryHead(c17[1]) },
        { en: `British speakers usually say “${uk0[0]}”, whereas American speakers prefer “${uk0[2]}”.`, fr: `Les Britanniques disent en général « ${uk0[0]} », tandis que les Américains préfèrent « ${uk0[2]} ».`, highlight: `${uk0[0]} / ${uk0[2]}` },
      ],
      frenchPitfall: 'Restez cohérent dans un même document ou une même présentation : ne mélangez pas orthographe UK et US au hasard.',
      keyTakeaway: `Trio UK/US : ${uk0[0]}/${uk0[2]} · ${uk1[0]}/${uk1[2]} · ${uk2[0]}/${uk2[2]}.`,
    },
    {
      category: 'Faux amis',
      title: `Faux amis et calques francophones à corriger (${spec.titleFr})`,
      ruleSummary: 'Vérifiez le sens exact des mots proches du français : un calque discret suffit à brouiller le message dans un échange B1.',
      explanationFr: `Voici les trois pièges les plus courants rencontrés par les francophones lorsqu’ils abordent « ${spec.titleFr} » en anglais.`,
      contrasts: [
        { frenchCalque: ff0[0], naturalEnglish: ff0[1], registerNote: ff0[2] },
        { frenchCalque: ff1[0], naturalEnglish: ff1[1], registerNote: ff1[2] },
        { frenchCalque: ff2[0], naturalEnglish: ff2[1], registerNote: ff2[2] },
      ],
      examples: [
        { en: c18[7], fr: c18[8], highlight: primaryHead(c18[1]) },
        { en: `Actually, we eventually reached a sensible agreement ${spec.placeEn}.`, fr: `En fait, nous avons finalement trouvé un accord raisonnable ${spec.placeFr}.`, highlight: 'Actually / eventually / sensible' },
      ],
      frenchPitfall: `Rappel B1 : « eventually » = finalement (pas « éventuellement » = possibly) · « sensible » = raisonnable (pas « sensible » = sensitive).`,
      keyTakeaway: `Corrigez les 3 calques clés : « ${ff0[1]} » et « ${ff1[1]} ».`,
    },
    {
      category: 'Nuances de registre',
      title: 'Adapter son registre : familier, standard et formel / écrit',
      ruleSummary: 'Familier (amis) : contractions, phrasal verbs, « thanks a lot » · Standard (courant) : « could you… », « I’d appreciate » · Formel (écrit/officiel) : sans contractions, « I would be grateful if… ».',
      explanationFr: `Passer aisément d’un ton détendu entre amis à un ton posé dans un échange officiel ${spec.placeFr} est l’un des grands objectifs du palier B1.`,
      contrasts: [
        { frenchCalque: 'Hey, send me the details ASAP.', naturalEnglish: 'Could you please send me the details when you have a moment?', registerNote: 'Courant / professionnel' },
        { frenchCalque: 'Sorry for the mess, my bad.', naturalEnglish: 'Please accept my apologies for the inconvenience caused.', registerNote: 'Formel / écrit' },
        { frenchCalque: 'I want a quick answer.', naturalEnglish: 'I would be grateful if you could get back to me by Friday.', registerNote: 'Courtois et ferme' },
      ],
      examples: [
        { en: c19[7], fr: c19[8], highlight: primaryHead(c19[1]) },
        { en: `Many thanks in advance for your help—please let me know if you need any further details.`, fr: `Un grand merci d’avance pour votre aide : n’hésitez pas à me dire s’il vous faut d’autres précisions.`, highlight: 'Many thanks in advance' },
      ],
      frenchPitfall: 'Évitez de mélanger « Dear Sir or Madam » (très formel) avec « Cheers! » (très familier) dans le même message.',
      keyTakeaway: 'Adaptez toujours salutations, contractions et formules de politesse à votre interlocuteur.',
    },
  ];
}

const B1_SPEAKER_PAIRS: Array<[string, string]> = [
  ['Camille', 'Oliver'],
  ['Julien', 'Hannah'],
  ['Nadia', 'Daniel'],
  ['Thomas', 'Claire'],
  ['Sophie', 'Liam'],
  ['Mathieu', 'Rachel'],
  ['Élodie', 'Marcus'],
  ['Antoine', 'Priya'],
  ['Chloé', 'Ben'],
  ['Romain', 'Emma'],
  ['Inès', 'David'],
  ['Lucas', 'Sarah'],
  ['Manon', 'Owen'],
  ['Benoît', 'Fiona'],
  ['Pauline', 'Sam'],
  ['Nicolas', 'Grace'],
  ['Léa', 'Tom'],
  ['Hugo', 'Laura'],
  ['Audrey', 'Alex'],
  ['Maxime', 'Mia'],
];

function buildB1Dialogues20(spec: BatchModuleSpec): DialogueSeed[] {
  const scenes: Array<{
    titleFr: string;
    settingFr: string;
    register: 'Courant' | 'Formel' | 'Informel' | 'Poli / Standard';
    roleA: string;
    roleB: string;
    vocabIdx: [number, number, number, number];
    angle: 'open' | 'negotiate' | 'issue' | 'compare' | 'feedback' | 'story' | 'plan' | 'clarify';
  }> = [
    { titleFr: `Lancer l’échange et poser le cadre (${spec.subThemes[0]})`, settingFr: `Premier contact, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [0, 1, 2, 3], angle: 'open' },
    { titleFr: `Creuser les critères essentiels (${spec.subThemes[0]})`, settingFr: `Discussion approfondie, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [1, 2, 4, 5], angle: 'clarify' },
    { titleFr: `Comparer deux approches concrètes (${spec.subThemes[1]})`, settingFr: `Échange structuré, ${spec.placeFr}`, register: 'Courant', roleA: 'participant(e)', roleB: spec.roleFr, vocabIdx: [5, 6, 7, 8], angle: 'compare' },
    { titleFr: `Négocier des conditions équilibrées (${spec.subThemes[1]})`, settingFr: `Point de négociation, ${spec.placeFr}`, register: 'Formel', roleA: 'demandeur', roleB: spec.roleFr, vocabIdx: [6, 7, 8, 9], angle: 'negotiate' },
    { titleFr: `Clarifier une zone d’ombre sans tension (${spec.subThemes[2]})`, settingFr: `Mise au point, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [10, 11, 12, 13], angle: 'clarify' },
    { titleFr: `Réagir calmement à un imprévu (${spec.subThemes[2]})`, settingFr: `Gestion d’incident, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'usager', roleB: spec.roleFr, vocabIdx: [11, 12, 13, 14], angle: 'issue' },
    { titleFr: `Peser avantages et limites ensemble (${spec.subThemes[3]})`, settingFr: `Discussion constructive, ${spec.placeFr}`, register: 'Courant', roleA: 'participant(e)', roleB: spec.roleFr, vocabIdx: [15, 16, 17, 18], angle: 'compare' },
    { titleFr: `Formuler une proposition argumentée (${spec.subThemes[3]})`, settingFr: `Échange décisif, ${spec.placeFr}`, register: 'Formel', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [16, 17, 18, 19], angle: 'negotiate' },
    { titleFr: `Gérer un désaccord avec diplomatie (${spec.subThemes[4]})`, settingFr: `Médiation calme, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [20, 21, 22, 23], angle: 'issue' },
    { titleFr: `Recueillir un avis honnête et constructif (${spec.subThemes[4]})`, settingFr: `Entretien de suivi, ${spec.placeFr}`, register: 'Courant', roleA: 'participant(e)', roleB: spec.roleFr, vocabIdx: [21, 22, 23, 24], angle: 'feedback' },
    { titleFr: `Préparer les prochaines étapes concrètes (${spec.subThemes[5]})`, settingFr: `Planification, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [25, 26, 27, 28], angle: 'plan' },
    { titleFr: `Raconter une expérience marquante à un ami (${spec.subThemes[0]})`, settingFr: `Café entre amis après une expérience ${spec.placeFr}`, register: 'Informel', roleA: 'ami(e)', roleB: 'ami(e)', vocabIdx: [0, 3, 4, 29], angle: 'story' },
    { titleFr: `Vérifier un détail contractuel ou pratique (${spec.subThemes[1]})`, settingFr: `Entretien de vérification, ${spec.placeFr}`, register: 'Formel', roleA: 'client(e)', roleB: spec.roleFr, vocabIdx: [5, 8, 9, 10], angle: 'clarify' },
    { titleFr: `Demander un délai ou un ajustement réaliste (${spec.subThemes[2]})`, settingFr: `Appel de coordination, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'appelant(e)', roleB: spec.roleFr, vocabIdx: [10, 12, 14, 15], angle: 'negotiate' },
    { titleFr: `Partager un conseil tiré de l’expérience (${spec.subThemes[3]})`, settingFr: `Discussion entre proches`, register: 'Informel', roleA: 'ami(e)', roleB: 'ami(e)', vocabIdx: [15, 17, 19, 20], angle: 'story' },
    { titleFr: `Résoudre un blocage en proposant un compromis (${spec.subThemes[4]})`, settingFr: `Réunion de sortie de crise, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [20, 22, 24, 25], angle: 'issue' },
    { titleFr: `Faire un retour nuancé après coup (${spec.subThemes[5]})`, settingFr: `Débriefing, ${spec.placeFr}`, register: 'Courant', roleA: 'participant(e)', roleB: spec.roleFr, vocabIdx: [25, 26, 28, 29], angle: 'feedback' },
    { titleFr: `Comparer deux scénarios sur la durée (${spec.subThemes[2]})`, settingFr: `Point stratégique, ${spec.placeFr}`, register: 'Courant', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [2, 7, 12, 27], angle: 'compare' },
    { titleFr: `Confirmer un accord par écrit et planifier le suivi (${spec.subThemes[5]})`, settingFr: `Clôture d’échange, ${spec.placeFr}`, register: 'Formel', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [4, 9, 14, 19], angle: 'plan' },
    { titleFr: `Tirer le bilan et remercier chaleureusement (${spec.subThemes[5]})`, settingFr: `Conclusion, ${spec.placeFr}`, register: 'Poli / Standard', roleA: 'interlocuteur', roleB: spec.roleFr, vocabIdx: [24, 27, 28, 29], angle: 'feedback' },
  ];

  return scenes.map((sc, idx) => {
    const [a, b] = B1_SPEAKER_PAIRS[idx % B1_SPEAKER_PAIRS.length];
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
    if (sc.angle === 'story') {
      turns = [
        [a, `You won’t believe what happened last week when I was dealing with ${spec.topicNounEn}!`, `Tu ne vas pas croire ce qui s’est passé la semaine dernière quand je m’occupais de ${spec.topicNounFr} !`],
        [b, `Oh really? Tell me everything—did it turn out alright in the end?`, `Ah bon ? Raconte-moi tout : ça s’est bien terminé finalement ?`],
        [a, `Eventually, yes, although it started off a bit stressful. ${v0[7]}`, `Finalement oui, même si ça a commencé de manière un peu stressante. ${v0[8]}`],
        [b, `I can imagine! How did you handle “${t1}” once you noticed the issue?`, `J’imagine bien ! Comment as-tu géré « ${f1} » une fois le souci repéré ?`],
        [a, `I stayed calm and explained the whole context clearly. ${v1[7]}`, `Je suis resté(e) calme et j’ai expliqué tout le contexte clairement. ${v1[8]}`],
        [b, `That was a really sensible move. Did they suggest any useful next step?`, `C’était un réflexe vraiment raisonnable. Ont-ils proposé une suite utile ?`],
        [a, `They did! ${v2[7]}`, `Oui ! ${v2[8]}`],
        [b, `I’m glad it worked out—I’ll definitely bear “${t3}” in mind next time!`, `Je suis ravi(e) que ça se soit arrangé : je garderai vraiment « ${f3} » en tête la prochaine fois !`],
      ];
    } else if (sc.angle === 'negotiate') {
      turns = [
        [a, `Thank you for taking the time to discuss ${spec.topicNounEn} with me today.`, `Merci de prendre le temps de discuter de ${spec.topicNounFr} avec moi aujourd’hui.`],
        [b, `Of course—I’m keen to find an arrangement that feels fair on both sides.`, `Bien sûr : je tiens à trouver un arrangement qui semble équitable des deux côtés.`],
        [a, `To be completely transparent, here is my main priority: ${v0[7]}`, `Pour être tout à fait transparent(e), voici ma priorité principale : ${v0[8]}`],
        [b, `I see where you’re coming from. On our side, we also need to keep an eye on practicality. ${v1[7]}`, `Je comprends tout à fait votre point de vue. De notre côté, nous devons aussi rester pragmatiques. ${v1[8]}`],
        [a, `That makes sense. Would it be possible to meet halfway? ${v2[7]}`, `C’est logique. Serait-il possible de couper la poire en deux ? ${v2[8]}`],
        [b, `Actually, that sounds far more workable than I expected—let’s test that approach.`, `En fait, cela semble bien plus réaliste que prévu : testons cette approche.`],
        [a, `Brilliant! ${v3[7]}`, `Parfait ! ${v3[8]}`],
        [b, `I’ll put everything in writing this afternoon so we’re completely aligned.`, `Je vais tout mettre par écrit cet après-midi afin que nous soyons parfaitement alignés.`],
      ];
    } else if (sc.angle === 'issue') {
      turns = [
        [a, `Excuse me, I was wondering if we could look into a small issue regarding ${spec.topicNounEn}?`, `Excusez-moi, je me demandais si nous pouvions examiner un petit souci concernant ${spec.topicNounFr} ?`],
        [b, `Of course—please walk me through what happened so we can sort it out quickly.`, `Bien sûr : expliquez-moi ce qui s’est passé afin que nous puissions régler cela rapidement.`],
        [a, `Although everything seemed fine at first, something unexpected came up. ${v0[7]}`, `Bien que tout ait semblé en ordre au départ, un imprévu est survenu. ${v0[8]}`],
        [b, `Thank you for flagging that straight away. ${v1[7]}`, `Merci d’avoir signalé cela tout de suite. ${v1[8]}`],
        [a, `I appreciate your help—what would be the most practical solution from here? ${v2[7]}`, `J’apprécie votre aide : quelle serait la solution la plus pratique à partir d’ici ? ${v2[8]}`],
        [b, `We can adjust the arrangement today at no extra inconvenience to you.`, `Nous pouvons ajuster l’organisation dès aujourd’hui sans désagrément supplémentaire pour vous.`],
        [a, `That’s a huge relief, thank you! ${v3[7]}`, `C’est un immense soulagement, merci ! ${v3[8]}`],
        [b, `Not at all—please let me know if anything else comes up later this week.`, `Je vous en prie : prévenez-moi si quoi que ce soit d’autre survient cette semaine.`],
      ];
    } else if (sc.angle === 'compare') {
      turns = [
        [a, `I’ve been weighing up two options for ${spec.topicNounEn}, and I’d value your honest opinion.`, `J’ai pesé le pour et le contre de deux options pour ${spec.topicNounFr}, et j’aimerais ton avis sincère.`],
        [b, `Sure—what’s the main trade-off between the two?`, `Bien sûr : quel est le principal compromis entre les deux ?`],
        [a, `Well, the first one looks simpler on paper. ${v0[7]}`, `Eh bien, la première semble plus simple sur le papier. ${v0[8]}`],
        [b, `Whereas the second one might offer better value over the long run? ${v1[7]}`, `Tandis que la seconde offrirait peut-être un meilleur équilibre sur la durée ? ${v1[8]}`],
        [a, `Exactly! Even though it takes slightly more effort upfront, it avoids surprises later. ${v2[7]}`, `Exactement ! Même si cela demande un peu plus d’effort au départ, cela évite les surprises ensuite. ${v2[8]}`],
        [b, `If I were in your shoes, I’d definitely go for the more reliable option.`, `Si j’étais à ta place, je choisirais sans hésiter l’option la plus fiable.`],
        [a, `You’ve helped me make up my mind! ${v3[7]}`, `Tu m’as aidé(e) à me décider ! ${v3[8]}`],
        [b, `Glad to help—let me know how it goes once you’ve got everything in place.`, `Ravi(e) d’aider : dis-moi comment ça se passe une fois tout en place.`],
      ];
    } else if (sc.angle === 'feedback' || sc.angle === 'plan') {
      turns = [
        [b, `Now that we’ve made good progress on ${spec.topicNounEn}, how are you feeling about it overall?`, `Maintenant que nous avons bien avancé sur ${spec.topicNounFr}, quel est votre ressenti global ?`],
        [a, `Overall I’m really pleased with how smoothly it went. ${v0[7]}`, `Dans l’ensemble je suis vraiment satisfait(e) de la fluidité avec laquelle cela s’est passé. ${v0[8]}`],
        [b, `That’s encouraging to hear! Is there anything you think we should tweak next time?`, `C’est encourageant à entendre ! Y a-t-il un point que nous devrions ajuster la prochaine fois ?`],
        [a, `One small suggestion: ${v1[7]}`, `Une petite suggestion : ${v1[8]}`],
        [b, `Fair point—let’s build that into our plan right away. ${v2[7]}`, `Remarque très juste : intégrons cela immédiatement dans notre plan. ${v2[8]}`],
        [a, `Sounds great. What’s our timeline for the next step?`, `Parfait. Quel est notre calendrier pour la prochaine étape ?`],
        [b, `We’re aiming to wrap up the final details by Thursday afternoon. ${v3[7]}`, `Nous visons de boucler les derniers détails d’ici jeudi après-midi. ${v3[8]}`],
        [a, `Perfect—thanks again for such a clear and constructive conversation!`, `Parfait : merci encore pour cet échange si clair et constructif !`],
      ];
    } else {
      turns = [
        [b, `Good morning! Thanks for coming in to talk about ${spec.topicNounEn}.`, `Bonjour ! Merci d’être venu(e) échanger au sujet de ${spec.topicNounFr}.`],
        [a, `Thank you for having me. I’d love to clarify a few practical points first. ${v0[7]}`, `Merci de me recevoir. J’aimerais d’abord clarifier quelques points pratiques. ${v0[8]}`],
        [b, `Of course—feel free to ask anything that’s on your mind. ${v1[7]}`, `Bien sûr : n’hésitez pas à poser toutes les questions que vous avez en tête. ${v1[8]}`],
        [a, `Could you tell me a little more about “${t2}” and how it works in practice?`, `Pourriez-vous m’en dire un peu plus sur « ${f2} » et son fonctionnement en pratique ?`],
        [b, `Certainly! ${v2[7]}`, `Certainement ! ${v2[8]}`],
        [a, `That makes everything much clearer—thank you for explaining so thoroughly. ${v3[7]}`, `Tout est beaucoup plus clair : merci pour cette explication si complète. ${v3[8]}`],
        [b, `My pleasure! Would you like me to send a short summary afterwards?`, `Avec plaisir ! Souhaitez-vous que je vous envoie un court récapitulatif ensuite ?`],
        [a, `Yes please, that would be really helpful. Have a wonderful rest of the day!`, `Oui s’il vous plaît, ce serait vraiment utile. Passez une excellente fin de journée !`],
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

export function composeB1BatchModule(
  spec: BatchModuleSpec,
  catalogMeta: ThemeCatalogEntry
): FullModuleContent {
  const vocabTuples = buildVocab150(spec);
  const grammarSeeds = buildB1Grammar20(spec);
  const dialogueSeeds = buildB1Dialogues20(spec);

  return buildFullModule({
    meta: catalogMeta,
    objectives: spec.objectives,
    phoneticSpotlights: spec.phoneticSpotlights,
    vocabTuples,
    grammarSeeds,
    dialogueSeeds,
  });
}
