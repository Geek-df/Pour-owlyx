import { buildVocab150, type BatchModuleSpec } from '../batch3/composer';
import { buildFullModule, type DialogueSeed, type GrammarSeed } from '../modules/builder';
import type { FullModuleContent, ThemeCatalogEntry } from '../types';

function primaryHead(term: string): string {
  return term.replace(/^to\s+/i, '').split('/')[0].split('(')[0].trim();
}

function buildC1Grammar20(spec: BatchModuleSpec): GrammarSeed[] {
  const core = spec.coreVocab;
  const pick = (i: number) => core[i % core.length];
  const [c0, c1, c2, c3, c4, c5, c6, c7, c8, c9, c10, c11, c12, c13, c14, c15, c16, c17] =
    Array.from({ length: 18 }, (_, i) => pick(i));

  return [
    {
      category: 'Grammaire pratique',
      title: 'Inversion après adverbe négatif ou restrictif : élégance et force C1',
      ruleSummary: 'Adverbe négatif en tête de phrase → auxiliaire + sujet (« Not only did we… », « Rarely have I… », « Under no circumstances should… »).',
      explanationFr: `Au niveau B2–C1, placer un adverbe restrictif en tête de phrase pour inverser l’auxiliaire donne immédiatement du relief à une argumentation ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'Not only she listened, she also proposed a fair compromise.', naturalEnglish: 'Not only did she listen, she also proposed a fair compromise.', registerNote: 'Inversion obligatoire après « Not only » en tête' },
        { frenchCalque: 'Rarely we see such clarity in a public debate.', naturalEnglish: 'Rarely do we see such clarity in a public debate.', registerNote: '« Rarely / Seldom / Little » + auxiliaire + sujet' },
        { frenchCalque: 'Only later I realised what he actually meant.', naturalEnglish: 'Only later did I realise what he actually meant.', registerNote: '« Only + temps/condition » → inversion dans la principale' },
      ],
      examples: [
        { en: c0[7], fr: c0[8], highlight: primaryHead(c0[1]) },
        { en: `Seldom have I heard ${spec.topicNounEn} discussed with such nuance and generosity.`, fr: `Rarement ai-je entendu ${spec.topicNounFr} abordé avec autant de nuance et de générosité.`, highlight: 'Seldom have I heard' },
      ],
      frenchPitfall: 'Utilisez l’inversion avec parcimonie (une ou deux fois par discours ou essai) : trop d’inversions à la suite paraissent théâtrales.',
      keyTakeaway: 'Not only / Rarely / Little / Under no circumstances / Only then + auxiliaire + sujet.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Phrases clivées et pseudo-clivées : hiérarchiser l’emphase sans hausser le ton',
      ruleSummary: '« What strikes me is… », « It is precisely X that… », « All I’m suggesting is… ».',
      explanationFr: `Pour mettre en lumière le cœur d’une idée ${spec.placeFr} sans jamais sembler brusque, les tournures clivées orientent l’attention de votre interlocuteur avec souplesse.`,
      contrasts: [
        { frenchCalque: 'The tone bothered me, not the message.', naturalEnglish: 'What bothered me wasn’t the message itself, it was the tone.', registerNote: 'Pseudo-clivée fluide et nuancée' },
        { frenchCalque: 'We need patience above everything.', naturalEnglish: 'What we need above all is a bit of patience.', registerNote: 'Focus naturel à l’oral comme à l’écrit' },
        { frenchCalque: 'Because of the timing we hesitated.', naturalEnglish: 'It was mainly the timing that made us hesitate.', registerNote: 'Clivée en « It is/was… that… »' },
      ],
      examples: [
        { en: c1[7], fr: c1[8], highlight: primaryHead(c1[1]) },
        { en: `What really distinguishes a thoughtful view on ${spec.topicNounEn} is willingness to listen.`, fr: `Ce qui distingue vraiment un avis réfléchi sur ${spec.topicNounFr}, c’est la volonté d’écouter.`, highlight: 'What really distinguishes' },
      ],
      frenchPitfall: 'Après « What + sujet + verbe + is… », n’ajoutez jamais un second pronom sujet redondant (« What I mean is that… », pas « What I mean it is… »).',
      keyTakeaway: 'What… is… / It is… that… / All I’m saying is… : trois outils clés d’emphase mesurée.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Conditionnels inversés sans « if » : Had we…, Were you to…, Should…',
      ruleSummary: 'Hypothèse élégante et concise : « Should you need… » (1er), « Were we to adopt… » (2e), « Had they known… » (3e).',
      explanationFr: `Dans un échange soutenu, une lettre formelle ou un débat d’idées ${spec.placeFr}, supprimer « if » en inversant l’auxiliaire allège le style tout en marquant la maîtrise C1.`,
      contrasts: [
        { frenchCalque: 'If you should have any further concerns, let me know.', naturalEnglish: 'Should you have any further concerns, please do let me know.', registerNote: 'Très poli et naturel en correspondance soutenue' },
        { frenchCalque: 'If we were to revisit this policy, opinions would vary.', naturalEnglish: 'Were we to revisit this approach, opinions would doubtless vary.', registerNote: 'Hypothèse diplomatique sans « if »' },
        { frenchCalque: 'If I had realised the context sooner, I would have paused.', naturalEnglish: 'Had I realised the context sooner, I would have paused first.', registerNote: 'Passé irréel condensé' },
      ],
      examples: [
        { en: c2[7], fr: c2[8], highlight: primaryHead(c2[1]) },
        { en: `Had we taken a moment to clarify ${spec.topicNounEn}, the entire misunderstanding would have vanished.`, fr: `Si nous avions pris un instant pour clarifier ${spec.topicNounFr}, tout le malentendu aurait disparu.`, highlight: 'Had we taken' },
      ],
      frenchPitfall: 'Ne contractez jamais « Hadn’t I known » à l’inversion négative : dites toujours « Had I not known » ou « Were she not available ».',
      keyTakeaway: 'Should + S + V · Were + S + to V · Had + S + (not) PP.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Propositions participiales : fluidité et concision dans le récit et l’essai',
      ruleSummary: 'Action simultanée → « V-ing… » · Cause/antériorité → « Having + PP… » · Sens passif → « Seen / Taken / Given… ».',
      explanationFr: `Enchaîner deux idées avec un participe évite la répétition de « because / when / after » et donne au discours sur ${spec.topicNounFr} le rythme d’un anglophone cultivé.`,
      contrasts: [
        { frenchCalque: 'Because I had weighed both sides, I felt ready to decide.', naturalEnglish: 'Having weighed both sides carefully, I felt ready to decide.', registerNote: 'Antériorité limpide = Having + PP' },
        { frenchCalque: 'When it is seen from a distance, the issue looks simpler.', naturalEnglish: 'Seen from a distance, the issue looks far simpler.', registerNote: 'Participe passé passif en ouverture' },
        { frenchCalque: 'Walking in the park, the rain started suddenly.', naturalEnglish: 'While we were walking in the park, it suddenly started raining.', registerNote: 'Même sujet obligatoire pour les deux clauses !' },
      ],
      examples: [
        { en: c3[7], fr: c3[8], highlight: primaryHead(c3[1]) },
        { en: `Having listened closely to the ${spec.roleEn}, we adjusted our stance immediately.`, fr: `Après avoir écouté attentivement le ${spec.roleFr}, nous avons ajusté notre position aussitôt.`, highlight: 'Having listened closely' },
      ],
      frenchPitfall: 'Attention au participe « flottant » (dangling participle) : le sujet de la proposition principale doit être celui qui accomplit l’action du participe.',
      keyTakeaway: 'Having + PP (avant) · V-ing (en même temps) · PP (passif) — toujours avec le même sujet.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Subjonctif anglais et recommandations formelles : suggest, insist, vital that',
      ruleSummary: 'Base verbale invariable après « suggest / recommend / insist / propose / it is essential that + S + V (sans -s) ».',
      explanationFr: `Souvent méconnu des francophones, le subjonctif mandatif anglais reste vivant dans les échanges formels, éditoriaux et décisions collectives ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'She suggested that he reviews the draft before Friday.', naturalEnglish: 'She suggested that he review the draft before Friday.', registerNote: 'Subjonctif mandatif (sans -s) ou « should review »' },
        { frenchCalque: 'It is vital that every voice is heard fairly.', naturalEnglish: 'It is vital that every voice be heard fairly.', registerNote: '« be » invariable au passif soutenu' },
        { frenchCalque: 'I recommend him to take a short break.', naturalEnglish: 'I recommend that he take a short break.', registerNote: 'Jamais « recommend someone to »' },
      ],
      examples: [
        { en: c4[7], fr: c4[8], highlight: primaryHead(c4[1]) },
        { en: `It is essential that everyone involved in ${spec.topicNounEn} be given a fair hearing.`, fr: `Il est essentiel que chaque personne concernée par ${spec.topicNounFr} soit entendue équitablement.`, highlight: 'essential that … be given' },
      ],
      frenchPitfall: 'En anglais britannique courant, on peut remplacer le subjonctif par « should + base verbale » (« suggested that he should review »), tout aussi naturel.',
      keyTakeaway: 'suggest / insist / urge / vital that + sujet + base verbale (ou « should + V »).',
    },
    {
      category: 'Nuances de registre',
      title: 'Atténuation (hedging), litotes et art britannique de l’understatement',
      ruleSummary: 'Modérer son propos pour convaincre davantage : « I’m not entirely sure », « not without merit », « somewhat », « arguably ».',
      explanationFr: `Dans les cultures anglophones, un jugement trop tranché affaiblit souvent l’argument : l’atténuation polie montre votre maîtrise et ouvre le dialogue ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'Your argument is completely wrong.', naturalEnglish: 'I’m not entirely convinced that holds up in practice.', registerNote: 'Désaccord ferme mais courtois' },
        { frenchCalque: 'This idea is very good.', naturalEnglish: 'That proposal is certainly not without merit.', registerNote: 'Litote élégante (double négation positive)' },
        { frenchCalque: 'It is a huge disaster for our schedule.', naturalEnglish: 'That’s slightly less than ideal for our timeline.', registerNote: 'Understatement typiquement britannique' },
      ],
      examples: [
        { en: c5[7], fr: c5[8], highlight: primaryHead(c5[1]) },
        { en: `While that angle is arguably tempting, it may overlook one quiet detail of ${spec.topicNounEn}.`, fr: `Bien que cet angle soit assurément séduisant, il risque de négliger un détail discret de ${spec.topicNounFr}.`, highlight: 'arguably / may overlook' },
      ],
      frenchPitfall: 'Sachez aussi décoder l’understatement : quand un Britannique dit « That’s an interesting suggestion » ou « I have slight reservations », cela signifie souvent un désaccord net.',
      keyTakeaway: 'Atténuer le ton renforce la crédibilité : arguably · somewhat · not entirely · tend to.',
    },
    {
      category: 'Connecteurs logiques',
      title: 'Concession fine et contraste soutenu : Albeit, Much as, Notwithstanding, Even so',
      ruleSummary: 'Nuancer sans lourdeur : « albeit + adj/groupe », « Much as I respect… », « Even so / All the same ».',
      explanationFr: `Au-delà de « although » et « however », ces connecteurs C1 articulent concessions et revirements avec une finesse remarquable sur ${spec.topicNounFr}.`,
      contrasts: [
        { frenchCalque: 'It was a good result, even if it was a bit slow.', naturalEnglish: 'It was a reassuring result, albeit a little slower than hoped.', registerNote: '« Albeit » + adjectif/groupe (jamais un verbe conjugué)' },
        { frenchCalque: 'Even though I admire her enthusiasm, I disagree.', naturalEnglish: 'Much as I admire her enthusiasm, I have to disagree here.', registerNote: '« Much as + S + V » = bien que (très idiomatique)' },
        { frenchCalque: 'Despite that, we stayed optimistic.', naturalEnglish: 'Even so, we managed to remain remarkably optimistic.', registerNote: '« Even so / All the same » = malgré tout' },
      ],
      examples: [
        { en: c6[7], fr: c6[8], highlight: primaryHead(c6[1]) },
        { en: `Much as we value tradition in ${spec.topicNounEn}, a few gentle updates are overdue.`, fr: `Tout autant que nous attachions du prix à la tradition dans ${spec.topicNounFr}, quelques ajustements s’imposent.`, highlight: 'Much as we value' },
      ],
      frenchPitfall: 'N’écrivez jamais « albeit it was late » : « albeit » s’emploie sans sujet ni verbe (« albeit late », « albeit with some hesitation »).',
      keyTakeaway: 'albeit (+ groupe) · Much as (+ clause) · Even so / All the same (transition souple).',
    },
    {
      category: 'Modaux',
      title: 'Modalité épistémique : calibrer son degré de certitude avec finesse',
      ruleSummary: 'Quasi-certitude → « bound to / must have » · Forte probabilité → « may well / is likely to » · Quasi-impossibilité → « can hardly / couldn’t possibly ».',
      explanationFr: `Exprimer exactement où se situe une hypothèse entre le doute léger et la quasi-certitude rend vos analyses ${spec.placeFr} beaucoup plus crédibles.`,
      contrasts: [
        { frenchCalque: 'It is sure that people will notice this change.', naturalEnglish: 'People are bound to notice such a thoughtful change.', registerNote: '« Be bound to » = inévitable / certain' },
        { frenchCalque: 'Maybe she forgot, it is quite possible.', naturalEnglish: 'She may well have simply overlooked the message.', registerNote: '« May well » = il est fort possible que' },
        { frenchCalque: 'He surely didn’t mean to offend anyone.', naturalEnglish: 'He can hardly have meant to offend anyone.', registerNote: '« Can/could hardly have » = quasi impossible que' },
      ],
      examples: [
        { en: c7[7], fr: c7[8], highlight: primaryHead(c7[1]) },
        { en: `Given the context, a calmer approach to ${spec.topicNounEn} may well win everyone over.`, fr: `Vu le contexte, une approche plus apaisée de ${spec.topicNounFr} pourrait bien rallier tout le monde.`, highlight: 'may well win' },
      ],
      frenchPitfall: '« Might as well » ne signifie pas « il est fort probable » : cela veut dire « autant faire… » (« We might as well wait five minutes »).',
      keyTakeaway: 'bound to (certain) · may well (fort probable) · can hardly have (peu vraisemblable).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Nominalisation maîtrisée : densité claire sans lourdeur administrative',
      ruleSummary: 'Condenser une idée verbale en groupe nominal précis (« the gradual shift towards… », « a lack of clarity ») pour structurer l’écrit et l’oral soutenu.',
      explanationFr: `Savoir passer d’une phrase verbale parlée à une formulation nominale synthétique permet de résumer un enjeu autour de ${spec.topicNounFr} en quelques mots percutants.`,
      contrasts: [
        { frenchCalque: 'Because people trust each other less, debates get harder.', naturalEnglish: 'The gradual erosion of trust has made public debate harder.', registerNote: 'Sujet nominal fort et fluide' },
        { frenchCalque: 'The fact that she replied so quickly helped a lot.', naturalEnglish: 'Her promptness made a noticeable difference.', registerNote: 'Évite les lourds « the fact that » répétés' },
        { frenchCalque: 'We decided to postpone because the weather changed.', naturalEnglish: 'The sudden shift in weather prompted a brief postponement.', registerNote: 'Concision éditoriale C1' },
      ],
      examples: [
        { en: c8[7], fr: c8[8], highlight: primaryHead(c8[1]) },
        { en: `A thoughtful reassessment of ${spec.topicNounEn} often reveals unexpected common ground.`, fr: `Une réévaluation réfléchie de ${spec.topicNounFr} révèle souvent un terrain d’entente inattendu.`, highlight: 'thoughtful reassessment' },
      ],
      frenchPitfall: 'En anglais, l’excès de noms abstraits rend la phrase opaque : gardez toujours un verbe principal vivant (« reveals, prompts, shapes, eases ») plutôt que « involves / constitutes ».',
      keyTakeaway: 'Alliez groupes nominaux concis et verbes d’action précis pour un style clair et élégant.',
    },
    {
      category: 'Tournures naturelles',
      title: 'Verbes introducteurs nuancés : concede, contend, imply, underscore, dismiss',
      ruleSummary: 'Remplacer « say / think » par des verbes qui indiquent exactement la posture de la personne citée.',
      explanationFr: `Pour rapporter un avis, résumer un article ou reformuler la position d’un interlocuteur ${spec.placeFr}, le choix du verbe introducteur porte déjà toute la nuance.`,
      contrasts: [
        { frenchCalque: 'He said yes to the problem, but kept his view.', naturalEnglish: 'He conceded that the point was valid, yet maintained his overall view.', registerNote: '« Concede » = admettre à contrecœur ou avec fair-play' },
        { frenchCalque: 'She wanted to say indirectly that we rushed.', naturalEnglish: 'She subtly implied that we might have rushed the decision.', registerNote: '« Imply » (locuteur) vs « infer » (auditeur)' },
        { frenchCalque: 'They said no to the rumour immediately.', naturalEnglish: 'They promptly dismissed the rumour as groundless.', registerNote: '« Dismiss as » = écarter comme non fondé' },
      ],
      examples: [
        { en: c9[7], fr: c9[8], highlight: primaryHead(c9[1]) },
        { en: `The ${spec.roleEn} underscored how easily small misunderstandings around ${spec.topicNounEn} can snowball.`, fr: `Le ${spec.roleFr} a souligné à quel point de petits malentendus autour de ${spec.topicNounFr} peuvent faire boule de neige.`, highlight: 'underscored' },
      ],
      frenchPitfall: 'Ne confondez pas « imply » (sous-entendre en parlant) et « infer » (déduire en écoutant) : « What are you implying? » vs « From your tone, I infer that… ».',
      keyTakeaway: 'acknowledge · concede · contend · imply · underscore · dismiss : 6 verbes C1 essentiels.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Relatives complexes et prépositions : the extent to which, whereby, on which',
      ruleSummary: 'Oral courant → préposition en fin de phrase · Registre soutenu → « préposition + which/whom », « whereby », « the extent to which ».',
      explanationFr: `Ces articulations relatives permettent d’exprimer la mesure, le mécanisme ou le fondement d’une idée sur ${spec.topicNounFr} avec une précision chirurgicale.`,
      contrasts: [
        { frenchCalque: 'It depends on how much people participate.', naturalEnglish: 'Much depends on the extent to which everyone feels included.', registerNote: '« The extent to which » = la mesure dans laquelle' },
        { frenchCalque: 'It’s a habit where neighbours help each other.', naturalEnglish: 'It’s a local custom whereby neighbours look out for one another.', registerNote: '« Whereby » = par lequel / selon lequel' },
        { frenchCalque: 'The reasons why they objected are clear.', naturalEnglish: 'The grounds on which they objected are perfectly clear.', registerNote: '« The grounds on which » = les motifs sur lesquels' },
      ],
      examples: [
        { en: c10[7], fr: c10[8], highlight: primaryHead(c10[1]) },
        { en: `The ease with which we discuss ${spec.topicNounEn} reflects genuine mutual respect.`, fr: `L’aisance avec laquelle nous abordons ${spec.topicNounFr} reflète un vrai respect mutuel.`, highlight: 'The ease with which' },
      ],
      frenchPitfall: 'Ne mettez jamais une préposition devant « that » : dites « the basis on which » (soutenu) ou « the basis that we agreed on » (courant), jamais « on that ».',
      keyTakeaway: 'the extent to which · the ease with which · whereby · the grounds on which.',
    },
    {
      category: 'Connecteurs logiques',
      title: 'Marqueurs discursifs de l’oral cultivé : That said, To be fair, By the same token',
      ruleSummary: 'Fluidifier une conversation spontanée avec des transitions naturelles qui structurent la pensée en temps réel.',
      explanationFr: `Ce qui distingue un locuteur C1 à l’oral n’est pas un lexique rare, mais la fluidité de ses transitions lorsqu’il rebondit sur ${spec.topicNounFr}.`,
      contrasts: [
        { frenchCalque: 'Yes, it’s true, but on the other hand it costs time.', naturalEnglish: 'Fair enough—that said, it does take a fair bit of time.', registerNote: '« That said » = cela étant dit (très fluide)' },
        { frenchCalque: 'In the same way, we should stay flexible too.', naturalEnglish: 'By the same token, we ought to remain flexible ourselves.', registerNote: '« By the same token » = pour la même raison / parallèlement' },
        { frenchCalque: 'To speak strictly, it isn’t mandatory.', naturalEnglish: 'Strictly speaking, it isn’t mandatory, though it’s good manners.', registerNote: '« Strictly speaking » = à proprement parler' },
      ],
      examples: [
        { en: c11[7], fr: c11[8], highlight: primaryHead(c11[1]) },
        { en: `In fairness, everyone brings a slightly different perspective to ${spec.topicNounEn}.`, fr: `En toute justice, chacun apporte un regard légèrement différent sur ${spec.topicNounFr}.`, highlight: 'In fairness' },
      ],
      frenchPitfall: 'Évitez de traduire « du coup » par « so » à chaque phrase : alternez avec « as a result », « which meant that », « that said » et « in the end ».',
      keyTakeaway: 'That said · To be fair · In fairness · Strictly speaking · By the same token.',
    },
    {
      category: 'Tournures naturelles',
      title: 'Adjectifs gradables vs extrêmes et adverbes de précision collocationnelle',
      ruleSummary: 'Gradables → « mildly / remarkably / acutely » · Extrêmes/non gradables → « utterly / entirely / virtually » (jamais « very »).',
      explanationFr: `Associer le bon adverbe d’intensité au bon adjectif donne immédiatement une justesse idiomatique à vos descriptions et jugements ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'I was very exhausted and very amazed.', naturalEnglish: 'I was utterly exhausted yet thoroughly impressed.', registerNote: 'Collocations naturelles C1' },
        { frenchCalque: 'She is very aware of the cultural context.', naturalEnglish: 'She is acutely aware of the cultural sensitivities involved.', registerNote: '« Acutely aware » = parfaitement conscient' },
        { frenchCalque: 'We are very opposed to rushing.', naturalEnglish: 'We are strongly opposed to rushing without consultation.', registerNote: '« Strongly opposed / broadly supportive »' },
      ],
      examples: [
        { en: c12[7], fr: c12[8], highlight: primaryHead(c12[1]) },
        { en: `I remain broadly optimistic about ${spec.topicNounEn}, even if a few details look mildly tricky.`, fr: `Je reste globalement optimiste au sujet de ${spec.topicNounFr}, même si quelques détails semblent légèrement délicats.`, highlight: 'broadly optimistic / mildly tricky' },
      ],
      frenchPitfall: 'Ne dites pas « very unique » ni « very essential » : préférez « truly unique », « genuinely original » ou « absolutely essential ».',
      keyTakeaway: 'acutely aware · broadly supportive · utterly convinced · mildly surprised · deeply moving.',
    },
    {
      category: 'Grammaire pratique',
      title: 'Futur dans le passé et attentes déjouées : was due to, was to prove, on the verge of',
      ruleSummary: 'Plan initial → « was due to / was supposed to » · Destin/suite connue → « would later prove / was to become » · Imminence passée → « was on the verge of -ing ».',
      explanationFr: `Pour raconter une anecdote riche, un tournant personnel ou un reportage ${spec.placeFr}, le futur dans le passé crée un rythme narratif captivant.`,
      contrasts: [
        { frenchCalque: 'The talk should start at six, but it started late.', naturalEnglish: 'The talk was due to start at six, though it began slightly late.', registerNote: '« Be due to » = prévu à l’horaire' },
        { frenchCalque: 'Later this encounter will become decisive.', naturalEnglish: 'That brief conversation was to prove far more decisive than anyone guessed.', registerNote: '« Was to + V » = narration soutenue' },
        { frenchCalque: 'I almost gave up when she called.', naturalEnglish: 'I was on the verge of giving up when she finally called back.', registerNote: '« On the verge of + V-ing » = sur le point de' },
      ],
      examples: [
        { en: c13[7], fr: c13[8], highlight: primaryHead(c13[1]) },
        { en: `What began as a casual chat about ${spec.topicNounEn} was to spark a lasting friendship.`, fr: `Ce qui avait commencé comme une simple discussion sur ${spec.topicNounFr} allait faire naître une amitié durable.`, highlight: 'was to spark' },
      ],
      frenchPitfall: '« Was going to » + verbe sous-entend presque toujours que le projet ne s’est finalement pas réalisé ou a été interrompu.',
      keyTakeaway: 'was due to (prévu) · was to prove (allait s’avérer) · on the verge of -ing (sur le point de).',
    },
    {
      category: 'Grammaire pratique',
      title: 'Passif distancié et formulations impersonnelles : is widely held to, is thought to have',
      ruleSummary: 'Attribuer une opinion générale avec recul : « It is widely assumed that… » ou « X is thought to have + PP ».',
      explanationFr: `Dans la presse anglophone, les documentaires et les débats de société, ces structures permettent d’exposer une opinion répandue sans la prendre à son compte.`,
      contrasts: [
        { frenchCalque: 'People think that the custom started in the 19th century.', naturalEnglish: 'The custom is thought to have originated in the nineteenth century.', registerNote: 'Infinitif parfait = fait antérieur' },
        { frenchCalque: 'Everyone generally says that listening matters most.', naturalEnglish: 'It is widely held that genuine listening matters more than eloquence.', registerNote: '« It is widely held that » = on estime généralement que' },
        { frenchCalque: 'They say he is preparing a new book.', naturalEnglish: 'He is rumoured to be working on a new collection of essays.', registerNote: 'Infinitif continu = action en cours' },
      ],
      examples: [
        { en: c14[7], fr: c14[8], highlight: primaryHead(c14[1]) },
        { en: `A lighter touch in ${spec.topicNounEn} is generally considered to foster warmer conversations.`, fr: `Une touche plus légère dans ${spec.topicNounFr} est généralement réputée favoriser des échanges plus chaleureux.`, highlight: 'is generally considered to' },
      ],
      frenchPitfall: 'Ne traduisez pas « On dit que… » par « One says that… » (trop lourd) : utilisez « It is often said that… », « People tend to think… » ou « X is said to… ».',
      keyTakeaway: 'S + is thought / believed / considered + to V (présent) · to be V-ing (en cours) · to have PP (passé).',
    },
    {
      category: 'Prépositions',
      title: 'Locutions prépositionnelles C1 : in light of, at odds with, with a view to, on behalf of',
      ruleSummary: 'Maîtriser les groupes prépositionnels figés qui structurent les nuances de cause, de but et de contraste.',
      explanationFr: `Une préposition exacte fait immédiatement la différence entre un anglais approximatif et un anglais limpide lorsqu’on analyse ${spec.topicNounFr}.`,
      contrasts: [
        { frenchCalque: 'With a view to improve our dialogue, we met.', naturalEnglish: 'With a view to improving our dialogue, we met in person.', registerNote: '« With a view to + V-ing » (gérondif obligatoire !)' },
        { frenchCalque: 'His tone was in contradiction with his words.', naturalEnglish: 'His tone felt slightly at odds with his reassuring words.', registerNote: '« At odds with » = en décalage / en contradiction avec' },
        { frenchCalque: 'Because of what we just learned, let’s pause.', naturalEnglish: 'In light of what we’ve just heard, let’s take a moment to reflect.', registerNote: '« In light of » = à la lumière de' },
      ],
      examples: [
        { en: c15[7], fr: c15[8], highlight: primaryHead(c15[1]) },
        { en: `In light of everyone’s comments on ${spec.topicNounEn}, a middle path seems clearly preferable.`, fr: `À la lumière des remarques de chacun sur ${spec.topicNounFr}, une voie médiane semble nettement préférable.`, highlight: 'In light of' },
      ],
      frenchPitfall: 'Dans « with a view to », « look forward to » et « be committed to », le mot « to » est une préposition : il est donc toujours suivi d’un nom ou de V-ing !',
      keyTakeaway: 'in light of · at odds with · with a view to + -ing · on the grounds that · in keeping with.',
    },
    {
      category: 'Nuances de registre',
      title: 'Pragmatique et lecture entre les lignes : décoder l’implicite anglophone',
      ruleSummary: 'Reconnaître l’intention réelle derrière les formules courtoises (« With respect… », « I hear what you’re saying, though… », « You might want to… »).',
      explanationFr: `Comprendre le sens littéral ne suffit plus au niveau B2–C1 : la pragmatique permet de percevoir l’humour discret, l’avertissement poli ou la réserve aimable ${spec.placeFr}.`,
      contrasts: [
        { frenchCalque: 'You must rethink this detail right now.', naturalEnglish: 'You might want to give that detail a quick second look.', registerNote: 'Conseil très ferme déguisé en suggestion douce' },
        { frenchCalque: 'I don’t agree with you at all.', naturalEnglish: 'I hear where you’re coming from; my slight hesitation is…', registerNote: 'Validation d’écoute avant objection' },
        { frenchCalque: 'Let’s stop arguing about this.', naturalEnglish: 'Perhaps we can agree to differ on that particular point.', registerNote: 'Clôture élégante et respectueuse' },
      ],
      examples: [
        { en: c16[7], fr: c16[8], highlight: primaryHead(c16[1]) },
        { en: `When someone says “That’s a bold choice” about ${spec.topicNounEn}, listen carefully to the intonation!`, fr: `Quand quelqu’un dit « C’est un choix audacieux » à propos de ${spec.topicNounFr}, écoutez bien l’intonation !`, highlight: 'listen carefully to the intonation' },
      ],
      frenchPitfall: 'En anglais, « With the greatest respect… » annonce presque toujours une objection ferme, jamais un simple compliment !',
      keyTakeaway: 'Écoutez l’intonation et le contexte : la politesse anglophone adoucit la forme sans diluer le fond.',
    },
    {
      category: 'Nuances de registre',
      title: 'Verbes à particule vs équivalents latins : ajuster son registre en un clin d’œil',
      ruleSummary: 'Oral vivant → phrasal verb (« bring up, put off, turn down, work out ») · Écrit soutenu → verbe latin (« raise, defer, decline, resolve »).',
      explanationFr: `Les francophones abusent parfois des mots latins à l’oral par réflexe du français : alterner consciemment les deux registres rend votre anglais sur ${spec.topicNounFr} vraiment naturel.`,
      contrasts: [
        { frenchCalque: 'Let’s postpone the dinner until next Tuesday. (entre amis)', naturalEnglish: 'Let’s put dinner off until Tuesday—no rush at all.', registerNote: 'Oral chaleureux = put off · Formel = postpone/defer' },
        { frenchCalque: 'We must tolerate this delay calmly. (oral)', naturalEnglish: 'We’ll just have to put up with the wait for ten minutes.', registerNote: 'Oral naturel = put up with · Soutenu = tolerate' },
        { frenchCalque: 'She brought up a great point in the board letter. (écrit très formel)', naturalEnglish: 'She raised a compelling point in her formal letter.', registerNote: 'Écrit formel = raise · Oral = bring up' },
      ],
      examples: [
        { en: c17[7], fr: c17[8], highlight: primaryHead(c17[1]) },
        { en: `We can iron out the minor details of ${spec.topicNounEn} over coffee, then formalise them in writing.`, fr: `Nous pouvons aplanir les petits détails de ${spec.topicNounFr} autour d’un café, puis les formaliser par écrit.`, highlight: 'iron out / formalise' },
      ],
      frenchPitfall: 'N’associez pas « registre familier » à « incorrection » : les phrasal verbs sont le cœur de l’anglais idiomatique, même chez les meilleurs orateurs.',
      keyTakeaway: 'bring up ↔ raise · put off ↔ defer · turn down ↔ decline · sort out ↔ resolve.',
    },
    {
      category: 'Nuances de registre',
      title: 'Subtilités transatlantiques UK vs US : lexique, ton et références culturelles',
      ruleSummary: 'Identifier les nuances d’usage britanniques et américaines pour comprendre sans effort presse, podcasts et conversations des deux côtés de l’Atlantique.',
      explanationFr: `Autour de ${spec.topicNounFr}, certains termes changent subtilement de sens, d’accent ou de connotation entre Londres et New York.`,
      contrasts: spec.ukUsPairs.map(([uk, , us, , fr]) => ({
        frenchCalque: `Usage britannique (UK) : « ${uk} »`,
        naturalEnglish: `Équivalent américain (US) : « ${us} »`,
        registerNote: `Sens commun : ${fr}`,
      })),
      examples: [
        { en: `In Britain “quite good” can sound modest, whereas in the US it usually means genuinely impressive.`, fr: `En Grande-Bretagne « quite good » peut sonner modeste, alors qu’aux États-Unis cela signifie souvent vraiment réussi.`, highlight: 'quite good' },
        { en: `Keeping one consistent convention across an essay on ${spec.topicNounEn} shows polished editorial care.`, fr: `Garder une convention homogène dans un essai sur ${spec.topicNounFr} témoigne d’un soin éditorial abouti.`, highlight: 'consistent convention' },
      ],
      frenchPitfall: 'Attention au verbe « to table a proposal » : au Royaume-Uni il signifie « mettre sur la table pour en discuter », tandis qu’aux États-Unis il signifie « reporter / ajourner » !',
      keyTakeaway: `Repères UK / US clés : ${spec.ukUsPairs.map(([uk, , us]) => `${uk} / ${us}`).join(' · ')}.`,
    },
    {
      category: 'Faux amis',
      title: 'Interférences avancées du français et faux amis subtils (niveau B2–C1)',
      ruleSummary: 'Déjouer les faux amis intellectuels, calques de syntaxe et glissements de sens qui trahissent encore les francophones avancés.',
      explanationFr: `À un niveau soutenu autour de ${spec.topicNounFr}, les pièges ne sont plus élémentaires mais sémantiques : un mot presque identique au français peut déplacer toute la nuance.`,
      contrasts: spec.falseFriends.map(([calque, natural, note]) => ({
        frenchCalque: calque,
        naturalEnglish: natural,
        registerNote: note,
      })),
      examples: [
        { en: `Precision with near-cognates keeps your argument sharp and unmistakable ${spec.placeEn}.`, fr: `La précision sur les mots apparentés garde votre propos net et sans ambiguïté ${spec.placeFr}.`, highlight: 'unmistakable' },
        { en: `Whenever a French-looking adjective feels too convenient, pause and test whether a plainer English word fits better.`, fr: `Dès qu’un adjectif proche du français paraît trop commode, vérifiez si un mot anglais plus sobre convient mieux.`, highlight: 'plainer English word' },
      ],
      frenchPitfall: 'Méfiez-vous des faux amis soutenus : « eventually » (= finalement, pas éventuellement), « sympathetic » (= compatissant, pas sympathique), « sensible » (= raisonnable, pas sensible).',
      keyTakeaway: 'Privilégiez la justesse sémantique réelle plutôt que la ressemblance visuelle avec le français.',
    },
  ];
}

function buildC1Dialogues20(spec: BatchModuleSpec): DialogueSeed[] {
  const roleTitle = spec.roleFr.charAt(0).toUpperCase() + spec.roleFr.slice(1);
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
      title: 'Poser un cadre nuancé dès l’ouverture',
      contextFr: `Ouvrir une discussion approfondie sur ${spec.topicNounFr} ${spec.placeFr} en invitant différents points de vue.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Formel',
      openingEn: `Before we jump to conclusions about ${spec.topicNounEn}, could we take a moment to look at the wider context?`,
      openingFr: `Avant de sauter aux conclusions sur ${spec.topicNounFr}, pourrions-nous prendre un instant pour regarder le contexte plus large ?`,
      replyEn: `Gladly—I think framing the question carefully saves a great deal of talking past one another.`,
      replyFr: `Volontiers : bien cadrer la question évite largement de se parler sans vraiment s’entendre.`,
      followEn: `What strikes me most is how easily people overlook the subtle human side of this issue.`,
      followFr: `Ce qui me frappe le plus, c’est la facilité avec laquelle on oublie la dimension humaine subtile du sujet.`,
      closingEn: `Well put—let’s keep that perspective front and centre as we go through each point.`,
      closingFr: `Très bien formulé : gardons cette perspective au premier plan au fil de chaque point.`,
    },
    {
      title: 'Confronter deux points de vue avec courtoisie',
      contextFr: `Exprimer un désaccord argumenté sans jamais brusquer son interlocuteur.`,
      speakerA: 'Vous', speakerB: 'Claire', register: 'Courant',
      openingEn: `I see the appeal of that reasoning on ${spec.topicNounEn}, though I have a slight reservation about how it plays out in practice.`,
      openingFr: `Je vois l’intérêt de ce raisonnement sur ${spec.topicNounFr}, même si j’ai une légère réserve sur ses effets concrets.`,
      replyEn: `Fair enough—I’d genuinely rather hear your reservation now than gloss over a weak spot.`,
      replyFr: `C’est tout à fait juste : je préfère sincèrement entendre ta réserve maintenant plutôt qu’éluder un point faible.`,
      followEn: `Much as I agree with the goal, relying on a single assumption leaves too little room for nuance.`,
      followFr: `Tout autant que j’adhère à l’objectif, s’appuyer sur une seule hypothèse laisse trop peu de place à la nuance.`,
      closingEn: `That’s a genuinely helpful pushback—let’s widen the lens slightly.`,
      closingFr: `C’est une objection vraiment utile : élargissons légèrement notre angle de vue.`,
    },
    {
      title: 'Décoder un sous-entendu poli à l’anglaise',
      contextFr: `Saisir ce qui se dit entre les lignes lors d’un échange feutré ${spec.placeFr}.`,
      speakerA: 'Vous', speakerB: 'Oliver', register: 'Courant',
      openingEn: `When the chair called our first draft “ambitious”, I had a feeling that was polite code for “too long”.`,
      openingFr: `Quand la présidente a qualifié notre premier brouillon d’« ambitieux », j’ai eu le sentiment que c’était un code poli pour « trop long ».`,
      replyEn: `Spot on! In British understatement, “ambitious” or “brave” is almost always a gentle hint to trim things down.`,
      replyFr: `Dans le mille ! Dans l’understatement britannique, « ambitieux » ou « audacieux » est presque toujours un conseil discret pour alléger.`,
      followEn: `Knowing how to read those cues around ${spec.topicNounEn} makes every conversation so much smoother.`,
      followFr: `Savoir lire ces signaux autour de ${spec.topicNounFr} rend chaque conversation tellement plus fluide.`,
      closingEn: `Absolutely—once you hear the music behind the words, you never misread the room.`,
      closingFr: `Tout à fait : dès qu’on entend la musique derrière les mots, on ne se trompe plus sur l’ambiance.`,
    },
    {
      title: 'Reformuler pour vérifier un terrain d’entente',
      contextFr: `Synthétiser la position de l’autre avant d’avancer sa propre proposition.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Formel',
      openingEn: `If I’ve understood you rightly, your main priority regarding ${spec.topicNounEn} is consistency rather than speed.`,
      openingFr: `Si je vous ai bien compris, votre priorité principale concernant ${spec.topicNounFr} est la cohérence plutôt que la vitesse.`,
      replyEn: `Precisely—speed helps nobody if we have to backtrack two weeks later.`,
      replyFr: `Précisément : la rapidité n’aide personne si nous devons faire machine arrière deux semaines plus tard.`,
      followEn: `In that case, we’re far closer to agreement than it first sounded.`,
      followFr: `Dans ce cas, nous sommes bien plus proches d’un accord qu’il n’y paraissait d’abord.`,
      closingEn: `That’s reassuring to hear—let’s build directly on that shared foundation.`,
      closingFr: `C’est rassurant à entendre : construisons directement sur cette base commune.`,
    },
    {
      title: 'Nuancer une généralisation hâtive',
      contextFr: `Tempérer une affirmation trop catégorique dans un débat animé.`,
      speakerA: 'Vous', speakerB: 'Hannah', register: 'Courant',
      openingEn: `It’s tempting to say everyone reacts the same way to ${spec.topicNounEn}, yet reality is rarely that neat.`,
      openingFr: `Il est tentant de dire que tout le monde réagit pareillement face à ${spec.topicNounFr}, pourtant la réalité est rarement aussi simple.`,
      replyEn: `True—headlines love neat labels, whereas real-life stories are full of exceptions.`,
      replyFr: `C’est vrai : les gros titres adorent les étiquettes nettes, alors que la vraie vie regorge d’exceptions.`,
      followEn: `Even within the same generation, personal background shifts the picture considerably.`,
      followFr: `Même au sein d’une même génération, le parcours personnel change considérablement la donne.`,
      closingEn: `Well said—keeping room for exceptions is what makes a conversation worth having.`,
      closingFr: `Bien dit : garder une place aux exceptions, c’est ce qui rend une conversation intéressante.`,
    },
    {
      title: 'Adapter son registre : du café à la salle formelle',
      contextFr: `Comparer la façon de dire la même idée entre amis puis devant un auditoire.`,
      speakerA: 'Vous', speakerB: 'David', register: 'Courant',
      openingEn: `Over coffee I’d simply say “it fell through”, whereas in tomorrow’s note I should probably phrase it more formally.`,
      openingFr: `Autour d’un café je dirais simplement « ça a capoté », alors que dans la note de demain il vaut mieux une tournure plus soutenue.`,
      replyEn: `Yes—“did not materialise as planned” carries the exact same meaning without sounding abrupt.`,
      replyFr: `Oui : « ne s’est pas concrétisé comme prévu » porte exactement le même sens sans paraître brusque.`,
      followEn: `Switching cleanly between registers on ${spec.topicNounEn} keeps both warmth and credibility intact.`,
      followFr: `Passer proprement d’un registre à l’autre sur ${spec.topicNounFr} préserve à la fois chaleur et crédibilité.`,
      closingEn: `Exactly—it’s never about sounding stiff, just matching the setting effortlessly.`,
      closingFr: `Exactement : il ne s’agit jamais d’être guindé, simplement d’épouser le cadre avec naturel.`,
    },
    {
      title: 'Utiliser l’humour doux pour détendre l’atmosphère',
      contextFr: `Introduire une touche d’autodérision élégante pour débloquer un échange tendu.`,
      speakerA: 'Vous', speakerB: 'Sophie', register: 'Informel',
      openingEn: `I’ll happily admit my first attempt at handling ${spec.topicNounEn} was a masterclass in how not to do it.`,
      openingFr: `J’avoue volontiers que ma première tentative autour de ${spec.topicNounFr} a été un cas d’école de ce qu’il ne faut pas faire.`,
      replyEn: `Ha—nothing puts a room at ease faster than someone willing to laugh gently at themselves!`,
      replyFr: `Ha : rien ne met une salle à l’aise plus vite que quelqu’un capable de rire gentiment de soi-même !`,
      followEn: `At least it gave everyone a memorable cautionary tale—and we’ve got much wiser since.`,
      followFr: `Au moins cela a offert un récit édifiant mémorable, et nous avons bien gagné en recul depuis.`,
      closingEn: `Honestly, a pinch of dry humour beats a solemn lecture any day.`,
      closingFr: `Franchement, une pincée d’humour pince-sans-rire vaut mille fois un discours solennel.`,
    },
    {
      title: 'Peser le pour et le contre d’un dilemme réel',
      contextFr: `Examiner les deux faces d’un choix délicat ${spec.placeFr}.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Courant',
      openingEn: `On the face of it, Option A looks cleaner, yet Option B seems far more resilient over the long term.`,
      openingFr: `À première vue, l’option A paraît plus simple, pourtant l’option B semble bien plus solide sur la durée.`,
      replyEn: `That’s the crux of the dilemma: short-term convenience versus lasting value.`,
      replyFr: `C’est tout le nœud du dilemme : commodité à court terme contre valeur durable.`,
      followEn: `Given what we’ve seen with ${spec.topicNounEn} recently, patience usually pays off handsomely.`,
      followFr: `Vu ce que nous avons observé récemment sur ${spec.topicNounFr}, la patience finit généralement par payer.`,
      closingEn: `I’m inclined to agree—let’s take the steadier road rather than the hasty shortcut.`,
      closingFr: `Je penche dans le même sens : choisissons la voie la plus sûre plutôt que le raccourci hâtif.`,
    },
    {
      title: 'Refuser une sollicitation avec grâce et clarté',
      contextFr: `Dire non sans culpabiliser ni fermer la porte à la relation.`,
      speakerA: 'Vous', speakerB: 'Martin', register: 'Formel',
      openingEn: `Thank you so much for thinking of me for this—I’m genuinely flattered, though I’m afraid I’ll have to pass this time.`,
      openingFr: `Merci beaucoup d’avoir pensé à moi pour cela : j’en suis sincèrement flatté, mais je crains de devoir décliner cette fois.`,
      replyEn: `I completely understand—thank you for being upfront rather than stretching yourself too thin.`,
      replyFr: `Je comprends tout à fait : merci d’être franc plutôt que de vous disperser à l’excès.`,
      followEn: `If it helps, I’d gladly recommend someone who is deeply engaged with ${spec.topicNounEn} right now.`,
      followFr: `Si cela peut aider, je vous recommanderais volontiers quelqu’un qui s’implique pleinement sur ${spec.topicNounFr} en ce moment.`,
      closingEn: `That’s extraordinarily thoughtful of you—let’s definitely stay in touch for next season.`,
      closingFr: `C’est extrêmement attentionné de votre part : restons absolument en contact pour la saison prochaine.`,
    },
    {
      title: 'Comparer les sensibilités britannique et américaine',
      contextFr: `Échanger sur les différences de ton et d’expressions des deux côtés de l’Atlantique.`,
      speakerA: 'Vous', speakerB: 'Rachel', register: 'Informel',
      openingEn: `Did you notice how differently British and American speakers frame feedback on ${spec.topicNounEn}?`,
      openingFr: `As-tu remarqué à quel point Britanniques et Américains formulent différemment un retour sur ${spec.topicNounFr} ?`,
      replyEn: `All the time! American praise tends to be wonderfully warm and upbeat, while British praise can sound almost shy.`,
      replyFr: `Tout le temps ! L’éloge américain est volontiers chaleureux et enthousiaste, tandis que l’éloge britannique paraît presque pudique.`,
      followEn: `Once you know both styles, neither catches you off guard—you appreciate the charm of each.`,
      followFr: `Une fois qu’on connaît les deux styles, aucun ne nous surprend : on apprécie le charme de chacun.`,
      closingEn: `Couldn’t agree more—cultural fluency is half the joy of speaking English well.`,
      closingFr: `Tout à fait d’accord : l’aisance culturelle représente la moitié du plaisir de bien parler anglais.`,
    },
    {
      title: 'Illustrer une idée abstraite par un exemple vivant',
      contextFr: `Rendre un argument concret grâce à une anecdote précise du quotidien.`,
      speakerA: 'Vous', speakerB: 'Liam', register: 'Courant',
      openingEn: `To put a human face on ${spec.topicNounEn}, let me tell you what happened in our neighbourhood last autumn.`,
      openingFr: `Pour donner un visage concret à ${spec.topicNounFr}, laisse-moi te raconter ce qui s’est passé dans notre quartier l’automne dernier.`,
      replyEn: `Go ahead—one concrete story always illuminates more than ten abstract statistics.`,
      replyFr: `Vas-y : une histoire concrète éclaire toujours davantage que dix statistiques abstraites.`,
      followEn: `What started as a tiny local friction turned into a genuine bridge between three generations.`,
      followFr: `Ce qui avait débuté comme une minuscule friction locale s’est transformé en vrai pont entre trois générations.`,
      closingEn: `Now I see exactly what you meant—that example brings the whole argument to life.`,
      closingFr: `Maintenant je vois exactement ce que tu voulais dire : cet exemple donne vie à toute l’argumentation.`,
    },
    {
      title: 'Formuler une critique constructive sans froisser',
      contextFr: `Donner un avis franc mais bienveillant ${spec.placeFr}.`,
      speakerA: 'Vous', speakerB: 'Nora', register: 'Formel',
      openingEn: `First of all, the care you’ve put into ${spec.topicNounEn} really shines through—may I share one small thought?`,
      openingFr: `Avant tout, le soin que vous avez mis dans ${spec.topicNounFr} se voit vraiment : puis-je partager une petite réflexion ?`,
      replyEn: `Please do—honest feedback is the only way to polish the piece further.`,
      replyFr: `Je vous en prie : un retour honnête est le seul moyen d’affiner encore le travail.`,
      followEn: `Trimming the middle section slightly would let your strongest insight land with twice the impact.`,
      followFr: `Alléger légèrement la partie centrale permettrait à votre idée la plus forte de porter deux fois plus.`,
      closingEn: `That makes complete sense—I’m really grateful you framed it so constructively.`,
      closingFr: `C’est tout à fait logique : je vous suis vraiment reconnaissant de l’avoir formulé si constructivement.`,
    },
    {
      title: 'Présenter des excuses sincères et réparer une maladresse',
      contextFr: `Assumer une erreur sans excuse fuyante et restaurer la confiance.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Formel',
      openingEn: `I owe you a proper apology—I misjudged the timing around ${spec.topicNounEn} and caused unnecessary hassle.`,
      openingFr: `Je vous dois de vraies excuses : j’ai mal évalué le calendrier autour de ${spec.topicNounFr} et causé un tracas inutile.`,
      replyEn: `Thank you for owning up so straightforwardly—honesty clears the air immediately.`,
      replyFr: `Merci d’assumer avec autant de franchise : l’honnêteté dissipe aussitôt le malaise.`,
      followEn: `To put things right, I’ve already rearranged the next steps so nothing falls on your shoulders.`,
      followFr: `Pour réparer cela, j’ai déjà réorganisé les prochaines étapes afin que rien ne retombe sur vos épaules.`,
      closingEn: `I truly appreciate that—as far as I’m concerned, the slate is completely clean.`,
      closingFr: `J’apprécie sincèrement : en ce qui me concerne, l’incident est totalement clos.`,
    },
    {
      title: 'Rebondir dans une conversation rapide à plusieurs',
      contextFr: `Intervenir au bon moment sans couper la parole dans un dîner animé.`,
      speakerA: 'Vous', speakerB: 'Sam', register: 'Informel',
      openingEn: `Building on what you just said about ${spec.topicNounEn}, there’s a funny twist I noticed last week.`,
      openingFr: `Pour rebondir sur ce que tu viens de dire à propos de ${spec.topicNounFr}, j’ai remarqué un détail amusant la semaine dernière.`,
      replyEn: `Oh, I love where this is going—tell us!`,
      replyFr: `Oh, j’adore la tournure que ça prend : raconte-nous !`,
      followEn: `It turns out the older generation was actually far more open-minded than anyone gave them credit for.`,
      followFr: `Il s’avère que la génération précédente était en fait bien plus ouverte d’esprit qu’on ne le prétendait.`,
      closingEn: `Haha, that flips the stereotype right on its head—what a brilliant observation!`,
      closingFr: `Haha, cela renverse complètement le cliché : quelle brillante observation !`,
    },
    {
      title: 'Analyser un reportage ou un podcast de fond',
      contextFr: `Partager son regard critique sur une enquête culturelle ou de société.`,
      speakerA: 'Vous', speakerB: 'Emma', register: 'Courant',
      openingEn: `Did you catch that weekend documentary on ${spec.topicNounEn}? I found the tone remarkably measured.`,
      openingFr: `As-tu vu ce documentaire du week-end sur ${spec.topicNounFr} ? J’ai trouvé le ton remarquablement mesuré.`,
      replyEn: `I did! What impressed me was how they gave every interviewee space to finish a complex thought.`,
      replyFr: `Oui ! Ce qui m’a marquée, c’est qu’ils ont laissé à chaque témoin le temps d’achever une pensée complexe.`,
      followEn: `Rather than chasing outrage, it left you genuinely thinking for days afterwards.`,
      followFr: `Au lieu de chercher l’indignation facile, cela nous laisse vraiment réfléchir pendant plusieurs jours.`,
      closingEn: `Send me the link to the companion podcast if you have it—I’d love to listen tonight.`,
      closingFr: `Envoie-moi le lien du podcast associé si tu l’as : j’adorerais l’écouter ce soir.`,
    },
    {
      title: 'Poser une limite claire avec calme et fermeté',
      contextFr: `Protéger son temps ou ses principes sans agressivité ${spec.placeFr}.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Formel',
      openingEn: `I’m always glad to contribute where I can on ${spec.topicNounEn}, though I do need to be clear about what is feasible.`,
      openingFr: `Je suis toujours ravi de contribuer là où je le peux sur ${spec.topicNounFr}, mais je dois être clair sur ce qui est réalisable.`,
      replyEn: `That’s completely fair—clear boundaries prevent silent resentment later on.`,
      replyFr: `C’est tout à fait légitime : des limites claires évitent tout ressentiment silencieux par la suite.`,
      followEn: `If we narrow the scope slightly, I can guarantee a thorough, unhurried result.`,
      followFr: `Si nous resserrons légèrement le périmètre, je peux garantir un résultat approfondi et soigné.`,
      closingEn: `Agreed—quality beats overpromising every single time.`,
      closingFr: `Entendu : la qualité l’emporte à chaque fois sur les promesses excessives.`,
    },
    {
      title: 'Éviter un faux ami au vol dans un échange spontané',
      contextFr: `Corriger élégamment un calque du français et trouver le mot juste.`,
      speakerA: 'Vous', speakerB: 'Lucy', register: 'Informel',
      openingEn: `I almost said “eventually” when I actually meant “possibly”—old French habits die hard!`,
      openingFr: `J’ai failli dire « eventually » alors que je voulais dire « éventuellement » : les vieux réflexes français ont la vie dure !`,
      replyEn: `Don’t worry at all—even fluent bilinguals trip over “actually” and “sensible” once in a while.`,
      replyFr: `Ne t’inquiète surtout pas : même des bilingues confirmés trébuchent parfois sur « actually » ou « sensible ».`,
      followEn: `Pausing half a second to pick the exact English word around ${spec.topicNounEn} makes a huge difference.`,
      followFr: `Prendre une demi-seconde pour choisir le mot anglais exact autour de ${spec.topicNounFr} fait une immense différence.`,
      closingEn: `And honestly, catching yourself with a smile is the surest sign of real fluency.`,
      closingFr: `Et franchement, se reprendre avec le sourire est le signe le plus sûr d’une vraie aisance.`,
    },
    {
      title: 'Négocier un compromis créatif en sortie de blocage',
      contextFr: `Sortir d’une opposition binaire en inventant une troisième voie.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Formel',
      openingEn: `Instead of treating ${spec.topicNounEn} as an either-or choice, could we combine the strongest parts of both proposals?`,
      openingFr: `Au lieu de traiter ${spec.topicNounFr} comme un choix binaire, pourrions-nous combiner les meilleurs aspects des deux propositions ?`,
      replyEn: `I’m certainly open to that—what would a blended approach look like in concrete terms?`,
      replyFr: `J’y suis tout à fait ouvert : à quoi ressemblerait concrètement une approche combinée ?`,
      followEn: `We keep your safeguard on timing while folding in the flexibility our group asked for.`,
      followFr: `Nous gardons votre garde-fou sur le calendrier tout en intégrant la souplesse demandée par notre groupe.`,
      closingEn: `Now that feels like a genuine win-win—nobody has to walk away empty-handed.`,
      closingFr: `Voilà un véritable compromis gagnant-gagnant : personne ne repart les mains vides.`,
    },
    {
      title: 'Animer une discussion de groupe inclusive',
      contextFr: `Donner la parole aux voix plus discrètes et synthétiser les apports.`,
      speakerA: 'Vous', speakerB: 'Ben', register: 'Courant',
      openingEn: `We’ve heard two strong views on ${spec.topicNounEn}—Ben, we haven’t heard your take yet, what’s your sense?`,
      openingFr: `Nous avons entendu deux avis marqués sur ${spec.topicNounFr} : Ben, nous n’avons pas encore eu ton regard, quel est ton ressenti ?`,
      replyEn: `Thanks for asking—I’ve been listening closely, and I actually think both sides share the same underlying concern.`,
      replyFr: `Merci de me demander : j’écoutais attentivement, et je crois au fond que les deux camps partagent la même inquiétude.`,
      followEn: `Bringing that hidden common ground to light immediately lowers the temperature in the room.`,
      followFr: `Mettre en lumière ce terrain d’entente caché fait aussitôt retomber la tension dans la salle.`,
      closingEn: `Brilliant moderation—everyone feels genuinely heard, not just talked over.`,
      closingFr: `Excellente animation : chacun se sent vraiment écouté, et non couvert par les autres.`,
    },
    {
      title: 'Conclure un échange avec clarté et élégance',
      contextFr: `Clore une discussion riche sur ${spec.topicNounFr} par une synthèse mémorable.`,
      speakerA: 'Vous', speakerB: roleTitle, register: 'Formel',
      openingEn: `To draw the threads together, our conversation on ${spec.topicNounEn} leaves us with three clear takeaways.`,
      openingFr: `Pour rassembler les fils de notre échange, notre discussion sur ${spec.topicNounFr} nous laisse trois enseignements clairs.`,
      replyEn: `That concise wrap-up captures the spirit of the whole evening remarkably well.`,
      replyFr: `Cette synthèse concise capture remarquablement bien l’esprit de toute la soirée.`,
      followEn: `Even where our views differed slightly, listening with curiosity sharpened everyone’s thinking.`,
      followFr: `Même là où nos avis divergeaient légèrement, écouter avec curiosité a affiné la réflexion de chacun.`,
      closingEn: `Thank you for such a stimulating exchange—I look forward to picking this up again soon.`,
      closingFr: `Merci pour cet échange si stimulant : j’ai hâte de poursuivre cette conversation prochainement.`,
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
        [sc.speakerA, `A phrase that captures this nuance well is “${primaryHead(vA[1])}”: ${vA[7]}`, `Une formule qui capte bien cette nuance est « ${vA[6]} » : ${vA[8]}`],
        [sc.speakerB, `Precisely—and it pairs naturally with “${primaryHead(vB[1])}”: ${vB[7]}`, `Précisément, et elle s’associe naturellement avec « ${vB[6]} » : ${vB[8]}`],
        [sc.speakerA, sc.followEn, sc.followFr],
        [sc.speakerB, `I often keep “${primaryHead(vC[1])}” in mind in these situations: ${vC[7]}`, `Je garde souvent « ${vC[6]} » à l’esprit dans ce genre de situation : ${vC[8]}`],
        [sc.speakerA, `Well observed—and keeping “${primaryHead(vD[1])}” in view sharpens the point even further.`, `Bien observé, et garder « ${vD[6]} » en perspective rend le propos encore plus net.`],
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

export function composeC1BatchModule(
  spec: BatchModuleSpec,
  catalogMeta: ThemeCatalogEntry
): FullModuleContent {
  const vocabTuples = buildVocab150(spec);
  const grammarSeeds = buildC1Grammar20(spec);
  const dialogueSeeds = buildC1Dialogues20(spec);

  return buildFullModule({
    meta: catalogMeta,
    objectives: spec.objectives,
    phoneticSpotlights: spec.phoneticSpotlights,
    vocabTuples,
    grammarSeeds,
    dialogueSeeds,
  });
}
