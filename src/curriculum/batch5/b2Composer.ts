import { buildVocab150, type BatchModuleSpec } from '../batch3/composer';
import { buildFullModule, type DialogueSeed, type GrammarSeed } from '../modules/builder';
import type { FullModuleContent, ThemeCatalogEntry } from '../types';

function primaryHead(term: string): string {
  return term.replace(/^to\s+/i, '').split('/')[0].split('(')[0].trim();
}

function buildB2Grammar20(spec: BatchModuleSpec): GrammarSeed[] {
  const core = spec.coreVocab;
  const pick = (i: number) => core[i % core.length];
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17] =
    Array.from({ length: 18 }, (_, i) => pick(i));

  return [
    {
      category: 'Grammaire pratique',
      title: 'Present Perfect Simple vs Continuous : résultat accompli vs durée en cours',
      ruleSummary: 'Résultat mesurable / quantité → « have/has + PP » · Activité continue, effort ou durée encore active → « have/has been + V-ing ».',
      explanationFr: `Au niveau B2, opposer Present Perfect Simple et Continuous ${spec.placeFr} permet de nuancer ce qui est déjà achevé et ce qui mobilise encore votre énergie.`,
      contrasts: [
        { frenchCalque: 'I wait for an update since Monday.', naturalEnglish: 'I’ve been waiting for an update since Monday.', registerNote: 'Durée en cours = Present Perfect Continuous' },
        { frenchCalque: 'We have been agreeing three times already.', naturalEnglish: 'We’ve agreed three times already.', registerNote: 'Quantité / verbe d’état = forme simple' },
        { frenchCalque: 'How long are you working on this?', naturalEnglish: 'How long have you been working on this?', registerNote: 'Durée depuis le passé = have been + -ing' },
      ],
      examples: [
        { en: c0[7], fr: c0[8], highlight: primaryHead(c0[1]) },
        { en: `We’ve been looking closely into ${spec.topicNounEn} all week, and we’ve finally narrowed down two options.`, fr: `Nous étudions attentivement ${spec.topicNounFr} depuis toute la semaine et avons enfin retenu deux options.`, highlight: '’ve been looking / ’ve finally narrowed' },
      ],
      frenchPitfall: 'N’utilisez pas la forme continue avec les verbes d’état (« know, believe, own, belong, realise ») : dites « I’ve known her for years », jamais « I’ve been knowing ».',
      keyTakeaway: 'Résultat / chiffre / état → have + PP · Processus / durée ressentie → have been + V-ing.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Past Perfect Simple & Continuous : antériorité fine dans un récit B2',
      ruleSummary: 'Fait antérieur à un repère passé → « had + PP » · Durée ou cause antérieure → « had been + V-ing ».',
      explanationFr: `Pour raconter un événement complexe ou un imprévu ${spec.placeFr} sans perdre votre interlocuteur, le Past Perfect marque instantanément ce qui s’était produit auparavant.`,
      contrasts: [
        { frenchCalque: 'When we arrived, the desk already closed.', naturalEnglish: 'By the time we arrived, the desk had already closed.', registerNote: 'Antériorité = had + PP' },
        { frenchCalque: 'She was tired because she walked for hours.', naturalEnglish: 'She was exhausted because she’d been walking for hours.', registerNote: 'Cause continue antérieure = had been + -ing' },
        { frenchCalque: 'I didn’t realise he left before noon.', naturalEnglish: 'I hadn’t realised he’d already left before noon.', registerNote: 'Double repère clair' },
      ],
      examples: [
        { en: c1[7], fr: c1[8], highlight: primaryHead(c1[1]) },
        { en: `By the time the ${spec.roleEn} replied, we had already gathered all the facts.`, fr: `Au moment où le ${spec.roleFr} a répondu, nous avions déjà rassemblé tous les faits.`, highlight: 'By the time / had already gathered' },
      ],
      frenchPitfall: 'Évitez de mettre toute l’histoire au Past Perfect : il ne sert que pour remonter AVANT le point passé principal.',
      keyTakeaway: 'Repère passé = Past Simple · Fait antérieur = had + PP · Durée antérieure = had been + V-ing.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Future Continuous & Future Perfect : projection précise dans l’avenir',
      ruleSummary: 'Action en cours à un moment futur → « will be + V-ing » · Action déjà terminée avant une échéance → « will have + PP ».',
      explanationFr: `Pour planifier sereinement un projet, un voyage ou une échéance ${spec.placeFr}, ces deux temps situent votre propos avec une précision toute britannique.`,
      contrasts: [
        { frenchCalque: 'This time next week, I will travel in Wales.', naturalEnglish: 'This time next week, I’ll be travelling across Wales.', registerNote: 'En cours à un instant futur = will be + -ing' },
        { frenchCalque: 'By Friday, we will finish every step.', naturalEnglish: 'By Friday, we’ll have completed every step.', registerNote: 'Accompli avant une limite = will have + PP' },
        { frenchCalque: 'Will you use the car tonight? (sec)', naturalEnglish: 'Will you be needing the car tonight?', registerNote: 'Question polie sur les plans = will you be + -ing' },
      ],
      examples: [
        { en: c2[7], fr: c2[8], highlight: primaryHead(c2[1]) },
        { en: `By the end of the month, we’ll have sorted out every detail of ${spec.topicNounEn}.`, fr: `D’ici la fin du mois, nous aurons réglé chaque détail de ${spec.topicNounFr}.`, highlight: '’ll have sorted out' },
      ],
      frenchPitfall: '« By + date » (« by Friday », « by six o’clock ») appelle presque toujours le Future Perfect (« will have + PP »).',
      keyTakeaway: 'À ce moment-là = will be + V-ing · D’ici telle date = will have + PP.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Third Conditional & Mixed Conditionals : revisiter le passé et ses effets',
      ruleSummary: 'Passé irréel → « If + had + PP, would have + PP » · Passé irréel avec effet aujourd’hui → « If + had + PP, would + V (now) ».',
      explanationFr: `Les conditionnels de type 3 et mixtes sont indispensables en B2 pour exprimer un regret mesuré, un soulagement ou analyser une décision passée.`,
      contrasts: [
        { frenchCalque: 'If I would have known, I had called earlier.', naturalEnglish: 'If I’d known, I would have called much earlier.', registerNote: 'Jamais « would have » dans la clause IF' },
        { frenchCalque: 'If we left earlier, we wouldn’t be stuck now.', naturalEnglish: 'If we’d left earlier, we wouldn’t be stuck now.', registerNote: 'Conditionnel mixte (passé → présent)' },
        { frenchCalque: 'If she didn’t help, we failed.', naturalEnglish: 'If she hadn’t stepped in, we would have missed it.', registerNote: 'Passé irréel complet' },
      ],
      examples: [
        { en: c3[7], fr: c3[8], highlight: primaryHead(c3[1]) },
        { en: `If we had checked the details sooner, we wouldn’t be rushing today.`, fr: `Si nous avions vérifié les détails plus tôt, nous ne serions pas pressés aujourd’hui.`, highlight: 'had checked / wouldn’t be rushing' },
      ],
      frenchPitfall: 'Attention à la contraction « ’d » : dans « If I’d known », « ’d » = « had » ; dans « I’d have come », « ’d » = « would ».',
      keyTakeaway: '3e cond. : If + had PP → would have PP · Mixte : If + had PP → would + V (now).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Souhaits et regrets : I wish / If only + Past Simple, Past Perfect ou would',
      ruleSummary: 'Regret sur le présent → « wish + Past Simple » · Regret sur le passé → « wish + had + PP » · Agacement / souhait de changement → « wish + someone would + V ».',
      explanationFr: `Exprimer un souhait ou un regret avec naturel évite les tournures lourdes et donne immédiatement une couleur B2 à votre anglais parlé.`,
      contrasts: [
        { frenchCalque: 'I wish I have more time this week.', naturalEnglish: 'I wish I had a little more time this week.', registerNote: 'Regret présent = Past Simple' },
        { frenchCalque: 'If only I didn’t forget my notes yesterday!', naturalEnglish: 'If only I hadn’t forgotten my notes yesterday!', registerNote: 'Regret passé = Past Perfect' },
        { frenchCalque: 'I wish I would speak faster.', naturalEnglish: 'I wish I could speak more fluently.', registerNote: 'Pour soi-même = could (pas « I wish I would »)' },
      ],
      examples: [
        { en: c4[7], fr: c4[8], highlight: primaryHead(c4[1]) },
        { en: `I sometimes wish we’d discussed ${spec.topicNounEn} a bit earlier.`, fr: `Je regrette parfois que nous n’ayons pas abordé ${spec.topicNounFr} un peu plus tôt.`, highlight: 'wish we’d discussed' },
      ],
      frenchPitfall: 'Ne dites jamais « I wish I would… » pour parler de vous-même : utilisez « I wish I could… » ou « I wish I had… ».',
      keyTakeaway: 'Présent → wish + Past Simple · Passé → wish + had PP · Autrui → wish + would.',
    },
    {
      category: 'Modaux',
      title: 'Modaux au passé : déduction (must/can’t/might have) et reproche doux (should have)',
      ruleSummary: 'Quasi-certitude passée → « must have + PP » · Impossibilité passée → « can’t/couldn’t have + PP » · Regret / conseil rétrospectif → « should(n’t) have + PP ».',
      explanationFr: `Pour commenter un imprévu déjà survenu ${spec.placeFr} avec tact et précision, les modaux parfaits remplacent avantageusement les longues paraphrases.`,
      contrasts: [
        { frenchCalque: 'He must forgot our appointment.', naturalEnglish: 'He must have forgotten our appointment.', registerNote: 'Passé = modal + HAVE + PP' },
        { frenchCalque: 'It mustn’t have been easy for them.', naturalEnglish: 'It can’t have been easy for them.', registerNote: 'Impossibilité passée = can’t have been' },
        { frenchCalque: 'We should check that yesterday.', naturalEnglish: 'We should have double-checked that yesterday.', registerNote: 'Regret passé = should have + PP' },
      ],
      examples: [
        { en: c5[7], fr: c5[8], highlight: primaryHead(c5[1]) },
        { en: `There might have been a small delay on their end—we shouldn’t have worried so much.`, fr: `Il y a peut-être eu un petit retard de leur côté : nous n’aurions pas dû tant nous inquiéter.`, highlight: 'might have been / shouldn’t have worried' },
      ],
      frenchPitfall: 'À l’oral rapide, « should have » se prononce /ˈʃʊd.əv/ (« should’ve »), mais ne s’écrit JAMAIS « should of » !',
      keyTakeaway: 'Must have PP (quasi sûr) · Can’t have PP (impossible) · Should have PP (regret).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Causatif (have / get something done) et passif impersonnel (It is said that…)',
      ruleSummary: 'Faire faire un service par quelqu’un → « have / get + objet + PP » · Rumeur / constat général → « It is widely believed that… / X is thought to… ».',
      explanationFr: `Le causatif anglais est ultra-fréquent dans la vie pratique : faire réparer un vélo, faire relire un dossier ou faire livrer un meuble.`,
      contrasts: [
        { frenchCalque: 'I repaired my watch at the jeweller’s.', naturalEnglish: 'I had my watch repaired at the jeweller’s.', registerNote: 'Faire faire = have + objet + PP' },
        { frenchCalque: 'We are going to make paint the hall.', naturalEnglish: 'We’re going to get the hallway painted.', registerNote: 'Jamais « make + verbe » pour un service' },
        { frenchCalque: 'People say that the district changes fast.', naturalEnglish: 'The district is widely said to be changing fast.', registerNote: 'Passif impersonnel B2' },
      ],
      examples: [
        { en: c6[7], fr: c6[8], highlight: primaryHead(c6[1]) },
        { en: `We had the whole plan reviewed by an experienced ${spec.roleEn} before committing.`, fr: `Nous avons fait relire tout le plan par un ${spec.roleFr} expérimenté avant de nous engager.`, highlight: 'had the whole plan reviewed' },
      ],
      frenchPitfall: 'Vérifiez toujours l’ordre des mots : « have + CHOSE + participe passé » (et non « have + PP + chose »).',
      keyTakeaway: 'Faire faire = have/get + objet + PP · Constat général = It is thought/said that…',
    },
    {
      category: 'Grammaire pratique',
      title: 'Verbes introducteurs du discours rapporté : suggest, advise, insist, apologise',
      ruleSummary: '« Advise / persuade / remind + personne + to V » · « Refuse / offer / promise + to V » · « Suggest / recommend / insist on / apologise for + V-ing ».',
      explanationFr: `Au lieu de répéter « He said… She said… » à longueur de récit, ces verbes précis résument l’intention exacte de chaque interlocuteur.`,
      contrasts: [
        { frenchCalque: 'She suggested me to wait a week.', naturalEnglish: 'She suggested waiting a week / that I wait a week.', registerNote: 'Jamais « suggest + personne + to »' },
        { frenchCalque: 'He apologised to arrive late.', naturalEnglish: 'He apologised for arriving late.', registerNote: 'Apologise FOR + V-ing' },
        { frenchCalque: 'They insisted to cover the cost.', naturalEnglish: 'They insisted on covering the cost.', registerNote: 'Insist ON + V-ing' },
      ],
      examples: [
        { en: c7[7], fr: c7[8], highlight: primaryHead(c7[1]) },
        { en: `The ${spec.roleEn} recommended checking every detail beforehand and reminded us to keep copies.`, fr: `Le ${spec.roleFr} a conseillé de tout vérifier avant et nous a rappelé de garder des copies.`, highlight: 'recommended checking / reminded us to keep' },
      ],
      frenchPitfall: 'Le trio « suggest / recommend / explain » ne prend JAMAIS un complément de personne direct suivi de « to + V ».',
      keyTakeaway: 'Advise/remind + sb + to V · Suggest/insist on/apologise for + V-ing.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Relatives déterminatives vs explicatives & prépositions en contexte B2',
      ruleSummary: 'Sans virgules (essentielle) → « who / which / that » (pronom omis si objet) · Entre virgules (ajout) → « , who / , which » (jamais « that »).',
      explanationFr: `Maîtriser les relatives explicatives (y compris « , which » reprenant toute une proposition) fluidifie immédiatement vos explications et synthèses.`,
      contrasts: [
        { frenchCalque: 'The plan, that we discussed Monday, works well.', naturalEnglish: 'The plan, which we discussed on Monday, works well.', registerNote: 'Jamais « that » après une virgule' },
        { frenchCalque: 'They replied quickly, what was a huge relief.', naturalEnglish: 'They replied quickly, which was a huge relief.', registerNote: 'Reprendre une phrase = « , which » (pas what)' },
        { frenchCalque: 'The person who I spoke was helpful.', naturalEnglish: 'The person I spoke to was remarkably helpful.', registerNote: 'Garder la préposition « to »' },
      ],
      examples: [
        { en: c8[7], fr: c8[8], highlight: primaryHead(c8[1]) },
        { en: `We clarified everything upfront, which avoided unnecessary tension later on.`, fr: `Nous avons tout clarifié dès le départ, ce qui a évité des tensions inutiles ensuite.`, highlight: ', which avoided' },
      ],
      frenchPitfall: '« Ce qui… » en reprise de toute une phrase se traduit toujours par « , which… », jamais par « , what… » !',
      keyTakeaway: 'Entre virgules → who/which (jamais that) · « , ce qui » → « , which ».',
    },
    {
      category: 'Grammaire pratique',
      title: 'Propositions participiales : alléger son style avec -ing et participe passé',
      ruleSummary: 'Cause / simultanéité active → « Realising…, Having checked… » · État passif → « Impressed by…, Faced with… ».',
      explanationFr: `Très présentes dans les récits, les courriels soignés et les articles, les propositions participiales évitent les répétitions lourdes de « because » et « after ».`,
      contrasts: [
        { frenchCalque: 'Having finish the call, I sent a summary.', naturalEnglish: 'Having finished the call, I sent a brief summary.', registerNote: 'Antériorité = Having + PP' },
        { frenchCalque: 'Being surprise by the price, we asked for a quote.', naturalEnglish: 'Surprised by the price, we asked for a written quote.', registerNote: 'Participe passé direct (plus élégant)' },
        { frenchCalque: 'Walking home, the rain started suddenly.', naturalEnglish: 'While we were walking home, it suddenly started raining.', registerNote: 'Même sujet obligatoire dans les deux clauses' },
      ],
      examples: [
        { en: c9[7], fr: c9[8], highlight: primaryHead(c9[1]) },
        { en: `Having compared every option carefully, we felt confident about ${spec.topicNounEn}.`, fr: `Après avoir comparé chaque option avec soin, nous nous sommes sentis confiants sur ${spec.topicNounFr}.`, highlight: 'Having compared' },
      ],
      frenchPitfall: 'Le sujet implicite du participe en tête de phrase doit impérativement être le même que le sujet principal qui suit la virgule.',
      keyTakeaway: 'Having + PP (après avoir) · V-ing (en faisant) · PP (confronté à / ravi par).',
    },
    {
      category: 'Nuances de registre',
      title: 'Emphase et inversion élégante : What really matters is… / Not only did…',
      ruleSummary: 'Clivée « What + sujet + verbe + is… » · Inversion expressive après « Not only… », « Rarely… », « Never before… ».',
      explanationFr: `Savoir mettre en relief l’argument central d’une phrase donne du relief et de la clarté à vos présentations, débats et récits B2.`,
      contrasts: [
        { frenchCalque: 'Not only it saves time, it reduces stress.', naturalEnglish: 'Not only does it save time, it also reduces stress.', registerNote: 'Inversion auxiliaire + sujet après Not only' },
        { frenchCalque: 'That what matters is staying calm.', naturalEnglish: 'What really matters is staying calm and clear.', registerNote: 'Jamais « That what » → What… is' },
        { frenchCalque: 'Rarely I have seen such warmth.', naturalEnglish: 'Rarely have I seen such genuine warmth.', registerNote: 'Adverbe négatif en tête → inversion' },
      ],
      examples: [
        { en: c10[7], fr: c10[8], highlight: primaryHead(c10[1]) },
        { en: `What makes the biggest difference ${spec.placeEn} is clear, honest communication.`, fr: `Ce qui fait la plus grande différence ${spec.placeFr}, c’est une communication claire et sincère.`, highlight: 'What makes the biggest difference is' },
      ],
      frenchPitfall: 'Gardez l’inversion pour les moments forts (1 ou 2 fois par discussion) afin que votre anglais reste naturel et jamais théâtral.',
      keyTakeaway: 'Emphase orale = What… is… · Emphase soutenue = Not only / Rarely + aux. + sujet.',
    },
    {
      category: 'Connecteurs logiques',
      title: 'Concession, condition et nuance logique : whereas, in spite of, provided that',
      ruleSummary: 'Contraste net → « whereas / while » · Concession → « even though (+ phrase) / in spite of (+ nom/V-ing) » · Condition → « provided that / as long as ».',
      explanationFr: `Ces articulateurs précis structurent un raisonnement nuancé sans jamais tomber dans le binaire « tout blanc ou tout noir ».`,
      contrasts: [
        { frenchCalque: 'In spite of it was late, they welcomed us.', naturalEnglish: 'In spite of the late hour / Even though it was late, they welcomed us.', registerNote: 'In spite of + nom/V-ing (pas sujet+verbe)' },
        { frenchCalque: 'We’ll go, provided that it won’t rain.', naturalEnglish: 'We’ll go, provided that it doesn’t rain.', registerNote: 'Présent après provided that / as long as' },
        { frenchCalque: 'Owing to it rained, we stayed indoors.', naturalEnglish: 'Owing to the heavy rain, we stayed indoors.', registerNote: 'Owing to / Due to + groupe nominal' },
      ],
      examples: [
        { en: c11[7], fr: c11[8], highlight: primaryHead(c11[1]) },
        { en: `As long as everyone knows the plan in advance, ${spec.topicNounEn} runs remarkably smoothly.`, fr: `Du moment que chacun connaît le plan à l’avance, ${spec.topicNounFr} se déroule très sereinement.`, highlight: 'As long as' },
      ],
      frenchPitfall: 'Après « as long as », « provided that » et « in case », employez le PRÉSENT simple (jamais « will ») pour évoquer le futur.',
      keyTakeaway: 'Even though + phrase · In spite of / Due to + nom · Provided that + présent.',
    },
    {
      category: 'Nuances de registre',
      title: 'Diplomatie, atténuation (« hedging ») et désaccord constructif en B2',
      ruleSummary: 'Nuancer une réserve → « I can see why you’d say that, though… », « It might be worth considering… », « To some extent… ».',
      explanationFr: `Dans les pays anglophones, l’excès de franchise brute peut sembler brusque ; l’atténuation diplomatique rend vos propositions bien plus persuasives.`,
      contrasts: [
        { frenchCalque: 'You are wrong about that detail.', naturalEnglish: 'I’m not entirely sure that detail holds up—could we double-check?', registerNote: 'Désaccord diplomatique et factuel' },
        { frenchCalque: 'We must change the whole approach.', naturalEnglish: 'It might be worth rethinking one part of our approach.', registerNote: 'Suggestion ouverte' },
        { frenchCalque: 'That is impossible for us.', naturalEnglish: 'I’m afraid that might be tricky within our current timeframe.', registerNote: 'Refus poli avec « I’m afraid »' },
      ],
      examples: [
        { en: c12[7], fr: c12[8], highlight: primaryHead(c12[1]) },
        { en: `I take your point; at the same time, wouldn’t a gentler pace be more sustainable?`, fr: `J’entends votre argument ; en même temps, un rythme plus doux ne serait-il pas plus durable ?`, highlight: 'I take your point / wouldn’t' },
      ],
      frenchPitfall: '« I’m afraid… » ne signifie pas « j’ai peur », mais « je crains que… / malheureusement… » pour adoucir un refus ou une mauvaise nouvelle.',
      keyTakeaway: 'Validez l’autre (« I take your point ») + adoucissez (« might be worth / to some extent »).',
    },
    {
      category: 'Tournures naturelles',
      title: 'Phrasal verbs incontournables de niveau B2 en contexte naturel',
      ruleSummary: '« Come across » (tomber sur) · « Bring up » (évoquer) · « Put off » (reporter) · « Work out » (trouver une solution / réussir) · « Stand up for » (défendre).',
      explanationFr: `En anglais authentique, les locuteurs natifs préfèrent presque toujours un phrasal verb vivant à un verbe latin trop raide à l’oral.`,
      contrasts: [
        { frenchCalque: 'We must postpone the conversation.', naturalEnglish: 'Let’s not put off this conversation any longer.', registerNote: 'Put off = remettre à plus tard' },
        { frenchCalque: 'She mentioned an interesting point.', naturalEnglish: 'She brought up a really thoughtful point.', registerNote: 'Bring up = soulever un sujet' },
        { frenchCalque: 'Everything was resolved nicely in the end.', naturalEnglish: 'Everything worked out smoothly in the end.', registerNote: 'Work out = finir par s’arranger' },
      ],
      examples: [
        { en: c13[7], fr: c13[8], highlight: primaryHead(c13[1]) },
        { en: `Whenever an unexpected hurdle comes up ${spec.placeEn}, we usually manage to work it out together.`, fr: `Dès qu’un obstacle imprévu surgit ${spec.placeFr}, nous parvenons généralement à le résoudre ensemble.`, highlight: 'comes up / work it out' },
      ],
      frenchPitfall: 'Avec un pronom (« it, them, me »), placez-le toujours AU MILIEU d’un phrasal verb séparable : « work it out », jamais « work out it ».',
      keyTakeaway: 'Pronom au centre : « bring it up / put it off / work it out ».',
    },
    {
      category: 'Grammaire pratique',
      title: 'Verbes qui changent de sens avec -ing vs to + V : remember, stop, try, regret',
      ruleSummary: '« Remember + V-ing » (souvenir passé) vs « remember + to V » (ne pas oublier de faire) · « Stop + V-ing » (cesser) vs « stop + to V » (s’arrêter pour).',
      explanationFr: `Ce point classique de niveau B2 évite des contresens très drôles — ou gênants — dans la conversation quotidienne.`,
      contrasts: [
        { frenchCalque: 'I stopped to drink coffee last year. (sens voulu : j’ai arrêté)', naturalEnglish: 'I stopped drinking coffee last year.', registerNote: 'Cesser une habitude = stop + V-ing' },
        { frenchCalque: 'Remember sending the confirmation tonight.', naturalEnglish: 'Remember to send the confirmation tonight.', registerNote: 'Tâche à ne pas oublier = remember + to V' },
        { frenchCalque: 'Try to add lemon if it tastes flat.', naturalEnglish: 'Try adding a squeeze of lemon if it tastes flat.', registerNote: 'Tester une solution = try + V-ing' },
      ],
      examples: [
        { en: c14[7], fr: c14[8], highlight: primaryHead(c14[1]) },
        { en: `I’ll never forget discussing ${spec.topicNounEn} for the first time with such welcoming hosts.`, fr: `Je n’oublierai jamais avoir parlé de ${spec.topicNounFr} pour la première fois avec des hôtes si chaleureux.`, highlight: 'forget discussing' },
      ],
      frenchPitfall: '« Regret to inform you » est une formule formelle d’annonce (« nous avons le regret de vous informer »), tandis que « regret + V-ing » exprime un regret sur le passé.',
      keyTakeaway: 'Souvenir / arrêt / essai = V-ing · Devoir / but / effort = to + V.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Dénombrables vs indénombrables subtils : advice, accommodation, feedback, research',
      ruleSummary: 'Toujours singuliers (sans « a » ni « -s ») : « advice, information, accommodation, luggage, furniture, progress, feedback, research, equipment, news ».',
      explanationFr: `Même chez des locuteurs avancés, mettre un « s » à « advices » ou « accommodations » trahit immédiatement le calque du français.`,
      contrasts: [
        { frenchCalque: 'She gave me two very helpful advices.', naturalEnglish: 'She gave me two really helpful pieces of advice.', registerNote: 'Quantifier avec « a piece of »' },
        { frenchCalque: 'We booked affordable accommodations.', naturalEnglish: 'We booked comfortable accommodation.', registerNote: 'Accommodation = singulier en UK' },
        { frenchCalque: 'The news are encouraging today.', naturalEnglish: 'The news is really encouraging today.', registerNote: 'News = toujours verbe au singulier' },
      ],
      examples: [
        { en: c15[7], fr: c15[8], highlight: primaryHead(c15[1]) },
        { en: `Every piece of honest feedback helps us handle ${spec.topicNounEn} with greater ease.`, fr: `Chaque retour sincère nous aide à gérer ${spec.topicNounFr} avec plus d’aisance.`, highlight: 'piece of honest feedback' },
      ],
      frenchPitfall: 'Pour individualiser un nom indénombrable, utilisez « a piece of advice / feedback / news / luggage / furniture ».',
      keyTakeaway: 'Jamais de « a » ni de « -s » sur advice, feedback, progress, furniture, luggage, news.',
    },
    {
      category: 'Prépositions',
      title: 'Articles et article zéro : généralisations, institutions et nuances idiomatiques',
      ruleSummary: 'Généralités plurielles ou indénombrables → Ø (« Ø Patience matters ») · Sens spécifique → « the » · Institutions en tant que fonction → Ø (« in hospital, at university »).',
      explanationFr: `En français, l’article défini « le/la/les » est presque omniprésent ; savoir l’enlever en anglais rend instantanément vos phrases plus naturelles.`,
      contrasts: [
        { frenchCalque: 'The trust is essential in the everyday life.', naturalEnglish: 'Trust is essential in everyday life.', registerNote: 'Concepts généraux = Ø article' },
        { frenchCalque: 'The British people love the tea.', naturalEnglish: 'British people love tea (but: The tea you brewed is lovely!).', registerNote: 'Général = Ø · Précis = the' },
        { frenchCalque: 'She went to the university in Leeds.', naturalEnglish: 'She went to university in Leeds.', registerNote: 'Étudier à l’université = Ø' },
      ],
      examples: [
        { en: c16[7], fr: c16[8], highlight: primaryHead(c16[1]) },
        { en: `Good preparation makes all the difference whenever you deal with ${spec.topicNounEn}.`, fr: `Une bonne préparation fait toute la différence dès qu’on aborde ${spec.topicNounFr}.`, highlight: 'Good preparation / all the difference' },
      ],
      frenchPitfall: 'Dites « in general », « in everyday life », « in society » et « in nature » sans jamais ajouter « the » devant.',
      keyTakeaway: 'En général = Ø article · Élément précis / identifié = the.',
    },
    {
      category: 'Tournures naturelles',
      title: 'Collocations B2 de précision : make, take, hold, reach, strike, raise',
      ruleSummary: '« Make an effort / a point » · « Take responsibility / into account » · « Reach an agreement / a compromise » · « Strike a balance » · « Raise a concern ».',
      explanationFr: `Ce qui distingue un anglais B2 fluide d’un anglais traduit mot à mot, c’est le choix spontané du bon verbe associé à chaque nom.`,
      contrasts: [
        { frenchCalque: 'We found a balance between both goals.', naturalEnglish: 'We managed to strike a healthy balance between both goals.', registerNote: 'Strike a balance = trouver un juste équilibre' },
        { frenchCalque: 'Take in account the extra travel time.', naturalEnglish: 'Take the extra travel time into account.', registerNote: 'Take … into account' },
        { frenchCalque: 'He did a very valid point.', naturalEnglish: 'He made a very valid point.', registerNote: 'Make a point (jamais do)' },
      ],
      examples: [
        { en: c17[7], fr: c17[8], highlight: primaryHead(c17[1]) },
        { en: `Taking everyone’s perspective into account helped us reach a fair compromise.`, fr: `Prendre en compte le point de vue de chacun nous a aidés à trouver un compromis juste.`, highlight: 'Taking … into account / reach a fair compromise' },
      ],
      frenchPitfall: 'Apprenez toujours un nom avec son verbe naturel (« reach consensus », « raise an issue », « make progress ») plutôt que le nom isolé.',
      keyTakeaway: 'Strike a balance · Take into account · Reach a compromise · Make a point.',
    },
    {
      category: 'Nuances de registre',
      title: 'Variantes Royaume-Uni (RP) vs États-Unis (US) : nuances lexicales et stylistiques B2',
      ruleSummary: 'Comprendre spontanément les équivalents britanniques et américains dans les conversations, médias et échanges professionnels.',
      explanationFr: `Pour ${spec.topicNounFr}, certains termes courants changent d’une rive à l’autre de l’Atlantique : les reconnaître sans hésiter évite toute ambiguïté.`,
      contrasts: spec.ukUsPairs.map(([uk, ukIpa, us, usIpa, fr]) => ({
        frenchCalque: `UK : ${uk} (${ukIpa})`,
        naturalEnglish: `US : ${us} (${usIpa})`,
        registerNote: fr,
      })),
      examples: [
        { en: `In London you’ll hear “${spec.ukUsPairs[0][0]}”, whereas in Chicago people naturally say “${spec.ukUsPairs[0][2]}”.`, fr: `À Londres vous entendrez « ${spec.ukUsPairs[0][0]} », tandis qu’à Chicago on dira « ${spec.ukUsPairs[0][2]} » (${spec.ukUsPairs[0][4]}).`, highlight: spec.ukUsPairs[0][0] },
        { en: `Keep one consistent spelling and accent style, while staying comfortable understanding both varieties.`, fr: `Gardez une orthographe et un style cohérents tout en comprenant aisément les deux variantes.`, highlight: 'consistent' },
      ],
      frenchPitfall: 'Ne mélangez pas les conventions au sein d’un même document écrit (choisissez soit « organise / colour / programme », soit « organize / color / program »).',
      keyTakeaway: `Repères clés : ${spec.ukUsPairs.map(([uk, , us]) => `${uk} / ${us}`).join(' · ')}.`,
    },
    {
      category: 'Faux amis',
      title: 'Faux amis tenaces de niveau B2 et pièges de traduction',
      ruleSummary: 'Débusquer les faux amis subtils qui subsistent encore au niveau intermédiaire supérieur.',
      explanationFr: `À mesure que votre vocabulaire s’enrichit sur ${spec.topicNounFr}, certains mots transparents deviennent plus piégeux : voici les trois réflexes décisifs.`,
      contrasts: spec.falseFriends.map(([calque, natural, note]) => ({
        frenchCalque: calque,
        naturalEnglish: natural,
        registerNote: note,
      })),
      examples: [
        { en: `Spotting subtle false friends early keeps your meaning crystal clear ${spec.placeEn}.`, fr: `Repérer tôt les faux amis subtils garantit un propos limpide ${spec.placeFr}.`, highlight: 'crystal clear' },
        { en: `When in doubt, rephrase with a concrete everyday verb rather than guessing a French-looking word.`, fr: `En cas de doute, reformulez avec un verbe concret courant plutôt que risquer un mot calqué.`, highlight: 'rephrase' },
      ],
      frenchPitfall: 'Plus un mot anglais ressemble à un mot français soutenu, plus il mérite une vérification rapide de sens avant emploi.',
      keyTakeaway: 'Privilégiez la précision idiomatique aux calques trompeurs.',
    },
  ];
}

function buildB2Dialogues20(spec: BatchModuleSpec): DialogueSeed[] {
  const scenes: Array<{
    title: string;
    contextFr: string;
    speakerA: string;
    speakerB: string;
    register: 'Informel' | 'Courant' | 'Formel';
    openingEn: string;
    openingFr: string;
    replyEn: string;
    replyFr: string;
    followEn: string;
    followFr: string;
    closingEn: string;
    closingFr: string;
  }> = [
    {
      title: `Poser le cadre dès les premières minutes (${spec.placeFr})`,
      contextFr: `Vous échangez avec un ${spec.roleFr} pour clarifier attentes, contraintes et priorités dès le départ.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Courant',
      openingEn: `Thanks for making time today—before we dive into ${spec.topicNounEn}, could we align on the key priorities?`,
      openingFr: `Merci de prendre ce temps aujourd’hui : avant d’entrer dans le détail de ${spec.topicNounFr}, pouvons-nous nous aligner sur les priorités ?`,
      replyEn: `Of course. What matters most to you right now, and what kind of timeframe are you working with?`,
      replyFr: `Bien sûr. Qu’est-ce qui compte le plus pour vous en ce moment, et sur quel calendrier travaillez-vous ?`,
      followEn: `Ideally, I’d like a clear picture of the options so we can strike the right balance between quality and flexibility.`,
      followFr: `Idéalement, j’aimerais une vue claire des options afin de trouver le juste équilibre entre qualité et souplesse.`,
      closingEn: `That makes complete sense—let’s walk through the main points step by step.`,
      closingFr: `C’est tout à fait logique : passons en revue les points essentiels étape par étape.`,
    },
    {
      title: `Peser le pour et le contre entre deux options concrètes`,
      contextFr: `Vous comparez deux pistes réalistes avec un proche avant de vous décider.`,
      speakerA: 'Vous', speakerB: 'Hannah', register: 'Informel',
      openingEn: `I’ve been weighing up both options for ${spec.topicNounEn} all week, and I still have slightly mixed feelings.`,
      openingFr: `Je pèse le pour et le contre des deux options pour ${spec.topicNounFr} depuis toute la semaine et j’hésite encore un peu.`,
      replyEn: `What’s holding you back? Is it the practical side, or simply wanting a bit more breathing room?`,
      replyFr: `Qu’est-ce qui te retient ? L’aspect pratique, ou simplement l’envie d’un peu plus de marge ?`,
      followEn: `The first choice looks far more convenient on paper, whereas the second feels much more rewarding in the long run.`,
      followFr: `Le premier choix semble bien plus pratique sur le papier, alors que le second paraît plus gratifiant sur la durée.`,
      closingEn: `Sleep on it tonight—once you list your non-negotiables, the better fit usually stands out immediately.`,
      closingFr: `Laisse passer la nuit : dès que tu listes tes critères essentiels, la meilleure piste saute aux yeux.`,
    },
    {
      title: `Clarifier une zone grise avec tact et précision`,
      contextFr: `Un point reste flou dans un échange ; vous demandez une précision sans braquer votre interlocuteur.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Formel',
      openingEn: `I’ve read through everything carefully, though there’s one detail I’d appreciate clarifying before we go ahead.`,
      openingFr: `J’ai tout relu attentivement, mais il y a un détail que j’aimerais clarifier avant d’avancer.`,
      replyEn: `Please go ahead—I’d much rather resolve any ambiguity now than leave it until later.`,
      replyFr: `Je vous en prie : je préfère largement lever toute ambiguïté maintenant plutôt que plus tard.`,
      followEn: `Just to make sure I’ve understood correctly, does this cover every stage, or are there separate conditions?`,
      followFr: `Pour être certain(e) d’avoir bien compris, cela couvre-t-il chaque étape ou y a-t-il des conditions séparées ?`,
      closingEn: `Good catch—let me confirm that in writing right after our conversation so everything is crystal clear.`,
      closingFr: `Bonne remarque : laissez-moi vous le confirmer par écrit juste après notre échange pour que tout soit limpide.`,
    },
    {
      title: `Réagir avec sang-froid à un changement de dernière minute`,
      contextFr: `Un imprévu bouscule votre programme ; vous cherchez immédiatement un plan B réaliste.`,
      speakerA: 'Vous', speakerB: 'Oliver', register: 'Courant',
      openingEn: `I’ve just heard our original plan fell through—apparently there’s been an unexpected delay on their side.`,
      openingFr: `Je viens d’apprendre que notre plan initial est tombé à l’eau : il y a eu un retard imprévu de leur côté.`,
      replyEn: `Oh, that’s frustrating, though at least they let us know before we set off. What’s our best fallback?`,
      replyFr: `Ah, c’est contrariant, même s’ils nous ont prévenus avant le départ. Quel est notre meilleur plan B ?`,
      followEn: `If we shift things by forty-eight hours, we won’t have to compromise on the main part of ${spec.topicNounEn}.`,
      followFr: `Si nous décalons de quarante-huit heures, nous n’aurons pas à faire de compromis sur l’essentiel de ${spec.topicNounFr}.`,
      closingEn: `Brilliant—that actually turns a headache into a much calmer schedule.`,
      closingFr: `Parfait : cela transforme finalement un casse-tête en un calendrier bien plus serein.`,
    },
    {
      title: `Exprimer un désaccord constructif sans créer de tension`,
      contextFr: `Vous n’êtes pas entièrement d’accord avec une proposition et vous présentez une alternative nuancée.`,
      speakerA: 'Vous', speakerB: 'Claire', register: 'Courant',
      openingEn: `I can completely see why you’re leaning that way, though I wonder whether we might be overlooking one risk.`,
      openingFr: `Je comprends tout à fait pourquoi tu penches vers cette piste, mais je me demande si nous ne sous-estimons pas un risque.`,
      replyEn: `That’s a fair challenge—what aspect concerns you most?`,
      replyFr: `C’est une remarque légitime : quel aspect t’inquiète le plus ?`,
      followEn: `To some extent the timeline looks tight; wouldn’t testing a smaller version first give us stronger evidence?`,
      followFr: `Le calendrier paraît un peu serré ; tester d’abord une version réduite ne nous donnerait-il pas des repères plus solides ?`,
      closingEn: `I hadn’t looked at it from that angle—let’s meet halfway and try a short trial first.`,
      closingFr: `Je n’avais pas vu les choses sous cet angle : trouvons un compromis avec un court essai d’abord.`,
    },
    {
      title: `Demander conseil à quelqu’un qui a déjà vécu la situation`,
      contextFr: `Vous profitez du retour d’expérience d’un ami pour éviter les erreurs classiques.`,
      speakerA: 'Vous', speakerB: 'Liam', register: 'Informel',
      openingEn: `Since you’ve already been through ${spec.topicNounEn} yourself, is there anything you wish you’d done differently?`,
      openingFr: `Puisque tu es déjà passé par ${spec.topicNounFr}, y a-t-il quelque chose que tu aurais aimé faire différemment ?`,
      replyEn: `Honestly, I wish I’d asked more practical questions upfront instead of assuming everything was standard.`,
      replyFr: `Honnêtement, j’aurais aimé poser plus de questions pratiques au début au lieu de supposer que tout allait de soi.`,
      followEn: `That’s really helpful to hear—what one habit saved you the most time in the end?`,
      followFr: `C’est très utile à entendre : quelle habitude t’a fait gagner le plus de temps au final ?`,
      closingEn: `Keeping a short written checklist of every step—it took away ninety per cent of the stress.`,
      closingFr: `Tenir une courte liste écrite de chaque étape : cela a supprimé quatre-vingt-dix pour cent du stress.`,
    },
    {
      title: `Négocier des conditions plus souples avec courtoisie`,
      contextFr: `Vous cherchez à ajuster un tarif, un horaire ou une condition de manière équilibrée.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Formel',
      openingEn: `We’re very keen to go ahead, provided that we can find slightly more flexible terms on timing.`,
      openingFr: `Nous avons très envie d’avancer, à condition de trouver des modalités un peu plus souples sur le calendrier.`,
      replyEn: `I appreciate your being upfront about that. What adjustment would make it workable on your end?`,
      replyFr: `J’apprécie votre franchise. Quel ajustement rendrait cela tenable de votre côté ?`,
      followEn: `If we confirm today, would there be any room to split the schedule into two clear stages?`,
      followFr: `Si nous confirmons aujourd’hui, y aurait-il moyen de répartir le programme en deux étapes claires ?`,
      closingEn: `That sounds entirely reasonable—I’ll update the summary and send it over this afternoon.`,
      closingFr: `Cela paraît tout à fait raisonnable : je mets à jour le récapitulatif et vous l’envoie cet après-midi.`,
    },
    {
      title: `Raconter un revirement inattendu avec recul et humour`,
      contextFr: `Vous partagez une anecdote vécue en alternant Past Perfect, Past Continuous et Past Simple.`,
      speakerA: 'Vous', speakerB: 'Maya', register: 'Informel',
      openingEn: `You’ll laugh when I tell you what happened—we’d been planning everything for weeks, yet nothing went to script!`,
      openingFr: `Tu vas rire quand je vais te raconter : on préparait tout depuis des semaines, et rien ne s’est passé comme prévu !`,
      replyEn: `Oh no—what went wrong? Don’t tell me you had to start over from scratch!`,
      replyFr: `Oh non, qu’est-ce qui a dérapé ? Ne me dis pas que vous avez dû tout reprendre à zéro !`,
      followEn: `Not quite, though by the time we realised the mistake, we’d already laughed it off and spotted a better idea.`,
      followFr: `Pas tout à fait, mais au moment où nous avons vu l’erreur, nous en avions déjà ri et trouvé une meilleure idée.`,
      closingEn: `Sometimes those unplanned turns end up being the best stories of all.`,
      closingFr: `Parfois ces détours imprévus deviennent finalement les meilleures histoires.`,
    },
    {
      title: `Faire le point à mi-parcours et ajuster le cap`,
      contextFr: `Vous évaluez ce qui fonctionne bien et ce qui mérite d’être amélioré en cours de route.`,
      speakerA: 'Vous', speakerB: 'Daniel', register: 'Courant',
      openingEn: `Now that we’ve been testing this approach for a fortnight, how do you feel it’s holding up?`,
      openingFr: `Maintenant que nous testons cette approche depuis quinze jours, comment trouves-tu qu’elle tient la route ?`,
      replyEn: `Overall it’s been far smoother than expected, although one step still takes slightly longer than planned.`,
      replyFr: `Globalement c’est bien plus fluide que prévu, même si une étape prend encore un peu plus de temps.`,
      followEn: `If we simplify that part slightly, we should have everything running effortlessly by the end of the month.`,
      followFr: `Si nous simplifions légèrement cette partie, tout devrait tourner sans effort d’ici la fin du mois.`,
      closingEn: `Agreed—let’s tweak it this week and review again next Friday.`,
      closingFr: `D’accord : ajustons cela cette semaine et refaisons un point vendredi prochain.`,
    },
    {
      title: `Rapporter fidèlement un échange précédent à un tiers`,
      contextFr: `Vous résumez une discussion importante à un collègue ou un proche absent.`,
      speakerA: 'Vous', speakerB: 'Sophie', register: 'Courant',
      openingEn: `Just to keep you in the loop, I spoke with the ${spec.roleEn} earlier about ${spec.topicNounEn}.`,
      openingFr: `Pour te tenir au courant, j’ai parlé au ${spec.roleFr} plus tôt au sujet de ${spec.topicNounFr}.`,
      replyEn: `Great—what was their take on our proposal?`,
      replyFr: `Super : quel a été son avis sur notre proposition ?`,
      followEn: `They welcomed the main idea and suggested confirming the practical details by Wednesday so nothing slips.`,
      followFr: `La personne a bien accueilli l’idée principale et a suggéré de confirmer les détails pratiques d’ici mercredi.`,
      closingEn: `Thanks for passing that on so clearly—I’ll get my part ready tomorrow morning.`,
      closingFr: `Merci d’avoir transmis cela si clairement : je prépare ma partie demain matin.`,
    },
    {
      title: `Refuser poliment une demande sans fermer la porte`,
      contextFr: `On vous sollicite alors que vous n’avez pas la disponibilité ; vous déclinez avec tact.`,
      speakerA: 'Vous', speakerB: 'George', register: 'Formel',
      openingEn: `Thank you so much for thinking of me—I’m afraid I won’t be able to take this on next week.`,
      openingFr: `Merci beaucoup d’avoir pensé à moi : je crains de ne pas pouvoir m’en charger la semaine prochaine.`,
      replyEn: `No problem at all—I appreciate your letting me know straight away.`,
      replyFr: `Aucun souci : j’apprécie que vous me le disiez tout de suite.`,
      followEn: `What I can do, though, is share my notes from last time or help review the draft later in the month.`,
      followFr: `Ce que je peux faire en revanche, c’est partager mes notes ou relire la version plus tard dans le mois.`,
      closingEn: `That’s very generous of you—your notes alone will save us hours.`,
      closingFr: `C’est très généreux de votre part : vos notes à elles seules vont nous faire gagner des heures.`,
    },
    {
      title: `Présenter un bilan objectif devant un interlocuteur exigeant`,
      contextFr: `Vous présentez faits, résultats et axes d’amélioration avec calme et crédibilité.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Formel',
      openingEn: `Looking closely at the results so far, two clear strengths stand out alongside one area we can sharpen.`,
      openingFr: `En examinant les résultats jusqu’ici, deux vrais points forts se dégagent ainsi qu’un axe à affiner.`,
      replyEn: `I like that balanced framing. What concrete step would address that weaker spot fastest?`,
      replyFr: `J’apprécie cette présentation équilibrée. Quelle mesure concrète corrigerait le plus vite ce point faible ?`,
      followEn: `By clarifying roles upfront and checking in midway, we’ve already seen a noticeable improvement.`,
      followFr: `En clarifiant les rôles dès le début et en faisant un point à mi-chemin, nous voyons déjà un net progrès.`,
      closingEn: `Solid work—keep tracking those numbers and let’s revisit next month.`,
      closingFr: `Bon travail : continuez de suivre ces repères et refaisons le point le mois prochain.`,
    },
    {
      title: `Échanger sur les différences culturelles UK / US autour du sujet`,
      contextFr: `Un ami américain et une amie britannique comparent leurs expressions et usages.`,
      speakerA: 'Vous', speakerB: 'Rachel', register: 'Informel',
      openingEn: `I noticed people in London and Boston use slightly different expressions when talking about ${spec.topicNounEn}.`,
      openingFr: `J’ai remarqué qu’à Londres et à Boston on utilise des expressions un peu différentes pour ${spec.topicNounFr}.`,
      replyEn: `True! Even everyday words like “${spec.ukUsPairs[0][0]}” and “${spec.ukUsPairs[0][2]}” can catch newcomers off guard.`,
      replyFr: `C’est vrai ! Même des mots courants comme « ${spec.ukUsPairs[0][0]} » et « ${spec.ukUsPairs[0][2]} » peuvent surprendre.`,
      followEn: `Once you know the main pairs—and remember how dry British understatement can be—it’s actually great fun.`,
      followFr: `Une fois qu’on connaît les principales paires et la litote britannique, c’est vraiment passionnant.`,
      closingEn: `Absolutely—switching effortlessly between both is one of the best parts of B2 English.`,
      closingFr: `Tout à fait : naviguer aisément entre les deux est l’un des grands plaisirs de l’anglais B2.`,
    },
    {
      title: `Désamorcer une inquiétude légitime par des faits rassurants`,
      contextFr: `Votre interlocuteur hésite à franchir le pas ; vous l’écoutez et répondez point par point.`,
      speakerA: 'Vous', speakerB: 'Nadia', register: 'Courant',
      openingEn: `I completely understand why you’re hesitant—it’s a big step and it makes sense to think it through.`,
      openingFr: `Je comprends tout à fait ton hésitation : c’est une étape importante et il est logique d’y réfléchir.`,
      replyEn: `My main worry is committing before I know how manageable it’ll be week to week.`,
      replyFr: `Ma principale inquiétude est de m’engager avant de savoir si ce sera tenable semaine après semaine.`,
      followEn: `What if we set a two-week review point, so you’re never locked into something that doesn’t feel right?`,
      followFr: `Et si nous fixions un bilan après deux semaines, pour que tu ne te sentes jamais coincée ?`,
      closingEn: `Hearing that takes a huge weight off my mind—let’s give it a fair try.`,
      closingFr: `Entendre cela m’enlève un grand poids : tentons l’expérience sereinement.`,
    },
    {
      title: `Demander un délai supplémentaire sans perdre la confiance`,
      contextFr: `Vous anticipez un léger retard et prévenez suffisamment tôt avec une nouvelle date fiable.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Formel',
      openingEn: `I’m getting in touch ahead of schedule because I’d like to request an extra two days on this.`,
      openingFr: `Je vous contacte en amont car j’aimerais demander deux jours supplémentaires sur ce point.`,
      replyEn: `Thanks for flagging it early—what’s behind the change, and is Thursday afternoon realistic?`,
      replyFr: `Merci de le signaler tôt : qu’est-ce qui explique ce décalage, et jeudi après-midi est-il réaliste ?`,
      followEn: `Yes, Thursday by four is completely realistic; I’d rather take the extra time to deliver something thorough.`,
      followFr: `Oui, jeudi à 16 h est tout à fait réaliste ; je préfère prendre ce temps pour livrer quelque chose de soigné.`,
      closingEn: `I appreciate the transparency—Thursday afternoon works fine on my side.`,
      closingFr: `J’apprécie votre transparence : jeudi après-midi me convient très bien.`,
    },
    {
      title: `Débattre d’une évolution récente dans la vie quotidienne`,
      contextFr: `Vous échangez votre point de vue sur la manière dont les habitudes ont changé en dix ans.`,
      speakerA: 'Vous', speakerB: 'Tom', register: 'Informel',
      openingEn: `Have you noticed how much people’s approach to ${spec.topicNounEn} has shifted over the past decade?`,
      openingFr: `As-tu remarqué à quel point la façon d’aborder ${spec.topicNounFr} a évolué depuis dix ans ?`,
      replyEn: `Definitely—on the one hand everything is faster, yet on the other people crave more genuine human contact.`,
      replyFr: `Clairement : d’un côté tout va plus vite, mais de l’autre les gens recherchent plus de contact humain.`,
      followEn: `Not only do people ask sharper questions now, they also look for options that last longer.`,
      followFr: `Non seulement les gens posent des questions plus précises, mais ils cherchent aussi des solutions durables.`,
      closingEn: `That’s a healthy shift overall—combining convenience with real thoughtfulness.`,
      closingFr: `C’est globalement une évolution saine : allier praticité et vraie réflexion.`,
    },
    {
      title: `Formuler une réclamation écrite ou orale calme mais ferme`,
      contextFr: `Un service n’a pas respecté ce qui était convenu ; vous exposez les faits calmement pour obtenir réparation.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Formel',
      openingEn: `I’m calling because what we received didn’t quite match what had been confirmed in writing.`,
      openingFr: `J’appelle parce que ce que nous avons reçu ne correspond pas exactement à ce qui avait été confirmé par écrit.`,
      replyEn: `I’m very sorry to hear that—could you talk me through the specific discrepancy so I can put it right?`,
      replyFr: `Je suis navré d’entendre cela : pouvez-vous m’indiquer l’écart précis afin que je corrige cela ?`,
      followEn: `Certainly: I’ve noted the date, reference number and exact gap, and I’d appreciate a prompt adjustment.`,
      followFr: `Bien sûr : j’ai noté la date, la référence et l’écart exact, et j’apprécierais un ajustement rapide.`,
      closingEn: `Thank you for laying it out so clearly—I’ll arrange the correction today and email confirmation.`,
      closingFr: `Merci de l’exposer si clairement : j’organise la correction aujourd’hui avec confirmation par e-mail.`,
    },
    {
      title: `Encourager un interlocuteur qui doute de ses capacités`,
      contextFr: `Un ami manque de confiance avant une échéance ; vous lui rappelez ses progrès réels.`,
      speakerA: 'Vous', speakerB: 'Elena', register: 'Informel',
      openingEn: `You’re being far too hard on yourself—look how much ground you’ve covered over the last few months!`,
      openingFr: `Tu es bien trop sévère avec toi-même : regarde tout le chemin que tu as parcouru ces derniers mois !`,
      replyEn: `I guess I’m just nervous that I’ll freeze up if an unexpected question comes up.`,
      replyFr: `J’ai surtout le trac de bloquer si une question imprévue tombe.`,
      followEn: `If that happens, just pause, take a breath and say “That’s an interesting angle—let me think for a second.”`,
      followFr: `Si ça arrive, fais une pause, respire et dis « C’est un angle intéressant, laissez-moi une seconde ».`,
      closingEn: `You’re right—that buys me time and sounds completely composed. Thanks for the pep talk!`,
      closingFr: `Tu as raison : ça me donne le temps de réfléchir tout en restant posée. Merci pour l’encouragement !`,
    },
    {
      title: `Synthétiser une longue discussion en trois décisions claires`,
      contextFr: `Avant de clore un échange riche, vous récapitulez qui fait quoi et pour quand.`,
      speakerA: 'Vous', speakerB: 'Ben', register: 'Courant',
      openingEn: `Before we wrap up, shall I briefly recap what we’ve agreed so everyone leaves on the same page?`,
      openingFr: `Avant de conclure, veux-tu que je récapitule brièvement ce que nous avons décidé pour être bien alignés ?`,
      replyEn: `Yes please—we covered quite a lot of ground today.`,
      replyFr: `Oui volontiers : nous avons abordé beaucoup de points aujourd’hui.`,
      followEn: `First, we’re keeping the main structure; second, you’ll double-check dates by Tuesday; third, we’ll review next week.`,
      followFr: `D’abord, on garde la structure principale ; ensuite, tu vérifies les dates d’ici mardi ; enfin, on fait le point la semaine prochaine.`,
      closingEn: `Spot-on summary—thanks for keeping us so focused.`,
      closingFr: `Résumé parfait : merci de nous avoir gardés aussi concentrés.`,
    },
    {
      title: `Prendre du recul et célébrer une belle réussite collective`,
      contextFr: `Tout est terminé avec succès ; vous tirez les enseignements et remerciez vos interlocuteurs.`,
      speakerA: 'Vous', speakerB: spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1), register: 'Courant',
      openingEn: `Looking back on how ambitious this felt at the start, I’m genuinely proud of how smoothly it turned out.`,
      openingFr: `En repensant à quel point cela paraissait ambitieux au début, je suis vraiment fier de la fluidité du résultat.`,
      replyEn: `Same here—what made the real difference was staying patient and addressing small snags early.`,
      replyFr: `Moi aussi : ce qui a vraiment fait la différence, c’est de rester patient et régler les petits soucis tôt.`,
      followEn: `We’ve picked up so many useful habits around ${spec.topicNounEn} that next time will feel effortless.`,
      followFr: `Nous avons acquis tellement de bons réflexes autour de ${spec.topicNounFr} que la prochaine fois semblera naturelle.`,
      closingEn: `Couldn’t agree more—let’s celebrate properly before diving into the next challenge!`,
      closingFr: `Tout à fait d’accord : fêtons cela comme il se doit avant de plonger dans le prochain défi !`,
    },
  ];

  const vocab = spec.coreVocab;
  return scenes.map((sc, idx) => {
    const vA = vocab[(idx * 2) % vocab.length];
    const vB = vocab[(idx * 2 + 1) % vocab.length];
    const vC = vocab[(idx * 2 + 7) % vocab.length];
    const vD = vocab[(idx * 2 + 13) % vocab.length];
    return {
      title: sc.title,
      setting: sc.contextFr,
      register: sc.register,
      participants: `${sc.speakerA} & ${sc.speakerB}`,
      turns: [
        [sc.speakerA, sc.openingEn, sc.openingFr],
        [sc.speakerB, sc.replyEn, sc.replyFr],
        [sc.speakerA, `One expression that captures this well is “${primaryHead(vA[1])}”: ${vA[7]}`, `Une formule qui résume bien cela est « ${vA[6]} » : ${vA[8]}`],
        [sc.speakerB, `Exactly—and it goes hand in hand with “${primaryHead(vB[1])}”: ${vB[7]}`, `Exactement, et cela va de pair avec « ${vB[6]} » : ${vB[8]}`],
        [sc.speakerA, sc.followEn, sc.followFr],
        [sc.speakerB, `I also keep “${primaryHead(vC[1])}” in mind whenever this comes up: ${vC[7]}`, `Je garde aussi « ${vC[6]} » à l’esprit quand le cas se présente : ${vC[8]}`],
        [sc.speakerA, `That’s a very good point—and paying attention to “${primaryHead(vD[1])}” makes it even clearer.`, `C’est une très bonne remarque, et faire attention à « ${vD[6]} » rend le tout encore plus clair.`],
        [sc.speakerB, sc.closingEn, sc.closingFr],
      ],
      keyExpressions: [
        [vA[1], vA[3], vA[4], vA[6], vA[9]],
        [vB[1], vB[3], vB[4], vB[6], vB[9]],
        [vC[1], vC[3], vC[4], vC[6], vC[9]],
        [vD[1], vD[3], vD[4], vD[6], vD[9]],
      ],
    };
  });
}

export function composeB2BatchModule(
  spec: BatchModuleSpec,
  catalogMeta: ThemeCatalogEntry
): FullModuleContent {
  const vocabTuples = buildVocab150(spec);
  const grammarSeeds = buildB2Grammar20(spec);
  const dialogueSeeds = buildB2Dialogues20(spec);

  return buildFullModule({
    meta: catalogMeta,
    objectives: spec.objectives,
    phoneticSpotlights: spec.phoneticSpotlights,
    vocabTuples,
    grammarSeeds,
    dialogueSeeds,
  });
}
