import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

export const CULTADV_PACKS: Record<string, RawVocab[]> = {
  docs_features: [
    ['compelling storytelling', 'n. uncount.', '/kəmˈpel.ɪŋ ˈstɔː.ri.tel.ɪŋ/', '/kəmˈpel.ɪŋ ˈstɔːr.i.tel.ɪŋ/', 'com-PEL-ling STO-ry-tel-ling', 'art narratif captivant', 'What lifts this documentary above the rest is its quiet, compelling storytelling.', 'Ce qui distingue ce documentaire, c’est son art narratif sobre et captivant.', 'Critique audiovisuelle B2–C1.'],
    ['investigative piece', 'n.', '/ɪnˈves.tɪ.ɡə.tɪv piːs/', '', 'in-VES-ti-ga-tive piece', 'reportage ou enquête de fond', 'That weekend radio feature was a remarkably fair investigative piece.', 'Ce reportage radio du week-end était une enquête de fond remarquablement équitable.', '« Piece » = article ou reportage journalistique.'],
    ['archival footage', 'n. uncount.', '/ɑːˈkaɪ.vəl ˈfʊt.ɪdʒ/', '/ɑːrˈkaɪ.vəl ˈfʊt.ɪdʒ/', 'ar-CHI-val FOO-tage', 'images d’archives', 'Blending rare archival footage with modern interviews brings the whole era alive.', 'Mêler de rares images d’archives à des entretiens actuels fait revivre toute l’époque.', 'Attention : « footage » est indénombrable !'],
    ['thought-provoking angle', 'n.', '/ˈθɔːt.prə.vəʊ.kɪŋ ˈæŋ.ɡəl/', '/ˈθɔːt.prə.voʊ.kɪŋ ˈæŋ.ɡəl/', 'THOUGHT-pro-vo-king AN-gle', 'angle qui donne véritablement à réfléchir', 'The director chose a thought-provoking angle instead of preaching to the audience.', 'La réalisatrice a choisi un angle stimulant plutôt que faire la morale au public.', 'Adjectif composé C1 très apprécié.'],
    ['quiet resonance', 'n. uncount.', '/ˈkwaɪ.ət ˈrez.ə.nəns/', '', 'QUI-et RE-so-nance', 'résonance discrète et durable', 'Long after the credits rolled, the closing scene stayed with me in quiet resonance.', 'Bien après le générique, la scène finale m’a accompagné d’une résonance durable.', 'Précision esthétique.'],
  ],
  heritage: [
    ['living heritage', 'n. uncount.', '/ˈlɪv.ɪŋ ˈher.ɪ.tɪdʒ/', '', 'LI-ving HE-ri-tage', 'patrimoine vivant', 'Regional music, stone dry-walls and local bakeries are all part of our living heritage.', 'Musiques régionales, murets de pierre et boulangeries font partie du patrimoine vivant.', 'Attention : « heritage » (patrimoine) ≠ « inheritance » (héritage familial).'],
    ['painstaking restoration', 'n.', '/ˈpeɪnz.teɪ.kɪŋ ˌres.tərˈeɪ.ʃən/', '/ˈpeɪnz.teɪ.kɪŋ ˌres.təˈreɪ.ʃən/', 'PAINS-ta-king res-to-RA-tion', 'restauration minutieuse', 'After five years of painstaking restoration, the historic theatre reopened its wooden doors.', 'Après cinq ans de restauration minutieuse, le théâtre historique a rouvert ses portes.', '« Painstaking » = accompli avec un soin extrême.'],
    ['layers of history', 'n. pl.', '/ˈleɪ.əz əv ˈhɪs.tər.i/', '/ˈleɪ.ɚz əv ˈhɪs.tɚ.i/', 'LA-yers of HIS-to-ry', 'strates d’histoire visibles dans un lieu', 'Walking through York or Bath feels like peeling back centuries and layers of history.', 'Se promener à York ou Bath donne le sentiment de parcourir des strates d’histoire.', 'Expression évocatrice pour le patrimoine.'],
    ['to stand witness to', 'v. phr.', '/stænd ˈwɪt.nəs tuː/', '', 'STAND WIT-ness to', 'témoigner d’une époque passée', 'The old stone bridge has stood witness to four centuries of market days.', 'Le vieux pont de pierre a été le témoin de quatre siècles de jours de marché.', 'Style soutenu et élégant.'],
    ['sense of continuity', 'n. phr.', '/sens əv ˌkɒn.tɪˈnjuː.ə.ti/', '/sens əv ˌkɑːn.təˈnuː.ə.ti/', 'SENSE of con-ti-NU-i-ty', 'sentiment de continuité historique', 'Preserving neighbourhood squares gives residents a comforting sense of continuity.', 'Préserver les places de quartier offre aux habitants un sentiment apaisant de continuité.', 'Réflexion patrimoniale.'],
  ],
  psychology: [
    ['emotional resilience', 'n. uncount.', '/ɪˈməʊ.ʃən.əl rɪˈzɪl.jəns/', '/ɪˈmoʊ.ʃən.əl rɪˈzɪl.jəns/', 'e-MO-tio-nal re-SI-lience', 'résilience émotionnelle', 'Everyday routines—sleep, walks and honest friendships—quietly build emotional resilience.', 'Les routines quotidiennes — sommeil, marche et amitiés vraies — bâtissent la résilience.', 'Psychologie du quotidien accessible.'],
    ['cognitive bias', 'n.', '/ˈkɒɡ.nə.tɪv ˈbaɪ.əs/', '/ˈkɑːɡ.nə.tɪv ˈbaɪ.əs/', 'COG-ni-tive BI-as', 'biais cognitif / raccourci mental', 'Noticing our own cognitive bias makes it easier to stay curious when we disagree.', 'Repérer nos propres biais mentaux aide à rester curieux lors d’un désaccord.', 'Prononciation de « bias » : /ˈbaɪ.əs/ (pas « bi-asse »).'],
    ['inner calm', 'n. uncount.', '/ˈɪn.ə kɑːm/', '/ˈɪn.ɚ kɑːm/', 'IN-ner calm', 'calme intérieur / sérénité', 'Spending twenty minutes reading without alerts restores a welcome inner calm.', 'Lire vingt minutes sans notifications restaure une sérénité intérieure bienvenue.', 'Bien-être simple et concret.'],
    ['to overthink things', 'v. phr.', '/ˌəʊ.vəˈθɪŋk θɪŋz/', '/ˌoʊ.vɚˈθɪŋk θɪŋz/', 'o-ver-THINK things', 'trop cogiter / se faire mille scénarios', 'When I start overthinking things late at night, writing three lines on paper settles my mind.', 'Quand je commence à trop cogiter le soir, noter trois lignes sur papier apaise mon esprit.', 'Verbe courant de la psychologie quotidienne.'],
    ['self-compassion', 'n. uncount.', '/ˌself.kəmˈpæʃ.ən/', '', 'self-com-PAS-sion', 'bienveillance envers soi-même', 'Treating yourself with the same self-compassion you’d offer a friend changes everything.', 'Se traiter avec la même bienveillance qu’on offrirait à un ami change tout.', 'Vocabulaire bien-être contemporain.'],
  ],
  gastronomy: [
    ['seasonal produce', 'n. uncount.', '/ˈsiː.zən.əl ˈprɒd.juːs/', '/ˈsiː.zən.əl ˈproʊ.duːs/', 'SEA-so-nal PRO-duce', 'produits frais de saison', 'Great rural cooking starts with vibrant seasonal produce and minimal fuss.', 'La grande cuisine de terroir commence par de beaux produits de saison sans chichi.', 'Attention : le nom « produce » porte l’accent sur la 1re syllabe !'],
    ['depth of flavour', 'n. phr.', '/depθ əv ˈfleɪ.və/', '/depθ əv ˈfleɪ.vɚ/', 'DEPTH of FLA-vour', 'profondeur aromatique / richesse de goût', 'Slow simmering for two hours gives the broth an astonishing depth of flavour.', 'Mijoter doucement deux heures donne au bouillon une profondeur aromatique étonnante.', 'UK « flavour » / US « flavor ».'],
    ['art of the table', 'n. phr.', '/ɑːt əv ðə ˈteɪ.bəl/', '/ɑːrt əv ðə ˈteɪ.bəl/', 'ART of the TA-ble', 'art de la table et convivialité', 'Across France and Britain alike, the art of the table turns meals into lasting memories.', 'En France comme en Grande-Bretagne, l’art de la table transforme les repas en souvenirs.', 'Gastronomie culturelle.'],
    ['terroir and craft', 'n. phr.', '/teəˈwɑː ənd krɑːft/', '/terˈwɑːr ənd kræft/', 'ter-ROIR and craft', 'terroir et savoir-faire artisanal', 'Independent cheesemakers celebrate local terroir and patient craft.', 'Les fromagers indépendants célèbrent le terroir local et un savoir-faire patient.', 'Le mot « terroir » s’emploie tel quel en anglais gastronomique.'],
    ['unpretentious dining', 'n. uncount.', '/ˌʌn.prɪˈten.ʃəs ˈdaɪ.nɪŋ/', '', 'un-pre-TEN-tious DI-ning', 'cuisine soignée sans prétention', 'My favourite restaurants offer unpretentious dining with warm lighting and crisp bread.', 'Mes restaurants préférés offrent une cuisine soignée sans prétention et du bon pain chaud.', 'Nuance critique très appréciée.'],
  ],
  travel_writing: [
    ['sweeping panorama', 'n.', '/ˈswiː.pɪŋ ˌpæn.əˈrɑː.mə/', '/ˈswiː.pɪŋ ˌpæn.əˈræm.ə/', 'SWEE-ping pa-no-RA-ma', 'panorama grandiose et dégagé', 'Reaching the ridge revealed a sweeping panorama of mist-wrapped valleys below.', 'Atteindre la crête dévoila un panorama grandiose sur les vallées embrumées.', 'Description littéraire de paysage.'],
    ['sense of place', 'n. phr.', '/sens əv pleɪs/', '', 'SENSE of place', 'âme d’un lieu / atmosphère singulière', 'The finest travel writing captures a vivid sense of place through tiny sensory details.', 'Les meilleurs récits de voyage saisissent l’âme d’un lieu par de petits détails sensoriels.', 'Concept clé de littérature de voyage.'],
    ['shifting light', 'n. uncount.', '/ˈʃɪf.tɪŋ laɪt/', '', 'SHIF-ting light', 'lumière changeante au fil des heures', 'Painters flock to the Scottish coast for its dramatic clouds and shifting light.', 'Les peintres viennent sur la côte écossaise pour ses nuages et sa lumière changeante.', 'Riche vocabulaire descriptif.'],
    ['weathered stonework', 'n. uncount.', '/ˈweð.əd ˈstəʊn.wɜːk/', '/ˈweð.ɚd ˈstoʊn.wɝːk/', 'WEA-thered STONE-work', 'pierre patinée par le temps', 'Golden evening sun warmed the weathered stonework of the harbour cottages.', 'Le soleil doré du soir réchauffait la pierre patinée des maisons du port.', '« Weathered » = patiné par les éléments.'],
    ['evocative prose', 'n. uncount.', '/ɪˈvɒk.ə.tɪv prəʊz/', '/ɪˈvɑː.kə.tɪv proʊz/', 'e-VO-ca-tive prose', 'prose évocatrice et vivante', 'Her travel essays combine sharp humour with deeply evocative prose.', 'Ses récits de voyage mêlent humour fin et prose profondément évocatrice.', 'Critique littéraire accessible.'],
  ],
  intergen: [
    ['generational bridge', 'n.', '/ˌdʒen.əˈreɪ.ʃən.əl brɪdʒ/', '', 'ge-ne-RA-tio-nal bridge', 'pont entre les générations', 'Shared cooking afternoons often act as the warmest generational bridge in a family.', 'Les après-midis cuisine partagés font souvent le plus beau pont entre générations.', 'Liens familiaux et société.'],
    ['lived perspective', 'n.', '/lɪvd pəˈspek.tɪv/', '/lɪvd pɚˈspek.tɪv/', 'LIVED per-SPEC-tive', 'regard nourri par l’expérience vécue', 'Listening to older relatives offers a lived perspective no textbook can replicate.', 'Écouter les aînés offre un regard vécu qu’aucun manuel ne peut remplacer.', 'Expression respectueuse et nuancée.'],
    ['mutual curiosity', 'n. uncount.', '/ˈmjuː.tʃu.əl ˌkjʊə.riˈɒs.ə.ti/', '/ˈmjuː.tʃu.əl ˌkjʊr.iˈɑː.sə.ti/', 'MU-tu-al cu-ri-O-si-ty', 'curiosité réciproque', 'Generational gaps shrink fast whenever both sides approach each other with mutual curiosity.', 'Les écarts de génération fondent dès que chacun aborde l’autre avec curiosité mutuelle.', 'Vision positive du dialogue entre âges.'],
    ['passed down through stories', 'phr.', '/pɑːst daʊn θruː ˈstɔː.riz/', '/pæst daʊn θruː ˈstɔːr.iz/', 'PASSED down through STO-ries', 'transmis par les récits', 'Family recipes and quiet values are usually passed down through stories, not lectures.', 'Recettes familiales et valeurs se transmettent par des récits plutôt que par des leçons.', 'Phrasal verb « pass down » = transmettre.'],
    ['reverse mentoring', 'n. uncount.', '/rɪˈvɜːs ˈmen.tɔː.rɪŋ/', '/rɪˈvɝːs ˈmen.tɔːr.ɪŋ/', 're-VERSE MEN-to-ring', 'apprentissage réciproque où les jeunes guident les aînés', 'Reverse mentoring works beautifully when older and younger colleagues swap real-world skills.', 'Le mentorat inversé fonctionne à merveille quand aînés et cadets échangent leurs savoir-faire.', 'Échange intergénérationnel moderne.'],
  ],
  sport_effort: [
    ['gracious in victory', 'adj. phr.', '/ˈɡreɪ.ʃəs ɪn ˈvɪk.tər.i/', '/ˈɡreɪ.ʃəs ɪn ˈvɪk.tɚ.i/', 'GRA-cious in VIC-to-ry', 'élégant et modeste dans la victoire', 'True sportsmanship means staying gracious in victory and dignified in defeat.', 'Le vrai esprit sportif consiste à rester élégant dans la victoire et digne dans la défaite.', 'Éthique sportive anglophone.'],
    ['steady perseverance', 'n. uncount.', '/ˈsted.i ˌpɜː.sɪˈvɪə.rəns/', '/ˈsted.i ˌpɝː.səˈvɪr.əns/', 'STEA-dy per-se-VE-rance', 'persévérance constante', 'Finishing a first half-marathon owes far more to steady perseverance than raw speed.', 'Terminer un premier semi-marathon doit bien plus à la persévérance qu’à la vitesse pure.', 'Sport et effort au quotidien.'],
    ['unsung teammate', 'n.', '/ˌʌnˈsʌŋ ˈtiːm.meɪt/', '', 'un-SUNG TEAM-mate', 'coéquipier discret dont le rôle est précieux', 'Every winning side relies on an unsung teammate who lifts everyone else’s game.', 'Chaque équipe qui réussit s’appuie sur un coéquipier discret qui élève le jeu des autres.', '« Unsung » = méconnu, peu célébré malgré son mérite.'],
    ['fair play', 'n. uncount.', '/ˌfeə ˈpleɪ/', '/ˌfer ˈpleɪ/', 'FAIR play', 'loyauté sportive et respect des règles', 'Applause for an opponent’s brilliant shot is the finest mark of fair play.', 'Applaudir un beau coup de l’adversaire est la plus belle marque de fair-play.', 'Valeur culturelle anglo-saxonne emblématique.'],
    ['second wind', 'n.', '/ˌsek.ənd ˈwɪnd/', '', 'SE-cond wind', 'second souffle', 'Around kilometre fifteen, the crowd’s cheering gave me a sudden second wind.', 'Vers le quinzième kilomètre, les encouragements du public m’ont donné un second souffle.', 'Idiome sportif passé dans la langue courante.'],
  ],
  pace_time: [
    ['unhurried rhythm', 'n.', '/ʌnˈhʌr.id ˈrɪð.əm/', '/ʌnˈhɝː.id ˈrɪð.əm/', 'un-HUR-ried RHY-thm', 'rythme calme et choisi', 'Reclaiming an unhurried rhythm on Sunday mornings transforms how the whole week feels.', 'Retrouver un rythme sans hâte le dimanche matin transforme le ressenti de toute la semaine.', 'Art de vivre contemporain.'],
    ['time poverty', 'n. uncount.', '/taɪm ˈpɒv.ə.ti/', '/taɪm ˈpɑː.vɚ.ti/', 'TIME PO-ver-ty', 'sentiment permanent de manquer de temps', 'Many city dwellers suffer less from lack of money than from chronic time poverty.', 'Bien des citadins souffrent moins de manque d’argent que d’une pauvreté en temps libre.', 'Expression sociologique courante en presse anglophone.'],
    ['to savour the moment', 'v. phr.', '/ˈseɪ.və ðə ˈməʊ.mənt/', '/ˈseɪ.vɚ ðə ˈmoʊ.mənt/', 'SA-vour the MO-ment', 'savourer pleinement l’instant', 'Putting the camera away for five minutes lets you actually savour the moment.', 'Ranger l’appareil photo cinq minutes permet de savourer réellement l’instant.', 'UK « savour » / US « savor ».'],
    ['intentional pause', 'n.', '/ɪnˈten.ʃən.əl pɔːz/', '', 'in-TEN-tio-nal pause', 'pause délibérée et choisie', 'Building an intentional pause between commitments keeps life from blurring together.', 'Glisser une pause choisie entre deux engagements empêche les journées de se confondre.', 'Réflexion sur le temps choisi.'],
    ['richness of routine', 'n. phr.', '/ˈrɪtʃ.nəs əv ruːˈtiːn/', '', 'RICH-ness of rou-TINE', 'beauté discrète des rituels quotidiens', 'A morning walk and fresh coffee show the quiet richness of a simple routine.', 'Une marche matinale et un café frais révèlent la richesse discrète d’une routine simple.', 'Style littéraire accessible.'],
  ],
  craft_makers: [
    ['patient craftsmanship', 'n. uncount.', '/ˈpeɪ.ʃənt ˈkrɑːfts.mən.ʃɪp/', '/ˈpeɪ.ʃənt ˈkræfts.mən.ʃɪp/', 'PA-tient CRAFTS-man-ship', 'savoir-faire artisanal patient', 'You can feel the patient craftsmanship in a hand-planed wooden table immediately.', 'On sent immédiatement le savoir-faire artisanal dans une table en bois rabotée à la main.', 'Vocabulaire de l’artisanat.'],
    ['creative spark', 'n.', '/kriˈeɪ.tɪv spɑːk/', '/kriˈeɪ.tɪv spɑːrk/', 'cre-A-tive spark', 'étincelle créative', 'Stepping away from routine errands often rekindles a dormant creative spark.', 'S’éloigner des tâches répétitives rallume souvent une étincelle créative endormie.', 'Créativité au quotidien.'],
    ['tactile satisfaction', 'n. uncount.', '/ˈtæk.taɪl ˌsæt.ɪsˈfæk.ʃən/', '/ˈtæk.təl ˌsæt.ɪsˈfæk.ʃən/', 'TAC-tile sa-tis-FAC-tion', 'plaisir concret du travail manuel', 'Shaping clay or mending wool brings a tactile satisfaction screens never provide.', 'Façonner l’argile ou repriser la laine offre un plaisir concret que nul écran ne donne.', 'Artisanat et loisirs manuels.'],
    ['independent maker', 'n.', '/ˌɪn.dɪˈpen.dənt ˈmeɪ.kə/', '/ˌɪn.dɪˈpen.dənt ˈmeɪ.kɚ/', 'in-de-PEN-dent MA-ker', 'artisan créateur indépendant', 'Autumn craft fairs are a joy for meeting independent makers face to face.', 'Les salons d’automne sont parfaits pour rencontrer des artisans créateurs en personne.', 'Terme anglophone moderne pour artisan-créateur.'],
    ['imperfect charm', 'n. uncount.', '/ɪmˈpɜː.fekt tʃɑːm/', '/ɪmˈpɝː.fekt tʃɑːrm/', 'im-PER-fect charm', 'charme singulier du fait-main', 'Tiny variations in glaze give handmade bowls an unmistakable imperfect charm.', 'De minuscules nuances d’émail donnent aux bols faits main un charme unique.', 'Sensibilité esthétique.'],
  ],
  press_podcasts: [
    ['long-form journalism', 'n. uncount.', '/ˌlɒŋ.fɔːm ˈdʒɜː.nə.lɪ.zəm/', '/ˌlɔːŋ.fɔːrm ˈdʒɝː.nə.lɪ.zəm/', 'LONG-form JOUR-na-li-sm', 'journalisme au long cours / grands articles', 'Sunday broadsheets remain a haven for thoughtful long-form journalism.', 'Les grands journaux du dimanche restent un refuge pour le journalisme au long cours.', 'Presse internationale anglophone.'],
    ['nuanced commentary', 'n. uncount.', '/ˈnjuː.ɑːnst ˈkɒm.ən.tər.i/', '/ˈnuː.ɑːnst ˈkɑː.mən.ter.i/', 'NU-anced COM-men-ta-ry', 'analyse nuancée et approfondie', 'I subscribe to two international podcasts purely for their calm, nuanced commentary.', 'Je suis deux podcasts internationaux uniquement pour leurs analyses calmes et nuancées.', 'Écoute critique active.'],
    ['foreign correspondent', 'n.', '/ˈfɒr.ən ˌkɒr.ɪˈspɒn.dənt/', '/ˈfɔːr.ən ˌkɔːr.əˈspɑːn.dənt/', 'FO-reign cor-res-PON-dent', 'correspondant à l’étranger', 'Listening to a seasoned foreign correspondent illuminates everyday life far beyond headlines.', 'Écouter un correspondant aguerri éclaire la vie locale bien au-delà des gros titres.', 'Attention : le « g » de « foreign » est muet !'],
    ['curated weekly digest', 'n.', '/kjʊəˈreɪ.tɪd ˈwiːk.li ˈdaɪ.dʒest/', '/kjʊˈreɪ.t̬ɪd ˈwiːk.li ˈdaɪ.dʒest/', 'cu-RA-ted WEEK-ly DI-gest', 'sélection hebdomadaire choisie', 'A curated weekly digest keeps you well informed without checking news every hour.', 'Une sélection hebdomadaire tient bien informé sans consulter l’actualité à chaque heure.', 'Prononciation du nom « digest » : accent sur DI-.'],
    ['fresh perspective', 'n.', '/freʃ pəˈspek.tɪv/', '/freʃ pɚˈspek.tɪv/', 'FRESH per-SPEC-tive', 'regard neuf et stimulant', 'Reading newspapers from another country immediately gives you a fresh perspective on home.', 'Lire la presse d’un autre pays offre aussitôt un regard neuf sur son propre pays.', 'Ouverture internationale.'],
  ],
  angle_precision: [
    ['exact mot juste', 'n. phr.', '/ɪɡˈzækt ˌməʊ ˈʒuːst/', '/ɪɡˈzækt ˌmoʊ ˈʒuːst/', 'ex-ACT word choice', 'mot juste et précis', 'Choosing “wistful” rather than just “sad” gives your description remarkable precision.', 'Choisir « wistful » plutôt que simplement « sad » donne une précision remarquable.', 'Finesse lexicale C1.'],
    ['vivid imagery', 'n. uncount.', '/ˈvɪv.ɪd ˈɪm.ɪ.dʒər.i/', '/ˈvɪv.ɪd ˈɪm.ɪ.dʒɚ.i/', 'VI-vid I-ma-ge-ry', 'images fortes et évocatrices', 'Her vivid imagery made us almost smell the salt air and woodsmoke of the village.', 'Ses images vivantes nous faisaient presque sentir l’air marin et le feu de bois.', 'Style descriptif avancé.'],
    ['subtle shade of meaning', 'n. phr.', '/ˈsʌt.əl ʃeɪd əv ˈmiː.nɪŋ/', '', 'SUB-tle SHADE of MEA-ning', 'nuance fine de sens', 'Distinguishing “historic” from “historical” shows real command of subtle shades of meaning.', 'Distinguer « historic » de « historical » montre une vraie maîtrise des nuances.', 'Exemple classique de précision C1.'],
    ['understated elegance', 'n. uncount.', '/ˌʌn.dəˈsteɪ.tɪd ˈel.ɪ.ɡəns/', '/ˌʌn.dɚˈsteɪ.t̬ɪd ˈel.ə.ɡəns/', 'un-der-STA-ted E-le-gance', 'élégance sobre sans ostentation', 'Good English prose prizes understated elegance over flashy adjectives.', 'La belle prose anglaise préfère l’élégance sobre aux adjectifs tape-à-l’œil.', 'Idéal stylistique anglophone.'],
    ['sensory detail', 'n.', '/ˈsen.sər.i ˈdiː.teɪl/', '/ˈsen.sɚ.i ˈdiː.teɪl/', 'SEN-so-ry DE-tail', 'détail sensoriel (son, texture, lumière)', 'One concrete sensory detail anchors an entire paragraph in the reader’s imagination.', 'Un seul détail sensoriel concret ancre tout un paragraphe dans l’imaginaire.', 'Outil narratif puissant.'],
  ],
  angle_reflection: [
    ['personal takeaway', 'n.', '/ˈpɜː.sən.əl ˈteɪk.ə.weɪ/', '/ˈpɝː.sən.əl ˈteɪk.ə.weɪ/', 'PER-so-nal TAKE-a-way', 'enseignement personnel retenu', 'My main personal takeaway from the exhibition was how patience shapes lasting beauty.', 'Mon principal enseignement de cette exposition est combien la patience façonne la beauté.', 'Synthèse personnelle naturelle.'],
    ['with the benefit of hindsight', 'phr.', '/wɪð ðə ˈben.ɪ.fɪt əv ˈhaɪnd.saɪt/', '', 'with the BE-ne-fit of HIND-sight', 'avec le recul du temps', 'With the benefit of hindsight, slowing down that year was the wisest choice I made.', 'Avec le recul, ralentir cette année-là a été le choix le plus sage que j’aie fait.', 'Locution réflexive C1 par excellence.'],
    ['to resonate deeply', 'v. phr.', '/ˈrez.ə.neɪt ˈdiːp.li/', '', 'RE-so-nate DEEP-ly', 'résonner profondément en soi', 'That essay about neighbourhood bookshops resonated deeply with my own memories.', 'Cet essai sur les librairies de quartier a profondément résonné avec mes souvenirs.', 'Exprime l’adhésion sensible.'],
    ['coherent arc', 'n.', '/kəʊˈhɪə.rənt ɑːk/', '/koʊˈhɪr.ənt ɑːrk/', 'co-HE-rent arc', 'fil conducteur cohérent d’une réflexion', 'Opening with an anecdote and closing with a broader question gives your talk a coherent arc.', 'Ouvrir par une anecdote et conclure par une question large donne un fil conducteur solide.', 'Structure d’exposé personnel.'],
    ['quiet shift in outlook', 'n. phr.', '/ˈkwaɪ.ət ʃɪft ɪn ˈaʊt.lʊk/', '', 'QUI-et SHIFT in OUT-look', 'changement discret de regard sur la vie', 'Sometimes a single conversation sparks a quiet shift in outlook that lasts for years.', 'Parfois une seule conversation déclenche un changement discret de regard pour des années.', 'Nuance introspective.'],
  ],
  angle_crosscult: [
    ['cultural lens', 'n.', '/ˈkʌl.tʃər.əl lenz/', '/ˈkʌl.tʃɚ.əl lenz/', 'CUL-tu-ral lens', 'prisme culturel', 'Looking at hospitality through another cultural lens reveals habits we usually take for granted.', 'Observer l’hospitalité à travers un autre prisme culturel révèle nos habitudes tacites.', 'Comparaison ouverte et curieuse.'],
    ['shared affinity', 'n.', '/ʃeəd əˈfɪn.ə.ti/', '/ʃerd əˈfɪn.ə.ti/', 'SHARED af-FI-ni-ty', 'affinité culturelle partagée', 'French and British readers share a deep affinity for neighbourhood bookshops and satire.', 'Lecteurs français et britanniques partagent une affinité profonde pour les librairies et la satire.', 'Souligne les passerelles culturelles.'],
    ['fascinating contrast', 'n.', '/ˈfæs.ɪ.neɪ.tɪŋ ˈkɒn.trɑːst/', '/ˈfæs.ə.neɪ.t̬ɪŋ ˈkɑːn.træst/', 'FAS-ci-na-ting CON-trast', 'contraste fascinant sans jugement', 'Comparing how meals are paced in Lyon, London and Boston offers a fascinating contrast.', 'Comparer le rythme des repas à Lyon, Londres et Boston offre un contraste fascinant.', 'Regard curieux sans hiérarchie.'],
    ['lost in translation', 'adj. phr.', '/lɒst ɪn trænzˈleɪ.ʃən/', '/lɔːst ɪn trænzˈleɪ.ʃən/', 'LOST in trans-LA-tion', 'qui perd une nuance en passant d’une langue à l’autre', 'Certain affectionate French phrases get slightly lost in translation unless you explain the mood.', 'Certaines formules françaises affectueuses perdent une nuance si l’on n’explique pas l’ambiance.', 'Idiome interculturel célèbre.'],
    ['open-minded comparison', 'n.', '/ˌəʊ.pənˈmaɪn.dɪd kəmˈpær.ɪ.sən/', '/ˌoʊ.pənˈmaɪn.dɪd kəmˈper.ɪ.sən/', 'o-pen-MIN-ded com-PA-ri-son', 'comparaison curieuse et sans cliché', 'An open-minded comparison celebrates differences without reducing any country to stereotypes.', 'Une comparaison ouverte célèbre les différences sans réduire aucun pays aux clichés.', 'Éthique interculturelle.'],
  ],
  angle_group_lead: [
    ['to invite quieter voices', 'v. phr.', '/ɪnˈvaɪt ˈkwaɪ.ə.tə ˈvɔɪ.sɪz/', '/ɪnˈvaɪt ˈkwaɪ.ə.t̬ɚ ˈvɔɪ.sɪz/', 'in-VITE QUI-e-ter VOI-ces', 'donner la parole aux participants plus discrets', 'Great moderators gently invite quieter voices so no single person dominates the circle.', 'Les bons animateurs invitent les voix plus discrètes afin que personne ne monopolise la parole.', 'Animation bienveillante d’un groupe.'],
    ['open-ended prompt', 'n.', '/ˌəʊ.pənˈen.dɪd prɒmpt/', '/ˌoʊ.pənˈen.dɪd prɑːmpt/', 'o-pen-EN-ded prompt', 'question ouverte qui relance l’échange', 'Starting with an open-ended prompt immediately sparks richer stories than yes-or-no questions.', 'Commencer par une question ouverte suscite aussitôt des récits bien plus riches.', 'Technique d’animation culturelle.'],
    ['to weave threads together', 'v. phr.', '/wiːv θredz təˈɡeð.ə/', '/wiːv θredz təˈɡeð.ɚ/', 'WEAVE threads to-GE-ther', 'relier ensemble les idées des participants', 'At the end, she wove everyone’s comments together into one memorable closing thought.', 'À la fin, elle a relié les apports de chacun dans une conclusion mémorable.', 'Métaphore élégante de synthèse.'],
    ['lively exchange', 'n.', '/ˈlaɪv.li ɪksˈtʃeɪndʒ/', '', 'LIVE-ly ex-CHANGE', 'échange animé et stimulant', 'Our book club evening turned into such a lively exchange that we almost missed the last tram.', 'Notre soirée club de lecture a été si animée que nous avons failli rater le dernier tram.', 'Convivialité intellectuelle.'],
    ['respectful curiosity', 'n. uncount.', '/rɪˈspekt.fəl ˌkjʊə.riˈɒs.ə.ti/', '/rɪˈspekt.fəl ˌkjʊr.iˈɑː.sə.ti/', 're-SPECT-ful cu-ri-O-si-ty', 'curiosité respectueuse de chaque parcours', 'Leading a group with respectful curiosity makes everyone eager to return next month.', 'Animer un groupe avec une curiosité respectueuse donne envie à chacun de revenir.', 'Clé de tout cercle culturel.'],
  ],
};

export const CULTADV_SPOTS: SpotTuple[] = [
  ['heritage', '/ˈher.ɪ.tɪdʒ/', '', '« h » aspiré + 1re syllabe', 'Prononcez « HE-ri-tidge », jamais « hé-ri-TAGE ».'],
  ['produce (n.)', '/ˈprɒd.juːs/', '/ˈproʊ.duːs/', 'accent nom vs verbe', 'Nom (produits frais) : PRO-duce ; verbe (produire) : pro-DUCE !'],
  ['bias', '/ˈbaɪ.əs/', '', '2 syllabes /aɪ.ə/', 'Prononcez « BAÏ-eus », et non « bi-as ».'],
  ['foreign', '/ˈfɒr.ən/', '/ˈfɔːr.ən/', '« g » totalement muet', 'Prononcez « FO-reun », ne faites jamais entendre le « g ».'],
  ['aesthetic', '/iːsˈθet.ɪk/', '/esˈθet.ɪk/', '« th » sourd /θ/', 'Accent sur THE : « is-THE-tic » (UK) ou « es-THE-tic » (US).'],
  ['cuisine', '/kwɪˈziːn/', '', 'voyelle longue finale /iː/', 'Prononcez « kwi-ZINE », accent sur la 2e syllabe.'],
];

export const CULTADV_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['savour / flavour', '/ˈseɪ.və/', 'savor / flavor', '/ˈseɪ.vɚ/', 'savourer / saveur (-our UK vs -or US)'],
  ['broadsheet (quality paper)', '/ˈbrɔːd.ʃiːt/', 'long-form paper', '/ˈlɔːŋ.fɔːrm ˈpeɪ.pɚ/', 'grand quotidien de référence'],
  ['artisan / craftsperson', '/ˌɑː.tɪˈzæn/', 'independent maker', '/ˈmeɪ.kɚ/', 'artisan créateur'],
];

export const CULTADV_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['This old abbey is a precious inheritance.', 'This old abbey is precious cultural heritage (= patrimoine).', '« Heritage » = patrimoine collectif ; « inheritance » = héritage financier/familial.'],
  ['He gave a very comprehensive speech (= compréhensif ?).', 'He gave a comprehensive (= complet, exhaustif) / empathetic (= compréhensif) talk.', '« Comprehensive » = complet et détaillé, jamais « compréhensif » !'],
  ['I saw a great documentary about actual society.', 'I saw a great documentary about current / contemporary (= actuelle) society.', '« Actual » = réel, effectif ; pour « actuel », dites toujours « current ».'],
];

const D9 = 'Culture, Société & Récit avancé';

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
  { titleFr: 'Analyser un documentaire ou un reportage', titleEn: 'Discussing Documentaries and Features', pack: CULTADV_PACKS.docs_features, altPack: CULTADV_PACKS.press_podcasts, place: ['after a documentary screening', 'après la projection d’un documentaire'], role: ['documentary enthusiast', 'amateur de documentaires'], topic: ['analysing documentaries and features', 'l’analyse d’un documentaire ou reportage'], subs: ['Évaluer narration et rigueur d’enquête', 'Commenter archives et choix de réalisation', 'Partager la résonance d’un film réel'] },
  { titleFr: 'Parler d’histoire culturelle et de patrimoine', titleEn: 'Cultural Heritage and Living History', pack: CULTADV_PACKS.heritage, altPack: CULTADV_PACKS.travel_writing, place: ['at a heritage walking tour', 'lors d’une visite patrimoniale'], role: ['heritage guide', 'guide du patrimoine'], topic: ['cultural heritage and living history', 'l’histoire culturelle et le patrimoine'], subs: ['Évoquer patrimoine vivant et restauration', 'Lire les strates historiques d’une ville', 'Relier mémoire des lieux et vie actuelle'] },
  { titleFr: 'Discuter de psychologie du quotidien et de bien-être', titleEn: 'Everyday Psychology and Well-Being', pack: CULTADV_PACKS.psychology, altPack: CULTADV_PACKS.pace_time, place: ['in a thoughtful café conversation', 'lors d’une discussion posée au café'], role: ['thoughtful friend', 'ami attentif'], topic: ['everyday psychology and well-being', 'la psychologie du quotidien et le bien-être'], subs: ['Cultiver résilience et calme intérieur', 'Repérer biais mentaux et ruminations', 'Pratiquer une bienveillance lucide'] },
  { titleFr: 'Explorer la gastronomie, le terroir et l’art de la table', titleEn: 'Gastronomy, Local Produce and Dining', pack: CULTADV_PACKS.gastronomy, altPack: CULTADV_PACKS.craft_makers, place: ['at a regional dining table', 'à une table de cuisine de terroir'], role: ['gastronomy lover', 'amateur de gastronomie'], topic: ['gastronomy, terroir and dining', 'la gastronomie, le terroir et l’art de la table'], subs: ['Décrire produits de saison et profondeur de goût', 'Célébrer savoir-faire et cuisine sans prétention', 'Partager le plaisir de l’art de la table'] },
  { titleFr: 'Décrire des paysages et récits de voyage littéraires', titleEn: 'Travel Writing and Vivid Landscapes', pack: CULTADV_PACKS.travel_writing, altPack: CULTADV_PACKS.heritage, place: ['at a travel-literature evening', 'lors d’une soirée récits de voyage'], role: ['travel reader', 'lecteur de récits de voyage'], topic: ['travel writing and vivid landscapes', 'les paysages et récits de voyage littéraires'], subs: ['Saisir lumière changeante et grands panoramas', 'Traduire l’âme singulière d’un lieu', 'Allier détail sensoriel et prose vivante'] },
  { titleFr: 'Évoquer les relations intergénérationnelles', titleEn: 'Intergenerational Relationships', pack: CULTADV_PACKS.intergen, altPack: CULTADV_PACKS.psychology, place: ['at a multigenerational community table', 'lors d’une rencontre intergénérationnelle'], role: ['older or younger relative', 'proche d’une autre génération'], topic: ['intergenerational relationships', 'les relations entre générations'], subs: ['Bâtir des ponts entre âges et vécus', 'Transmettre récits et savoirs mutuels', 'Encourager la curiosité réciproque'] },
  { titleFr: 'Discuter du sport, de l’effort et de l’esprit d’équipe', titleEn: 'Sportsmanship, Effort and Teamwork', pack: CULTADV_PACKS.sport_effort, altPack: CULTADV_PACKS.psychology, place: ['after a club match or run', 'après une course ou un match de club'], role: ['club teammate', 'coéquipier sportif'], topic: ['sportsmanship, effort and teamwork', 'le sport, l’effort et l’esprit d’équipe'], subs: ['Célébrer fair-play et élégance sportive', 'Parler d’endurance et de second souffle', 'Valoriser le collectif et les rôles discrets'] },
  { titleFr: 'Réfléchir au rythme de vie et au temps choisi', titleEn: 'Reflections on Pace of Life and Time', pack: CULTADV_PACKS.pace_time, altPack: CULTADV_PACKS.psychology, place: ['on a quiet Sunday afternoon walk', 'lors d’une promenade calme le dimanche'], role: ['reflective friend', 'ami réfléchi'], topic: ['pace of life and intentional time', 'le rythme de vie et le temps choisi'], subs: ['Questionner la course permanente au temps', 'Créer des pauses choisies et des rituels', 'Savourer la richesse d’un rythme apaisé'] },
  { titleFr: 'Parler de créativité, d’artisanat et de savoir-faire', titleEn: 'Creativity, Craftsmanship and Makers', pack: CULTADV_PACKS.craft_makers, altPack: CULTADV_PACKS.gastronomy, place: ['at a local makers’ studio', 'dans un atelier d’artisans locaux'], role: ['independent craftsperson', 'artisan créateur'], topic: ['creativity and craftsmanship', 'la créativité, l’artisanat et le savoir-faire'], subs: ['Apprécier patience et beauté du fait-main', 'Décrire le plaisir concret des métiers manuels', 'Entretenir son étincelle créative'] },
  { titleFr: 'Échanger autour de la presse internationale et des podcasts', titleEn: 'Talking About International Press and Podcasts', pack: CULTADV_PACKS.press_podcasts, altPack: CULTADV_PACKS.docs_features, place: ['at a Sunday press and podcast club', 'autour de la presse et des podcasts'], role: ['avid listener and reader', 'lecteur de presse internationale'], topic: ['international press and podcasts', 'la presse internationale et les podcasts'], subs: ['Découvrir le journalisme au long cours', 'Apprécier correspondants et analyses calmes', 'Croiser les regards internationaux'] },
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
  { fr: 'précision lexicale et nuances descriptives', en: 'Lexical Precision and Descriptive Nuance', detailFr: 'le choix du mot juste au-delà des adjectifs basiques', pack: CULTADV_PACKS.angle_precision, altPack: CULTADV_PACKS.travel_writing, action: ['choosing precise, vivid descriptive English', 'affiner sa précision lexicale et descriptive'], subs: ['Trouver le mot juste au-delà des clichés', 'Enrichir ses phrases de détails sensoriels', 'Cultiver une élégance sobre et précise'] },
  { fr: 'partager une réflexion personnelle structurée', en: 'Sharing a Structured Personal Reflection', detailFr: 'l’expression approfondie d’une expérience humaine', pack: CULTADV_PACKS.angle_reflection, altPack: CULTADV_PACKS.psychology, action: ['sharing a structured personal reflection', 'partager une réflexion personnelle structurée'], subs: ['Articuler ressenti, recul et enseignement', 'Construire un fil conducteur fluide', 'Formuler ce qui a fait évoluer son regard'] },
  { fr: 'comparaisons culturelles entre mondes francophone et anglophone', en: 'Cross-Cultural Comparisons', detailFr: 'le regard curieux et informé sur les cultures', pack: CULTADV_PACKS.angle_crosscult, altPack: CULTADV_PACKS.heritage, action: ['making insightful cross-cultural comparisons', 'comparer avec finesse cultures francophone et anglophone'], subs: ['Observer habitudes et valeurs sans cliché', 'Repérer affinités et contrastes savoureux', 'Expliquer les nuances culturelles intraduisibles'] },
  { fr: 'animer un échange de groupe vivant', en: 'Leading a Lively Group Discussion', detailFr: 'l’art de relancer et d’inclure chaque participant', pack: CULTADV_PACKS.angle_group_lead, altPack: CULTADV_PACKS.press_podcasts, action: ['leading a lively, inclusive group discussion', 'animer un échange culturel vivant et inclusif'], subs: ['Relancer par des questions ouvertes', 'Donner place aux voix plus discrètes', 'Tisser ensemble les apports en conclusion'] },
];

const ID_SLOTS: Array<[id: number, baseIdx: number, ctxIdx: number]> = [
  [404, 0, 0], [407, 1, 0], [410, 2, 0], [413, 3, 0], [420, 4, 0], [423, 5, 0], [426, 6, 0], [429, 7, 0], [436, 8, 0], [439, 9, 0],
  [442, 0, 1], [445, 1, 1], [452, 2, 1], [455, 3, 1], [458, 4, 1], [461, 5, 1], [468, 6, 1], [471, 7, 1], [474, 8, 1], [477, 9, 1],
  [484, 0, 2], [487, 1, 2], [490, 2, 2], [493, 3, 2], [500, 4, 2], [503, 5, 2], [506, 6, 2], [509, 7, 2], [516, 8, 2], [519, 9, 2],
  [522, 0, 3], [525, 1, 3],
];

export const BATCH6_C1_CULTURE: BatchModuleSpec[] = ID_SLOTS.map(([id, bIdx, cIdx]) => {
  const b = BASES[bIdx];
  const c = CONTEXTS[cIdx];
  const seen = new Set<RawVocab[]>();
  const candidates = [
    b.pack, c.pack, b.altPack, c.altPack,
    CULTADV_PACKS.angle_precision, CULTADV_PACKS.angle_reflection,
    CULTADV_PACKS.angle_crosscult, CULTADV_PACKS.angle_group_lead,
    CULTADV_PACKS.docs_features, CULTADV_PACKS.heritage, CULTADV_PACKS.pace_time,
  ];
  const unique6: RawVocab[][] = [];
  for (const p of candidates) {
    if (!seen.has(p)) {
      seen.add(p);
      unique6.push(p);
      if (unique6.length === 6) break;
    }
  }
  const lvl = id >= 501 ? 'C1' : 'B2–C1';
  return mkSpec({
    id,
    domain: D9,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Maîtriser le vocabulaire descriptif, la finesse analytique ${lvl} et les échanges culturels liés à « ${b.titleFr.toLowerCase()} » dans le cadre de ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Employer avec justesse participiales, phrases clivées, passif distancié et précision collocationnelle ${lvl}.`,
      `Conduire 20 dialogues culturels nuancés ${b.place[1]} avec aisance et sens du récit.`,
      `Valider chaque acquisition grâce à 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: CULTADV_SPOTS,
    ukUs: CULTADV_UK_US,
    ff: CULTADV_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
