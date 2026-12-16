import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

export const DEBATE_PACKS: Record<string, RawVocab[]> = {
  balanced_arg: [
    ['compelling case', 'n.', '/kəmˈpel.ɪŋ keɪs/', '', 'com-PEL-ling case', 'argumentaire convaincant', 'She made a compelling case for extending library opening hours on Sundays.', 'Elle a présenté un argumentaire convaincant pour ouvrir la bibliothèque le dimanche.', '« Compelling » est bien plus naturel que « convincing » en anglais soutenu.'],
    ['underlying premise', 'n.', '/ˌʌn.dəˈlaɪ.ɪŋ ˈprem.ɪs/', '/ˌʌn.dɚˈlaɪ.ɪŋ ˈprem.ɪs/', 'un-der-LY-ing PRE-mise', 'prémisse sous-jacente / hypothèse de départ', 'Before debating details, let’s examine the underlying premise of the proposal.', 'Avant de débattre des détails, examinons l’hypothèse de départ de la proposition.', 'Clé pour structurer un débat B2–C1.'],
    ['two sides to the coin', 'n. phr.', '/tuː saɪdz tə ðə kɔɪn/', '', 'TWO sides to the coin', 'deux faces d’une même médaille', 'Remote working saves commuting time, yet there are always two sides to the coin.', 'Le travail à distance évite les trajets, mais chaque médaille a son revers.', 'Idiome fluide pour introduire la nuance.'],
    ['to weigh competing priorities', 'v. phr.', '/weɪ kəmˈpiː.tɪŋ praɪˈɒr.ə.tiz/', '/weɪ kəmˈpiː.tɪŋ praɪˈɔːr.ə.tiz/', 'WEIGH com-PE-ting pri-O-ri-ties', 'peser des priorités concurrentes', 'City councils constantly have to weigh competing priorities with finite budgets.', 'Les conseils municipaux doivent sans cesse arbitrer entre priorités concurrentes.', 'Formulation civique rigoureuse.'],
    ['measured stance', 'n.', '/ˈmeʒ.əd stɑːns/', '/ˈmeʒ.ɚd stæns/', 'MEA-sured stance', 'position mesurée et pondérée', 'Taking a measured stance earns far more trust than shouting slogans.', 'Adopter une position mesurée inspire bien plus confiance que crier des slogans.', 'Attention : UK /stɑːns/ vs US /stæns/.'],
  ],
  rebuttal: [
    ['valid counterargument', 'n.', '/ˈvæl.ɪd ˌkaʊn.tərˈɑː.ɡjʊ.mənt/', '/ˈvæl.ɪd ˌkaʊn.tɚˈɑːr.ɡjə.mənt/', 'VA-lid coun-ter-AR-gu-ment', 'contre-argument recevable', 'You raise a valid counterargument, though it applies mainly to denser cities.', 'Vous soulevez un contre-argument recevable, même s’il vaut surtout pour les grandes villes.', 'Valide l’autre avant de nuancer.'],
    ['to push back gently', 'v. phr.', '/pʊʃ bæk ˈdʒent.li/', '', 'PUSH back GENT-ly', 'objecter avec tact et douceur', 'May I push back gently on the idea that younger readers no longer buy books?', 'Puis-je objecter avec tact à l’idée que les jeunes lecteurs n’achètent plus de livres ?', 'Expression orale B2–C1 très courante.'],
    ['flawed assumption', 'n.', '/flɔːd əˈsʌmp.ʃən/', '', 'FLAWED as-SUMP-tion', 'supposition erronée / biais de départ', 'That forecast rests on a flawed assumption about how families actually spend weekends.', 'Cette prévision repose sur une supposition erronée quant aux week-ends des familles.', '« Flawed » = comportant une faille.'],
    ['to miss the broader point', 'v. phr.', '/mɪs ðə ˈbrɔː.də pɔɪnt/', '/mɪs ðə ˈbrɔː.dɚ pɔɪnt/', 'MISS the BROA-der point', 'passer à côté de l’enjeu principal', 'Focusing purely on price risks missing the broader point about durability.', 'Se concentrer uniquement sur le prix fait risquer de manquer l’enjeu de durabilité.', 'Réoriente un débat sans agressivité.'],
    ['respectful disagreement', 'n. uncount.', '/rɪˈspekt.fəl ˌdɪs.əˈɡriː.mənt/', '', 're-SPECT-ful dis-a-GREE-ment', 'désaccord respectueux', 'Healthy democracy depends on making room for calm, respectful disagreement.', 'Une démocratie saine repose sur la place laissée au désaccord calme et respectueux.', 'Ton posé et adulte.'],
  ],
  nuance: [
    ['sweeping generalisation', 'n.', '/ˈswiː.pɪŋ ˌdʒen.ər.əl.aɪˈzeɪ.ʃən/', '/ˈswiː.pɪŋ ˌdʒen.ɚ.əl.əˈzeɪ.ʃən/', 'SWEE-ping ge-ne-ra-li-SA-tion', 'généralisation excessive / raccourci', 'Beware of sweeping generalisations about entire generations or regions.', 'Méfiez-vous des généralisations hâtives sur des générations ou régions entières.', 'Orthographe UK -isation / US -ization.'],
    ['grey area', 'n.', '/ˌɡreɪ ˈeə.ri.ə/', '/ˌɡreɪ ˈer.i.ə/', 'GREY A-re-a', 'zone grise / terrain nuancé', 'Real-life ethics rarely stay black and white; most choices live in a grey area.', 'L’éthique quotidienne est rarement tout blanc ou tout noir ; presque tout est en zone grise.', 'UK « grey » vs US « gray ».'],
    ['to qualify a statement', 'v. phr.', '/ˈkwɒl.ɪ.faɪ ə ˈsteɪt.mənt/', '/ˈkwɑː.lə.faɪ ə ˈsteɪt.mənt/', 'QUA-li-fy a STATE-ment', 'nuancer une affirmation', 'Let me qualify that statement: it holds true mostly in larger metropolitan areas.', 'Permettez-moi de nuancer : cela vaut surtout dans les grandes métropoles.', 'Faux ami ! « Qualify » ici = nuancer, apporter une réserve.'],
    ['notable exception', 'n.', '/ˈnəʊ.tə.bəl ɪkˈsep.ʃən/', '/ˈnoʊ.tə.bəl ɪkˈsep.ʃən/', 'NO-ta-ble ex-CEP-tion', 'exception notable', 'While weekday cinemas are quieter, independent art-house venues are a notable exception.', 'Si les cinémas sont plus calmes en semaine, les salles indépendantes font exception.', 'Indispensable pour affiner une thèse.'],
    ['shades of nuance', 'n. pl.', '/ʃeɪdz əv ˈnjuː.ɑːns/', '/ʃeɪdz əv ˈnuː.ɑːns/', 'SHADES of NU-ance', 'fines nuances / degrés d’interprétation', 'Short headlines often erase all the shades of nuance that matter most.', 'Les titres courts effacent souvent toutes les fines nuances qui comptent vraiment.', 'Prononciation UK /ˈnjuː.ɑːns/ vs US /ˈnuː.ɑːns/.'],
  ],
  future_work: [
    ['four-day week', 'n.', '/ˌfɔː.deɪ ˈwiːk/', '/ˌfɔːr.deɪ ˈwiːk/', 'FOUR-day week', 'semaine de quatre jours', 'Several mid-sized firms piloted a four-day week and reported steadier morale.', 'Plusieurs entreprises moyennes ont testé la semaine de quatre jours avec un moral plus stable.', 'Sujet phare des débats de société actuels.'],
    ['meaningful leisure', 'n. uncount.', '/ˈmiː.nɪŋ.fəl ˈleʒ.ə/', '/ˈmiː.nɪŋ.fəl ˈliː.ʒɚ/', 'MEA-ning-ful LEI-sure', 'temps libre choisi et épanouissant', 'Shorter commutes free up hours for meaningful leisure, reading and family dinners.', 'Des trajets plus courts libèrent des heures pour des loisirs choisis et des dîners en famille.', 'Prononciation UK /ˈleʒ.ə/ vs US /ˈliː.ʒɚ/.'],
    ['job fulfilment', 'n. uncount.', '/dʒɒb fʊlˈfɪl.mənt/', '/dʒɑːb fʊlˈfɪl.mənt/', 'JOB ful-FIL-ment', 'épanouissement professionnel', 'Salary matters, yet autonomy and job fulfilment weigh just as heavily for many adults.', 'Le salaire compte, mais l’autonomie et l’épanouissement pèsent tout autant pour beaucoup.', 'UK « fulfilment » (un l) vs US « fulfillment » (deux l).'],
    ['right to disconnect', 'n. phr.', '/raɪt tə ˌdɪs.kəˈnekt/', '', 'RIGHT to dis-con-NECT', 'droit à la déconnexion', 'A clear right to disconnect helps employees genuinely recharge over weekends.', 'Un vrai droit à la déconnexion aide chacun à se ressourcer le week-end.', 'Débat très courant en Europe et pays anglophones.'],
    ['career flexibility', 'n. uncount.', '/kəˈrɪə ˌflek.səˈbɪl.ə.ti/', '/kəˈrɪr ˌflek.səˈbɪl.ə.ti/', 'ca-REER fle-xi-BI-li-ty', 'souplesse de parcours professionnel', 'Greater career flexibility allows parents and carers to stay active without burnout.', 'Une plus grande souplesse permet aux parents et aidants de travailler sans épuisement.', 'Anglais général sur la vie active.'],
  ],
  media_news: [
    ['editorial independence', 'n. uncount.', '/ˌed.ɪˈtɔː.ri.əl ˌɪn.dɪˈpen.dəns/', '/ˌed.ɪˈtɔːr.i.əl ˌɪn.dɪˈpen.dəns/', 'e-di-TO-ri-al in-de-PEN-dence', 'indépendance éditoriale', 'Readers rely on editorial independence to trust investigative reporting.', 'Les lecteurs comptent sur l’indépendance éditoriale pour croire aux enquêtes.', 'Vocabulaire presse et citoyenneté.'],
    ['clickbait headline', 'n.', '/ˈklɪk.beɪt ˈhed.laɪn/', '', 'CLICK-bait HEAD-line', 'titre racoleur / piège à clics', 'A sensational clickbait headline rarely reflects the calm facts inside the article.', 'Un titre racoleur reflète rarement les faits posés contenus dans l’article.', 'Mot courant de l’analyse médiatique.'],
    ['to cross-check a source', 'v. phr.', '/ˈkrɒs.tʃek ə sɔːs/', '/ˈkrɔːs.tʃek ə sɔːrs/', 'CROSS-check a source', 'recouper une source d’information', 'Before sharing breaking news, take thirty seconds to cross-check a second source.', 'Avant de relayer une info urgente, prenez trente secondes pour recouper la source.', 'Réflexe d’esprit critique au quotidien.'],
    ['balanced coverage', 'n. uncount.', '/ˈbæl.ənst ˈkʌv.ər.ɪdʒ/', '/ˈbæl.ənst ˈkʌv.ɚ.ɪdʒ/', 'BA-lanced CO-ve-rage', 'traitement médiatique équilibré', 'Quality public radio aims for balanced coverage rather than shouting matches.', 'La radio publique de qualité vise un traitement équilibré plutôt que la surenchère.', '« Coverage » = couverture médiatique.'],
    ['news fatigue', 'n. uncount.', '/ˈnjuːz fəˈtiːɡ/', '/ˈnuːz fəˈtiːɡ/', 'NEWS fa-TIGUE', 'lassitude face au flux continu d’actualités', 'Choosing one weekly paper helped me overcome constant news fatigue.', 'Choisir un hebdomadaire m’a aidé à dépasser la lassitude face aux infos en continu.', 'Attention : « news » est toujours singulier (« The news is… »).'],
  ],
  ethical_consume: [
    ['conscious consumer', 'n.', '/ˈkɒn.ʃəs kənˈsjuː.mə/', '/ˈkɑːn.ʃəs kənˈsuː.mɚ/', 'CON-scious con-SU-mer', 'consommateur attentif et responsable', 'Conscious consumers increasingly look at repairability before buying household goods.', 'Les consommateurs attentifs vérifient de plus en plus la réparabilité avant d’acheter.', 'Prononciation de « conscious » : /ˈkɒn.ʃəs/.'],
    ['built to last', 'adj. phr.', '/bɪlt tə lɑːst/', '/bɪlt tə læst/', 'BUILT to last', 'conçu pour durer dans le temps', 'Paying slightly more for shoes that are built to last saves money over five years.', 'Payer un peu plus pour des chaussures conçues pour durer fait économiser sur cinq ans.', 'Expression idiomatique claire et naturelle.'],
    ['fair-trade label', 'n.', '/ˌfeəˈtreɪd ˈleɪ.bəl/', '/ˌferˈtreɪd ˈleɪ.bəl/', 'FAIR-trade LA-bel', 'label commerce équitable', 'Checking for a fair-trade label on coffee and cocoa is a simple weekly habit.', 'Vérifier le label équitable sur le café et le cacao est un geste simple chaque semaine.', 'Vie quotidienne et consommation raisonnée.'],
    ['impulse purchase', 'n.', '/ˈɪm.pʌls ˈpɜː.tʃəs/', '/ˈɪm.pʌls ˈpɝː.tʃəs/', 'IM-pulse PUR-chase', 'achat impulsif', 'Waiting forty-eight hours cuts out almost every regrettable impulse purchase.', 'Attendre quarante-huit heures élimine presque tous les achats impulsifs regrettés.', '« Purchase » = achat (registre courant-soutenu).'],
    ['circular economy', 'n. phr.', '/ˈsɜː.kjə.lər ɪˈkɒn.ə.mi/', '/ˈsɝː.kjə.lɚ ɪˈkɑː.nə.mi/', 'CIR-cu-lar e-CO-no-my', 'économie circulaire (réparer, réemployer)', 'Toy libraries and repair cafés bring the circular economy into everyday street life.', 'Ludothèques et cafés-réparation font vivre l’économie circulaire au coin de la rue.', 'Vocabulaire de société contemporaine.'],
  ],
  urban_mobility: [
    ['pedestrianised street', 'n.', '/pəˈdes.tri.ə.naɪzd striːt/', '', 'pe-DES-tri-a-nised street', 'rue piétonnisée', 'Turning the market square into a pedestrianised street boosted local cafés overnight.', 'Piétonniser la place du marché a dynamisé les cafés locaux du jour au lendemain.', 'Orthographe UK -ised / US -ized.'],
    ['safe cycle lane', 'n.', '/seɪf ˈsaɪ.kəl leɪn/', '', 'SAFE CY-cle lane', 'piste cyclable sécurisée', 'Families ride to school far more willingly once a safe cycle lane is separated from traffic.', 'Les familles vont volontiers à vélo à l’école dès qu’une piste sécurisée existe.', 'UK : cycle lane · US : bike lane.'],
    ['green corridor', 'n.', '/ɡriːn ˈkɒr.ɪ.dɔː/', '/ɡriːn ˈkɔːr.ə.dɔːr/', 'GREEN COR-ri-dor', 'coulée verte / corridor arboré en ville', 'Planting a shaded green corridor cools entire districts during summer heatwaves.', 'Créer une coulée verte ombragée rafraîchit tout un quartier lors des canicules.', 'Urbanisme doux et qualité de vie.'],
    ['reliable public transit', 'n. phr.', '/rɪˈlaɪ.ə.bəl ˈpʌb.lɪk ˈtræn.zɪt/', '', 're-LI-a-ble PUB-lic TRAN-sit', 'transports en commun fiables', 'Without reliable public transit in the suburbs, reducing car use remains unrealistic.', 'Sans transports en commun fiables en périphérie, réduire la voiture reste irréaliste.', 'UK aussi : « public transport ».'],
    ['liveable city', 'n.', '/ˈlɪv.ə.bəl ˈsɪt.i/', '', 'LI-va-ble CI-ty', 'ville agréable à vivre', 'Benches, shade, quiet squares and local shops are what make a truly liveable city.', 'Bancs, ombre, places calmes et commerces font une ville vraiment agréable à vivre.', 'UK « liveable » / US « livable ».'],
  ],
  tradition_mod: [
    ['cherished custom', 'n.', '/ˈtʃer.ɪʃt ˈkʌs.təm/', '', 'CHE-rished CUS-tom', 'coutume précieuse et transmise', 'Sunday family roasts remain a cherished custom even in very busy modern households.', 'Le déjeuner dominical reste une coutume précieuse même dans des foyers très occupés.', '« Cherished » = auquel on tient profondément.'],
    ['quiet evolution', 'n.', '/ˈkwaɪ.ət ˌiː.vəˈluː.ʃən/', '/ˈkwaɪ.ət ˌev.əˈluː.ʃən/', 'QUI-et e-vo-LU-tion', 'évolution douce sans rupture brutale', 'Many heritage crafts survive best through quiet evolution rather than rigid imitation.', 'Bien des savoir-faire survivent mieux par une évolution douce que par une copie figée.', 'Prononciation UK /ˌiː.vəˈluː.ʃən/ vs US /ˌev.əˈluː.ʃən/.'],
    ['outdated convention', 'n.', '/ˌaʊtˈdeɪ.tɪd kənˈven.ʃən/', '', 'out-DA-ted con-VEN-tion', 'convention dépassée', 'Dropping an outdated convention often frees up space for warmer human contact.', 'Abandonner une convention dépassée libère souvent de la place pour plus de chaleur.', 'Contraste tradition utile vs habitude figée.'],
    ['root and branch', 'phr.', '/ˌruːt ənd ˈbrɑːntʃ/', '/ˌruːt ənd ˈbræntʃ/', 'ROOT and branch', 'de fond en comble / intégralement', 'Reform doesn’t always mean changing a tradition root and branch; small tweaks work wonders.', 'Réformer ne veut pas toujours dire tout changer de fond en comble ; de petits ajustements suffisent.', 'Idiome britannique élégant.'],
    ['continuity and change', 'n. phr.', '/ˌkɒn.tɪˈnjuː.ə.ti ənd tʃeɪndʒ/', '/ˌkɑːn.təˈnuː.ə.ti ənd tʃeɪndʒ/', 'con-ti-NU-i-ty and change', 'équilibre entre continuité et changement', 'Every healthy culture negotiates a living balance between continuity and change.', 'Chaque culture vivante négocie un équilibre entre continuité et changement.', 'Formule clé de débat culturel C1.'],
  ],
  polls_testimony: [
    ['eyewitness account', 'n.', '/ˈaɪ.wɪt.nəs əˈkaʊnt/', '', 'EYE-wit-ness a-CCOUNT', 'témoignage direct', 'An eyewitness account brings vivid humanity, though memory can still blur details.', 'Un témoignage direct apporte une humanité vive, même si la mémoire peut flouter des détails.', 'Évaluation nuancée des récits.'],
    ['sample size', 'n.', '/ˈsɑːm.pəl saɪz/', '/ˈsæm.pəl saɪz/', 'SAM-ple size', 'taille de l’échantillon d’un sondage', 'Always glance at the sample size before treating a quick poll as public consensus.', 'Regardez toujours la taille de l’échantillon avant de prendre un sondage pour un consensus.', 'Esprit critique sur les sondages dans la presse.'],
    ['leading question', 'n.', '/ˌliː.dɪŋ ˈkwes.tʃən/', '', 'LEA-ding QUES-tion', 'question orientée qui influence la réponse', 'A poorly phrased leading question can skew a survey’s result by twenty points.', 'Une question orientée mal formulée peut fausser un sondage de vingt points.', 'Expression courante en débat et journalisme.'],
    ['anecdotal evidence', 'n. uncount.', '/ˌæn.ɪkˈdəʊ.təl ˈev.ɪ.dəns/', '/ˌæn.ɪkˈdoʊ.təl ˈev.ɪ.dəns/', 'a-nec-DO-tal E-vi-dence', 'simple témoignage isolé (non statistique)', 'Personal stories are moving, yet anecdotal evidence alone shouldn’t drive broad policy.', 'Les récits personnels touchent, mais des cas isolés ne suffisent pas à fonder une règle générale.', 'Attention : « evidence » est indénombrable (jamais « evidences »).'],
    ['margin of error', 'n. phr.', '/ˌmɑː.dʒɪn əv ˈer.ə/', '/ˌmɑːr.dʒɪn əv ˈer.ɚ/', 'MAR-gin of ER-ror', 'marge d’erreur', 'When two options sit within the margin of error, the poll is effectively a tie.', 'Quand deux choix restent dans la marge d’erreur, le sondage indique en fait une égalité.', 'Lecture lucide de l’actualité.'],
  ],
  civic_social: [
    ['echo chamber', 'n.', '/ˈek.əʊ ˌtʃeɪm.bə/', '/ˈek.oʊ ˌtʃeɪm.bɚ/', 'E-cho CHAM-ber', 'chambre d’écho (entre-soi d’opinions)', 'Stepping outside our usual echo chamber takes effort, yet keeps our thinking sharp.', 'Sortir de sa chambre d’écho demande un effort, mais garde l’esprit vif.', 'Concept courant de débat civique contemporain.'],
    ['civil public square', 'n. phr.', '/ˈsɪv.əl ˈpʌb.lɪk skweə/', '/ˈsɪv.əl ˈpʌb.lɪk skwer/', 'CI-vil PUB-lic square', 'espace public apaisé et courtois', 'Good moderation helps turn noisy comment threads back into a civil public square.', 'Une bonne modération aide à transformer des fils bruyants en espace public courtois.', '« Civil » ici = courtois, respectueux.'],
    ['outrage cycle', 'n.', '/ˈaʊt.reɪdʒ ˈsaɪ.kəl/', '', 'OUT-rage CY-cle', 'emballement d’indignation rapide', 'Pausing before replying breaks the reflex of the daily outrage cycle.', 'Prendre une pause avant de répondre casse le réflexe de l’indignation permanente.', 'Analyse lucide du débat public.'],
    ['constructive dialogue', 'n. uncount.', '/kənˈstrʌk.tɪv ˈdaɪ.ə.lɒɡ/', '/kənˈstrʌk.tɪv ˈdaɪ.ə.lɑːɡ/', 'con-STRUC-tive DI-a-logue', 'dialogue constructif', 'Face-to-face neighbourhood meetings often restore constructive dialogue immediately.', 'Les réunions de quartier en personne restaurent souvent aussitôt un dialogue constructif.', 'Évite la polarisation stérile.'],
    ['good-faith exchange', 'n.', '/ˌɡʊdˈfeɪθ ɪksˈtʃeɪndʒ/', '', 'GOOD-faith ex-CHANGE', 'échange de bonne foi', 'You can disagree sharply and still have a warm, good-faith exchange.', 'On peut diverger nettement tout en gardant un échange chaleureux et de bonne foi.', 'Expression phare du débat anglophone C1.'],
  ],
  angle_concession: [
    ['to grant a point', 'v. phr.', '/ɡrɑːnt ə pɔɪnt/', '/ɡrænt ə pɔɪnt/', 'GRANT a point', 'concéder un point à son interlocuteur', 'I’ll readily grant your point about convenience; my concern is purely long-term cost.', 'Je vous concède volontiers la commodité ; mon souci porte uniquement sur le coût durable.', 'Formule très élégante de concession.'],
    ['all the same', 'adv. phr.', '/ɔːl ðə seɪm/', '', 'ALL the same', 'malgré tout / tout de même', 'It’s a minor detail; all the same, clarifying it now prevents friction later.', 'C’est un détail mineur ; malgré tout, le clarifier maintenant évite des frictions.', 'Connecteur oral fluide et idiomatique.'],
    ['by contrast', 'adv. phr.', '/baɪ ˈkɒn.trɑːst/', '/baɪ ˈkɑːn.træst/', 'by CON-trast', 'en revanche / par contraste', 'Rail bookings rose steadily; by contrast, short domestic flights levelled off.', 'Les réservations de train ont monté ; en revanche, les vols courts ont stagné.', 'Ne pas traduire « par contre » par « by against » !'],
    ['having said that', 'phr.', '/ˌhæv.ɪŋ ˈsed ðæt/', '', 'HA-ving SAID that', 'cela étant dit', 'The plan looks solid—having said that, we should still check local feedback.', 'Le plan semble solide ; cela étant dit, nous devrions recueillir les avis locaux.', 'L’un des marqueurs les plus naturels de l’anglais parlé.'],
    ['on balance', 'adv. phr.', '/ɒn ˈbæl.əns/', '/ɑːn ˈbæl.əns/', 'on BA-lance', 'tout bien pesé / en fin de compte', 'On balance, the benefits to community life outweigh the short-term disruption.', 'Tout bien pesé, les bénéfices pour la vie locale l’emportent sur la gêne passagère.', 'Formule de synthèse C1 incontournable.'],
  ],
  angle_pros_cons: [
    ['clear upside', 'n.', '/klɪər ˈʌp.saɪd/', '/klɪr ˈʌp.saɪd/', 'CLEAR UP-side', 'avantage net / aspect positif', 'One clear upside of slower travel is arriving rested rather than frazzled.', 'Un avantage net du voyage plus lent est d’arriver reposé plutôt qu’épuisé.', 'S’oppose directement à « downside ».'],
    ['unintended drawback', 'n.', '/ˌʌn.ɪnˈten.dɪd ˈdrɔː.bæk/', '', 'un-in-TEN-ded DRAW-back', 'inconvénient imprévu / effet secondaire', 'A sensible debate looks honestly at any unintended drawback before voting.', 'Un débat sérieux examine honnêtement tout inconvénient imprévu avant de voter.', '« Drawback » = inconvénient (plus idiomatique que « inconvenience »).'],
    ['delicate trade-off', 'n.', '/ˈdel.ɪ.kət ˈtreɪd.ɒf/', '/ˈdel.ɪ.kət ˈtreɪd.ɔːf/', 'DE-li-cate TRADE-off', 'compromis délicat entre deux biens', 'Every public choice involves a delicate trade-off between speed, cost and fairness.', 'Tout choix public implique un compromis délicat entre rapidité, coût et équité.', 'Mot central pour peser le pour et le contre.'],
    ['net benefit', 'n.', '/net ˈben.ɪ.fɪt/', '', 'NET BE-ne-fit', 'bénéfice global net', 'Once initial habits adjust, pedestrian streets deliver a clear net benefit for residents.', 'Une fois les habitudes ajustées, les rues piétonnes offrent un bénéfice net aux habitants.', 'Clarté analytique.'],
    ['long-term payoff', 'n.', '/ˌlɒŋ.tɜːm ˈpeɪ.ɒf/', '/ˌlɔːŋ.tɝːm ˈpeɪ.ɔːf/', 'LONG-term PAY-off', 'retombée positive à long terme', 'Investing in parks and libraries has a priceless long-term payoff for young people.', 'Investir dans parcs et bibliothèques offre une retombée inestimable à long terme.', 'Idiome clair et expressif.'],
  ],
  angle_common_ground: [
    ['shared common ground', 'n. phr.', '/ʃeəd ˈkɒm.ən ɡraʊnd/', '/ʃerd ˈkɑː.mən ɡraʊnd/', 'SHARED COM-mon ground', 'terrain d’entente partagé', 'Even lively opponents usually discover far more shared common ground than expected.', 'Même des contradicteurs vifs découvrent souvent bien plus de terrain d’entente que prévu.', 'Base de toute synthèse constructive.'],
    ['to paraphrase accurately', 'v. phr.', '/ˈpær.ə.freɪz ˈæk.jə.rət.li/', '/ˈper.ə.freɪz ˈæk.jɚ.ət.li/', 'PA-ra-phrase AC-cu-rate-ly', 'reformuler fidèlement sans déformer', 'Paraphrasing someone’s point accurately shows you listened before replying.', 'Reformuler fidèlement l’argument de l’autre montre que vous avez écouté avant de répondre.', 'Technique d’écoute stratégique.'],
    ['core concern', 'n.', '/kɔː kənˈsɜːn/', '/kɔːr kənˈsɝːn/', 'CORE con-CERN', 'préoccupation centrale', 'Stripping away the jargon reveals that both groups share the exact same core concern.', 'En écartant le bruit, on voit que les deux groupes partagent la même préoccupation centrale.', 'Clarifie instantanément un débat.'],
    ['to bridge a divide', 'v. phr.', '/brɪdʒ ə dɪˈvaɪd/', '', 'BRIDGE a di-VIDE', 'jeter un pont entre deux positions', 'Local listening forums can bridge a divide that online comments only deepen.', 'Les forums d’écoute locaux peuvent combler un fossé que les commentaires creusent.', 'Verbe métaphorique très idiomatique.'],
    ['point of convergence', 'n. phr.', '/pɔɪnt əv kənˈvɜː.dʒəns/', '/pɔɪnt əv kənˈvɝː.dʒəns/', 'POINT of con-VER-gence', 'point de convergence', 'Let’s note our points of convergence first, then tackle the two open questions.', 'Notons d’abord nos points de convergence, puis abordons les deux questions ouvertes.', 'Structure efficacement toute discussion.'],
  ],
  angle_evidence: [
    ['everyday illustration', 'n.', '/ˈev.ri.deɪ ˌɪl.əˈstreɪ.ʃən/', '', 'EV-ry-day il-lus-TRA-tion', 'illustration tirée de la vie quotidienne', 'One vivid everyday illustration often persuades more than a dense page of figures.', 'Une illustration vivante du quotidien convainc souvent plus qu’une page dense de chiffres.', 'Rend un argument accessible et mémorable.'],
    ['grounded in experience', 'adj. phr.', '/ˈɡraʊn.dɪd ɪn ɪkˈspɪə.ri.əns/', '/ˈɡraʊn.dɪd ɪn ɪkˈspɪr.i.əns/', 'GROUN-ded in ex-PE-ri-ence', 'ancré dans l’expérience réelle', 'Her argument felt compelling because it was clearly grounded in daily experience.', 'Son argument convainquait car il était clairement ancré dans le vécu quotidien.', 'Opposé à « purely theoretical ».'],
    ['case in point', 'n. phr.', '/ˌkeɪs ɪn ˈpɔɪnt/', '', 'CASE in point', 'cas concret qui illustre parfaitement le propos', 'Small town markets can thrive again—our neighbouring town is a perfect case in point.', 'Les marchés de petites villes peuvent revivre : la ville voisine en est une illustration parfaite.', 'Locution C1 ultra-naturelle.'],
    ['to back up a claim', 'v. phr.', '/bæk ʌp ə kleɪm/', '', 'BACK up a claim', 'étayer une affirmation par des faits', 'Whenever you make a bold claim, be ready to back it up with a concrete fact.', 'Dès que vous avancez une thèse forte, soyez prêt à l’étayer par un fait concret.', 'Phrasal verb essentiel de l’argumentation.'],
    ['telling detail', 'n.', '/ˈtel.ɪŋ ˈdiː.teɪl/', '', 'TEL-ling DE-tail', 'détail révélateur', 'One telling detail from the survey stood out: commuters valued reliability above speed.', 'Un détail révélateur du sondage ressortait : les usagers préféraient la fiabilité à la vitesse.', '« Telling » ici = éloquent, révélateur.'],
  ],
};

export const DEBATE_SPOTS: SpotTuple[] = [
  ['nuance', '/ˈnjuː.ɑːns/', '/ˈnuː.ɑːns/', 'yod /juː/ UK vs /uː/ US', 'En RP britannique on entend « nyou-aans » ; en américain « nou-aans ».'],
  ['controversy', '/ˈkɒn.trə.vɜː.si/', '/ˈkɑːn.trə.vɝː.si/', 'accent tonique mobile', 'Accent sur la 1re syllabe (CON-tro-ver-sy) très majoritaire en US et fréquent en UK moderne.'],
  ['leisure', '/ˈleʒ.ə/', '/ˈliː.ʒɚ/', 'voyelle /e/ UK vs /iː/ US', 'Voyelle brève en britannique (LE-jeuh), voyelle longue en américain (LEE-jeur).'],
  ['albeit', '/ɔːlˈbiː.ɪt/', '', '3 syllabes nettes', 'Prononcez « all-BEE-it », jamais en deux syllabes !'],
  ['thoroughly', '/ˈθʌr.ə.li/', '/ˈθɝː.oʊ.li/', '« th » sourd + terminaison', 'Soufflez doucement le « th » /θ/ et ne prononcez jamais le « gh » muet.'],
  ['rhetoric', '/ˈret.ər.ɪk/', '/ˈret.ɚ.ɪk/', '« h » muet + accent 1re syllabe', 'Prononcez RE-to-ric, jamais « rhé-to-RIQUE » avec accent final.'],
];

export const DEBATE_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['public transport', '/ˈpʌb.lɪk ˈtræn.spɔːt/', 'public transit', '/ˈpʌb.lɪk ˈtræn.zɪt/', 'transports en commun'],
  ['cycle lane', '/ˈsaɪ.kəl leɪn/', 'bike lane', '/ˈbaɪk leɪn/', 'piste cyclable'],
  ['to table an idea (discuss)', '/ˈteɪ.bəl/', 'to table an idea (postpone)', '/ˈteɪ.bəl/', 'mettre en débat (UK) / ajourner (US)'],
];

export const DEBATE_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['He made a very sensible remark about the law. (= émotif ?)', 'He made a very sensible (= raisonnable) / sensitive (= délicat) remark.', '« Sensible » = plein de bon sens ; « sensitive » = sensible / délicat.'],
  ['We must qualify this candidate’s opinion. (= noter ?)', 'We should qualify (= nuancer) that broad claim slightly.', '« To qualify a claim » = apporter une nuance, pas donner une note.'],
  ['We have many evidences for this argument.', 'We have strong evidence (= indénombrable) for this view.', '« Evidence » ne prend jamais de « -s » ni d’article « an ».'],
];

const D6 = 'Débats d’opinion & Argumentation';

const BASES: Array<{
  titleFr: string;
  titleEn: string;
  pack: RawVocab[];
  altPack: RawVocab[];
  place: [string, string];
  role: [string, string];
  topic: [string, string];
  subs: [string, string, string];
}> = [
  { titleFr: 'Construire une argumentation équilibrée', titleEn: 'Building a Balanced Argument', pack: DEBATE_PACKS.balanced_arg, altPack: DEBATE_PACKS.nuance, place: ['in a structured public debate', 'lors d’un débat d’idées structuré'], role: ['thoughtful panellist', 'intervenant réfléchi'], topic: ['building a balanced argument', 'la construction d’une argumentation équilibrée'], subs: ['Poser une thèse claire et mesurée', 'Examiner les deux faces d’un enjeu', 'Arbitrer entre priorités concurrentes'] },
  { titleFr: 'Réfuter un argument avec courtoisie', titleEn: 'Countering an Argument Politely', pack: DEBATE_PACKS.rebuttal, altPack: DEBATE_PACKS.balanced_arg, place: ['during a lively roundtable', 'lors d’une table ronde animée'], role: ['discussion partner', 'interlocuteur de débat'], topic: ['courteous counterarguments', 'la réfutation courtoise d’un argument'], subs: ['Valider l’écoute avant d’objecter', 'Déceler une hypothèse fragile', 'Recadrer sur l’enjeu essentiel'] },
  { titleFr: 'Nuancer une généralisation hâtive', titleEn: 'Qualifying a Hasty Generalisation', pack: DEBATE_PACKS.nuance, altPack: DEBATE_PACKS.polls_testimony, place: ['in an editorial discussion', 'lors d’un échange critique'], role: ['columnist', 'chroniqueur d’opinion'], topic: ['qualifying sweeping generalisations', 'la nuance face aux généralisations hâtives'], subs: ['Repérer les raccourcis excessifs', 'Introduire zones grises et exceptions', 'Affiner le degré de certitude'] },
  { titleFr: 'Débattre de l’avenir du travail et du temps libre', titleEn: 'Debating the Future of Work and Leisure', pack: DEBATE_PACKS.future_work, altPack: DEBATE_PACKS.balanced_arg, place: ['at a civic forum on work and life', 'lors d’un forum sur travail et temps libre'], role: ['fellow speaker', 'interlocuteur du forum'], topic: ['the future of work and leisure', 'l’avenir du travail et du temps libre'], subs: ['Débattre de la semaine de quatre jours', 'Repenser loisirs choisis et déconnexion', 'Comparer souplesse et épanouissement'] },
  { titleFr: 'Analyser le rôle des médias et de l’information', titleEn: 'Analysing Media and Everyday News', pack: DEBATE_PACKS.media_news, altPack: DEBATE_PACKS.polls_testimony, place: ['at a media-literacy salon', 'lors d’un café-débat sur les médias'], role: ['journalist', 'journaliste invité'], topic: ['media literacy and balanced reporting', 'le rôle des médias et de l’information'], subs: ['Évaluer l’indépendance éditoriale', 'Déjouer les titres racoleurs', 'Recouper ses sources sans fatigue'] },
  { titleFr: 'Discuter des choix de consommation responsable', titleEn: 'Discussing Ethical Consumer Choices', pack: DEBATE_PACKS.ethical_consume, altPack: DEBATE_PACKS.balanced_arg, place: ['at a local citizen discussion', 'lors d’une rencontre citoyenne locale'], role: ['local shopkeeper', 'commerçant engagé'], topic: ['ethical everyday consumption', 'les choix de consommation responsable'], subs: ['Privilégier la durabilité réelle', 'Freiner les achats impulsifs', 'Soutenir labels et économie circulaire'] },
  { titleFr: 'Débattre de l’urbanisme et de la mobilité douce', titleEn: 'Debating Urban Design and Soft Mobility', pack: DEBATE_PACKS.urban_mobility, altPack: DEBATE_PACKS.rebuttal, place: ['at a neighbourhood town-hall debate', 'lors d’une réunion publique de quartier'], role: ['resident speaker', 'habitant participant au débat'], topic: ['liveable cities and soft mobility', 'l’urbanisme et la mobilité douce'], subs: ['Débattre de la piétonnisation', 'Concilier vélo, marche et transports', 'Imaginer une ville verte et respirable'] },
  { titleFr: 'Questionner les traditions face à la modernité', titleEn: 'Questioning Tradition vs Modernity', pack: DEBATE_PACKS.tradition_mod, altPack: DEBATE_PACKS.nuance, place: ['in a cultural ideas evening', 'lors d’une soirée d’idées culturelles'], role: ['cultural historian', 'intervenant culturel'], topic: ['tradition and modern evolution', 'le dialogue entre tradition et modernité'], subs: ['Distinguer coutume vivante et habitude figée', 'Penser l’évolution sans rupture', 'Trouver l’équilibre continuité-changement'] },
  { titleFr: 'Évaluer la fiabilité d’un témoignage ou d’un sondage', titleEn: 'Weighing Testimony and Public Polls', pack: DEBATE_PACKS.polls_testimony, altPack: DEBATE_PACKS.media_news, place: ['in a critical-thinking workshop', 'lors d’un atelier d’esprit critique'], role: ['survey analyst', 'analyste d’enquêtes publiques'], topic: ['evaluating testimony and public polls', 'la fiabilité des témoignages et sondages'], subs: ['Distinction cas isolé vs échantillon', 'Repérer les questions orientées', 'Lire une marge d’erreur avec lucidité'] },
  { titleFr: 'Discuter de l’impact des réseaux sociaux sur le débat civique', titleEn: 'Discussing How Social Media Shapes Public Debate', pack: DEBATE_PACKS.civic_social, altPack: DEBATE_PACKS.media_news, place: ['at a civic conversation café', 'lors d’un débat civique ouvert'], role: ['forum moderator', 'modérateur de débat'], topic: ['social media and civic conversation', 'l’impact des réseaux sur le débat civique'], subs: ['Sortir des chambres d’écho', 'Résister aux cycles d’indignation', 'Restaurer un échange de bonne foi'] },
];

const CONTEXTS: Array<{
  fr: string;
  en: string;
  detailFr: string;
  pack: RawVocab[];
  altPack: RawVocab[];
  action: [string, string];
  subs: [string, string, string];
}> = [
  { fr: 'connecteurs logiques et concessions fines', en: 'Logical Connectors and Subtle Concessions', detailFr: 'la structuration rigoureuse d’un débat oral ou écrit', pack: DEBATE_PACKS.angle_concession, altPack: DEBATE_PACKS.nuance, action: ['using subtle concessions and connectors', 'manier concessions et connecteurs logiques'], subs: ['Concéder un point sans céder sur le fond', 'Articuler contrastes et transitions fluides', 'Synthétiser tout bien pesé'] },
  { fr: 'peser le pour et le contre avec mesure', en: 'Weighing Pros and Cons Thoughtfully', detailFr: 'la capacité à présenter plusieurs angles sans caricature', pack: DEBATE_PACKS.angle_pros_cons, altPack: DEBATE_PACKS.balanced_arg, action: ['weighing pros and cons thoughtfully', 'peser le pour et le contre avec mesure'], subs: ['Identifier avantages nets et effets secondaires', 'Analyser les compromis délicats', 'Évaluer les retombées à long terme'] },
  { fr: 'reformuler pour vérifier l’accord', en: 'Paraphrasing to Check Common Ground', detailFr: 'l’écoute stratégique et la synthèse en discussion', pack: DEBATE_PACKS.angle_common_ground, altPack: DEBATE_PACKS.rebuttal, action: ['paraphrasing to find common ground', 'reformuler pour dégager un terrain d’entente'], subs: ['Reformuler fidèlement la pensée de l’autre', 'Identifier les points de convergence', 'Jeter un pont entre avis opposés'] },
  { fr: 'illustrer une thèse par des faits du quotidien', en: 'Supporting a Point with Everyday Evidence', detailFr: 'la clarté argumentative fondée sur le concret', pack: DEBATE_PACKS.angle_evidence, altPack: DEBATE_PACKS.polls_testimony, action: ['supporting claims with concrete illustrations', 'étayer une thèse par des faits concrets'], subs: ['Choisir un cas concret parlant', 'Étayer chaque affirmation avec rigueur', 'Mettre en relief un détail révélateur'] },
];

const ID_SLOTS: Array<[id: number, baseIdx: number, ctxIdx: number]> = [
  [401, 0, 0], [408, 1, 0], [411, 2, 0], [414, 3, 0], [417, 4, 0], [424, 5, 0], [427, 6, 0], [430, 7, 0], [433, 8, 0], [440, 9, 0],
  [443, 0, 1], [446, 1, 1], [449, 2, 1], [456, 3, 1], [459, 4, 1], [462, 5, 1], [465, 6, 1], [472, 7, 1], [475, 8, 1], [478, 9, 1],
  [481, 0, 2], [488, 1, 2], [491, 2, 2], [494, 3, 2], [497, 4, 2], [504, 5, 2], [507, 6, 2], [510, 7, 2], [513, 8, 2], [520, 9, 2],
  [523, 0, 3], [526, 1, 3], [529, 2, 3],
];

export const BATCH6_C1_DEBATE: BatchModuleSpec[] = ID_SLOTS.map(([id, bIdx, cIdx]) => {
  const b = BASES[bIdx];
  const c = CONTEXTS[cIdx];
  const fillerPack = cIdx === 0 ? DEBATE_PACKS.angle_pros_cons : DEBATE_PACKS.angle_concession;
  const secondFiller = bIdx % 2 === 0 ? DEBATE_PACKS.angle_evidence : DEBATE_PACKS.angle_common_ground;
  const packs: [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]] = [
    b.pack,
    c.pack,
    b.altPack,
    c.altPack === b.pack ? fillerPack : c.altPack,
    bIdx % 3 === 0 ? DEBATE_PACKS.civic_social : secondFiller,
    id >= 501 ? DEBATE_PACKS.rebuttal : DEBATE_PACKS.balanced_arg,
  ];
  // Guarantee 6 distinct packs so zero vocab duplicates appear inside a single module
  const seen = new Set<RawVocab[]>();
  const allPools = [
    b.pack, c.pack, b.altPack, c.altPack,
    DEBATE_PACKS.angle_concession, DEBATE_PACKS.angle_pros_cons,
    DEBATE_PACKS.angle_common_ground, DEBATE_PACKS.angle_evidence,
    DEBATE_PACKS.balanced_arg, DEBATE_PACKS.rebuttal, DEBATE_PACKS.nuance,
  ];
  const unique6: RawVocab[][] = [];
  for (const p of [...packs, ...allPools]) {
    if (!seen.has(p)) {
      seen.add(p);
      unique6.push(p);
      if (unique6.length === 6) break;
    }
  }
  const lvl = id >= 501 ? 'C1' : 'B2–C1';
  return mkSpec({
    id,
    domain: D6,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Maîtriser le vocabulaire nuancé, les tournures argumentatives ${lvl} et les échanges posés liés à « ${b.titleFr.toLowerCase()} » dans le cadre de ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Manier inversions, concessions fines, modalité épistémique et verbes introducteurs de niveau ${lvl}.`,
      `Conduire 20 dialogues argumentatifs réalistes ${b.place[1]} avec tact et rigueur.`,
      `Valider chaque nuance à travers 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: DEBATE_SPOTS,
    ukUs: DEBATE_UK_US,
    ff: DEBATE_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
