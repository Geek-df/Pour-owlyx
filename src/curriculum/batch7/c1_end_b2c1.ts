import { assembleVocab, mkSpec, type RawVocab } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';
import { DEBATE_FF, DEBATE_PACKS, DEBATE_SPOTS, DEBATE_UK_US } from '../batch6/c1_d6_debate';
import { DIPLO_FF, DIPLO_PACKS, DIPLO_SPOTS, DIPLO_UK_US } from '../batch6/c1_d7_diplomacy';
import { HUMOUR_FF, HUMOUR_PACKS, HUMOUR_SPOTS, HUMOUR_UK_US } from '../batch6/c1_d8_humour';
import { CULTADV_FF, CULTADV_PACKS, CULTADV_SPOTS, CULTADV_UK_US } from '../batch6/c1_d9_culture';

const D6 = 'Débats d’opinion & Argumentation';
const D7 = 'Registres, Diplomatie & Négociation';
const D8 = 'Humour, Idiomes & Conversation naturelle';
const D9 = 'Culture, Société & Récit avancé';

const ANGLE_DEBATE_CLOSE: RawVocab[] = [
  ['closing takeaway', 'n.', '/ˈkləʊ.zɪŋ ˈteɪk.ə.weɪ/', '/ˈkloʊ.zɪŋ ˈteɪk.ə.weɪ/', 'CLO-sing TAKE-a-way', 'idée forte de conclusion', 'A crisp closing takeaway stays in listeners’ minds long after the debate ends.', 'Une idée forte de conclusion reste en mémoire bien après la fin du débat.', 'Essentiel pour conclure avec impact.'],
  ['to bring the strands together', 'v. phr.', '/brɪŋ ðə strændz təˈɡeð.ə/', '/brɪŋ ðə strændz təˈɡeð.ɚ/', 'BRING the strands to-GE-ther', 'rassembler les fils d’un débat', 'Her final minute brought all the strands together without losing a single nuance.', 'Sa dernière minute a rassemblé tous les fils sans perdre une seule nuance.', 'Métaphore élégante de synthèse.'],
  ['parting thought', 'n.', '/ˈpɑː.tɪŋ θɔːt/', '/ˈpɑːr.tɪŋ θɔːt/', 'PAR-ting thought', 'réflexion finale à méditer', 'Allow me to leave you with one quiet parting thought before we adjourn.', 'Permettez-moi de vous laisser sur une brève réflexion finale avant de lever la séance.', 'Très naturel en clôture orale.'],
  ['last word on the matter', 'n. phr.', '/lɑːst wɜːd ɒn ðə ˈmæt.ə/', '/læst wɝːd ɑːn ðə ˈmæt.ɚ/', 'LAST word on the MA-tter', 'dernier mot sur un sujet', 'No single speaker ever holds the last word on a living civic question.', 'Aucun intervenant ne détient jamais le dernier mot sur une question civique vivante.', 'Humilité argumentative C1.'],
  ['to end on a constructive note', 'v. phr.', '/end ɒn ə kənˈstrʌk.tɪv nəʊt/', '/end ɑːn ə kənˈstrʌk.tɪv noʊt/', 'END on a con-STRUC-tive note', 'conclure sur une note constructive', 'Even after lively disagreement, we managed to end on a genuinely constructive note.', 'Même après un vif désaccord, nous avons su conclure sur une note constructive.', 'Clôture apaisée et persuasive.'],
];

const ANGLE_DIPLO_COOP: RawVocab[] = [
  ['shared footing', 'n. uncount.', '/ʃeəd ˈfʊt.ɪŋ/', '/ʃerd ˈfʊt.ɪŋ/', 'SHARED FOO-ting', 'base d’entente commune', 'Finding shared footing turns an awkward standoff into calm collaboration.', 'Trouver une base d’entente transforme un blocage gênant en coopération calme.', 'Diplomatie concrète C1.'],
  ['to turn friction into progress', 'v. phr.', '/tɜːn ˈfrɪk.ʃən ˈɪn.tuː ˈprəʊ.ɡres/', '/tɝːn ˈfrɪk.ʃən ˈɪn.tuː ˈprɑː.ɡres/', 'TURN FRIC-tion into PRO-gress', 'transformer une tension en avancée', 'Patient listening can turn initial friction into surprisingly steady progress.', 'L’écoute patiente transforme une friction initiale en progrès étonnamment régulier.', '« Progress » est indénombrable.'],
  ['practical step forward', 'n.', '/ˈpræk.tɪ.kəl step ˈfɔː.wəd/', '/ˈpræk.tɪ.kəl step ˈfɔːr.wɚd/', 'PRAC-ti-cal step FOR-ward', 'pas concret vers une solution', 'Agreeing on one small practical step forward rebuilds momentum immediately.', 'Convenir d’un petit pas concret relance aussitôt la dynamique.', 'Clé de négociation coopérative.'],
  ['goodwill gesture', 'n.', '/ˌɡʊdˈwɪl ˈdʒes.tʃə/', '/ˌɡʊdˈwɪl ˈdʒes.tʃɚ/', 'good-WILL GES-ture', 'geste de bonne volonté', 'Offering a modest goodwill gesture signalled that cooperation mattered most.', 'Faire un geste modeste de bonne volonté a montré que la coopération primait.', 'Prononciation : /ˈdʒes.tʃə(r)/.'],
  ['joint path ahead', 'n.', '/dʒɔɪnt pɑːθ əˈhed/', '/dʒɔɪnt pæθ əˈhed/', 'JOINT path a-HEAD', 'chemin commun pour la suite', 'By listening without blame, they mapped out a realistic joint path ahead.', 'En écoutant sans blâmer, ils ont tracé un chemin commun réaliste.', 'UK /pɑːθ/ vs US /pæθ/.'],
];

const ANGLE_HUMOUR_NATURAL: RawVocab[] = [
  ['light touch with idioms', 'n. phr.', '/laɪt tʌtʃ wɪð ˈɪd.i.əmz/', '', 'LIGHT touch with I-di-oms', 'usage sobre et naturel des idiomes', 'A light touch with idioms sounds effortless, whereas stuffing three into one sentence feels forced.', 'Un usage sobre des idiomes sonne naturel, alors qu’en entasser trois paraît forcé.', 'Règle d’or de l’aisance C1.'],
  ['natural flow', 'n. uncount.', '/ˈnætʃ.ər.əl fləʊ/', '/ˈnætʃ.ɚ.əl floʊ/', 'NA-tu-ral flow', 'fluidité spontanée de l’échange', 'Good listeners care more about natural flow than showing off rare expressions.', 'Les bons causeurs visent la fluidité naturelle plutôt que d’étaler des formules rares.', 'Authenticité conversationnelle.'],
  ['well-timed aside', 'n.', '/ˌwelˈtaɪmd əˈsaɪd/', '', 'WELL-timed a-SIDE', 'aparté drôle placé au bon moment', 'One well-timed aside drew warm laughter without derailing the story.', 'Un aparté bien placé a suscité un rire chaleureux sans casser le récit.', 'Sens du rythme oral.'],
  ['unforced warmth', 'n. uncount.', '/ʌnˈfɔːst wɔːmθ/', '/ʌnˈfɔːrst wɔːrmθ/', 'un-FORCED warmth', 'chaleur spontanée sans surjouer', 'Her unforced warmth makes even rapid group banter feel relaxed and inclusive.', 'Sa chaleur sans effort rend même les échanges rapides détendus et accueillants.', 'Charme naturel de l’anglais parlé.'],
  ['just the right register', 'n. phr.', '/dʒʌst ðə raɪt ˈredʒ.ɪ.stə/', '/dʒʌst ðə raɪt ˈredʒ.ɪ.stɚ/', 'JUST the right RE-gis-ter', 'exactement le registre qui convient', 'Choosing just the right register keeps informal speech lively without ever crossing a line.', 'Choisir le registre juste garde l’oral vivant sans jamais commettre d’impair.', 'Pragmatique quotidienne.'],
];

const ANGLE_CULT_SYNTH: RawVocab[] = [
  ['clear through-line', 'n.', '/klɪə ˈθruː.laɪn/', '/klɪr ˈθruː.laɪn/', 'CLEAR THROUGH-line', 'fil conducteur limpide d’un propos', 'A clear through-line helps listeners follow a rich cultural story effortlessly.', 'Un fil conducteur limpide aide l’auditoire à suivre sans effort un récit riche.', 'Expression très prisée en critique et narration.'],
  ['to boil down to', 'v. phr.', '/bɔɪl daʊn tuː/', '', 'BOIL down to', 'se résumer essentiellement à', 'Beneath all the colourful detail, the essay boils down to one timeless question.', 'Sous tous les détails vivants, l’essai se résume à une question intemporelle.', 'Verbe à particule idiomatique de synthèse.'],
  ['big picture', 'n.', '/ˌbɪɡ ˈpɪk.tʃə/', '/ˌbɪɡ ˈpɪk.tʃɚ/', 'BIG PIC-ture', 'vue d’ensemble éclairante', 'Stepping back for the big picture reveals links that close-up details hide.', 'Prendre du recul pour la vue d’ensemble révèle des liens cachés de près.', 'Incontournable à l’oral et à l’écrit.'],
  ['concise recap', 'n.', '/kənˈsaɪs ˈriː.kæp/', '', 'con-CISE RE-cap', 'récapitulatif clair et bref', 'Her concise recap let latecomers join the book-club chat straight away.', 'Son récapitulatif concis a permis aux retardataires de rejoindre aussitôt la discussion.', 'Fluide en animation de groupe.'],
  ['crisp synthesis', 'n.', '/krɪsp ˈsɪn.θə.sɪs/', '', 'CRISP SYN-the-sis', 'synthèse nette d’une idée complexe', 'Delivering a crisp synthesis shows complete command of a complex cultural theme.', 'Offrir une synthèse nette prouve une maîtrise complète d’un thème culturel riche.', 'Compétence clé de fin B2–C1.'],
];

const D6_BASES = [
  { fr: 'Construire une argumentation équilibrée', en: 'Building a Balanced Argument', place: ['at a public forum', 'lors d’un forum public'] as [string, string], role: ['debate moderator', 'modérateur de débat'] as [string, string], topic: ['building a balanced argument', 'la construction d’une argumentation équilibrée'] as [string, string], pack: DEBATE_PACKS.balanced_arg, alt: DEBATE_PACKS.nuance, subs: ['Structurer thèse et nuances', 'Peser priorités concurrentes', 'Défendre une position mesurée'] as [string, string, string] },
  { fr: 'Réfuter un argument avec courtoisie', en: 'Countering an Argument Politely', place: ['in a lively panel', 'lors d’une table ronde animée'] as [string, string], role: ['panellist', 'intervenant'] as [string, string], topic: ['countering an argument politely', 'la réfutation courtoise d’un argument'] as [string, string], pack: DEBATE_PACKS.rebuttal, alt: DEBATE_PACKS.balanced_arg, subs: ['Objecter avec tact et calme', 'Cerner une supposition fragile', 'Préserver le respect mutuel'] as [string, string, string] },
  { fr: 'Nuancer une généralisation hâtive', en: 'Qualifying a Hasty Generalisation', place: ['at a civic workshop', 'dans un atelier citoyen'] as [string, string], role: ['facilitator', 'animateur'] as [string, string], topic: ['qualifying hasty generalisations', 'la nuance face aux généralisations hâtives'] as [string, string], pack: DEBATE_PACKS.nuance, alt: DEBATE_PACKS.polls_testimony, subs: ['Éviter les raccourcis abusifs', 'Nommer les exceptions notables', 'Explorer les zones nuancées'] as [string, string, string] },
  { fr: 'Débattre de l’avenir du travail et du temps libre', en: 'Debating the Future of Work and Leisure', place: ['at a community roundtable', 'lors d’une table ronde locale'] as [string, string], role: ['panel host', 'animateur de débat'] as [string, string], topic: ['the future of work and leisure', 'l’avenir du travail et du temps libre'] as [string, string], pack: DEBATE_PACKS.future_work, alt: DEBATE_PACKS.balanced_arg, subs: ['Équilibre travail et temps choisi', 'Rythmes professionnels contemporains', 'Valeur du repos et du lien social'] as [string, string, string] },
  { fr: 'Analyser le rôle des médias et de l’information', en: 'Analysing Media and Everyday News', place: ['in a media-literacy café', 'dans un café-débat sur la presse'] as [string, string], role: ['journalist', 'journaliste'] as [string, string], topic: ['media and everyday news', 'le rôle des médias et de l’information'] as [string, string], pack: DEBATE_PACKS.media_news, alt: DEBATE_PACKS.polls_testimony, subs: ['Recouper sources et angles', 'Distinguer fait et commentaire', 'Lire l’actualité avec recul'] as [string, string, string] },
  { fr: 'Discuter des choix de consommation responsable', en: 'Discussing Ethical Consumer Choices', place: ['at a neighbourhood market talk', 'lors d’un échange associatif'] as [string, string], role: ['consumer advocate', 'intervenant associatif'] as [string, string], topic: ['ethical consumer choices', 'la consommation responsable'] as [string, string], pack: DEBATE_PACKS.ethical_consume, alt: DEBATE_PACKS.urban_mobility, subs: ['Durabilité et choix du quotidien', 'Qualité, réparation et sobriété', 'Arbitrer budget et convictions'] as [string, string, string] },
  { fr: 'Débattre de l’urbanisme et de la mobilité douce', en: 'Debating Urban Design and Soft Mobility', place: ['at a town-hall consultation', 'lors d’une concertation urbaine'] as [string, string], role: ['urban planner', 'urbaniste'] as [string, string], topic: ['urban design and soft mobility', 'l’urbanisme et la mobilité douce'] as [string, string], pack: DEBATE_PACKS.urban_mobility, alt: DEBATE_PACKS.ethical_consume, subs: ['Rues apaisées et déplacements doux', 'Espaces verts et qualité de vie', 'Concilier besoins de tous les usagers'] as [string, string, string] },
  { fr: 'Questionner les traditions face à la modernité', en: 'Questioning Tradition vs Modernity', place: ['in a cultural ideas salon', 'dans un salon d’idées'] as [string, string], role: ['essayist', 'essayiste'] as [string, string], topic: ['tradition versus modernity', 'les traditions face à la modernité'] as [string, string], pack: DEBATE_PACKS.tradition_mod, alt: DEBATE_PACKS.nuance, subs: ['Ce que transmettent les coutumes', 'Accueillir le changement avec discernement', 'Éviter nostalgie aveugle et rupture sèche'] as [string, string, string] },
  { fr: 'Évaluer la fiabilité d’un témoignage ou d’un sondage', en: 'Weighing Testimony and Public Polls', place: ['in a seminar room', 'dans une salle de séminaire'] as [string, string], role: ['researcher', 'chercheur'] as [string, string], topic: ['weighing testimony and public polls', 'la fiabilité des témoignages et sondages'] as [string, string], pack: DEBATE_PACKS.polls_testimony, alt: DEBATE_PACKS.media_news, subs: ['Lire un sondage sans biais', 'Contextualiser un témoignage individuel', 'Vérifier méthode et échantillon'] as [string, string, string] },
  { fr: 'Discuter de l’impact des réseaux sociaux sur le débat civique', en: 'Discussing How Social Media Shapes Public Debate', place: ['at a civic conference', 'lors d’une conférence civique'] as [string, string], role: ['civic commentator', 'observateur civique'] as [string, string], topic: ['how social media shapes public debate', 'l’impact des échanges en ligne sur le débat civique'] as [string, string], pack: DEBATE_PACKS.civic_social, alt: DEBATE_PACKS.rebuttal, subs: ['Qualité de l’écoute dans le débat public', 'Éviter polarisation et réactions hâtives', 'Cultiver des échanges constructifs'] as [string, string, string] },
];

const D7_BASES = [
  { fr: 'Passer du registre familier au registre soutenu', en: 'Shifting from Casual to Formal Register', place: ['at an international reception', 'lors d’une réception internationale'] as [string, string], role: ['host', 'hôte'] as [string, string], topic: ['shifting from casual to formal register', 'le passage du registre familier au registre soutenu'] as [string, string], pack: DIPLO_PACKS.register_shift, alt: DIPLO_PACKS.formal_speak, subs: ['Ajuster vocabulaire et tournures', 'Adapter son ton à l’interlocuteur', 'Garder naturel même en registre soutenu'] as [string, string, string] },
  { fr: 'Formuler une critique constructive sans froisser', en: 'Giving Constructive Criticism Tactfully', place: ['in a quiet review meeting', 'lors d’un entretien de bilan'] as [string, string], role: ['team colleague', 'collègue'] as [string, string], topic: ['giving constructive criticism tactfully', 'la critique constructive sans froisser'] as [string, string], pack: DIPLO_PACKS.constructive_crit, alt: DIPLO_PACKS.sensitive_talk, subs: ['Valoriser avant d’ajuster', 'Rester factuel et précis', 'Ouvrir sur des pistes concrètes'] as [string, string, string] },
  { fr: 'Refuser une demande avec tact et fermeté', en: 'Turning Down Requests with Grace', place: ['in a busy office', 'lors d’un échange professionnel'] as [string, string], role: ['coordinator', 'coordinateur'] as [string, string], topic: ['turning down requests with grace', 'le refus courtois et ferme'] as [string, string], pack: DIPLO_PACKS.graceful_refusal, alt: DIPLO_PACKS.renegotiate, subs: ['Dire non sans culpabiliser ni brusquer', 'Expliquer ses limites clairement', 'Proposer une alternative réaliste'] as [string, string, string] },
  { fr: 'Négocier un compromis gagnant-gagnant', en: 'Negotiating a Win-Win Compromise', place: ['in a negotiation room', 'en salle de négociation'] as [string, string], role: ['partner', 'partenaire'] as [string, string], topic: ['negotiating a win-win compromise', 'la négociation d’un compromis gagnant-gagnant'] as [string, string], pack: DIPLO_PACKS.win_win, alt: DIPLO_PACKS.renegotiate, subs: ['Clarifier les intérêts communs', 'Dosage des concessions mutuelles', 'Sceller un accord équilibré'] as [string, string, string] },
  { fr: 'Désamorcer une tension lors d’une discussion', en: 'De-escalating Tension in Conversation', place: ['in a meeting room', 'dans une salle de réunion'] as [string, string], role: ['mediator', 'médiateur'] as [string, string], topic: ['de-escalating tension in conversation', 'la désescalade d’une tension'] as [string, string], pack: DIPLO_PACKS.deescalate, alt: DIPLO_PACKS.apology_amends, subs: ['Baisser la pression par la voix et le ton', 'Reformuler sans juger', 'Recentrer sur le but partagé'] as [string, string, string] },
  { fr: 'Prendre la parole dans un contexte formel', en: 'Speaking Up in Formal Settings', place: ['at a formal committee', 'lors d’une assemblée formelle'] as [string, string], role: ['chairperson', 'président de séance'] as [string, string], topic: ['speaking up in formal settings', 'la prise de parole en contexte formel'] as [string, string], pack: DIPLO_PACKS.formal_speak, alt: DIPLO_PACKS.register_shift, subs: ['Demander la parole avec élégance', 'Structurer une intervention brève', 'Conclure avec assurance posée'] as [string, string, string] },
  { fr: 'Présenter des excuses sincères et réparer une erreur', en: 'Making Sincere Apologies and Amends', place: ['during a candid catch-up', 'lors d’un échange de mise au point'] as [string, string], role: ['colleague', 'interlocuteur'] as [string, string], topic: ['making sincere apologies and amends', 'les excuses sincères et la réparation'] as [string, string], pack: DIPLO_PACKS.apology_amends, alt: DIPLO_PACKS.deescalate, subs: ['Assumer sa part sans esquive', 'Proposer une réparation concrète', 'Restaurer durablement la confiance'] as [string, string, string] },
  { fr: 'Rédiger une réclamation solide et courtoise', en: 'Writing a Firm, Courteous Complaint', place: ['at a customer relations desk', 'auprès d’un service client exigeant'] as [string, string], role: ['service manager', 'responsable relation client'] as [string, string], topic: ['writing a firm, courteous complaint', 'la réclamation ferme et courtoise'] as [string, string], pack: DIPLO_PACKS.complaint, alt: DIPLO_PACKS.graceful_refusal, subs: ['Exposer les faits avec précision', 'Formuler une attente claire', 'Maintenir fermeté et courtoisie'] as [string, string, string] },
  { fr: 'Demander un délai ou renégocier un engagement', en: 'Requesting an Extension or Renegotiating Terms', place: ['during a project check-in', 'lors d’un point d’avancement'] as [string, string], role: ['project lead', 'responsable de projet'] as [string, string], topic: ['renegotiating deadlines and terms', 'la demande de délai et la renégociation'] as [string, string], pack: DIPLO_PACKS.renegotiate, alt: DIPLO_PACKS.win_win, subs: ['Alerter tôt et avec transparence', 'Proposer un nouveau calendrier réaliste', 'Protéger la qualité et la confiance'] as [string, string, string] },
  { fr: 'Mener un entretien délicat avec tact et équité', en: 'Holding a Sensitive Conversation Fairly', place: ['in a private office', 'en entretien privé'] as [string, string], role: ['advisor', 'conseiller'] as [string, string], topic: ['holding a sensitive conversation fairly', 'la conduite d’un entretien délicat'] as [string, string], pack: DIPLO_PACKS.sensitive_talk, alt: DIPLO_PACKS.constructive_crit, subs: ['Installer un cadre serein et confidentiel', 'Écouter sans couper la parole', 'Clore sur des repères clairs'] as [string, string, string] },
];

const D8_BASES = [
  { fr: 'Comprendre l’humour britannique et l’autodérision', en: 'British Humour and Self-Deprecation', place: ['in a cosy London pub', 'dans un pub convivial de Londres'] as [string, string], role: ['British friend', 'ami britannique'] as [string, string], topic: ['British humour and self-deprecation', 'l’humour britannique et l’autodérision'] as [string, string], pack: HUMOUR_PACKS.british_wit, alt: HUMOUR_PACKS.american_wit, subs: ['Décoder l’ironie feutrée et l’autodérision', 'Répondre avec légèreté', 'Saisir les clins d’œil culturels'] as [string, string, string] },
  { fr: 'Saisir l’ironie douce et les clins d’œil américains', en: 'Gentle Irony and American Wit', place: ['at a lively Brooklyn café', 'dans un café animé de Brooklyn'] as [string, string], role: ['American friend', 'ami américain'] as [string, string], topic: ['gentle irony and American wit', 'l’ironie douce et l’humour américain'] as [string, string], pack: HUMOUR_PACKS.american_wit, alt: HUMOUR_PACKS.british_wit, subs: ['Humour d’observation et répartie vive', 'Nuances d’intonation américaines', 'Partager une plaisanterie naturellement'] as [string, string, string] },
  { fr: 'Utiliser les verbes à particule de la vie courante', en: 'Everyday Phrasal Verbs in Action', place: ['at a weekend brunch', 'lors d’un brunch entre amis'] as [string, string], role: ['chatty friend', 'ami anglophone'] as [string, string], topic: ['everyday phrasal verbs', 'les verbes à particule du quotidien'] as [string, string], pack: HUMOUR_PACKS.phrasal_daily, alt: HUMOUR_PACKS.idioms_daily, subs: ['Remplacer les verbes lourds à l’oral', 'Sens propre et sens figuré', 'Employer les particules sans hésiter'] as [string, string, string] },
  { fr: 'Maîtriser les expressions idiomatiques du quotidien', en: 'Essential Everyday Idioms', place: ['over afternoon tea', 'autour d’un thé entre amis'] as [string, string], role: ['local host', 'hôte anglophone'] as [string, string], topic: ['essential everyday idioms', 'les expressions idiomatiques du quotidien'] as [string, string], pack: HUMOUR_PACKS.idioms_daily, alt: HUMOUR_PACKS.phrasal_daily, subs: ['Images vivantes de l’anglais courant', 'Savoir quand un idiome sonne juste', 'Éviter les traductions littérales'] as [string, string, string] },
  { fr: 'Rebondir spontanément dans une conversation rapide', en: 'Reacting Spontaneously in Fast Chat', place: ['at a busy evening gathering', 'lors d’une soirée animée'] as [string, string], role: ['friend', 'ami'] as [string, string], topic: ['reacting spontaneously in fast chat', 'la réactivité dans une conversation rapide'] as [string, string], pack: HUMOUR_PACKS.fast_chat, alt: HUMOUR_PACKS.dinner_flow, subs: ['Réactions naturelles et relances', 'Suivre le rythme sans perdre le fil', 'Prendre sa place dans un groupe'] as [string, string, string] },
  { fr: 'Raconter une anecdote drôle avec un bon rythme', en: 'Telling a Funny Story with Good Timing', place: ['around a café table', 'autour d’une table de café'] as [string, string], role: ['storyteller friend', 'ami conteur'] as [string, string], topic: ['telling a funny story with good timing', 'l’art de raconter une anecdote drôle'] as [string, string], pack: HUMOUR_PACKS.funny_timing, alt: HUMOUR_PACKS.wordplay, subs: ['Poser le décor en deux phrases', 'Créer la montée et la pause', 'Réussir la chute avec naturel'] as [string, string, string] },
  { fr: 'Décoder l’anglais familier des séries et podcasts', en: 'Informal English in Series and Podcasts', place: ['during a film-club chat', 'lors d’un échange de cinéphiles'] as [string, string], role: ['podcast fan', 'amateur de séries'] as [string, string], topic: ['informal English in series and podcasts', 'l’anglais familier des séries et podcasts'] as [string, string], pack: HUMOUR_PACKS.series_podcasts, alt: HUMOUR_PACKS.fast_chat, subs: ['Contractions et débit rapide', 'Expressions courantes des dialogues', 'Comprendre sans tout copier maladroitement'] as [string, string, string] },
  { fr: 'Éviter les calques du français dans le discours spontané', en: 'Avoiding French Calques in Spontaneous Speech', place: ['at a bilingual exchange evening', 'lors d’un échange bilingue'] as [string, string], role: ['language partner', 'partenaire linguistique'] as [string, string], topic: ['avoiding French calques in speech', 'l’élimination des calques du français'] as [string, string], pack: HUMOUR_PACKS.no_calques, alt: HUMOUR_PACKS.idioms_daily, subs: ['Repérer les faux amis du quotidien', 'Penser directement en tournures anglaises', 'Alléger spontanément sa syntaxe'] as [string, string, string] },
  { fr: 'Maîtriser les jeux de mots et traits d’esprit courants', en: 'Everyday Wordplay and Quick Wit', place: ['at a bookshop quiz night', 'lors d’une soirée quiz en librairie'] as [string, string], role: ['quiz host', 'animateur de quiz'] as [string, string], topic: ['everyday wordplay and quick wit', 'les jeux de mots et traits d’esprit'] as [string, string], pack: HUMOUR_PACKS.wordplay, alt: HUMOUR_PACKS.funny_timing, subs: ['Doubles sens et homophones', 'Sourire aux calembours britanniques', 'Glisser un trait d’esprit léger'] as [string, string, string] },
  { fr: 'Improviser des transitions fluides dans un dîner entre amis', en: 'Natural Transitions at a Dinner Party', place: ['at a warm dinner party', 'lors d’un dîner chaleureux entre amis'] as [string, string], role: ['dinner host', 'hôte du dîner'] as [string, string], topic: ['natural transitions at a dinner party', 'les transitions fluides en dîner entre amis'] as [string, string], pack: HUMOUR_PACKS.dinner_flow, alt: HUMOUR_PACKS.fast_chat, subs: ['Relancer la table avec aisance', 'Changer de sujet en douceur', 'Mettre chaque invité à l’aise'] as [string, string, string] },
];

const D9_BASES = [
  { fr: 'Analyser un documentaire ou un reportage', en: 'Discussing Documentaries and Features', place: ['after a documentary screening', 'après la projection d’un documentaire'] as [string, string], role: ['film enthusiast', 'cinéphile'] as [string, string], topic: ['documentaries and feature reports', 'l’analyse d’un documentaire ou reportage'] as [string, string], pack: CULTADV_PACKS.docs_features, alt: CULTADV_PACKS.press_podcasts, subs: ['Angle narratif et témoignages', 'Commenter rythme et montage', 'Dégager la portée d’une enquête'] as [string, string, string] },
  { fr: 'Parler d’histoire culturelle et de patrimoine', en: 'Cultural Heritage and Living History', place: ['at a historic museum', 'dans un musée d’histoire'] as [string, string], role: ['museum guide', 'guide culturel'] as [string, string], topic: ['cultural heritage and living history', 'l’histoire culturelle et le patrimoine'] as [string, string], pack: CULTADV_PACKS.heritage, alt: CULTADV_PACKS.travel_writing, subs: ['Préserver et transmettre un lieu', 'Récits d’époque et architecture', 'Relier passé et regard présent'] as [string, string, string] },
  { fr: 'Discuter de psychologie du quotidien et de bien-être', en: 'Everyday Psychology and Well-Being', place: ['in a book-club circle', 'dans un club de lecture'] as [string, string], role: ['reader', 'lecteur attentif'] as [string, string], topic: ['everyday psychology and well-being', 'la psychologie du quotidien et le bien-être'] as [string, string], pack: CULTADV_PACKS.psychology, alt: CULTADV_PACKS.pace_time, subs: ['Habitudes, attention et équilibre', 'Parler de ses émotions avec justesse', 'Sérénité et relations apaisées'] as [string, string, string] },
  { fr: 'Explorer la gastronomie, le terroir et l’art de la table', en: 'Gastronomy, Local Produce and Dining', place: ['at a regional food festival', 'lors d’un festival gastronomique'] as [string, string], role: ['food lover', 'amateur de gastronomie'] as [string, string], topic: ['gastronomy and local produce', 'la gastronomie et le terroir'] as [string, string], pack: CULTADV_PACKS.gastronomy, alt: CULTADV_PACKS.craft_makers, subs: ['Saveurs, textures et produits locaux', 'Savoir-faire culinaires régionaux', 'Convivialité autour de la table'] as [string, string, string] },
  { fr: 'Décrire des paysages et récits de voyage littéraires', en: 'Travel Writing and Vivid Landscapes', place: ['in a travel bookshop', 'dans une librairie de voyage'] as [string, string], role: ['travel writer', 'écrivain voyageur'] as [string, string], topic: ['travel writing and vivid landscapes', 'les paysages et récits de voyage'] as [string, string], pack: CULTADV_PACKS.travel_writing, alt: CULTADV_PACKS.heritage, subs: ['Lumière, relief et atmosphères', 'Raconter une rencontre marquante', 'Évoquer un lieu sans clichés'] as [string, string, string] },
  { fr: 'Évoquer les relations intergénérationnelles', en: 'Intergenerational Relationships', place: ['at a community café', 'dans un café intergénérationnel'] as [string, string], role: ['community host', 'animateur associatif'] as [string, string], topic: ['intergenerational relationships', 'les relations intergénérationnelles'] as [string, string], pack: CULTADV_PACKS.intergen, alt: CULTADV_PACKS.psychology, subs: ['Dialogues entre générations', 'Transmission d’histoires familiales', 'Comprendre les repères de chacun'] as [string, string, string] },
  { fr: 'Discuter du sport, de l’effort et de l’esprit d’équipe', en: 'Sportsmanship, Effort and Teamwork', place: ['at a local sports club', 'dans un club sportif'] as [string, string], role: ['coach', 'entraîneur'] as [string, string], topic: ['sportsmanship, effort and teamwork', 'le sport, l’effort et l’esprit d’équipe'] as [string, string], pack: CULTADV_PACKS.sport_effort, alt: CULTADV_PACKS.pace_time, subs: ['Persévérance et fair-play', 'Esprit collectif et dépassement', 'Apprendre d’une défaite avec grâce'] as [string, string, string] },
  { fr: 'Réfléchir au rythme de vie et au temps choisi', en: 'Reflections on Pace of Life and Time', place: ['on a quiet riverside walk', 'lors d’une promenade au bord de l’eau'] as [string, string], role: ['thoughtful friend', 'ami réfléchi'] as [string, string], topic: ['pace of life and mindful time', 'le rythme de vie et le temps choisi'] as [string, string], pack: CULTADV_PACKS.pace_time, alt: CULTADV_PACKS.psychology, subs: ['Ralentir dans un quotidien pressé', 'Rituels simples et présence', 'Choisir où consacrer son énergie'] as [string, string, string] },
  { fr: 'Parler de créativité, d’artisanat et de savoir-faire', en: 'Creativity, Craftsmanship and Makers', place: ['in a local craft studio', 'dans un atelier d’artisanat'] as [string, string], role: ['artisan', 'artisan'] as [string, string], topic: ['creativity and craftsmanship', 'la créativité et l’artisanat'] as [string, string], pack: CULTADV_PACKS.craft_makers, alt: CULTADV_PACKS.gastronomy, subs: ['Geste juste et matières durables', 'Patience et exigence créative', 'Transmission des métiers d’art'] as [string, string, string] },
  { fr: 'Échanger autour de la presse internationale et des podcasts', en: 'Talking About International Press and Podcasts', place: ['at a library reading room', 'dans une salle de lecture'] as [string, string], role: ['avid listener', 'lecteur curieux'] as [string, string], topic: ['international press and podcasts', 'la presse internationale et les podcasts'] as [string, string], pack: CULTADV_PACKS.press_podcasts, alt: CULTADV_PACKS.docs_features, subs: ['Comparer regards et reportages', 'Recommander une émission enrichissante', 'Résumer un sujet d’actualité avec clarté'] as [string, string, string] },
];

type SlotDef = [id: number, domainIdx: 0 | 1 | 2 | 3, baseIdx: number, angleMode: 0 | 1];

// Exact 70 remaining B2-C1 slots (531-600) aligned 1:1 with CATALOG_800
const SLOTS_531_600: SlotDef[] = [
  [531, 2, 2, 0], [532, 3, 2, 0], [533, 1, 3, 0], [534, 2, 3, 0], [535, 3, 3, 0],
  [536, 0, 3, 0], [537, 2, 4, 0], [538, 3, 4, 0], [539, 0, 4, 0], [540, 1, 4, 0],
  [541, 3, 5, 0], [542, 0, 5, 0], [543, 1, 5, 0], [544, 2, 5, 0], [545, 0, 6, 0],
  [546, 1, 6, 0], [547, 2, 6, 0], [548, 3, 6, 0], [549, 1, 7, 0], [550, 2, 7, 0],
  [551, 3, 7, 0], [552, 0, 7, 0], [553, 2, 8, 0], [554, 3, 8, 0], [555, 0, 8, 0],
  [556, 1, 8, 0], [557, 3, 9, 0], [558, 0, 9, 0], [559, 1, 9, 0], [560, 2, 9, 0],
  [561, 0, 0, 1], [562, 1, 0, 1], [563, 2, 0, 1], [564, 3, 0, 1], [565, 1, 1, 1],
  [566, 2, 1, 1], [567, 3, 1, 1], [568, 0, 1, 1], [569, 2, 2, 1], [570, 3, 2, 1],
  [571, 0, 2, 1], [572, 1, 2, 1], [573, 3, 3, 1], [574, 0, 3, 1], [575, 1, 3, 1],
  [576, 2, 3, 1], [577, 0, 4, 1], [578, 1, 4, 1], [579, 2, 4, 1], [580, 3, 4, 1],
  [581, 1, 5, 1], [582, 2, 5, 1], [583, 3, 5, 1], [584, 0, 5, 1], [585, 2, 6, 1],
  [586, 3, 6, 1], [587, 0, 6, 1], [588, 1, 6, 1], [589, 3, 7, 1], [590, 0, 7, 1],
  [591, 1, 7, 1], [592, 2, 7, 1], [593, 0, 8, 1], [594, 1, 8, 1], [595, 2, 8, 1],
  [596, 3, 8, 1], [597, 1, 9, 1], [598, 2, 9, 1], [599, 3, 9, 1], [600, 0, 9, 1],
];

const DOMAIN_META = [
  {
    name: D6,
    bases: D6_BASES,
    spots: DEBATE_SPOTS,
    ukUs: DEBATE_UK_US,
    ff: DEBATE_FF,
    angles: [
      { fr: 'illustrer une thèse par des faits du quotidien', en: 'Supporting a Point with Everyday Evidence', detailFr: 'l’ancrage concret d’une argumentation dans des faits observables', action: ['support a point with concrete everyday evidence', 'illustrer une thèse par des faits du quotidien'] as [string, string], pack: DEBATE_PACKS.angle_evidence, subs: ['Choisir un exemple parlant', 'Relier fait concret et principe', 'Éviter les affirmations vagues'] as [string, string, string] },
      { fr: 'conclure un débat avec impact et élégance', en: 'Closing a Debate with Impact', detailFr: 'la synthèse finale sobre, claire et mémorable', action: ['close a debate with impact and elegance', 'conclure un débat avec impact et élégance'] as [string, string], pack: ANGLE_DEBATE_CLOSE, subs: ['Rassembler les fils de la discussion', 'Formuler l’idée clé à retenir', 'Clore sur une note constructive'] as [string, string, string] },
    ],
    pools: [DEBATE_PACKS.angle_concession, DEBATE_PACKS.angle_pros_cons, DEBATE_PACKS.angle_common_ground, DEBATE_PACKS.angle_evidence, ANGLE_DEBATE_CLOSE],
  },
  {
    name: D7,
    bases: D7_BASES,
    spots: DIPLO_SPOTS,
    ukUs: DIPLO_UK_US,
    ff: DIPLO_FF,
    angles: [
      { fr: 'poser des limites claires sans agressivité', en: 'Setting Clear Boundaries Calmly', detailFr: 'la fermeté sereine alliée au respect de la relation', action: ['set clear boundaries calmly without hostility', 'poser des limites claires sans agressivité'] as [string, string], pack: DIPLO_PACKS.angle_boundaries, subs: ['Exprimer un cadre net avec calme', 'Préserver le respect mutuel', 'Éviter justification excessive ou dureté'] as [string, string, string] },
      { fr: 'transformer un désaccord en coopération', en: 'Turning Disagreement into Cooperation', detailFr: 'le passage d’une friction initiale à un accord concret', action: ['turn disagreement into constructive cooperation', 'transformer un désaccord en coopération'] as [string, string], pack: ANGLE_DIPLO_COOP, subs: ['Trouver une base d’entente', 'Faire un geste de bonne volonté', 'Tracer un premier pas commun'] as [string, string, string] },
    ],
    pools: [DIPLO_PACKS.angle_hedging, DIPLO_PACKS.angle_subtext, DIPLO_PACKS.angle_adapt, DIPLO_PACKS.angle_boundaries, ANGLE_DIPLO_COOP],
  },
  {
    name: D8,
    bases: D8_BASES,
    spots: HUMOUR_SPOTS,
    ukUs: HUMOUR_UK_US,
    ff: HUMOUR_FF,
    angles: [
      { fr: 'doser le familier sans commettre d’impair', en: 'Using Informal Speech Appropriately', detailFr: 'la justesse de registre entre convivialité et respect', action: ['use informal speech appropriately', 'doser le familier sans commettre d’impair'] as [string, string], pack: HUMOUR_PACKS.angle_informal_tact, subs: ['Repérer le registre adapté', 'Rester naturel sans familiarité déplacée', 'Saisir les nuances d’intonation'] as [string, string, string] },
      { fr: 'enrichir son expression sans surjouer', en: 'Sounding Natural Without Overdoing Idioms', detailFr: 'la fluidité authentique qui évite l’accumulation artificielle', action: ['sound natural without overdoing idioms', 'enrichir son expression sans surjouer'] as [string, string], pack: ANGLE_HUMOUR_NATURAL, subs: ['Dosage sobre des expressions imagées', 'Fluidité et spontanéité orale', 'Chaleur et rythme sans artifice'] as [string, string, string] },
    ],
    pools: [HUMOUR_PACKS.angle_intonation, HUMOUR_PACKS.angle_uk_us_chat, HUMOUR_PACKS.angle_reactions, HUMOUR_PACKS.angle_informal_tact, ANGLE_HUMOUR_NATURAL],
  },
  {
    name: D9,
    bases: D9_BASES,
    spots: CULTADV_SPOTS,
    ukUs: CULTADV_UK_US,
    ff: CULTADV_FF,
    angles: [
      { fr: 'animer un échange de groupe vivant', en: 'Leading a Lively Group Discussion', detailFr: 'la relance bienveillante et l’équilibre de la parole en groupe', action: ['lead a lively, inclusive group discussion', 'animer un échange de groupe vivant'] as [string, string], pack: CULTADV_PACKS.angle_group_lead, subs: ['Inviter chaque voix à s’exprimer', 'Relancer avec des questions ouvertes', 'Maintenir rythme et écoute'] as [string, string, string] },
      { fr: 'synthétiser une idée complexe avec clarté', en: 'Summarising Complex Ideas Clearly', detailFr: 'la capacité à dégager l’essentiel sans appauvrir la nuance', action: ['summarise complex ideas with clarity', 'synthétiser une idée complexe avec clarté'] as [string, string], pack: ANGLE_CULT_SYNTH, subs: ['Dégager le fil conducteur', 'Prendre de la hauteur avec clarté', 'Offrir une synthèse concise'] as [string, string, string] },
    ],
    pools: [CULTADV_PACKS.angle_precision, CULTADV_PACKS.angle_reflection, CULTADV_PACKS.angle_crosscult, CULTADV_PACKS.angle_group_lead, ANGLE_CULT_SYNTH],
  },
];

export const BATCH7_C1_END_B2C1: BatchModuleSpec[] = SLOTS_531_600.map(([id, dIdx, bIdx, aIdx]) => {
  const dom = DOMAIN_META[dIdx];
  const b = dom.bases[bIdx];
  const a = dom.angles[aIdx];
  const seen = new Set<RawVocab[]>();
  const unique6: RawVocab[][] = [];
  for (const p of [b.pack, a.pack, b.alt, ...dom.pools]) {
    if (!seen.has(p)) {
      seen.add(p);
      unique6.push(p);
      if (unique6.length === 6) break;
    }
  }
  return mkSpec({
    id,
    domain: dom.name,
    titleFr: `${b.fr} : ${a.fr}`,
    titleEn: `${b.en}: ${a.en}`,
    summaryFr: `Maîtriser le niveau C1 autour de « ${b.fr.toLowerCase()} » en cultivant ${a.detailFr}.`,
    subThemes: [...b.subs, ...a.subs],
    place: b.place,
    role: b.role,
    action: a.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 mots et tournures C1 (API RP/US) pour ${a.action[1]} autour de ${b.topic[1]}.`,
      `Déployer inversions, clivées, nuances de registre et connecteurs soutenus avec fluidité.`,
      `Mener 20 dialogues bilingues réalistes ${b.place[1]} dans un anglais précis et naturel.`,
      `Valider chaque acquis par 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: dom.spots,
    ukUs: dom.ukUs,
    ff: dom.ff,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
