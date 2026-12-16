import type { CefrBand, CefrLevel, ThemeCatalogEntry } from './types';
import { BATCH3_SPEC_MAP } from './batch3/specs';
import { BATCH4_SPEC_MAP } from './batch4/specs';
import { BATCH5_SPEC_MAP } from './batch5/specs';
import { BATCH6_SPEC_MAP } from './batch6/specs';
import { BATCH7_SPEC_MAP } from './batch7/specs';

interface ThemeSeed {
  domain: string;
  titleFr: string;
  titleEn: string;
  summaryFr: string;
  subThemes?: [string, string, string, string, string, string];
}

// 100% General English — ZERO cybersecurity, networks, SOC, IT or programming jargon.
// Strictly partitioned:
// 001–150: A1–A2 (150 unique themes)
// 151–400: B1–B2 (250 unique themes)
// 401–600: B2–C1 (200 unique themes)
// 601–800: C1–C2 (200 unique themes)

const CURATED_IDS = new Set([
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10,
  ...Array.from(BATCH3_SPEC_MAP.keys()),
  ...Array.from(BATCH4_SPEC_MAP.keys()),
  ...Array.from(BATCH5_SPEC_MAP.keys()),
  ...Array.from(BATCH6_SPEC_MAP.keys()),
  ...Array.from(BATCH7_SPEC_MAP.keys()),
]);

const CURATED_OVERRIDES: Record<
  number,
  { summaryFr: string; subThemes: [string, string, string, string, string, string] }
> = {
  6: {
    summaryFr:
      'Demander et comprendre un itinéraire à pied ou en transports, identifier les repères urbains, estimer une distance et se repérer sereinement en ville.',
    subThemes: [
      'Lieux, rues, places et repères urbains essentiels',
      'Indiquer une direction : gauche, droite, tout droit et carrefours',
      'Distances, temps de marche et localisation précise',
      'Transports en commun urbains : bus, métro, tram et arrêts',
      'Demander son chemin poliment et faire répéter sans stress',
      'Petits imprévus en ville : déviations, plan et se retrouver',
    ],
  },
  7: {
    summaryFr:
      'Décrire la météo et les températures au quotidien, comprendre un bulletin simple, adapter ses vêtements et engager naturellement la conversation autour du temps.',
    subThemes: [
      'Temps qu’il fait : soleil, nuages, pluie, vent et neige',
      'Températures, chaleur, fraîcheur et ressentis quotidiens',
      'Les quatre saisons et les changements de temps rapides',
      'S’habiller et adapter ses sorties selon la météo',
      'Prévisions météo, parapluie et petits imprévus climatiques',
      'Engager la conversation (« small talk ») autour de la météo',
    ],
  },
  8: {
    summaryFr:
      'Parler de ses sports et activités physiques préférés, décrire sa routine de remise en forme, proposer une séance à un ami et évoquer ses ressentis.',
    subThemes: [
      'Sports individuels, collectifs et activités de plein air',
      'À la salle de sport : exercices, échauffement et matériel',
      'Exprimer ses goûts, passions et ce qu’on aime moins',
      'Fréquence, habitudes sportives et motivation au quotidien',
      'Proposer une séance, jouer en équipe et encourager',
      'Bienfaits du sport, fatigue, courbatures et récupération',
    ],
  },
  9: {
    summaryFr:
      'Expliquer clairement ses symptômes courants à la pharmacie, demander un remède adapté sans ordonnance, comprendre la posologie et signaler une allergie.',
    subThemes: [
      'Parties du corps et zones de douleur courantes',
      'Symptômes fréquents : rhume, fièvre, toux, maux de tête et fatigue',
      'Petits bobos du quotidien : coupures, piqûres, allergies et brûlures',
      'Médicaments, formes galéniques et produits de pharmacie',
      'Posologie, fréquence de prise et précautions d’emploi',
      'Demander conseil au pharmacien et vérifier ses allergies',
    ],
  },
  10: {
    summaryFr:
      'Se repérer dans un aéroport anglophone, enregistrer ses bagages, passer la sécurité et la douane, embarquer sereinement et gérer un retard ou un bagage égaré.',
    subThemes: [
      'Zones de l’aéroport : terminal, comptoirs, sécurité et portes',
      'Documents de voyage : passeport, carte d’embarquement et visa',
      'Bagages en soute, bagage cabine, poids et objets autorisés',
      'Contrôle de sécurité, douane et formalités d’arrivée',
      'Embarquement, placement à bord et annonces de vol',
      'Gérer un retard, une correspondance ou un bagage égaré',
    ],
  },
};

// Explicit rich foundations for Modules 1–20 + structured domain themes across all 800 slots
const A1_A2_EXPLICIT: ThemeSeed[] = [
  {
    domain: 'Vie quotidienne & Premiers échanges',
    titleFr: 'Premiers échanges, salutations et se présenter au naturel',
    titleEn: 'Greetings, Introductions & First Impressions',
    summaryFr: 'Engager la conversation avec aisance, saluer selon le moment et le registre, présenter son identité, ses origines et prendre congé naturellement.',
    subThemes: [
      'Saluer selon le moment de la journée et le registre',
      'Se présenter : prénom, âge, origine et profession',
      'Demander des nouvelles et répondre au naturel',
      'Présenter un proche, un collègue ou un ami',
      'Politesse essentielle, excuses rapides et remerciements',
      'Prendre congé et proposer de garder contact',
    ],
  },
  {
    domain: 'Logement & Routines',
    titleFr: 'La maison, les pièces et les routines du matin au soir',
    titleEn: 'Home, Rooms & Daily Routines',
    summaryFr: 'Décrire son logement, nommer le mobilier du quotidien, raconter sa journée du réveil au coucher et parler des tâches ménagères.',
    subThemes: [
      'Types de logements, pièces et espaces de vie',
      'Meubles, rangements et objets usuels de la maison',
      'Routine du matin : réveil, toilette et préparation',
      'Rythme de la journée, repas à la maison et pauses',
      'Tâches ménagères, entretien et petits tracas domestiques',
      'Soirée détente, habitudes du coucher et week-end chez soi',
    ],
  },
  {
    domain: 'Gastronomie & Sorties',
    titleFr: 'Au café, au restaurant et commander sans hésiter',
    titleEn: 'At the Café & Restaurant: Ordering Naturally',
    summaryFr: 'Réserver une table, déchiffrer une carte, exprimer ses goûts et allergies, commander boissons et plats, et régler l’addition avec politesse.',
    subThemes: [
      'Arriver, réserver une table et s’installer',
      'Boissons chaudes, froides et commandes au comptoir',
      'Lire le menu : entrées, plats, accompagnements et cuissons',
      'Goûts, préférences alimentaires, allergies et demandes spéciales',
      'Gérer un petit souci de service ou un plat manquant',
      'Desserts, addition, pourboire et compliments au serveur',
    ],
  },
  {
    domain: 'Famille & Relations',
    titleFr: 'Famille, amis proches et parler de ses relations',
    titleEn: 'Family, Close Friends & Everyday Relationships',
    summaryFr: 'Présenter son arbre familial, décrire la personnalité et l’apparence de ses proches, et évoquer ses liens d’amitié et moments partagés.',
    subThemes: [
      'Membres de la famille proche et famille élargie',
      'Âges, étapes de la vie et événements familiaux',
      'Décrire l’apparence physique avec tact et précision',
      'Traits de caractère, qualités et petits défauts',
      'Amitiés, rencontres, affinités et vie sociale',
      'Nouvelles de la famille, invitations et moments ensemble',
    ],
  },
  {
    domain: 'Courses & Vie pratique',
    titleFr: 'Faire ses courses, marchés, boutiques et payer',
    titleEn: 'Shopping, Markets, Stores & Paying',
    summaryFr: 'Demander un prix ou une taille, comparer des produits au supermarché ou au marché, essayer des vêtements, payer et demander un échange.',
    subThemes: [
      'Types de commerces, rayons et marchés de quartier',
      'Produits frais, épicerie et quantités du quotidien',
      'Vêtements, tailles, couleurs et essayage en boutique',
      'Demander le prix, promotions, réductions et budgets',
      'Passer en caisse : espèces, carte, reçu et sac',
      'Retours, échanges, garanties et demandes au vendeur',
    ],
  },
];

interface TopicMatrixBlock {
  domain: string;
  baseFr: string[];
  baseEn: string[];
  contexts: Array<{ fr: string; en: string; detailFr: string }>;
}

function buildMatrixSeeds(blocks: TopicMatrixBlock[], targetCount: number): ThemeSeed[] {
  const out: ThemeSeed[] = [];
  const usedFr = new Set<string>();
  let blockIdx = 0;
  let pairIdx = 0;

  // Deterministic interleaving across blocks so adjacent modules feel fresh & varied
  const totalPerBlock = blocks.map((b) => b.baseFr.length * b.contexts.length);
  const cursors = blocks.map(() => 0);

  while (out.length < targetCount) {
    let progressed = false;
    for (let i = 0; i < blocks.length && out.length < targetCount; i++) {
      const b = blocks[(i + blockIdx) % blocks.length];
      const realIdx = (i + blockIdx) % blocks.length;
      if (cursors[realIdx] >= totalPerBlock[realIdx]) continue;

      const c = cursors[realIdx];
      const baseIndex = c % b.baseFr.length;
      const ctxIndex = Math.floor(c / b.baseFr.length);
      cursors[realIdx]++;
      progressed = true;

      const titleFr = `${b.baseFr[baseIndex]} : ${b.contexts[ctxIndex].fr}`;
      const titleEn = `${b.baseEn[baseIndex]}: ${b.contexts[ctxIndex].en}`;
      if (usedFr.has(titleFr)) continue;
      usedFr.add(titleFr);

      out.push({
        domain: b.domain,
        titleFr,
        titleEn,
        summaryFr: `Maîtriser le vocabulaire courant, les tournures naturelles et les échanges pratiques liés à « ${b.baseFr[baseIndex].toLowerCase()} » dans le cadre de ${b.contexts[ctxIndex].detailFr}.`,
      });
    }
    blockIdx++;
    pairIdx++;
    if (!progressed || pairIdx > 2000) break;
  }
  return out;
}

const A1_A2_BLOCKS: TopicMatrixBlock[] = [
  {
    domain: 'Transports & Déplacements',
    baseFr: ['Se repérer en ville', 'Prendre le bus et le métro', 'Voyager en train', 'Conduire et se garer', 'Marcher et faire du vélo'],
    baseEn: ['Finding Your Way in Town', 'Taking the Bus and Subway', 'Travelling by Train', 'Driving and Parking', 'Walking and Cycling'],
    contexts: [
      { fr: 'demander son chemin simplement', en: 'Asking Directions Simply', detailFr: 'l’orientation quotidienne et les repères de rue' },
      { fr: 'horaires, billets et correspondances', en: 'Timetables, Tickets and Connections', detailFr: 'la gestion des trajets et achats de titres' },
      { fr: 'retards et petits imprévus du trajet', en: 'Delays and Minor Commute Hiccups', detailFr: 'les imprévus courants lors d’un déplacement' },
      { fr: 'trajets du quotidien et trajets de vacances', en: 'Daily Commutes and Holiday Trips', detailFr: 'les habitudes de transport au travail ou en congés' },
      { fr: 'sécurité, règles et politesse en route', en: 'Safety, Rules and Travel Etiquette', detailFr: 'les règles usuelles et échanges courtois en voyage' },
    ],
  },
  {
    domain: 'Météo, Temps & Saisons',
    baseFr: ['Parler de la météo', 'Lire l’heure et le calendrier', 'Les quatre saisons', 'Organiser sa semaine', 'Planifier un week-end'],
    baseEn: ['Talking About the Weather', 'Telling Time and Dates', 'The Four Seasons', 'Planning Your Week', 'Planning a Weekend'],
    contexts: [
      { fr: 'petites conversations de tous les jours', en: 'Everyday Small Talk', detailFr: 'les discussions spontanées sur le temps qu’il fait' },
      { fr: 'fixer un rendez-vous et confirmer une heure', en: 'Setting Appointments and Times', detailFr: 'la prise de rendez-vous sans confusion horaire' },
      { fr: 'choisir ses vêtements et ses activités', en: 'Picking Clothes and Activities', detailFr: 'l’adaptation au climat et aux projets de sortie' },
      { fr: 'anniversaires, fêtes et jours fériés', en: 'Birthdays, Celebrations and Holidays', detailFr: 'les dates importantes et célébrations de l’année' },
      { fr: 'souvenirs récents et projets proches', en: 'Recent Memories and Upcoming Plans', detailFr: 'le passage fluide du passé simple au futur proche' },
    ],
  },
  {
    domain: 'Loisirs, Sport & Temps libre',
    baseFr: ['Sports et remise en forme', 'Musique et concerts', 'Cinéma et séries faciles', 'Lecture et détente', 'Balades en nature'],
    baseEn: ['Sports and Fitness', 'Music and Concerts', 'Movies and Easy Series', 'Reading and Relaxation', 'Nature Walks'],
    contexts: [
      { fr: 'parler de ses goûts et préférences', en: 'Sharing Likes and Dislikes', detailFr: 'l’expression simple de ce qu’on aime ou évite' },
      { fr: 'proposer une sortie à un ami', en: 'Inviting a Friend Out', detailFr: 'l’invitation, l’acceptation et le refus poli' },
      { fr: 'réserver une place ou s’inscrire au club', en: 'Booking a Seat or Joining a Club', detailFr: 'les démarches d’inscription et horaires de loisirs' },
      { fr: 'raconter ce qu’on a fait hier', en: 'Talking About Yesterday', detailFr: 'le récit simple d’une activité passée' },
      { fr: 'équipement, lieux et conseils de base', en: 'Gear, Places and Basic Tips', detailFr: 'le matériel courant et les conseils entre amis' },
    ],
  },
  {
    domain: 'Santé & Bien-être quotidien',
    baseFr: ['À la pharmacie', 'Chez le médecin généraliste', 'Décrire une petite douleur', 'Sommeil et fatigue', 'Bien manger chaque jour'],
    baseEn: ['At the Pharmacy', 'At the Family Doctor', 'Describing Minor Pain', 'Sleep and Tiredness', 'Eating Well Every Day'],
    contexts: [
      { fr: 'expliquer ses symptômes simplement', en: 'Explaining Symptoms Simply', detailFr: 'la description claire de son état de santé' },
      { fr: 'comprendre une posologie et des conseils', en: 'Understanding Dosage and Advice', detailFr: 'les consignes médicales simples du quotidien' },
      { fr: 'prendre ou déplacer un rendez-vous médical', en: 'Booking or Moving an Appointment', detailFr: 'les appels téléphoniques au cabinet ou à la clinique' },
      { fr: 'habitudes saines et hygiène de vie', en: 'Healthy Habits and Lifestyle', detailFr: 'le rythme de vie équilibré, l’eau et l’exercice' },
      { fr: 'prendre soin d’un proche malade', en: 'Caring for a Sick Loved One', detailFr: 'l’attention portée aux autres et les mots réconfortants' },
    ],
  },
  {
    domain: 'Voyages & Hébergement (Bases)',
    baseFr: ['À l’aéroport', 'À l’hôtel et en auberge', 'À l’office de tourisme', 'Faire sa valise', 'À la plage et à la montagne'],
    baseEn: ['At the Airport', 'At the Hotel and Hostel', 'At the Tourist Office', 'Packing Your Suitcase', 'At the Beach and Mountains'],
    contexts: [
      { fr: 'enregistrement, embarquement et accueil', en: 'Check-In, Boarding and Reception', detailFr: 'les formalités d’arrivée en voyage' },
      { fr: 'demander un renseignement pratique', en: 'Asking Practical Questions', detailFr: 'les demandes d’aide simples à la réception ou au guichet' },
      { fr: 'bagage égaré ou petit souci de chambre', en: 'Lost Luggage or Room Issues', detailFr: 'la résolution calme d’un imprévu de voyage' },
      { fr: 'visites, photos et souvenirs à rapporter', en: 'Sightseeing, Photos and Souvenirs', detailFr: 'les découvertes touristiques et achats locaux' },
      { fr: 'raconter son séjour à son retour', en: 'Sharing Holiday Stories Back Home', detailFr: 'le récit vivant de ses vacances entre amis' },
    ],
  },
  {
    domain: 'Vie pratique & Services de quartier',
    baseFr: ['À la poste et livraisons', 'À la banque du quotidien', 'Chez le coiffeur', 'À la bibliothèque', 'Avec ses voisins'],
    baseEn: ['At the Post Office and Deliveries', 'Everyday Banking', 'At the Hairdresser', 'At the Library', 'With Your Neighbours'],
    contexts: [
      { fr: 'demandes courantes au guichet', en: 'Common Counter Requests', detailFr: 'les formules de politesse pour obtenir un service' },
      { fr: 'remplir une fiche et épeler ses coordonnées', en: 'Filling Forms and Spelling Details', detailFr: 'l’alphabet oral, les numéros et adresses' },
      { fr: 'prendre soin de son quartier et s’entraider', en: 'Caring for Your Neighbourhood', detailFr: 'les échanges chaleureux de voisinage' },
      { fr: 'horaires d’ouverture et petits services', en: 'Opening Hours and Local Services', detailFr: 'les renseignements rapides en ville' },
      { fr: 'remercier et donner son avis simple', en: 'Thanking and Giving Simple Feedback', detailFr: 'la satisfaction ou une remarque courtoise' },
    ],
  },
];

const B1_B2_BLOCKS: TopicMatrixBlock[] = [
  {
    domain: 'Travail courant & Entretiens',
    baseFr: [
      'Réussir un entretien d’embauche',
      'Parler de son parcours professionnel',
      'Participer à une réunion d’équipe',
      'Écrire un e-mail professionnel clair',
      'Gérer son emploi du temps au bureau',
      'Collaborer avec des collègues internationaux',
      'Demander un retour ou une augmentation',
      'Gérer le stress et l’équilibre vie pro/perso',
      'Accueillir un nouveau collègue',
      'Présenter un projet devant un groupe',
    ],
    baseEn: [
      'Succeeding in a Job Interview',
      'Talking About Your Career Path',
      'Participating in a Team Meeting',
      'Writing Clear Workplace Emails',
      'Managing Your Work Schedule',
      'Working with International Colleagues',
      'Asking for Feedback or a Raise',
      'Work-Life Balance and Stress',
      'Welcoming a New Colleague',
      'Presenting a Project to a Group',
    ],
    contexts: [
      { fr: 'formulations naturelles et convaincantes', en: 'Natural and Persuasive Phrasing', detailFr: 'la communication professionnelle fluide sans jargon lourd' },
      { fr: 'répondre aux questions délicates', en: 'Handling Tricky Questions', detailFr: 'la répartie posée et nuancée en situation d’évaluation' },
      { fr: 'désaccords courtois et recherche de compromis', en: 'Polite Disagreements and Compromises', detailFr: 'la diplomatie quotidienne entre collègues' },
      { fr: 'exemples concrets et récits de réussites', en: 'Concrete Examples and Success Stories', detailFr: 'la valorisation de son expérience avec sobriété' },
      { fr: 'suivi, relances et prochaines étapes', en: 'Follow-Ups and Next Steps', detailFr: 'la conclusion claire d’un échange professionnel' },
    ],
  },
  {
    domain: 'Logement, Déménagement & Démarches',
    baseFr: [
      'Chercher un appartement à louer',
      'Discuter avec son propriétaire ou son agence',
      'Organiser un déménagement complet',
      'Gérer les factures, assurances et contrats',
      'Vivre en colocation harmonieuse',
      'Faire réparer une panne domestique',
      'Rénover et décorer son intérieur',
      'Ouvrir un compte et gérer son budget',
      'Comprendre les démarches administratives',
      'S’installer dans une nouvelle ville',
    ],
    baseEn: [
      'House-Hunting and Renting',
      'Talking to Your Landlord or Agency',
      'Organising a Full Move',
      'Handling Bills, Insurance and Contracts',
      'Living Happily with Flatmates',
      'Getting Home Repairs Done',
      'Renovating and Decorating Your Home',
      'Opening an Account and Budgeting',
      'Navigating Everyday Paperwork',
      'Settling into a New City',
    ],
    contexts: [
      { fr: 'visites, questions clés et négociation', en: 'Viewings, Key Questions and Negotiation', detailFr: 'les échanges précis pour éviter les mauvaises surprises' },
      { fr: 'résoudre un litige ou un retard avec calme', en: 'Resolving Disputes Calmly', detailFr: 'la défense ferme mais polie de ses droits' },
      { fr: 'comparer des offres et prendre une décision', en: 'Comparing Offers and Deciding', detailFr: 'l’évaluation des avantages, coûts et conditions' },
      { fr: 'règles de vie commune et organisation', en: 'Shared Rules and Daily Organisation', detailFr: 'la répartition équitable des responsabilités' },
      { fr: 'exprimer ses besoins et obtenir une solution', en: 'Stating Needs and Getting Solutions', detailFr: 'les appels aux services clients et artisans' },
    ],
  },
  {
    domain: 'Voyages, Imprévus & Découvertes',
    baseFr: [
      'Gérer un vol annulé ou retardé',
      'Louer une voiture et conduire à l’étranger',
      'Échanger avec les habitants en voyage',
      'Planifier un road-trip indépendant',
      'Réagir face à un vol ou une perte de passeport',
      'Découvrir la cuisine de rue et les marchés',
      'Voyager en solo et faire des rencontres',
      'Partir en voyage écoresponsable',
      'Réserver une excursion ou une visite guidée',
      'Raconter un voyage mémorable et ses anecdotes',
    ],
    baseEn: [
      'Handling a Cancelled or Delayed Flight',
      'Renting a Car and Driving Abroad',
      'Chatting with Locals While Travelling',
      'Planning an Independent Road Trip',
      'Dealing with Theft or a Lost Passport',
      'Exploring Street Food and Local Markets',
      'Solo Travel and Meeting People',
      'Sustainable and Mindful Travel',
      'Booking Tours and Guided Visits',
      'Telling Memorable Travel Stories',
    ],
    contexts: [
      { fr: 'garder son calme et demander une compensation', en: 'Staying Calm and Asking for Compensation', detailFr: 'la gestion efficace d’un incident de transport' },
      { fr: 'recommandations locales hors des sentiers battus', en: 'Local Tips Off the Beaten Path', detailFr: 'les discussions authentiques avec les habitants' },
      { fr: 'comparer itinéraires, budgets et saisons', en: 'Comparing Routes, Budgets and Seasons', detailFr: 'la préparation souple d’un séjour à l’étranger' },
      { fr: 'nuances culturelles et savoir-vivre sur place', en: 'Cultural Nuances and Local Etiquette', detailFr: 'le respect des usages locaux dans les pays anglophones' },
      { fr: 'partager ses impressions et conseils de retour', en: 'Sharing Impressions Back Home', detailFr: 'le récit détaillé et expressif de ses expériences' },
    ],
  },
  {
    domain: 'Culture, Cinéma, Livres & Gastronomie',
    baseFr: [
      'Critiquer un film ou une série',
      'Recommander un roman ou un essai',
      'Visiter un musée ou une exposition',
      'Discuter d’un concert ou d’une pièce de théâtre',
      'Parler de cuisine du monde et de recettes',
      'Recevoir des amis autour d’un dîner',
      'Explorer les cafés et la culture brunch',
      'Débattre des tendances culturelles actuelles',
      'Découvrir les traditions britanniques et américaines',
      'Parler de photographie, design et architecture',
    ],
    baseEn: [
      'Reviewing a Film or TV Series',
      'Recommending a Novel or Non-Fiction Book',
      'Visiting a Museum or Exhibition',
      'Talking About a Concert or Play',
      'Discussing World Cuisine and Recipes',
      'Hosting Friends for Dinner',
      'Exploring Café Culture and Brunch',
      'Discussing Current Cultural Trends',
      'Exploring British and American Traditions',
      'Talking About Photography, Design and Architecture',
    ],
    contexts: [
      { fr: 'exprimer son enthousiasme ou sa déception', en: 'Expressing Enthusiasm or Disappointment', detailFr: 'la formulation nuancée d’un avis personnel' },
      { fr: 'résumer une intrigue sans tout dévoiler', en: 'Summarising a Plot Without Spoilers', detailFr: 'l’art de raconter une histoire de manière captivante' },
      { fr: 'décrire des ambiances, saveurs et émotions', en: 'Describing Atmosphere, Flavours and Emotions', detailFr: 'la richesse des adjectifs sensoriels et expressifs' },
      { fr: 'comparer deux œuvres ou deux styles', en: 'Comparing Two Works or Styles', detailFr: 'l’argumentation culturelle équilibrée' },
      { fr: 'échanger des coups de cœur entre amis', en: 'Exchanging Favourites with Friends', detailFr: 'la conversation détendue autour de la culture' },
    ],
  },
  {
    domain: 'Émotions, Récits personnels & Société',
    baseFr: [
      'Exprimer ses émotions avec justesse',
      'Raconter un souvenir d’enfance marquant',
      'Soutenir un ami qui traverse un moment difficile',
      'Gérer un malentendu dans une relation',
      'Parler de ses projets de vie et ambitions',
      'Débattre du mode de vie en ville vs à la campagne',
      'Parler d’écologie et de gestes du quotidien',
      'Discuter d’éducation et d’apprentissage continu',
      'Évoquer le bénévolat et la vie associative',
      'Négocier un achat d’occasion ou un service',
    ],
    baseEn: [
      'Expressing Emotions Accurately',
      'Sharing a Vivid Childhood Memory',
      'Supporting a Friend Through Tough Times',
      'Clearing Up a Misunderstanding',
      'Talking About Life Goals and Ambitions',
      'Debating City Life vs Country Living',
      'Talking About Sustainability in Daily Life',
      'Discussing Education and Lifelong Learning',
      'Volunteering and Community Life',
      'Negotiating Second-Hand Deals and Services',
    ],
    contexts: [
      { fr: 'écoute active et empathie sincère', en: 'Active Listening and Genuine Empathy', detailFr: 'la bienveillance et le ton juste dans les échanges personnels' },
      { fr: 'structurer un récit vivant et cohérent', en: 'Structuring a Vivid, Coherent Story', detailFr: 'l’emploi naturel des temps du récit et connecteurs' },
      { fr: 'nuancer son point de vue sans brusquer', en: 'Softening Your Viewpoint Tactfully', detailFr: 'la discussion respectueuse sur des sujets de société' },
      { fr: 'conseiller, rassurer et encourager', en: 'Advising, Reassuring and Encouraging', detailFr: 'les tournures idiomatiques de soutien moral' },
      { fr: 'tirer une leçon d’une expérience passée', en: 'Reflecting on Lessons Learned', detailFr: 'la prise de recul et l’expression de la maturité' },
    ],
  },
];

const B2_C1_BLOCKS: TopicMatrixBlock[] = [
  {
    domain: 'Débats d’opinion & Argumentation',
    baseFr: [
      'Construire une argumentation équilibrée',
      'Réfuter un argument avec courtoisie',
      'Nuancer une généralisation hâtive',
      'Débattre de l’avenir du travail et du temps libre',
      'Analyser le rôle des médias et de l’information',
      'Discuter des choix de consommation responsable',
      'Débattre de l’urbanisme et de la mobilité douce',
      'Questionner les traditions face à la modernité',
      'Évaluer la fiabilité d’un témoignage ou d’un sondage',
      'Discuter de l’impact des réseaux sociaux sur le débat civique',
    ],
    baseEn: [
      'Building a Balanced Argument',
      'Countering an Argument Politely',
      'Qualifying a Hasty Generalisation',
      'Debating the Future of Work and Leisure',
      'Analysing Media and Everyday News',
      'Discussing Ethical Consumer Choices',
      'Debating Urban Design and Soft Mobility',
      'Questioning Tradition vs Modernity',
      'Weighing Testimony and Public Polls',
      'Discussing How Social Media Shapes Public Debate',
    ],
    contexts: [
      { fr: 'connecteurs logiques et concessions fines', en: 'Logical Connectors and Subtle Concessions', detailFr: 'la structuration rigoureuse d’un débat oral ou écrit' },
      { fr: 'peser le pour et le contre avec mesure', en: 'Weighing Pros and Cons Thoughtfully', detailFr: 'la capacité à présenter plusieurs angles sans caricature' },
      { fr: 'reformuler pour vérifier l’accord', en: 'Paraphrasing to Check Common Ground', detailFr: 'l’écoute stratégique et la synthèse en discussion' },
      { fr: 'illustrer une thèse par des faits du quotidien', en: 'Supporting a Point with Everyday Evidence', detailFr: 'la clarté argumentative fondée sur le concret' },
      { fr: 'conclure un débat avec impact et élégance', en: 'Closing a Debate with Impact', detailFr: 'les formules de conclusion mémorables et posées' },
    ],
  },
  {
    domain: 'Registres, Diplomatie & Négociation',
    baseFr: [
      'Passer du registre familier au registre soutenu',
      'Formuler une critique constructive sans froisser',
      'Refuser une demande avec tact et fermeté',
      'Négocier un compromis gagnant-gagnant',
      'Désamorcer une tension lors d’une discussion',
      'Prendre la parole dans un contexte formel',
      'Présenter des excuses sincères et réparer une erreur',
      'Rédiger une réclamation solide et courtoise',
      'Demander un délai ou renégocier un engagement',
      'Mener un entretien délicat avec tact et équité',
    ],
    baseEn: [
      'Shifting from Casual to Formal Register',
      'Giving Constructive Criticism Tactfully',
      'Turning Down Requests with Grace',
      'Negotiating a Win-Win Compromise',
      'De-escalating Tension in Conversation',
      'Speaking Up in Formal Settings',
      'Making Sincere Apologies and Amends',
      'Writing a Firm, Courteous Complaint',
      'Requesting an Extension or Renegotiating Terms',
      'Holding a Sensitive Conversation Fairly',
    ],
    contexts: [
      { fr: 'atténuateurs, modaux et litotes anglophones', en: 'Hedging, Modals and Understatement', detailFr: 'l’art britannique et international de la nuance polie' },
      { fr: 'lire entre les lignes dans un échange poli', en: 'Reading Between the Lines Politely', detailFr: 'le décodage des sous-entendus courants en anglais' },
      { fr: 's’adapter à son interlocuteur en temps réel', en: 'Adapting Tone to Your Listener', detailFr: 'la maîtrise des codes sociaux et professionnels' },
      { fr: 'poser des limites claires sans agressivité', en: 'Setting Clear Boundaries Calmly', detailFr: 'l’assertivité bienveillante au quotidien' },
      { fr: 'transformer un désaccord en coopération', en: 'Turning Disagreement into Cooperation', detailFr: 'les formulations orientées solution' },
    ],
  },
  {
    domain: 'Humour, Idiomes & Conversation naturelle',
    baseFr: [
      'Comprendre l’humour britannique et l’autodérision',
      'Saisir l’ironie douce et les clins d’œil américains',
      'Utiliser les verbes à particule de la vie courante',
      'Maîtriser les expressions idiomatiques du quotidien',
      'Rebondir spontanément dans une conversation rapide',
      'Raconter une anecdote drôle avec un bon rythme',
      'Décoder l’anglais familier des séries et podcasts',
      'Éviter les calques du français dans le discours spontané',
      'Maîtriser les jeux de mots et traits d’esprit courants',
      'Improviser des transitions fluides dans un dîner entre amis',
    ],
    baseEn: [
      'British Humour and Self-Deprecation',
      'Gentle Irony and American Wit',
      'Everyday Phrasal Verbs in Action',
      'Essential Everyday Idioms',
      'Reacting Spontaneously in Fast Chat',
      'Telling a Funny Story with Good Timing',
      'Informal English in Series and Podcasts',
      'Avoiding French Calques in Spontaneous Speech',
      'Everyday Wordplay and Quick Wit',
      'Natural Transitions at a Dinner Party',
    ],
    contexts: [
      { fr: 'intonation, rythme et sous-entendus', en: 'Intonation, Pacing and Implied Meaning', detailFr: 'la musicalité qui rend une réplique authentique' },
      { fr: 'variantes UK vs US dans la conversation', en: 'UK vs US Everyday Variations', detailFr: 'les équivalences lexicales et culturelles transatlantiques' },
      { fr: 'tournures vives pour réagir à l’imprévu', en: 'Lively Reactions to the Unexpected', detailFr: 'les interjections et réponses naturelles à l’oral' },
      { fr: 'doser le familier sans commettre d’impair', en: 'Using Informal Speech Appropriately', detailFr: 'le choix du bon niveau de langue selon le contexte' },
      { fr: 'enrichir son expression sans surjouer', en: 'Sounding Natural Without Overdoing Idioms', detailFr: 'l’usage sobre et précis des expressions imagées' },
    ],
  },
  {
    domain: 'Culture, Société & Récit avancé',
    baseFr: [
      'Analyser un documentaire ou un reportage',
      'Parler d’histoire culturelle et de patrimoine',
      'Discuter de psychologie du quotidien et de bien-être',
      'Explorer la gastronomie, le terroir et l’art de la table',
      'Décrire des paysages et récits de voyage littéraires',
      'Évoquer les relations intergénérationnelles',
      'Discuter du sport, de l’effort et de l’esprit d’équipe',
      'Réfléchir au rythme de vie et au temps choisi',
      'Parler de créativité, d’artisanat et de savoir-faire',
      'Échanger autour de la presse internationale et des podcasts',
    ],
    baseEn: [
      'Discussing Documentaries and Features',
      'Cultural Heritage and Living History',
      'Everyday Psychology and Well-Being',
      'Gastronomy, Local Produce and Dining',
      'Travel Writing and Vivid Landscapes',
      'Intergenerational Relationships',
      'Sportsmanship, Effort and Teamwork',
      'Reflections on Pace of Life and Time',
      'Creativity, Craftsmanship and Makers',
      'Talking About International Press and Podcasts',
    ],
    contexts: [
      { fr: 'précision lexicale et nuances descriptives', en: 'Lexical Precision and Descriptive Nuance', detailFr: 'le choix du mot juste au-delà des adjectifs basiques' },
      { fr: 'partager une réflexion personnelle structurée', en: 'Sharing a Structured Personal Reflection', detailFr: 'l’expression approfondie d’une expérience humaine' },
      { fr: 'comparaisons culturelles entre mondes francophone et anglophone', en: 'Cross-Cultural Comparisons', detailFr: 'le regard curieux et informé sur les cultures' },
      { fr: 'animer un échange de groupe vivant', en: 'Leading a Lively Group Discussion', detailFr: 'l’art de relancer et d’inclure chaque participant' },
      { fr: 'synthétiser une idée complexe avec clarté', en: 'Summarising Complex Ideas Clearly', detailFr: 'la clarté d’expression accessible à tous' },
    ],
  },
];

const C1_C2_BLOCKS: TopicMatrixBlock[] = [
  {
    domain: 'Maîtrise stylistique & Rhétorique',
    baseFr: [
      'L’art de la litote et de l’understatement anglophone',
      'Persuader avec sobriété dans un discours public',
      'Manier la métaphore et l’image avec justesse',
      'Variations de rythme, inversions et emphase stylistique',
      'Précision sémantique : choisir entre quasi-synonymes',
      'Tonalité, implicite et pragmatique de la conversation',
      'Structurer un essai ou un éditorial d’opinion',
      'Articuler un désaccord intellectuel de haut niveau',
      'Nuancer le degré de certitude avec modalité fine',
      'Soigner la concision et la force d’une conclusion orale',
    ],
    baseEn: [
      'The Art of Understatement and Litotes',
      'Quiet Persuasion in Public Speaking',
      'Using Metaphor and Imagery Aptly',
      'Rhythm, Inversion and Stylistic Emphasis',
      'Semantic Precision Among Near-Synonyms',
      'Tone, Implicature and Conversational Pragmatics',
      'Structuring an Opinion Essay or Editorial',
      'Articulating High-Level Intellectual Disagreement',
      'Calibrating Certainty with Subtle Modality',
      'Crafting Concise, Memorable Spoken Conclusions',
    ],
    contexts: [
      { fr: 'registre soutenu et élégance naturelle', en: 'Elevated Register and Natural Elegance', detailFr: 'la fluidité stylistique sans lourdeur académique' },
      { fr: 'subtilités britanniques et américaines comparées', en: 'British vs American Subtle Contrasts', detailFr: 'la finesse des choix lexicaux des deux côtés de l’Atlantique' },
      { fr: 'éviter les pièges avancés des francophones', en: 'Avoiding Advanced French Interference', detailFr: 'la correction des anglicismes inversés et faux amis subtils' },
      { fr: 'oral spontané de niveau quasi natif', en: 'Near-Native Spontaneous Fluency', detailFr: 'les marqueurs de discours et transitions fluides' },
      { fr: 'analyse critique et reformulation experte', en: 'Critical Analysis and Expert Paraphrasing', detailFr: 'la capacité à reformuler une idée sous plusieurs registres' },
    ],
  },
  {
    domain: 'Société, Éthique & Débats contemporains',
    baseFr: [
      'Justice sociale, équité et cohésion civique',
      'Éthique du quotidien et responsabilité individuelle',
      'Liberté d’expression et qualité du débat public',
      'Transformations de la famille et des liens sociaux',
      'Mémoire collective, récits nationaux et patrimoine',
      'Écologie, sobriété et choix de civilisation',
      'Santé publique, longévité et qualité de vie',
      'Cosmopolitisme, langues et identités plurielles',
      'Éducation citoyenne, esprit critique et transmission',
      'Urbanité, vivre-ensemble et solidarités locales',
    ],
    baseEn: [
      'Social Fairness and Civic Cohesion',
      'Everyday Ethics and Personal Responsibility',
      'Free Speech and Quality of Public Debate',
      'Evolving Families and Social Ties',
      'Collective Memory and Shared Heritage',
      'Ecology, Sufficiency and Societal Choices',
      'Public Health, Longevity and Quality of Life',
      'Cosmopolitanism, Languages and Multiple Identities',
      'Civic Education, Critical Thinking and Transmission',
      'Urban Living, Community and Local Solidarity',
    ],
    contexts: [
      { fr: 'nuancer des enjeux complexes sans simplisme', en: 'Nuancing Complex Issues Without Oversimplifying', detailFr: 'la finesse analytique dans les conversations de société' },
      { fr: 'confronter des points de vue philosophiques', en: 'Comparing Philosophical Perspectives', detailFr: 'l’argumentation claire et cultivée' },
      { fr: 'analyser les sous-textes médiatiques et culturels', en: 'Analysing Cultural and Media Subtext', detailFr: 'la lecture critique des discours publics' },
      { fr: 'modérer un débat sensible avec neutralité', en: 'Moderating Sensitive Discussions Fairly', detailFr: 'la diplomatie verbale face à des avis tranchés' },
      { fr: 'formuler des propositions constructives et réalistes', en: 'Framing Constructive, Realistic Proposals', detailFr: 'le passage du constat critique à la vision constructive' },
    ],
  },
  {
    domain: 'Littérature, Arts & Critique culturelle',
    baseFr: [
      'Critique littéraire : voix narrative, style et thèmes',
      'Cinéma d’auteur : mise en scène et sous-texte',
      'Théâtre, dramaturgie et jeu d’acteur',
      'Musique, paroles et émotion esthétique',
      'Arts visuels, photographie et regard critique',
      'Architecture, espaces publics et art de vivre',
      'Satire, parodie et humour intellectuel',
      'L’art du portrait et du récit biographique',
      'Traduction littéraire, intraduisibles et fidélité de ton',
      'Gastronomie culturelle, récits de table et critique culinaire',
    ],
    baseEn: [
      'Literary Criticism: Voice, Style and Themes',
      'Auteur Cinema: Direction and Subtext',
      'Theatre, Dramaturgy and Performance',
      'Music, Lyrics and Aesthetic Emotion',
      'Visual Arts, Photography and Critique',
      'Architecture, Public Space and Living Well',
      'Satire, Parody and Intellectual Wit',
      'The Art of Portraiture and Biography',
      'Literary Translation, Untranslatables and Tone',
      'Culinary Writing, Food Culture and Critique',
    ],
    contexts: [
      { fr: 'vocabulaire esthétique précis et non cliché', en: 'Precise, Cliché-Free Aesthetic Vocabulary', detailFr: 'la critique culturelle personnelle et incisive' },
      { fr: 'interpréter les symboles et ambiguïtés', en: 'Interpreting Symbolism and Ambiguity', detailFr: 'l’exploration nuancée du sens implicite' },
      { fr: 'mettre une œuvre en dialogue avec son époque', en: 'Placing a Work in Its Cultural Context', detailFr: 'la mise en perspective historique et sociale' },
      { fr: 'défendre un goût singulier avec conviction', en: 'Defending a Personal Taste Persuasively', detailFr: 'l’expression assumée et argumentée de sa sensibilité' },
      { fr: 'écrire une chronique culturelle captivante', en: 'Writing a Compelling Cultural Column', detailFr: 'le rythme éditorial et la qualité de la phrase anglaise' },
    ],
  },
  {
    domain: 'Relations humaines, Négociation & Leadership',
    baseFr: [
      'Négociation complexe et recherche d’alignement',
      'Médiation interpersonnelle et sortie de crise',
      'Mentoring, transmission et leadership bienveillant',
      'Intelligence émotionnelle dans les échanges délicats',
      'Convaincre un auditoire sceptique avec calme',
      'Navigation interculturelle dans les pays anglophones',
      'Art de la conversation brillante en dîner ou salon',
      'Récit de vie, bilan personnel et transmission',
      'Prise de décision collective et recherche de consensus',
      'Écoute profonde, réconciliation et confiance retrouvée',
    ],
    baseEn: [
      'Complex Negotiation and Seeking Alignment',
      'Interpersonal Mediation and Crisis Resolution',
      'Mentoring, Coaching and Thoughtful Leadership',
      'Emotional Intelligence in Delicate Talks',
      'Winning Over a Sceptical Audience Calmly',
      'Cross-Cultural Fluency in English-Speaking Worlds',
      'The Art of Brilliant Dinner-Table Conversation',
      'Life Stories, Reflection and Legacy',
      'Collective Decision-Making and Consensus',
      'Deep Listening, Reconciliation and Rebuilding Trust',
    ],
    contexts: [
      { fr: 'stratégies verbales d’influence éthique', en: 'Verbal Strategies for Ethical Influence', detailFr: 'la conviction par la clarté, l’écoute et la cohérence' },
      { fr: 'gérer l’implicite et les non-dits relationnels', en: 'Navigating Unspoken Subtext', detailFr: 'la sensibilité aux signaux faibles du langage' },
      { fr: 'concision, autorité calme et chaleur humaine', en: 'Concision, Calm Authority and Warmth', detailFr: 'la présence orale et écrite maîtrisée' },
      { fr: 'improvisation élégante face à une objection', en: 'Graceful Improvisation Under Pressure', detailFr: 'la répartie posée dans les échanges imprévus' },
      { fr: 'synthèse mémorable et création de confiance', en: 'Memorable Synthesis and Building Trust', detailFr: 'la consolidation durable d’une relation' },
    ],
  },
];

function buildDefaultSubThemes(seed: ThemeSeed): [string, string, string, string, string, string] {
  if (seed.subThemes) return seed.subThemes;
  const topic = seed.titleFr.split(':')[0].trim();
  return [
    `Repères essentiels et lexique fondamental (${topic})`,
    `Actions clés et verbes courants en contexte`,
    `Nuances, qualités et descriptions précises`,
    `Expressions naturelles et tournures idiomatiques`,
    `Gérer les imprévus, demandes et clarifications`,
    `Registres, politesse et échanges approfondis`,
  ];
}

function getCefrForId(id: number): { band: CefrBand; level: CefrLevel } {
  if (id <= 75) return { band: 'A1–A2', level: 'A1' };
  if (id <= 150) return { band: 'A1–A2', level: 'A2' };
  if (id <= 275) return { band: 'B1–B2', level: 'B1' };
  if (id <= 400) return { band: 'B1–B2', level: 'B2' };
  if (id <= 500) return { band: 'B2–C1', level: 'B2' };
  if (id <= 600) return { band: 'B2–C1', level: 'C1' };
  if (id <= 700) return { band: 'C1–C2', level: 'C1' };
  return { band: 'C1–C2', level: 'C2' };
}

function generateCatalog800(): ThemeCatalogEntry[] {
  const a1a2Seeds: ThemeSeed[] = [
    ...A1_A2_EXPLICIT,
    ...buildMatrixSeeds(A1_A2_BLOCKS, 150 - A1_A2_EXPLICIT.length),
  ];
  const b1b2Seeds: ThemeSeed[] = buildMatrixSeeds(B1_B2_BLOCKS, 250);
  const b2c1Seeds: ThemeSeed[] = buildMatrixSeeds(B2_C1_BLOCKS, 200);
  const c1c2Seeds: ThemeSeed[] = buildMatrixSeeds(C1_C2_BLOCKS, 200);

  const allSeeds = [...a1a2Seeds, ...b1b2Seeds, ...b2c1Seeds, ...c1c2Seeds];
  if (allSeeds.length !== 800) {
    throw new Error(`Catalog must contain exactly 800 themes, got ${allSeeds.length}`);
  }

  return allSeeds.map((seed, index) => {
    const id = index + 1;
    const padded = String(id).padStart(3, '0');
    const { band, level } = getCefrForId(id);
    const override = CURATED_OVERRIDES[id];
    const curatedSpec =
      BATCH3_SPEC_MAP.get(id) ??
      BATCH4_SPEC_MAP.get(id) ??
      BATCH5_SPEC_MAP.get(id) ??
      BATCH6_SPEC_MAP.get(id) ??
      BATCH7_SPEC_MAP.get(id);
    return {
      id,
      code: `Owlyx_AI_${padded}`,
      fileName: `Owlyx_AI_${padded}.pdf`,
      cefrBand: band,
      cefrLevel: level,
      domain: curatedSpec?.domain ?? seed.domain,
      titleFr: curatedSpec?.titleFr ?? seed.titleFr,
      titleEn: curatedSpec?.titleEn ?? seed.titleEn,
      summaryFr: curatedSpec?.summaryFr ?? override?.summaryFr ?? seed.summaryFr,
      subThemes: curatedSpec?.subThemes ?? override?.subThemes ?? buildDefaultSubThemes(seed),
      hasCuratedData: CURATED_IDS.has(id),
    };
  });
}

export const CATALOG_800: ThemeCatalogEntry[] = generateCatalog800();

export function getCatalogEntry(id: number): ThemeCatalogEntry {
  const entry = CATALOG_800[id - 1];
  if (!entry) {
    throw new Error(`Module ID ${id} out of bounds (1..800)`);
  }
  return entry;
}

export const FORBIDDEN_TECH_TERMS = [
  'cybersécurité',
  'cybersecurity',
  'firewall',
  'pare-feu',
  'siem',
  'tcp/ip',
  'programmation',
  'algorithme',
  'javascript',
  'python',
  'kubernetes',
  'docker',
  'malware',
  'ransomware',
  'phishing',
  'soc analyst',
  'sql injection',
];
