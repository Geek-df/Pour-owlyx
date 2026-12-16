import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

const D13 = 'Relations humaines, Négociation & Leadership';

const LEADERSHIP_PACKS: Record<string, RawVocab[]> = {
  negotiation: [
    ['shared alignment', 'n. uncount.', '/ʃeəd əˈlaɪn.mənt/', '/ʃerd əˈlaɪn.mənt/', 'SHARED a-LIGN-ment', 'alignement réel sur des objectifs communs', 'Lasting agreements grow out of shared alignment rather than pressure at the eleventh hour.', 'Les accords durables naissent d’un alignement réel plutôt que d’une pression de dernière minute.', 'Le « g » de « alignment » est muet.'],
    ['mutual concession', 'n.', '/ˈmjuː.tʃu.əl kənˈseʃ.ən/', '', 'MU-tu-al con-CES-sion', 'concession réciproque équilibrée', 'Careful mutual concession allowed both partners to leave the table feeling respected.', 'Des concessions réciproques mesurées ont permis à chacun de repartir respecté.', 'Clé de la négociation coopérative.'],
    ['underlying interest', 'n.', '/ˌʌn.dəˈlaɪ.ɪŋ ˈɪn.trəst/', '/ˌʌn.dɚˈlaɪ.ɪŋ ˈɪn.trəst/', 'un-der-LY-ing IN-te-rest', 'besoin profond derrière une demande', 'Asking why something matters uncovers the underlying interest behind a rigid demand.', 'Demander pourquoi un point compte révèle le besoin profond sous une demande figée.', 'Principe de la négociation raisonnée.'],
    ['room for manoeuvre', 'n. phr.', '/ruːm fə məˈnuː.və/', '/ruːm fɚ məˈnuː.vɚ/', 'ROOM for ma-NOEU-vre', 'marge de manœuvre constructive', 'Keeping a little room for manoeuvre avoids backing either side into a corner.', 'Garder une marge de manœuvre évite de pousser qui que ce soit dans une impasse.', 'UK « manoeuvre » vs US « maneuver ».'],
    ['to hammer out an agreement', 'v. phr.', '/ˈhæm.ər aʊt ən əˈɡriː.mənt/', '/ˈhæm.ɚ aʊt ən əˈɡriː.mənt/', 'HAM-mer out an a-GREE-ment', 'élaborer patiemment un accord solide', 'Over two calm afternoons, the committee hammered out an agreement everyone could endorse.', 'En deux après-midis calmes, le comité a forgé un accord que chacun pouvait soutenir.', 'Verbe à particule très idiomatique.'],
  ],
  mediation: [
    ['calm de-escalation', 'n. uncount.', '/kɑːm ˌdiː.es.kəˈleɪ.ʃən/', '/kɑːm ˌdiː.es.kəˈleɪ.ʃən/', 'CALM de-es-ca-LA-tion', 'désescalade apaisée d’une tension', 'Lowering one’s voice and pace is often the first step toward calm de-escalation.', 'Baisser la voix et ralentir le débit est souvent le premier pas vers la désescalade.', 'Le « l » de « calm » est muet : /kɑːm/.'],
    ['honest broker', 'n.', '/ˈɒn.ɪst ˈbrəʊ.kə/', '/ˈɑː.nɪst ˈbroʊ.kɚ/', 'HO-nest BRO-ker', 'médiateur impartial reconnu par tous', 'Because she listened without taking sides, both teams trusted her as an honest broker.', 'Parce qu’elle écoutait sans parti pris, les deux équipes la voyaient comme une médiatrice fiable.', 'Expression diplomatique classique.'],
    ['to clear the air', 'v. phr.', '/klɪə ði eə/', '/klɪr ði er/', 'CLEAR the air', 'dissiper un malentendu et assainir l’atmosphère', 'A candid twenty-minute walk did more to clear the air than a dozen stiff messages.', 'Une marche franche de vingt minutes a mieux dissipé le malentendu que dix messages raides.', 'Idiome essentiel des relations humaines.'],
    ['common purpose', 'n. uncount.', '/ˌkɒm.ən ˈpɜː.pəs/', '/ˌkɑː.mən ˈpɝː.pəs/', 'COM-mon PUR-pose', 'but partagé qui dépasse le différend', 'Reminding participants of their common purpose helps personal friction fade.', 'Rappeler le but partagé aide les frictions personnelles à s’estomper.', 'Pivot de sortie de crise.'],
    ['constructive reset', 'n.', '/kənˈstrʌk.tɪv ˈriː.set/', '', 'con-STRUC-tive RE-set', 'nouveau départ apaisé et clair', 'They agreed on a constructive reset with clearer check-ins for the coming season.', 'Ils ont convenu d’un nouveau départ constructif avec des points réguliers plus clairs.', 'Formule relationnelle positive.'],
  ],
  mentoring: [
    ['thoughtful leadership', 'n. uncount.', '/ˈθɔːt.fəl ˈliː.də.ʃɪp/', '/ˈθɔːt.fəl ˈliː.dɚ.ʃɪp/', 'THOUGHT-ful LEA-der-ship', 'leadership réfléchi et bienveillant', 'Thoughtful leadership creates an atmosphere where people dare to ask honest questions.', 'Un leadership réfléchi crée un climat où chacun ose poser des questions franches.', '« Thoughtful » = attentif, réfléchi.'],
    ['generous mentoring', 'n. uncount.', '/ˈdʒen.ər.əs ˈmen.tɔː.rɪŋ/', '/ˈdʒen.ɚ.əs ˈmen.tɔːr.ɪŋ/', 'GE-ne-rous MEN-to-ring', 'accompagnement généreux d’un pair', 'Generous mentoring shares hard-won lessons without trying to mould a carbon copy.', 'Un mentorat généreux transmet l’expérience sans chercher à fabriquer un clone.', 'Transmission humaine de haut niveau.'],
    ['candid feedback', 'n. uncount.', '/ˈkæn.dɪd ˈfiːd.bæk/', '', 'CAN-did FEED-back', 'retour franc, précis et bienveillant', 'Candid feedback works best when it is specific, timely, and plainly rooted in care.', 'Un retour franc porte ses fruits lorsqu’il est précis, opportun et bienveillant.', 'Attention : « feedback » est toujours indénombrable !'],
    ['quiet encouragement', 'n. uncount.', '/ˈkwaɪ.ət ɪnˈkʌr.ɪdʒ.mənt/', '/ˈkwaɪ.ət ɪnˈkɝː.ɪdʒ.mənt/', 'QUI-et en-COU-rage-ment', 'encouragement discret qui donne confiance', 'One line of quiet encouragement before a big talk can steady someone’s nerves completely.', 'Un mot d’encouragement discret avant un discours suffit à apaiser le trac.', 'Prononciation : /ɪnˈkʌr.ɪdʒ.mənt/.'],
    ['leading by example', 'n. phr.', '/ˈliː.dɪŋ baɪ ɪɡˈzɑːm.pəl/', '/ˈliː.dɪŋ baɪ ɪɡˈzæm.pəl/', 'LEA-ding by ex-AM-ple', 'montrer l’exemple par ses propres actes', 'Leading by example earns far deeper respect than issuing grand speeches.', 'Montrer l’exemple suscite un respect bien plus profond que de grands discours.', 'UK /ɪɡˈzɑːm.pəl/ vs US /ɪɡˈzæm.pəl/.'],
  ],
  emotional_iq: [
    ['emotional tact', 'n. uncount.', '/ɪˈməʊ.ʃən.əl tækt/', '/ɪˈmoʊ.ʃən.əl tækt/', 'e-MO-tio-nal tact', 'tact émotionnel dans les échanges délicats', 'Emotional tact lets you deliver unwelcome news with honesty and unmistakable kindness.', 'Le tact émotionnel permet d’annoncer une nouvelle difficile avec franchise et humanité.', 'Qualité relationnelle majeure.'],
    ['empathetic listening', 'n. uncount.', '/ˌem.pəˈθet.ɪk ˈlɪs.ən.ɪŋ/', '', 'em-pa-THE-tic LIS-te-ning', 'écoute empathique sans interruption', 'Empathetic listening resists the urge to jump straight into advice before understanding.', 'L’écoute empathique résiste à l’envie de donner des conseils avant d’avoir compris.', 'Le « t » de « listening » est muet.'],
    ['self-composure', 'n. uncount.', '/ˌself.kəmˈpəʊ.ʒə/', '/ˌself.kəmˈpoʊ.ʒɚ/', 'SELF-com-PO-sure', 'maîtrise calme de ses émotions', 'Her quiet self-composure steadied everyone else when plans changed unexpectedly.', 'Sa maîtrise calme a rassuré tout le groupe lorsque le programme a changé.', 'Prononciation : /kəmˈpəʊ.ʒə(r)/.'],
    ['to acknowledge feelings', 'v. phr.', '/əkˈnɒl.ɪdʒ ˈfiː.lɪŋz/', '/əkˈnɑː.lɪdʒ ˈfiː.lɪŋz/', 'ac-KNOW-ledge FEE-lings', 'reconnaître explicitement le ressenti de l’autre', 'Taking ten seconds to acknowledge feelings clears the path for practical problem-solving.', 'Prendre dix secondes pour reconnaître le ressenti ouvre la voie aux solutions.', 'Orthographe attentive : « acknowledge ».'],
    ['measured boundaries', 'n. pl.', '/ˈmeʒ.əd ˈbaʊn.dər.iz/', '/ˈmeʒ.ɚd ˈbaʊn.dɚ.iz/', 'MEA-sured BOUN-da-ries', 'limites posées avec calme et clarté', 'Setting measured boundaries protects both kindness and sustainable energy.', 'Poser des limites mesurées protège à la fois la bienveillance et l’énergie durable.', 'Communication saine et mature.'],
  ],
  sceptical: [
    ['quiet credibility', 'n. uncount.', '/ˈkwaɪ.ət ˌkred.əˈbɪl.ə.ti/', '', 'QUI-et cre-di-BI-li-ty', 'crédibilité tranquille bâtie sur les faits', 'Admitting where a plan has limits builds quiet credibility far faster than hype.', 'Reconnaître les limites d’un projet bâtit une crédibilité solide bien plus vite que l’emphase.', 'Clé face à un public exigeant.'],
    ['to address doubts head-on', 'v. phr.', '/əˈdres daʊts hedˈɒn/', '/əˈdres daʊts hedˈɑːn/', 'ad-DRESS doubts head-ON', 'aborder les doutes franchement sans détour', 'Choosing to address doubts head-on won instant respect from the sceptical audience.', 'Aborder les doutes sans détour a aussitôt gagné le respect de la salle sceptique.', 'Le « b » de « doubt » est muet : /daʊt/.'],
    ['plain-spoken evidence', 'n. uncount.', '/ˌpleɪnˈspəʊ.kən ˈev.ɪ.dəns/', '/ˌpleɪnˈspoʊ.kən ˈev.ə.dəns/', 'PLAIN-spo-ken E-vi-dence', 'faits clairs exposés sans jargon', 'Plain-spoken evidence persuades cautious listeners better than lofty promises.', 'Des faits exposés simplement convainquent un public prudent mieux que de grandes promesses.', 'Attention : « evidence » est indénombrable !'],
    ['patient reassurance', 'n. uncount.', '/ˈpeɪ.ʃənt ˌriː.əˈʃʊə.rəns/', '/ˈpeɪ.ʃənt ˌriː.əˈʃʊr.əns/', 'PA-tient re-as-SU-rance', 'réassurance calme et concrète', 'Patient reassurance invites sceptical listeners to test an idea step by step.', 'Une réassurance patiente invite les sceptiques à éprouver une idée étape par étape.', 'Tonalité posée C2.'],
    ['earned trust', 'n. uncount.', '/ɜːnd trʌst/', '/ɝːnd trʌst/', 'EARNED trust', 'confiance méritée par la constance', 'Earned trust grows slowly through kept promises and transparent follow-through.', 'La confiance méritée grandit lentement par les promesses tenues et la constance.', 'Formule sobre et forte.'],
  ],
  intercultural: [
    ['cross-cultural fluency', 'n. uncount.', '/ˌkrɒsˈkʌl.tʃər.əl ˈfluː.ən.si/', '/ˌkrɔːsˈkʌl.tʃɚ.əl ˈfluː.ən.si/', 'CROSS-CUL-tu-ral FLU-en-cy', 'aisance interculturelle dans les échanges', 'Cross-cultural fluency means adapting tone and directness without losing your own warmth.', 'L’aisance interculturelle consiste à ajuster ton et franchise sans perdre sa chaleur.', 'Atout clé dans le monde anglophone.'],
    ['indirect politeness', 'n. uncount.', '/ˌɪn.daɪˈrekt pəˈlaɪt.nəs/', '/ˌɪn.dəˈrekt pəˈlaɪt.nəs/', 'in-di-RECT po-LITE-ness', 'politesse indirecte propre à l’anglais', 'Understanding British indirect politeness helps you hear “I might reconsider” as a firm warning.', 'Comprendre la politesse indirecte britannique aide à décoder une mise en garde feutrée.', 'Indispensable entre Londres, Dublin, Sydney et New York.'],
    ['diplomatic directness', 'n. uncount.', '/ˌdɪp.ləˈmæt.ɪk daɪˈrekt.nəs/', '/ˌdɪp.ləˈmæt.ɪk dəˈrekt.nəs/', 'di-plo-MA-tic di-RECT-ness', 'franchise claire enveloppée de tact', 'Diplomatic directness bridges the gap between bluntness and vague hesitation.', 'La franchise diplomatique jette un pont entre rudesse et hésitation floue.', 'Équilibre relationnel international.'],
    ['unwritten custom', 'n.', '/ʌnˈrɪt.ən ˈkʌs.təm/', '', 'un-WRI-tten CUS-tom', 'usage social tacite d’un pays', 'Observing an unwritten custom—like offering a hand or bringing tea—shows genuine respect.', 'Respecter un usage tacite local témoigne d’une attention sincère.', 'Notez : « custom » (coutume) ≠ « habit » (habitude personnelle).'],
    ['warm hospitality', 'n. uncount.', '/wɔːm ˌhɒs.pɪˈtæl.ə.ti/', '/wɔːrm ˌhɑːs.pɪˈtæl.ə.ti/', 'WARM hos-pi-TA-li-ty', 'accueil chaleureux et naturel', 'Warm hospitality bridges cultural differences faster than any handbook of etiquette.', 'Un accueil chaleureux franchit les écarts culturels plus vite que tout manuel.', 'Universel dans les cultures anglophones.'],
  ],
  salon: [
    ['sparkling repartee', 'n. uncount.', '/ˈspɑː.klɪŋ ˌrep.ɑːˈtiː/', '/ˈspɑːr.klɪŋ ˌrep.ɑːrˈtiː/', 'SPAR-kling re-par-TEE', 'répartie vive et légère en conversation', 'Dinner flew by in a stream of warm anecdotes and sparkling repartee.', 'Le dîner a filé entre anecdotes chaleureuses et réparties vives.', 'Emprunt élégant : /ˌrep.ɑːˈtiː/.'],
    ['gracious host', 'n.', '/ˈɡreɪ.ʃəs həʊst/', '/ˈɡreɪ.ʃəs hoʊst/', 'GRA-cious host', 'hôte attentionné qui met chacun à l’aise', 'A gracious host quietly draws the shyest guest into the heart of the conversation.', 'Un hôte attentif attire discrètement l’invité le plus timide au cœur de l’échange.', 'Art de recevoir anglophone.'],
    ['curious follow-up', 'n.', '/ˈkjʊə.ri.əs ˈfɒl.əʊ.ʌp/', '/ˈkjʊr.i.əs ˈfɑː.loʊ.ʌp/', 'CU-ri-ous FO-llow-up', 'question de relance curieuse et sincère', 'One curious follow-up question shows more wit than a prepared monologue.', 'Une seule question de relance sincère montre plus d’esprit qu’un monologue préparé.', 'Secret des grands causeurs.'],
    ['light-hearted anecdote', 'n.', '/ˌlaɪtˈhɑː.tɪd ˈæn.ɪk.dəʊt/', '/ˌlaɪtˈhɑːr.tɪd ˈæn.ɪk.doʊt/', 'LIGHT-HEAR-ted A-nec-dote', 'anecdote légère et bien placée', 'A brief, light-hearted anecdote lifted the mood at the far end of the table.', 'Une courte anecdote légère a détendu l’atmosphère à l’autre bout de la table.', 'Accent initial : « A-nec-dote ».'],
    ['effortless rapport', 'n. uncount.', '/ˈef.ət.ləs ræˈpɔː/', '/ˈef.ɚt.ləs ræˈpɔːr/', 'EF-fort-less rap-PORT', 'connivence naturelle et fluide', 'Shared curiosity about travel and books created an effortless rapport within minutes.', 'Une curiosité commune pour les voyages et les livres a créé une connivence immédiate.', 'Le « t » final de « rapport » est muet !'],
  ],
  life_story: [
    ['defining chapter', 'n.', '/dɪˈfaɪ.nɪŋ ˈtʃæp.tə/', '/dɪˈfaɪ.nɪŋ ˈtʃæp.tɚ/', 'de-FI-ning CHAP-ter', 'chapitre fondateur d’un parcours de vie', 'Those three years teaching in a coastal village became a defining chapter of his life.', 'Ces trois années à enseigner dans un village côtier furent un chapitre fondateur.', 'Métaphore narrative naturelle.'],
    ['hard-won wisdom', 'n. uncount.', '/ˌhɑːdˈwʌn ˈwɪz.dəm/', '/ˌhɑːrdˈwʌn ˈwɪz.dəm/', 'HARD-won WIS-dom', 'sagesse acquise par l’expérience vécue', 'She shared her hard-won wisdom with humour rather than solemnity.', 'Elle partageait sa sagesse durement acquise avec humour plutôt que solennité.', 'Expression très appréciée en anglais.'],
    ['quiet legacy', 'n.', '/ˈkwaɪ.ət ˈleɡ.ə.si/', '', 'QUI-et LE-ga-cy', 'héritage moral et humain durable', 'A teacher’s quiet legacy lives on in the curiosity of generations of former students.', 'L’héritage discret d’un enseignant vit dans la curiosité de ses anciens élèves.', '« Legacy » = empreinte transmise.'],
    ['candid reflection', 'n.', '/ˈkæn.dɪd rɪˈflek.ʃən/', '', 'CAN-did re-FLEC-tion', 'bilan personnel lucide et sincère', 'Looking back with candid reflection reveals how detours often become blessings.', 'Regarder en arrière avec lucidité révèle combien les détours deviennent parfois des chances.', 'Registre introspectif C2.'],
    ['sense of gratitude', 'n.', '/sens əv ˈɡræt.ɪ.tjuːd/', '/sens əv ˈɡræt.ə.tuːd/', 'SENSE of GRA-ti-tude', 'gratitude profonde envers les siens', 'Her farewell speech radiated a quiet, unhurried sense of gratitude.', 'Son discours d’au revoir rayonnait d’une gratitude calme et sincère.', 'UK /ˈɡræt.ɪ.tjuːd/ vs US /ˈɡræt.ə.tuːd/.'],
  ],
  consensus: [
    ['collective deliberation', 'n. uncount.', '/kəˈlek.tɪv dɪˌlɪb.əˈreɪ.ʃən/', '', 'col-LEC-tive de-li-be-RA-tion', 'délibération collective patiente', 'Good collective deliberation surfaces blind spots before any irreversible step is taken.', 'Une bonne délibération collective révèle les angles morts avant toute décision irréversible.', 'Vocabulaire de gouvernance humaine.'],
    ['broad buy-in', 'n. uncount.', '/brɔːd ˈbaɪ.ɪn/', '', 'BROAD BUY-in', 'adhésion large et authentique du groupe', 'Taking time for honest questions secures broad buy-in when the plan begins.', 'Prendre le temps de répondre franchement assure une large adhésion au démarrage.', 'Expression très courante en anglais moderne.'],
    ['to weigh competing options', 'v. phr.', '/weɪ kəmˈpiː.tɪŋ ˈɒp.ʃənz/', '/weɪ kəmˈpiː.tɪŋ ˈɑːp.ʃənz/', 'WEIGH com-PE-ting OP-tions', 'peser calmement plusieurs options', 'The board paused for a week to weigh competing options without haste.', 'Le conseil a pris une semaine pour peser les options sans précipitation.', 'Prononciation : « weigh » /weɪ/.'],
    ['principled convergence', 'n. uncount.', '/ˈprɪn.sə.pəld kənˈvɜː.dʒəns/', '/ˈprɪn.sə.pəld kənˈvɝː.dʒəns/', 'PRIN-ci-pled con-VER-gence', 'rapprochement fondé sur des principes clairs', 'Rather than a muddy fudge, they reached a clear, principled convergence.', 'Plutôt qu’un compromis flou, ils ont atteint une convergence claire et fondée.', 'Registre soutenu C2.'],
    ['shared ownership', 'n. uncount.', '/ʃeəd ˈəʊ.nə.ʃɪp/', '/ʃerd ˈoʊ.nɚ.ʃɪp/', 'SHARED OW-ner-ship', 'responsabilité partagée d’une décision', 'When everyone helps shape the choice, shared ownership makes follow-through natural.', 'Quand chacun façonne la décision, la responsabilité partagée rend le suivi naturel.', 'Clé de l’engagement collectif.'],
  ],
  reconciliation: [
    ['deep listening', 'n. uncount.', '/diːp ˈlɪs.ən.ɪŋ/', '', 'DEEP LIS-te-ning', 'écoute profonde et entièrement présente', 'Deep listening heals rifts that clever arguments only manage to widen.', 'L’écoute profonde répare des fractures que d’habiles arguments ne font qu’élargir.', 'Expression simple et puissante.'],
    ['sincere apology', 'n.', '/sɪnˈsɪə əˈpɒl.ə.dʒi/', '/sɪnˈsɪr əˈpɑː.lə.dʒi/', 'sin-CERE a-PO-lo-gy', 'excuses sincères sans justification', 'A sincere apology names the harm plainly without hiding behind an “if”.', 'Des excuses sincères nomment clairement le tort sans se cacher derrière un « si ».', 'Prononciation : /əˈpɒl.ə.dʒi/.'],
    ['rebuilt trust', 'n. uncount.', '/ˌriːˈbɪlt trʌst/', '', 're-BUILT trust', 'confiance patiemment reconstruite', 'Rebuilt trust may carry quiet scars, yet it often proves remarkably resilient.', 'Une confiance reconstruite garde parfois des traces, mais se révèle souvent très solide.', 'Thème universel des relations humaines.'],
    ['to mend fences', 'v. phr.', '/mend ˈfen.sɪz/', '', 'MEND FEN-ces', 'renouer le dialogue après une brouille', 'A handwritten card was her gracious first gesture to mend fences with an old friend.', 'Une carte manuscrite fut son premier geste délicat pour renouer avec un vieil ami.', 'Idiome anglais très expressif.'],
    ['gracious forgiveness', 'n. uncount.', '/ˈɡreɪ.ʃəs fəˈɡɪv.nəs/', '/ˈɡreɪ.ʃəs fɚˈɡɪv.nəs/', 'GRA-cious for-GIVE-ness', 'pardon généreux et apaisé', 'Gracious forgiveness frees both people to walk forward without carrying old bitterness.', 'Un pardon généreux libère les deux personnes pour avancer sans amertume.', 'Registre humain noble.'],
  ],
  ctx_influence: [
    ['ethical persuasion', 'n. uncount.', '/ˈeθ.ɪ.kəl pəˈsweɪ.ʒən/', '/ˈeθ.ɪ.kəl pɚˈsweɪ.ʒən/', 'E-thi-cal per-SUA-sion', 'influence respectueuse fondée sur la clarté', 'Ethical persuasion illuminates real choices instead of pressuring people into compliance.', 'La persuasion éthique éclaire de vrais choix au lieu de forcer l’assentiment.', 'Leadership responsable C1–C2.'],
    ['framing around shared values', 'n. phr.', '/ˈfreɪ.mɪŋ əˈraʊnd ʃeəd ˈvæl.juːz/', '/ˈfreɪ.mɪŋ əˈraʊnd ʃerd ˈvæl.juːz/', 'FRA-ming a-round shared VA-lues', 'ancrer une proposition dans des valeurs partagées', 'Framing a proposal around shared values invites cooperation from the very first sentence.', 'Ancrer une proposition dans des valeurs communes invite à coopérer d’emblée.', 'Stratégie verbale constructive.'],
    ['invitational phrasing', 'n. uncount.', '/ˌɪn.vɪˈteɪ.ʃən.əl ˈfreɪ.zɪŋ/', '', 'in-vi-TA-tio-nal PHRA-sing', 'formulation ouverte qui associe l’autre', 'Switching from “you must” to invitational phrasing such as “how might we” transforms a meeting.', 'Passer de « vous devez » à « comment pourrions-nous » transforme une réunion.', 'Nuance pragmatique efficace.'],
    ['stewardship of trust', 'n. phr.', '/ˈstjuː.əd.ʃɪp əv trʌst/', '/ˈstuː.ɚd.ʃɪp əv trʌst/', 'STEW-ard-ship of trust', 'soin constant porté à la confiance reçue', 'Stewardship of trust means never trading long-term integrity for a short-term win.', 'Veiller sur la confiance signifie ne jamais troquer l’intégrité pour un gain fugace.', 'Éthique de l’influence.'],
    ['inspiring clarity', 'n. uncount.', '/ɪnˈspaɪə.rɪŋ ˈklær.ə.ti/', '/ɪnˈspaɪr.ɪŋ ˈkler.ə.ti/', 'in-SPI-ring CLA-ri-ty', 'clarté inspirante qui mobilise sans forcer', 'People rally readily around inspiring clarity when they see how their effort matters.', 'Chacun se rallie volontiers à une clarté inspirante quand son apport a du sens.', 'Force tranquille du discours.'],
  ],
  ctx_subtext_rel: [
    ['unspoken concern', 'n.', '/ʌnˈspəʊ.kən kənˈsɜːn/', '/ʌnˈspoʊ.kən kənˈsɝːn/', 'un-SPO-ken con-CERN', 'inquiétude tacite non formulée', 'Gently naming an unspoken concern often brings visible relief to the whole table.', 'Nommer doucement une inquiétude tacite soulage visiblement toute l’assemblée.', 'Finesse relationnelle C2.'],
    ['diplomatic hedging', 'n. uncount.', '/ˌdɪp.ləˈmæt.ɪk ˈhedʒ.ɪŋ/', '', 'di-plo-MA-tic HED-ging', 'atténuation diplomatique d’un désaccord', 'Recognising diplomatic hedging helps you hear a polite “perhaps later” for what it is.', 'Reconnaître l’atténuation diplomatique aide à décoder un « peut-être plus tard » poli.', 'Pragmatique avancée.'],
    ['between the lines', 'adv. phr.', '/bɪˈtwiːn ðə laɪnz/', '', 'be-TWEEN the lines', 'entre les lignes / au-delà des mots explicites', 'Listening between the lines reveals hesitation long before someone voices an objection.', 'Écouter entre les lignes révèle l’hésitation bien avant qu’une objection ne sorte.', 'Idiome fondamental.'],
    ['tactful check-in', 'n.', '/ˈtækt.fəl ˈtʃek.ɪn/', '', 'TACT-ful CHECK-in', 'prise de nouvelles délicate et opportune', 'A brief, tactful check-in after a tense exchange prevents small slights from festering.', 'Un bref échange délicat après une tension évite qu’un froissement ne s’installe.', 'Savoir-être relationnel.'],
    ['reassuring tone', 'n.', '/ˌriː.əˈʃʊə.rɪŋ təʊn/', '/ˌriː.əˈʃʊr.ɪŋ toʊn/', 're-as-SU-ring tone', 'ton rassurant qui désamorce la méfiance', 'Even when clarifying a firm stance, a reassuring tone keeps dialogue wide open.', 'Même en précisant une position ferme, un ton rassurant garde le dialogue ouvert.', 'Cohérence voix et message.'],
  ],
  ctx_authority: [
    ['calm authority', 'n. uncount.', '/kɑːm ɔːˈθɒr.ə.ti/', '/kɑːm əˈθɔːr.ə.ti/', 'CALM au-THO-ri-ty', 'autorité calme sans haussement de ton', 'Calm authority rests on preparation and composure rather than volume or rank.', 'L’autorité calme repose sur la préparation et le sang-froid plutôt que sur le volume.', 'Qualité vocale et stylistique.'],
    ['unhurried warmth', 'n. uncount.', '/ʌnˈhʌr.id wɔːmθ/', '/ʌnˈhɝː.id wɔːrmθ/', 'un-HU-rried warmth', 'chaleur humaine posée et attentive', 'Her unhurried warmth made first-time speakers feel immediately at home.', 'Sa chaleur posée mettait aussitôt à l’aise ceux qui prenaient la parole pour la première fois.', 'Équilibre entre stature et proximité.'],
    ['economy of words', 'n. phr.', '/ɪˈkɒn.ə.mi əv wɜːdz/', '/ɪˈkɑː.nə.mi əv wɝːdz/', 'e-CO-no-my of words', 'sobriété verbale qui renforce chaque mot', 'His economy of words meant everyone leaned in whenever he chose to speak.', 'Sa sobriété verbale faisait que chacun tendait l’oreille dès qu’il prenait la parole.', 'Force de la concision.'],
    ['steady presence', 'n.', '/ˈsted.i ˈprez.əns/', '', 'STEA-dy PRE-sence', 'présence stable et rassurante', 'In uncertain moments, a steady presence matters more than having every answer instantly.', 'Dans l’incertitude, une présence stable compte plus que d’avoir aussitôt toute réponse.', 'Leadership humain.'],
    ['gracious firmness', 'n. uncount.', '/ˈɡreɪ.ʃəs ˈfɜːm.nəs/', '/ˈɡreɪ.ʃəs ˈfɝːm.nəs/', 'GRA-cious FIRM-ness', 'fermeté courtoise et inébranlable', 'Gracious firmness says “no” cleanly without ever wounding the other person’s dignity.', 'La fermeté courtoise dit « non » nettement sans jamais blesser la dignité d’autrui.', 'Allie clarté et respect.'],
  ],
  ctx_improv: [
    ['graceful pivot', 'n.', '/ˈɡreɪs.fəl ˈpɪv.ət/', '', 'GRACE-ful PI-vot', 'transition élégante face à une objection', 'A graceful pivot acknowledges a tough question before widening the perspective.', 'Un pivot élégant accueille une question difficile avant d’élargir la perspective.', 'Aisance sous pression.'],
    ['composed rebuttal', 'n.', '/kəmˈpəʊzd rɪˈbʌt.əl/', '/kəmˈpoʊzd rɪˈbʌt.əl/', 'com-POSED re-BUT-tal', 'réponse posée et argumentée à une critique', 'Her composed rebuttal dismantled the misconception in three calm sentences.', 'Sa réfutation posée a levé le malentendu en trois phrases calmes.', 'Accent sur « BUT » : /rɪˈbʌt.əl/.'],
    ['buying thinking time', 'n. phr.', '/ˈbaɪ.ɪŋ ˈθɪŋ.kɪŋ taɪm/', '', 'BUY-ing THIN-king time', 'gagner quelques secondes de réflexion avec naturel', 'Saying “That deserves a careful answer” is an elegant way of buying thinking time.', 'Dire « Cela mérite une réponse réfléchie » permet de gagner un instant avec grâce.', 'Stratégie orale concrète.'],
    ['unflappable poise', 'n. uncount.', '/ʌnˈflæp.ə.bəl pɔɪz/', '', 'un-FLAP-pa-ble poise', 'flegme imperturbable face à l’imprévu', 'He handled the sudden schedule shake-up with enviable, unflappable poise.', 'Il a géré le changement soudain de programme avec un flegme imperturbable.', '« Unflappable » = impossible à déstabiliser.'],
    ['disarming honesty', 'n. uncount.', '/dɪsˈɑː.mɪŋ ˈɒn.ɪ.sti/', '/dɪsˈɑːr.mɪŋ ˈɑː.nə.sti/', 'dis-AR-ming HO-nes-ty', 'honnêteté désarmante qui apaise l’échange', 'Admitting “I do not have that figure right here, yet I will check today” shows disarming honesty.', 'Reconnaître « Je n’ai pas ce chiffre sous les yeux mais je vérifie aujourd’hui » désarme toute méfiance.', 'Force de la transparence.'],
  ],
  ctx_trust: [
    ['memorable takeaway', 'n.', '/ˈmem.ər.ə.bəl ˈteɪk.ə.weɪ/', '/ˈmem.ɚ.ə.bəl ˈteɪk.ə.weɪ/', 'ME-mo-ra-ble TAKE-a-way', 'idée forte que chacun retient', 'Ending with one memorable takeaway ensures the conversation bears fruit tomorrow.', 'Conclure sur une idée forte garantit que la discussion portera fruit dès demain.', 'Clarté de synthèse.'],
    ['clear next commitment', 'n.', '/klɪə nekst kəˈmɪt.mənt/', '/klɪr nekst kəˈmɪt.mənt/', 'CLEAR next com-MIT-ment', 'engagement concret et clair pour la suite', 'Every productive gathering closes with a clear next commitment and a realistic date.', 'Toute rencontre féconde s’achève sur un engagement clair et une échéance réaliste.', 'Gage de fiabilité.'],
    ['closing bridge', 'n.', '/ˈkləʊ.zɪŋ brɪdʒ/', '/ˈkloʊ.zɪŋ brɪdʒ/', 'CLO-sing bridge', 'formule de clôture qui rassemble', 'Her closing bridge honoured different viewpoints while uniting everyone on the first step.', 'Sa formule de clôture honorait les nuances tout en unissant chacun sur le premier pas.', 'Art de fédérer.'],
    ['lasting goodwill', 'n. uncount.', '/ˈlɑː.stɪŋ ˌɡʊdˈwɪl/', '/ˈlæs.tɪŋ ˌɡʊdˈwɪl/', 'LAS-ting good-WILL', 'bienveillance durable au-delà d’un échange', 'Treating every counterpart fairly builds lasting goodwill that pays dividends for years.', 'Traiter chaque interlocuteur avec équité bâtit une bienveillance durable sur des années.', 'Indénombrable : « goodwill ».'],
    ['shared confidence', 'n. uncount.', '/ʃeəd ˈkɒn.fɪ.dəns/', '/ʃerd ˈkɑːn.fə.dəns/', 'SHARED CON-fi-dence', 'confiance collective renouvelée', 'The meeting ended in quiet, shared confidence about the months ahead.', 'La rencontre s’est achevée dans une confiance collective calme pour les mois à venir.', 'Clôture inspirante C2.'],
  ],
};

const LEADERSHIP_SPOTS: SpotTuple[] = [
  ['rapport', '/ræˈpɔː/', '/ræˈpɔːr/', '« t » final muet + accent final', 'Signifie « bonne entente / connivence » (pas un rapport écrit !).'],
  ['manoeuvre', '/məˈnuː.və/', '/məˈnuː.vɚ/', 'UK manoeuvre / US maneuver', 'Accent net sur la syllabe centrale « NOO ».'],
  ['calm', '/kɑːm/', '/kɑːm/', '« l » totalement muet', 'Ne prononcez jamais le « l » dans « calm / palm / almond ».'],
  ['doubt', '/daʊt/', '/daʊt/', '« b » totalement muet', 'Prononcez « daout » : même règle pour « subtle » et « debt ».'],
];

const LEADERSHIP_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['room for manoeuvre', '/ruːm fə məˈnuː.və/', 'wiggle room', '/ˈwɪɡ.əl ruːm/', 'marge de manœuvre'],
  ['chairperson', '/ˈtʃeə.pɜː.sən/', 'chair', '/tʃer/', 'président(e) de séance / animateur'],
  ['apologise', '/əˈpɒl.ə.dʒaɪz/', 'apologize', '/əˈpɑː.lə.dʒaɪz/', 'présenter ses excuses (UK -ise / US -ize)'],
];

const LEADERSHIP_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['I sent you a detailed rapport after our meeting.', 'I sent you a detailed report (and we built great rapport).', '« Rapport » = bonne entente humaine ; « report » = compte rendu'],
  ['She gave me very helpful feedbacks.', 'She gave me very helpful feedback.', '« Feedback » est indénombrable : jamais au pluriel ni avec « a »'],
  ['He has a strong confidence in the project.', 'He has deep confidence in the project (not a secret!).', '« Confidence » = confiance ; une « confidence » en français = « a secret / confiding »'],
];

const BASES = [
  { titleFr: 'Négociation complexe et recherche d’alignement', titleEn: 'Complex Negotiation and Seeking Alignment', place: ['around a negotiation table', 'autour d’une table de négociation'] as [string, string], role: ['senior negotiator', 'négociateur chevronné'] as [string, string], topic: ['complex negotiation and alignment', 'la négociation complexe et l’alignement'] as [string, string], pack: LEADERSHIP_PACKS.negotiation, alt: LEADERSHIP_PACKS.consensus, subs: ['Identifier les besoins profonds', 'Dosage des concessions réciproques', 'Préserver la marge de manœuvre'] as [string, string, string] },
  { titleFr: 'Médiation interpersonnelle et sortie de crise', titleEn: 'Interpersonal Mediation and Crisis Resolution', place: ['in a mediation room', 'dans un espace de médiation'] as [string, string], role: ['mediator', 'médiateur'] as [string, string], topic: ['interpersonal mediation and crisis resolution', 'la médiation et la sortie de crise'] as [string, string], pack: LEADERSHIP_PACKS.mediation, alt: LEADERSHIP_PACKS.reconciliation, subs: ['Désescalade calme et posture neutre', 'Dissiper les malentendus sans blâme', 'Recréer un nouveau départ clair'] as [string, string, string] },
  { titleFr: 'Mentoring, transmission et leadership bienveillant', titleEn: 'Mentoring, Coaching and Thoughtful Leadership', place: ['over a mentoring coffee', 'lors d’un échange de mentorat'] as [string, string], role: ['mentor', 'mentor'] as [string, string], topic: ['mentoring and thoughtful leadership', 'le mentorat et le leadership bienveillant'] as [string, string], pack: LEADERSHIP_PACKS.mentoring, alt: LEADERSHIP_PACKS.emotional_iq, subs: ['Transmettre sans imposer son moule', 'Offrir un retour franc et encourageant', 'Inspirer par l’exemple quotidien'] as [string, string, string] },
  { titleFr: 'Intelligence émotionnelle dans les échanges délicats', titleEn: 'Emotional Intelligence in Delicate Talks', place: ['in a quiet one-to-one meeting', 'lors d’un entretien délicat en tête à tête'] as [string, string], role: ['trusted advisor', 'conseiller de confiance'] as [string, string], topic: ['emotional intelligence in delicate talks', 'l’intelligence émotionnelle en échange délicat'] as [string, string], pack: LEADERSHIP_PACKS.emotional_iq, alt: LEADERSHIP_PACKS.mediation, subs: ['Tact émotionnel et écoute sans couper', 'Reconnaître le ressenti avec justesse', 'Poser des limites calmes et claires'] as [string, string, string] },
  { titleFr: 'Convaincre un auditoire sceptique avec calme', titleEn: 'Winning Over a Sceptical Audience Calmly', place: ['in a packed assembly room', 'devant une assemblée sceptique'] as [string, string], role: ['spokesperson', 'porte-parole'] as [string, string], topic: ['winning over a sceptical audience', 'convaincre un auditoire sceptique'] as [string, string], pack: LEADERSHIP_PACKS.sceptical, alt: LEADERSHIP_PACKS.negotiation, subs: ['Aborder les objections de front', 'S’appuyer sur des faits simples et clairs', 'Bâtir une crédibilité calme et durable'] as [string, string, string] },
  { titleFr: 'Navigation interculturelle dans les pays anglophones', titleEn: 'Cross-Cultural Fluency in English-Speaking Worlds', place: ['at an international gathering', 'lors d’une rencontre internationale'] as [string, string], role: ['international host', 'interlocuteur international'] as [string, string], topic: ['cross-cultural fluency in English-speaking worlds', 'la navigation interculturelle anglophone'] as [string, string], pack: LEADERSHIP_PACKS.intercultural, alt: LEADERSHIP_PACKS.salon, subs: ['Décoder la politesse indirecte britannique', 'Trouver la juste franchise diplomatique', 'Respecter les usages tacites locaux'] as [string, string, string] },
  { titleFr: 'Art de la conversation brillante en dîner ou salon', titleEn: 'The Art of Brilliant Dinner-Table Conversation', place: ['at a lively dinner table', 'autour d’une table conviviale'] as [string, string], role: ['gracious dinner host', 'hôte de soirée'] as [string, string], topic: ['brilliant dinner-table conversation', 'l’art de la conversation en dîner ou salon'] as [string, string], pack: LEADERSHIP_PACKS.salon, alt: LEADERSHIP_PACKS.intercultural, subs: ['Relances curieuses et anecdotes légères', 'Mettre chaque convive en valeur', 'Répartie vive et connivence naturelle'] as [string, string, string] },
  { titleFr: 'Récit de vie, bilan personnel et transmission', titleEn: 'Life Stories, Reflection and Legacy', place: ['at a family milestone dinner', 'lors d’un dîner de transmission'] as [string, string], role: ['storyteller', 'conteur et témoin'] as [string, string], topic: ['life stories, reflection and legacy', 'le récit de vie et la transmission'] as [string, string], pack: LEADERSHIP_PACKS.life_story, alt: LEADERSHIP_PACKS.mentoring, subs: ['Nommer les chapitres fondateurs', 'Partager une sagesse sans solennité', 'Exprimer gratitude et héritage moral'] as [string, string, string] },
  { titleFr: 'Prise de décision collective et recherche de consensus', titleEn: 'Collective Decision-Making and Consensus', place: ['in a community steering meeting', 'lors d’une réunion de décision collective'] as [string, string], role: ['facilitator', 'facilitateur'] as [string, string], topic: ['collective decision-making and consensus', 'la décision collective et le consensus'] as [string, string], pack: LEADERSHIP_PACKS.consensus, alt: LEADERSHIP_PACKS.negotiation, subs: ['Peser les options sans précipitation', 'Construire une adhésion authentique', 'Créer une responsabilité partagée'] as [string, string, string] },
  { titleFr: 'Écoute profonde, réconciliation et confiance retrouvée', titleEn: 'Deep Listening, Reconciliation and Rebuilding Trust', place: ['on a quiet park bench', 'lors d’une conversation de réconciliation'] as [string, string], role: ['close confidant', 'interlocuteur attentif'] as [string, string], topic: ['deep listening and rebuilding trust', 'l’écoute profonde et la réconciliation'] as [string, string], pack: LEADERSHIP_PACKS.reconciliation, alt: LEADERSHIP_PACKS.emotional_iq, subs: ['Écoute profonde et excuses sincères', 'Renouer après une brouille avec tact', 'Reconstruire une confiance durable'] as [string, string, string] },
];

const CTXS = [
  { fr: 'stratégies verbales d’influence éthique', en: 'Verbal Strategies for Ethical Influence', detailFr: 'les tournures ouvertes et l’ancrage sur des valeurs communes', action: ['use ethical verbal influence naturally', 'manier des stratégies verbales d’influence éthique'] as [string, string], pack: LEADERSHIP_PACKS.ctx_influence, subs: ['Formulations ouvertes et associatives', 'S’appuyer sur les valeurs partagées', 'Mobiliser par une clarté inspirante'] as [string, string, string] },
  { fr: 'gérer l’implicite et les non-dits relationnels', en: 'Navigating Unspoken Subtext', detailFr: 'l’art d’écouter entre les lignes et de nommer un non-dit avec tact', action: ['navigate unspoken relational subtext tactfully', 'gérer l’implicite et les non-dits relationnels'] as [string, string], pack: LEADERSHIP_PACKS.ctx_subtext_rel, subs: ['Lire entre les lignes avec finesse', 'Décoder l’atténuation diplomatique', 'Nommer une inquiétude sans brusquer'] as [string, string, string] },
  { fr: 'concision, autorité calme et chaleur humaine', en: 'Concision, Calm Authority and Warmth', detailFr: 'l’alliance de la sobriété verbale, de la fermeté courtoise et de la chaleur', action: ['speak with calm authority and human warmth', 'allier concision, autorité calme et chaleur'] as [string, string], pack: LEADERSHIP_PACKS.ctx_authority, subs: ['Économie de mots et présence stable', 'Fermeté courtoise qui respecte chacun', 'Chaleur humaine sans précipitation'] as [string, string, string] },
  { fr: 'improvisation élégante face à une objection', en: 'Graceful Improvisation Under Pressure', detailFr: 'la répartie posée, le pivot élégant et le flegme face à l’imprévu', action: ['improvise gracefully when facing an objection', 'improviser élégamment face à une objection'] as [string, string], pack: LEADERSHIP_PACKS.ctx_improv, subs: ['Gagner un instant de réflexion avec grâce', 'Opérer un pivot constructif', 'Désamorcer par une honnêteté calme'] as [string, string, string] },
  { fr: 'synthèse mémorable et création de confiance', en: 'Memorable Synthesis and Building Trust', detailFr: 'la clôture fédératrice qui fixe une idée forte et un engagement clair', action: ['close with memorable synthesis and shared trust', 'clore par une synthèse mémorable et fédératrice'] as [string, string], pack: LEADERSHIP_PACKS.ctx_trust, subs: ['Formuler l’idée clé à retenir', 'Sceller un engagement réaliste', 'Nourrir une bienveillance durable'] as [string, string, string] },
];

const SLOTS: Array<[number, number, number]> = [
  [604,0,0],[607,1,0],[610,2,0],[613,3,0],[620,4,0],[623,5,0],[626,6,0],[629,7,0],[636,8,0],[639,9,0],
  [642,0,1],[645,1,1],[652,2,1],[655,3,1],[658,4,1],[661,5,1],[668,6,1],[671,7,1],[674,8,1],[677,9,1],
  [684,0,2],[687,1,2],[690,2,2],[693,3,2],[700,4,2],[703,5,2],[706,6,2],[709,7,2],[716,8,2],[719,9,2],
  [722,0,3],[725,1,3],[732,2,3],[735,3,3],[738,4,3],[741,5,3],[748,6,3],[751,7,3],[754,8,3],[757,9,3],
  [764,0,4],[767,1,4],[770,2,4],[773,3,4],[780,4,4],[783,5,4],[786,6,4],[789,7,4],[796,8,4],[799,9,4],
];

const ALL_POOLS = [
  LEADERSHIP_PACKS.ctx_influence, LEADERSHIP_PACKS.ctx_subtext_rel, LEADERSHIP_PACKS.ctx_authority,
  LEADERSHIP_PACKS.ctx_improv, LEADERSHIP_PACKS.ctx_trust, LEADERSHIP_PACKS.negotiation, LEADERSHIP_PACKS.emotional_iq,
];

export const BATCH7_C2_LEADERSHIP: BatchModuleSpec[] = SLOTS.map(([id, bIdx, cIdx]) => {
  const b = BASES[bIdx];
  const c = CTXS[cIdx];
  const seen = new Set<RawVocab[]>();
  const unique6: RawVocab[][] = [];
  for (const p of [b.pack, c.pack, b.alt, ...ALL_POOLS]) {
    if (!seen.has(p)) {
      seen.add(p);
      unique6.push(p);
      if (unique6.length === 6) break;
    }
  }
  const lvl = id >= 701 ? 'C2' : 'C1';
  return mkSpec({
    id,
    domain: D13,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Exceller au niveau ${lvl} dans « ${b.titleFr.toLowerCase()} » en cultivant ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Déployer tact diplomatique, nuances d’implicite, reformulation calme et synthèse fédératrice.`,
      `Conduire 20 dialogues bilingues exigeants ${b.place[1]} avec aisance et humanité.`,
      `Ancrer chaque tournure par 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: LEADERSHIP_SPOTS,
    ukUs: LEADERSHIP_UK_US,
    ff: LEADERSHIP_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
