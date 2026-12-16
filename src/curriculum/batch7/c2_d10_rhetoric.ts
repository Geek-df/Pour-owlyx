import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

const D10 = 'Maîtrise stylistique & Rhétorique';

const RHETORIC_PACKS: Record<string, RawVocab[]> = {
  litotes: [
    ['studied understatement', 'n.', '/ˈstʌd.id ˌʌn.dəˈsteɪt.mənt/', '/ˈstʌd.id ˌʌn.dɚˈsteɪt.mənt/', 'STU-died un-der-STATE-ment', 'litote maîtrisée / retenue voulue', 'Her studied understatement gave the closing remark twice the quiet punch.', 'Sa retenue maîtrisée a donné à sa remarque finale deux fois plus de force discrète.', 'Tonalité C2 typiquement britannique.'],
    ['no small feat', 'n. phr.', '/nəʊ smɔːl fiːt/', '/noʊ smɔːl fiːt/', 'NO small feat', 'véritable tour de force (litote)', 'Keeping a room of sixty guests captivated for an hour is no small feat.', 'Tenir soixante invités captivés pendant une heure n’est pas un mince exploit.', 'Litote positive très naturelle à l’oral et à l’écrit.'],
    ['not without merit', 'adj. phr.', '/nɒt wɪˈðaʊt ˈmer.ɪt/', '/nɑːt wɪˈðaʊt ˈmer.ɪt/', 'NOT with-OUT ME-rit', 'non dénué de mérite / tout à fait défendable', 'While unconventional, his proposal is certainly not without merit.', 'Bien qu’atypique, sa proposition n’est assurément pas dénuée de mérite.', 'Double négation nuancée.'],
    ['scarcely trivial', 'adj. phr.', '/ˈskeəs.li ˈtrɪv.i.əl/', '/ˈskers.li ˈtrɪv.i.əl/', 'SCARCE-ly TRI-vi-al', 'loin d’être anodin', 'The distinction between candour and tactlessness is scarcely trivial.', 'La distinction entre franchise et manque de tact est loin d’être anodine.', '« Scarcely » remplace élégamment « hardly ».'],
    ['quiet restraint', 'n. uncount.', '/ˈkwaɪ.ət rɪˈstreɪnt/', '', 'QUI-et re-STRAINT', 'retenue sobre et élégante', 'His speech was admired for its quiet restraint rather than grand flourishes.', 'Son discours a été admiré pour sa retenue sobre plutôt que ses grands effets.', 'Qualité centrale du style anglais cultivé.'],
  ],
  persuasion: [
    ['quiet persuasion', 'n. uncount.', '/ˈkwaɪ.ət pəˈsweɪ.ʒən/', '/ˈkwaɪ.ət pɚˈsweɪ.ʒən/', 'QUI-et per-SUA-sion', 'persuasion posée sans insistance', 'She achieved through quiet persuasion what louder voices failed to secure.', 'Elle a obtenu par une persuasion posée ce que des voix plus fortes avaient manqué.', 'Prononciation de « persuasion » : /pəˈsweɪ.ʒən/.'],
    ['compelling cadence', 'n.', '/kəmˈpel.ɪŋ ˈkeɪ.dəns/', '', 'com-PEL-ling CA-dence', 'cadence oratoire captivante', 'A speaker’s compelling cadence keeps listeners attentive without raising the volume.', 'La cadence captivante d’un orateur maintient l’attention sans hausser le ton.', '« Cadence » = rythme musical de la phrase.'],
    ['to win over a room', 'v. phr.', '/wɪn ˈəʊ.vər ə ruːm/', '/wɪn ˈoʊ.vɚ ə ruːm/', 'WIN o-ver a room', 'conquérir un auditoire', 'Opening with an honest anecdote helped him win over a sceptical room.', 'Ouvrir par une anecdote sincère l’a aidé à conquérir une salle sceptique.', '« Win over » = rallier à sa cause.'],
    ['measured conviction', 'n. uncount.', '/ˈmeʒ.əd kənˈvɪk.ʃən/', '/ˈmeʒ.ɚd kənˈvɪk.ʃən/', 'MEA-sured con-VIC-tion', 'conviction ferme mais mesurée', 'She spoke with measured conviction, inviting reflection rather than forcing agreement.', 'Elle parlait avec une conviction mesurée, invitant à réfléchir plutôt qu’à céder.', 'Allie assurance et respect de l’auditoire.'],
    ['to strike a chord', 'v. phr.', '/straɪk ə kɔːd/', '/straɪk ə kɔːrd/', 'STRIKE a chord', 'toucher une corde sensible / faire écho', 'His tribute to neighbourhood bookshops struck an immediate chord with listeners.', 'Son hommage aux librairies de quartier a aussitôt touché une corde sensible.', 'Idiome incontournable de l’éloquence.'],
  ],
  metaphor: [
    ['apt metaphor', 'n.', '/æpt ˈmet.ə.fɔː/', '/æpt ˈmet.ə.fɔːr/', 'APT ME-ta-phor', 'métaphore juste et éclairante', 'One apt metaphor often illuminates a complex dilemma faster than a page of prose.', 'Une métaphore juste éclaire souvent un dilemme plus vite qu’une page entière.', '« Apt » = particulièrement pertinent, bien choisi.'],
    ['vivid imagery', 'n. uncount.', '/ˈvɪv.ɪd ˈɪm.ɪ.dʒər.i/', '/ˈvɪv.ɪd ˈɪm.ɪ.dʒɚ.i/', 'VI-vid I-ma-ge-ry', 'images vives et évocatrices', 'Her vivid imagery brought the winter harbour instantly before our eyes.', 'Ses images vives ont aussitôt fait apparaître le port d’hiver devant nos yeux.', 'Attention : « imagery » est indénombrable.'],
    ['to cast fresh light on', 'v. phr.', '/kɑːst freʃ laɪt ɒn/', '/kæst freʃ laɪt ɑːn/', 'CAST fresh light on', 'éclairer d’un jour nouveau', 'His archival find cast fresh light on an otherwise forgotten correspondence.', 'Sa découverte d’archive a éclairé d’un jour nouveau une correspondance oubliée.', 'Note UK /kɑːst/ vs US /kæst/.'],
    ['to bridge a divide', 'v. phr.', '/brɪdʒ ə dɪˈvaɪd/', '', 'BRIDGE a di-VIDE', 'jeter un pont par-dessus un fossé', 'Shared humour can bridge a divide that formal debate only widens.', 'Un humour partagé peut jeter un pont là où un débat formel creuse l’écart.', 'Métaphore claire et universelle.'],
    ['extended analogy', 'n.', '/ɪkˈsten.dɪd əˈnæl.ə.dʒi/', '', 'ex-TEN-ded a-NA-lo-gy', 'analogie filée', 'Be careful not to stretch an extended analogy past the point where it clarifies.', 'Veillez à ne pas étirer une analogie filée au-delà de ce qu’elle éclaire.', 'Règle d’or de la stylistique anglaise.'],
  ],
  rhythm: [
    ['rhythmic balance', 'n. uncount.', '/ˈrɪð.mɪk ˈbæl.əns/', '', 'RHYTH-mic BA-lance', 'équilibre rythmique de la phrase', 'Reading your draft aloud immediately reveals whether it has true rhythmic balance.', 'Lire son texte à voix haute révèle aussitôt s’il possède un vrai équilibre rythmique.', 'Orthographe attentive : « rhythmic ».'],
    ['stylistic inversion', 'n.', '/staɪˈlɪs.tɪk ɪnˈvɜː.ʃən/', '/staɪˈlɪs.tɪk ɪnˈvɝː.ʒən/', 'sty-LIS-tic in-VER-sion', 'inversion stylistique d’emphase', 'A single stylistic inversion adds drama; five in a row sound artificial.', 'Une seule inversion stylistique donne du relief ; cinq de suite sonnent artificielles.', 'Usage mesuré propre au niveau C2.'],
    ['parallel phrasing', 'n. uncount.', '/ˈpær.ə.lel ˈfreɪ.zɪŋ/', '/ˈper.ə.lel ˈfreɪ.zɪŋ/', 'PA-ral-lel PHRA-sing', 'parallélisme de construction', 'Parallel phrasing turns a list of thoughts into a memorable cadence.', 'Le parallélisme transforme une simple liste d’idées en cadence mémorable.', 'Base de l’élégance rhétorique.'],
    ['deliberate pause', 'n.', '/dɪˈlɪb.ər.ət pɔːz/', '/dɪˈlɪb.ɚ.ət pɔːz/', 'de-LI-be-rate pause', 'silence maîtrisé / pause voulue', 'A two-second deliberate pause before the punchline doubles its impact.', 'Une pause voulue de deux secondes avant la chute double son effet.', 'Faux ami : « deliberate » = intentionnel, posé.'],
    ['crisp sentence', 'n.', '/krɪsp ˈsen.təns/', '', 'CRISP SEN-tence', 'phrase nette, vive et sans gras', 'Following a sweeping period with a crisp sentence wakes the reader right up.', 'Faire suivre une longue période d’une phrase nette réveille aussitôt le lecteur.', '« Crisp » = net, incisif, clair.'],
  ],
  precision: [
    ['fine distinction', 'n.', '/faɪn dɪˈstɪŋk.ʃən/', '', 'FINE dis-TINC-tion', 'distinction subtile et précise', 'There is a fine distinction between healthy scepticism and weary cynicism.', 'Il existe une distinction subtile entre scepticisme sain et cynisme las.', 'Clé de la justesse sémantique C2.'],
    ['shade of meaning', 'n.', '/ʃeɪd əv ˈmiː.nɪŋ/', '', 'SHADE of MEA-ning', 'nuance de sens', 'Choosing “frugal” over “stingy” alters the entire shade of meaning.', 'Choisir « frugal » plutôt que « stingy » change toute la nuance de sens.', 'Indispensable pour choisir entre quasi-synonymes.'],
    ['near-synonym', 'n.', '/ˌnɪəˈsɪn.ə.nɪm/', '/ˌnɪrˈsɪn.ə.nɪm/', 'NEAR-SY-no-nym', 'quasi-synonyme', 'English abounds in near-synonyms whose emotional connotations diverge sharply.', 'L’anglais regorge de quasi-synonymes dont les connotations divergent nettement.', 'Prononciation : /ˈsɪn.ə.nɪm/.'],
    ['unmistakable nuance', 'n.', '/ˌʌn.mɪˈsteɪ.kə.bəl ˈnjuː.ɑːns/', '/ˌʌn.mɪˈsteɪ.kə.bəl ˈnuː.ɑːns/', 'un-mis-TA-ka-ble NU-ance', 'nuance indubitable / sans équivoque', 'Her choice of verb carried an unmistakable nuance of affectionate irony.', 'Son choix de verbe portait une nuance indubitable d’ironie affectueuse.', '« Unmistakable » = impossible à confondre.'],
    ['exacting choice of words', 'n. phr.', '/ɪɡˈzæk.tɪŋ tʃɔɪs əv wɜːdz/', '/ɪɡˈzæk.tɪŋ tʃɔɪs əv wɝːdz/', 'ex-AC-ting choice of words', 'choix lexical exigeant', 'His exacting choice of words never sounded pedantic—merely crystal clear.', 'Son choix lexical exigeant ne paraissait jamais pédant, simplement limpide.', '« Exacting » = exigeant, rigoureux.'],
  ],
  pragmatics: [
    ['unspoken implication', 'n.', '/ʌnˈspəʊ.kən ˌɪm.plɪˈkeɪ.ʃən/', '/ʌnˈspoʊ.kən ˌɪm.plɪˈkeɪ.ʃən/', 'un-SPO-ken im-pli-CA-tion', 'sous-entendu implicite', 'Everyone around the table caught the unspoken implication immediately.', 'Tout le monde autour de la table a aussitôt saisi le sous-entendu implicite.', 'Cœur de la pragmatique conversationnelle.'],
    ['conversational cue', 'n.', '/ˌkɒn.vəˈseɪ.ʃən.əl kjuː/', '/ˌkɑːn.vɚˈseɪ.ʃən.əl kjuː/', 'con-ver-SA-tio-nal cue', 'signal subtil dans l’échange', 'Missing a gentle conversational cue can make an honest remark feel abrupt.', 'Manquer un léger signal conversationnel peut rendre une remarque honnête abrupte.', '« Cue » = indice, signal discret.'],
    ['to read the room', 'v. phr.', '/riːd ðə ruːm/', '', 'READ the room', 'sentir l’ambiance et le ton d’une assemblée', 'Knowing how to read the room matters just as much as preparing good notes.', 'Savoir sentir l’ambiance de la salle compte tout autant que préparer de bonnes notes.', 'Idiome moderne incontournable.'],
    ['subtle undertone', 'n.', '/ˈsʌt.əl ˈʌn.də.təʊn/', '/ˈsʌt.əl ˈʌn.dɚ.toʊn/', 'SUB-tle UN-der-tone', 'tonalité sous-jacente discrète', 'Behind his cheerful greeting lay a subtle undertone of genuine concern.', 'Derrière son accueil enjoué perçait une tonalité discrète de vraie inquiétude.', 'Attention : le « b » de « subtle » est muet !'],
    ['face-saving phrase', 'n.', '/ˈfeɪsˌseɪ.vɪŋ freɪz/', '', 'FACE-sa-ving phrase', 'formule permettant de sauver la face', 'A gracious face-saving phrase allows an interlocutor to revise their view smoothly.', 'Une formule élégante permettant de sauver la face laisse l’autre réviser son avis en douceur.', 'Pragmatique relationnelle avancée.'],
  ],
  editorial: [
    ['opening hook', 'n.', '/ˈəʊ.pən.ɪŋ hʊk/', '/ˈoʊ.pən.ɪŋ hʊk/', 'O-pe-ning hook', 'accroche d’ouverture d’un essai', 'A sharp opening hook invites the reader into an editorial from the very first line.', 'Une accroche vive fait entrer le lecteur dans un éditorial dès la première ligne.', 'Vocabulaire de la presse et de l’essai.'],
    ['guiding thesis', 'n.', '/ˈɡaɪ.dɪŋ ˈθiː.sɪs/', '', 'GUI-ding THE-sis', 'thèse directrice claire', 'Every paragraph of an essay should either advance or thoughtfully test its guiding thesis.', 'Chaque paragraphe d’un essai doit faire avancer ou éprouver sa thèse directrice.', 'Pluriel irrégulier : « thesis » → « theses » /ˈθiː.siːz/.'],
    ['cogent argument', 'n.', '/ˈkəʊ.dʒənt ˈɑː.ɡjʊ.mənt/', '/ˈkoʊ.dʒənt ˈɑːr.ɡjə.mənt/', 'CO-gent AR-gu-ment', 'argumentation solide et convaincante', 'She marshalled three cogent arguments without a single wasted adjective.', 'Elle a rassemblé trois arguments solides sans un seul adjectif superflu.', '« Cogent » = clair, logique et persuasif.'],
    ['editorial voice', 'n.', '/ˌed.ɪˈtɔː.ri.əl vɔɪs/', '/ˌed.ɪˈtɔːr.i.əl vɔɪs/', 'e-di-TO-ri-al voice', 'voix éditoriale personnelle', 'Over time, careful reading helps you develop a calm, recognisable editorial voice.', 'Avec le temps, la lecture attentive forge une voix éditoriale calme et reconnaissable.', 'Style personnel assumé.'],
    ['counter-perspective', 'n.', '/ˈkaʊn.tə.pəˌspek.tɪv/', '/ˈkaʊn.tɚ.pɚˌspek.tɪv/', 'COUN-ter-per-SPEC-tive', 'point de vue contraire / contre-regard', 'Addressing the strongest counter-perspective early makes an opinion piece far more persuasive.', 'Aborder tôt le meilleur contre-argument rend un texte d’opinion bien plus convaincant.', 'Honnêteté intellectuelle de l’essai anglais.'],
  ],
  disagreement: [
    ['principled dissent', 'n. uncount.', '/ˈprɪn.sə.pəld dɪˈsent/', '', 'PRIN-ci-pled dis-SENT', 'désaccord de principe raisonné', 'Healthy intellectual life thrives on calm, principled dissent.', 'Une vie intellectuelle saine s’épanouit grâce au désaccord raisonné.', 'Ne confondez pas « dissent » (désaccord) et « descent » (descente).'],
    ['to part company on', 'v. phr.', '/pɑːt ˈkʌm.pə.ni ɒn/', '/pɑːrt ˈkʌm.pə.ni ɑːn/', 'PART COM-pa-ny on', 'se séparer intellectuellement sur un point', 'I follow your reasoning up to chapter three, where we gently part company.', 'Je suis votre raisonnement jusqu’au chapitre trois, où nos chemins se séparent en douceur.', 'Formule très courtoise de divergence.'],
    ['steelman an argument', 'v. phr.', '/ˈstiːl.mæn ən ˈɑː.ɡjʊ.mənt/', '/ˈstiːl.mæn ən ˈɑːr.ɡjə.mənt/', 'STEEL-man an AR-gu-ment', 'reformuler la thèse adverse dans sa meilleure version', 'Before objecting, she took care to steelman her opponent’s argument fairly.', 'Avant d’objecter, elle a pris soin de reformuler la thèse adverse sous son meilleur jour.', 'Inverse de « strawman » (homme de paille).'],
    ['respectful pushback', 'n. uncount.', '/rɪˈspekt.fəl ˈpʊʃ.bæk/', '', 're-SPECT-ful PUSH-back', 'objection franche et courtoise', 'Thoughtful colleagues welcome respectful pushback before a decision is finalised.', 'Les interlocuteurs avisés accueillent volontiers une objection courtoise avant la décision.', 'Clé du débat de haut niveau.'],
    ['to agree to differ', 'v. phr.', '/əˈɡriː tə ˈdɪf.ə/', '/əˈɡriː tə ˈdɪf.ɚ/', 'a-GREE to DIF-fer', 'convenir de rester en désaccord amical', 'After an hour of spirited chat, they smiled and agreed to differ.', 'Après une heure de vive discussion, ils ont souri et convenu de garder chacun leur avis.', 'Clôture élégante et apaisée.'],
  ],
  modality: [
    ['epistemic humility', 'n. uncount.', '/ˌep.ɪˈstiː.mɪk hjuːˈmɪl.ə.ti/', '', 'e-pi-STE-mic hu-MI-li-ty', 'humilité intellectuelle face à l’incertain', 'Epistemic humility keeps confident thinkers curious rather than dogmatic.', 'L’humilité intellectuelle garde les esprits confiants curieux plutôt que dogmatiques.', 'Nuance de certitude C2.'],
    ['plausible reading', 'n.', '/ˈplɔː.zə.bəl ˈriː.dɪŋ/', '', 'PLAU-si-ble REA-ding', 'interprétation plausible', 'That is certainly a plausible reading, though an alternative explanation merits attention.', 'C’est assurément une lecture plausible, bien qu’une autre explication mérite attention.', '« Reading » = interprétation d’un fait ou d’un texte.'],
    ['tentative conclusion', 'n.', '/ˈten.tə.tɪv kənˈkluː.ʒən/', '', 'TEN-ta-tive con-CLU-sion', 'conclusion provisoire et prudente', 'With only partial testimony available, we offered a cautious, tentative conclusion.', 'Avec des témoignages partiels, nous avons avancé une conclusion prudente et provisoire.', 'Faux ami : « tentative » = provisoire, prudent (pas une tentative !).'],
    ['all but certain', 'adj. phr.', '/ɔːl bʌt ˈsɜː.tən/', '/ɔːl bʌt ˈsɝː.tən/', 'ALL but CER-tain', 'quasi certain', 'Given the enthusiasm in the hall, a lively Q&A session seemed all but certain.', 'Vu l’enthousiasme dans la salle, une séance de questions animée semblait quasi certaine.', '« All but » = presque entièrement.'],
    ['to suspend judgement', 'v. phr.', '/səˈspend ˈdʒʌdʒ.mənt/', '', 'sus-PEND JUDGE-ment', 'suspendre son jugement le temps de vérifier', 'Wise observers know when to suspend judgement until the full context emerges.', 'Les observateurs avisés savent suspendre leur jugement jusqu’à connaître tout le contexte.', 'UK « judgement » ou « judgment » ; US « judgment ».'],
  ],
  conclusions: [
    ['concise synthesis', 'n.', '/kənˈsaɪs ˈsɪn.θə.sɪs/', '', 'con-CISE SYN-the-sis', 'synthèse concise et lumineuse', 'Her concise synthesis brought order to ninety minutes of wide-ranging debate.', 'Sa synthèse concise a ordonné quatre-vingt-dix minutes de débat foisonnant.', 'Prononciation : /kənˈsaɪs/ (s doux, pas z).'],
    ['final flourish', 'n.', '/ˈfaɪ.nəl ˈflʌr.ɪʃ/', '/ˈfaɪ.nəl ˈflɝː.ɪʃ/', 'FI-nal FLOU-rish', 'touche finale élégante', 'A quiet echo of the opening story provided an effortless final flourish.', 'Un rappel discret de l’anecdote d’ouverture a offert une touche finale sans effort.', 'Symétrie rhétorique très appréciée en anglais.'],
    ['to distil an idea', 'v. phr.', '/dɪˈstɪl ən aɪˈdɪə/', '/dɪˈstɪl ən aɪˈdiː.ə/', 'dis-TIL an i-DEA', 'condenser une idée à son essentiel', 'The rarest skill in speaking is the ability to distil a vast topic into three plain truths.', 'Le talent le plus rare à l’oral est de condenser un vaste sujet en trois vérités simples.', 'UK « distil » vs US « distill ».'],
    ['lingering impression', 'n.', '/ˈlɪŋ.ɡər.ɪŋ ɪmˈpreʃ.ən/', '/ˈlɪŋ.ɡɚ.ɪŋ ɪmˈpreʃ.ən/', 'LIN-ge-ring im-PRES-sion', 'impression durable qui reste en mémoire', 'His warmth left a lingering impression long after the evening ended.', 'Sa chaleur a laissé une impression durable bien après la fin de la soirée.', '« Lingering » = qui persiste doucement.'],
    ['plain elegance', 'n. uncount.', '/pleɪn ˈel.ɪ.ɡəns/', '', 'PLAIN E-le-gance', 'élégance sobre et sans artifice', 'Plain elegance always outshines ornate phrasing in a spoken conclusion.', 'L’élégance sobre surpasse toujours les tournures chargées dans une conclusion orale.', 'Idéal du style anglais moderne.'],
  ],
  ctx_elevated: [
    ['elevated register', 'n.', '/ˈel.ɪ.veɪ.tɪd ˈredʒ.ɪ.stə/', '/ˈel.ɪ.veɪ.tɪd ˈredʒ.ɪ.stɚ/', 'E-le-va-ted RE-gis-ter', 'registre soutenu et soigné', 'An elevated register should feel poised and welcoming, never stiff or distant.', 'Un registre soutenu doit paraître posé et accueillant, jamais guindé ni distant.', 'Cible stylistique C1–C2.'],
    ['effortless poise', 'n. uncount.', '/ˈef.ət.ləs pɔɪz/', '/ˈef.ɚt.ləs pɔɪz/', 'EF-fort-less poise', 'aisance posée et maîtrise calme', 'She answered even the trickiest follow-up with effortless poise.', 'Elle a répondu même à la relance la plus délicate avec une aisance posée.', '« Poise » = aplomb, équilibre gracieux.'],
    ['lucid prose', 'n. uncount.', '/ˈluː.sɪd prəʊz/', '/ˈluː.sɪd proʊz/', 'LU-cid prose', 'prose limpide et fluide', 'Lucid prose respects the reader by cutting away every unnecessary syllable.', 'Une prose limpide respecte le lecteur en retranchant chaque syllabe inutile.', '« Lucid » = clair, lumineux (en anglais).'],
    ['graceful turn of phrase', 'n. phr.', '/ˈɡreɪs.fəl tɜːn əv freɪz/', '/ˈɡreɪs.fəl tɝːn əv freɪz/', 'GRACE-ful turn of phrase', 'tournure de phrase heureuse', 'I jotted down that graceful turn of phrase the moment I heard it on the radio.', 'J’ai noté cette heureuse tournure de phrase dès que je l’ai entendue à la radio.', '« Turn of phrase » = tournure d’expression.'],
    ['to wear learning lightly', 'v. phr.', '/weə ˈlɜː.nɪŋ ˈlaɪt.li/', '/wer ˈlɝː.nɪŋ ˈlaɪt.li/', 'WEAR LEAR-ning LIGHT-ly', 'porter son érudition avec légèreté', 'The finest lecturers wear their learning lightly and invite everyone into the room.', 'Les meilleurs conférenciers portent leur savoir avec légèreté et invitent chacun.', 'Expression britannique très prisée.'],
  ],
  ctx_ukus: [
    ['transatlantic ear', 'n.', '/ˌtrænz.ətˈlæn.tɪk ɪə/', '/ˌtrænz.ətˈlæn.tɪk ɪr/', 'trans-at-LAN-tic ear', 'oreille fine aux nuances UK et US', 'Reading both British and American essays quickly trains a sharp transatlantic ear.', 'Lire des essais britanniques et américains forme vite une oreille transatlantique fine.', 'Aisance internationale C2.'],
    ['idiomatic flavour', 'n. uncount.', '/ˌɪd.i.əˈmæt.ɪk ˈfleɪ.və/', '/ˌɪd.i.əˈmæt.ɪk ˈfleɪ.vɚ/', 'i-di-o-MA-tic FLA-vour', 'saveur idiomatique propre à une région', 'Regional turns of phrase lend delightful idiomatic flavour to spoken English.', 'Les tournures régionales donnent une délicieuse saveur idiomatique à l’anglais parlé.', 'UK « flavour » vs US « flavor ».'],
    ['editorial consistency', 'n. uncount.', '/ˌed.ɪˈtɔː.ri.əl kənˈsɪs.tən.si/', '/ˌed.ɪˈtɔːr.i.əl kənˈsɪs.tən.si/', 'e-di-TO-ri-al con-SIS-ten-cy', 'cohérence orthographique et stylistique', 'Choosing either British or American spelling and keeping editorial consistency looks polished.', 'Choisir l’orthographe UK ou US et garder une cohérence éditoriale fait très soigné.', 'Bonne pratique d’écriture C2.'],
    ['subtly different connotation', 'n. phr.', '/ˈsʌt.li ˈdɪf.ər.ənt ˌkɒn.əˈteɪ.ʃən/', '/ˈsʌt.li ˈdɪf.ɚ.ənt ˌkɑː.nəˈteɪ.ʃən/', 'SUBT-ly DIF-fe-rent con-no-TA-tion', 'connotation légèrement différente', 'Words like “quite” or “homely” carry a subtly different connotation in London and Boston.', 'Des mots comme « quite » ou « homely » ont une connotation différente à Londres et Boston.', '« Homely » : chaleureux (UK) vs ordinaire (US) !'],
    ['cultural resonance', 'n. uncount.', '/ˈkʌl.tʃər.əl ˈrez.ə.nəns/', '/ˈkʌl.tʃɚ.əl ˈrez.ə.nəns/', 'CUL-tu-ral RE-so-nance', 'résonance culturelle spécifique', 'Shared literary quotes carry a quiet cultural resonance across English-speaking audiences.', 'Les citations littéraires partagées ont une discrète résonance culturelle.', 'Compréhension fine des allusions.'],
  ],
  ctx_interference: [
    ['subtle calque', 'n.', '/ˈsʌt.əl kælk/', '', 'SUB-tle calque', 'calque discret venu du français', 'Saying “assist to a conference” instead of “attend” is a classic subtle calque.', 'Dire « assist to » au lieu de « attend » est un calque classique du français.', 'À éliminer définitivement au palier C2.'],
    ['deceptive cognate', 'n.', '/dɪˈsep.tɪv ˈkɒɡ.neɪt/', '/dɪˈsep.tɪv ˈkɑːɡ.neɪt/', 'de-CEP-tive COG-nate', 'faux ami trompeur', 'Advanced learners still watch out for deceptive cognates such as “comprehensive” and “actually”.', 'Les avancés restent attentifs aux faux amis tels que « comprehensive » et « actually ».', '« Cognate » = mot apparenté.'],
    ['native-like phrasing', 'n. uncount.', '/ˌneɪ.tɪvˈlaɪk ˈfreɪ.zɪŋ/', '', 'NA-tive-like PHRA-sing', 'formulation authentiquement anglophone', 'Replacing word-for-word habits with native-like phrasing instantly lightens your style.', 'Remplacer le mot à mot par des tournures authentiques allège aussitôt votre style.', 'Objectif du niveau C2.'],
    ['semantic drift', 'n. uncount.', '/sɪˈmæn.tɪk drɪft/', '', 'se-MAN-tic drift', 'glissement de sens entre deux langues', 'Centuries of semantic drift turned French “sympathique” and English “sympathetic” into different words.', 'Des siècles de glissement de sens ont séparé « sympathique » et « sympathetic ».', 'Comprendre l’histoire évite l’erreur.'],
    ['idiomatic precision', 'n. uncount.', '/ˌɪd.i.əˈmæt.ɪk prɪˈsɪʒ.ən/', '', 'i-di-o-MA-tic pre-CI-sion', 'justesse idiomatique sans approximation', 'Idiomatic precision comes from listening closely to how ideas are actually framed.', 'La justesse idiomatique naît d’une écoute attentive de la façon réelle de formuler.', 'Prononciation : /prɪˈsɪʒ.ən/.'],
  ],
  ctx_spontaneous: [
    ['effortless transition', 'n.', '/ˈef.ət.ləs trænˈzɪʃ.ən/', '/ˈef.ɚt.ləs trænˈzɪʃ.ən/', 'EF-fort-less tran-SI-tion', 'transition orale sans couture', 'Phrases like “that said” and “by the same token” create effortless transitions in speech.', 'Des tournures comme « that said » créent des transitions fluides à l’oral.', 'Marqueurs discursifs de fluidité quasi native.'],
    ['thinking on one’s feet', 'n. phr.', '/ˈθɪŋ.kɪŋ ɒn wʌnz fiːt/', '/ˈθɪŋ.kɪŋ ɑːn wʌnz fiːt/', 'THIN-king on one’s feet', 'capacité de répartie et d’improvisation lucide', 'Live Q&A sessions are a wonderful exercise in thinking on one’s feet.', 'Les séances de questions en direct sont un excellent exercice de répartie lucide.', 'Idiome très courant à l’oral.'],
    ['natural cadence', 'n.', '/ˈnætʃ.ər.əl ˈkeɪ.dəns/', '/ˈnætʃ.ɚ.əl ˈkeɪ.dəns/', 'NA-tu-ral CA-dence', 'musicalité naturelle de la parole', 'Letting go of stiff notes helps your spoken English recover its natural cadence.', 'Lâcher des notes trop rigides aide votre anglais oral à retrouver sa cadence naturelle.', 'Rythme et intonation authentiques.'],
    ['self-repair in speech', 'n. phr.', '/ˌself.rɪˈpeə ɪn spiːtʃ/', '/ˌself.rɪˈper ɪn spiːtʃ/', 'SELF-re-pair in speech', 'reformulation élégante en direct', 'Using “or rather” for smooth self-repair sounds completely natural in live conversation.', 'Utiliser « or rather » pour se reprendre en douceur sonne tout à fait naturel.', 'Technique d’aisance spontanée.'],
    ['fluid articulation', 'n. uncount.', '/ˈfluː.ɪd ɑːˌtɪk.jəˈleɪ.ʃən/', '/ˈfluː.ɪd ɑːrˌtɪk.jəˈleɪ.ʃən/', 'FLU-id ar-ti-cu-LA-tion', 'articulation fluide de la pensée', 'Fluid articulation lets complex reflections sound warm and effortless.', 'Une articulation fluide rend les réflexions complexes chaleureuses et naturelles.', 'Signe distinctif du palier C1–C2.'],
  ],
  ctx_paraphrase: [
    ['expert paraphrasing', 'n. uncount.', '/ˈek.spɜːt ˈpær.ə.freɪ.zɪŋ/', '/ˈek.spɝːt ˈper.ə.freɪ.zɪŋ/', 'EX-pert PA-ra-phra-sing', 'reformulation experte sans perte de sens', 'Expert paraphrasing proves you have truly grasped an argument rather than memorised words.', 'Une reformulation experte prouve qu’on a saisi l’argument au-delà des mots.', 'Compétence majeure C2.'],
    ['register flexibility', 'n. uncount.', '/ˈredʒ.ɪ.stə ˌflek.səˈbɪl.ə.ti/', '/ˈredʒ.ɪ.stɚ ˌflek.səˈbɪl.ə.ti/', 'RE-gis-ter fle-xi-BI-li-ty', 'souplesse d’adaptation entre registres', 'Register flexibility lets you explain the exact same insight to a child or a scholar.', 'La souplesse de registre permet d’expliquer la même idée à un enfant ou à un chercheur.', 'Liberté totale d’expression.'],
    ['to reframe constructively', 'v. phr.', '/ˌriːˈfreɪm kənˈstrʌk.tɪv.li/', '', 're-FRAME con-STRUC-tive-ly', 'recadrer une idée de façon féconde', 'Reframing a complaint constructively opens space for creative solutions.', 'Recadrer une critique de façon féconde ouvre la porte à des solutions créatives.', 'Art de la reformulation stratégique.'],
    ['incisive summary', 'n.', '/ɪnˈsaɪ.sɪv ˈsʌm.ər.i/', '/ɪnˈsaɪ.sɪv ˈsʌm.ɚ.i/', 'in-CI-sive SUM-ma-ry', 'résumé incisif et fidèle', 'Her two-line incisive summary captured the entire debate without distortion.', 'Son résumé incisif en deux lignes a capté tout le débat sans le déformer.', '« Incisive » = percutant, pénétrant.'],
    ['critical discernment', 'n. uncount.', '/ˈkrɪt.ɪ.kəl dɪˈsɜːn.mənt/', '/ˈkrɪt.ɪ.kəl dɪˈsɝːn.mənt/', 'CRI-ti-cal dis-CERN-ment', 'discernement critique éclairé', 'Critical discernment separates genuine insight from clever-sounding rhetoric.', 'Le discernement critique distingue une vraie idée d’une rhétorique habile.', 'Exigence intellectuelle du niveau C2.'],
  ],
};

const RHETORIC_SPOTS: SpotTuple[] = [
  ['subtle', '/ˈsʌt.əl/', '/ˈsʌt.əl/', '« b » totalement muet', 'Ne prononcez jamais le « b » dans « subtle / subtly / subtlety ».'],
  ['nuance', '/ˈnjuː.ɑːns/', '/ˈnuː.ɑːns/', 'yod UK /njuː/ vs US /nuː/', 'Accent sur la première syllabe des deux côtés de l’Atlantique.'],
  ['rhetoric', '/ˈret.ər.ɪk/', '/ˈret.ɚ.ɪk/', 'accent initial + « h » muet', 'Accentuez fortement « RET » ; ne prononcez pas « réto-RIK ».'],
  ['poignant', '/ˈpɔɪ.njənt/', '/ˈpɔɪ.njənt/', '« g » muet + diphtongue /ɔɪ/', 'Signifie « bouleversant / poignant », prononcé « POY-nyent ».'],
];

const RHETORIC_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['understatement', '/ˌʌn.dəˈsteɪt.mənt/', 'downplaying', '/ˈdaʊn.pleɪ.ɪŋ/', 'litote / minimisation volontaire'],
  ['full stop', '/ˌfʊl ˈstɒp/', 'period', '/ˈpɪr.i.əd/', 'point final (ponctuation / emphase)'],
  ['inverted commas', '/ɪnˌvɜː.tɪd ˈkɒm.əz/', 'quotation marks', '/kwoʊˈteɪ.ʃən mɑːrks/', 'guillemets'],
];

const RHETORIC_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['His conclusion was very pathetic and touching.', 'His conclusion was deeply poignant and moving.', '« Pathetic » = pitoyable ; utilisez « poignant / moving »'],
  ['Let me resume the main points in two lines.', 'Let me summarise the main points in two lines.', '« Resume » = reprendre ; « summarise » = résumer'],
  ['That is a very comprehensive listener.', 'That is a very sympathetic and understanding listener.', '« Comprehensive » = complet, exhaustif (pas compréhensif)'],
];

const BASES = [
  { titleFr: 'L’art de la litote et de l’understatement anglophone', titleEn: 'The Art of Understatement and Litotes', place: ['at a literary salon', 'dans un salon littéraire'] as [string, string], role: ['essayist', 'essayiste'] as [string, string], topic: ['understatement and litotes', 'la litote et l’understatement'] as [string, string], pack: RHETORIC_PACKS.litotes, alt: RHETORIC_PACKS.pragmatics, subs: ['Retenue voulue et force discrète', 'Litotes idiomatiques de l’anglais cultivé', 'Décoder l’ironie feutrée'] as [string, string, string] },
  { titleFr: 'Persuader avec sobriété dans un discours public', titleEn: 'Quiet Persuasion in Public Speaking', place: ['in a lecture hall', 'dans une salle de conférence'] as [string, string], role: ['keynote speaker', 'conférencier'] as [string, string], topic: ['quiet persuasion in public speaking', 'la persuasion sobre en public'] as [string, string], pack: RHETORIC_PACKS.persuasion, alt: RHETORIC_PACKS.rhythm, subs: ['Présence calme et cadence oratoire', 'Rallier sans hausser le ton', 'Toucher juste par la sincérité'] as [string, string, string] },
  { titleFr: 'Manier la métaphore et l’image avec justesse', titleEn: 'Using Metaphor and Imagery Aptly', place: ['in a writing workshop', 'dans un atelier d’écriture'] as [string, string], role: ['editor', 'éditeur'] as [string, string], topic: ['apt metaphor and imagery', 'la métaphore et l’image justes'] as [string, string], pack: RHETORIC_PACKS.metaphor, alt: RHETORIC_PACKS.precision, subs: ['Choisir une image qui éclaire', 'Éviter les métaphores mélangées', 'Donner relief et couleur à la phrase'] as [string, string, string] },
  { titleFr: 'Variations de rythme, inversions et emphase stylistique', titleEn: 'Rhythm, Inversion and Stylistic Emphasis', place: ['in a rhetoric seminar', 'dans un séminaire de rhétorique'] as [string, string], role: ['rhetoric coach', 'formateur en rhétorique'] as [string, string], topic: ['rhythm and stylistic emphasis', 'le rythme et l’emphase stylistique'] as [string, string], pack: RHETORIC_PACKS.rhythm, alt: RHETORIC_PACKS.persuasion, subs: ['Alterner phrases amples et phrases nettes', 'Doser l’inversion stylistique', 'Maîtriser parallélismes et pauses'] as [string, string, string] },
  { titleFr: 'Précision sémantique : choisir entre quasi-synonymes', titleEn: 'Semantic Precision Among Near-Synonyms', place: ['at an editorial desk', 'autour d’une table de rédaction'] as [string, string], role: ['senior editor', 'rédacteur en chef'] as [string, string], topic: ['semantic precision among near-synonyms', 'la précision entre quasi-synonymes'] as [string, string], pack: RHETORIC_PACKS.precision, alt: RHETORIC_PACKS.editorial, subs: ['Connotations fines et registres', 'Distinctions sémantiques décisives', 'Affiner le mot juste sans pédantisme'] as [string, string, string] },
  { titleFr: 'Tonalité, implicite et pragmatique de la conversation', titleEn: 'Tone, Implicature and Conversational Pragmatics', place: ['at a diplomatic reception', 'lors d’une réception feutrée'] as [string, string], role: ['seasoned host', 'hôte aguerri'] as [string, string], topic: ['tone and conversational pragmatics', 'la tonalité et la pragmatique'] as [string, string], pack: RHETORIC_PACKS.pragmatics, alt: RHETORIC_PACKS.litotes, subs: ['Lire les signaux faibles de l’échange', 'Formules de préservation de la face', 'Accorder ton, silence et intention'] as [string, string, string] },
  { titleFr: 'Structurer un essai ou un éditorial d’opinion', titleEn: 'Structuring an Opinion Essay or Editorial', place: ['in a magazine newsroom', 'dans une rédaction de revue'] as [string, string], role: ['columnist', 'chroniqueur'] as [string, string], topic: ['structuring an opinion editorial', 'l’essai et l’éditorial d’opinion'] as [string, string], pack: RHETORIC_PACKS.editorial, alt: RHETORIC_PACKS.conclusions, subs: ['Accroche et thèse directrice nette', 'Enchaîner arguments et contre-regards', 'Affirmer une voix éditoriale claire'] as [string, string, string] },
  { titleFr: 'Articuler un désaccord intellectuel de haut niveau', titleEn: 'Articulating High-Level Intellectual Disagreement', place: ['at an ideas festival', 'lors d’un festival d’idées'] as [string, string], role: ['fellow panellist', 'intervenant'] as [string, string], topic: ['high-level intellectual disagreement', 'le désaccord intellectuel de haut niveau'] as [string, string], pack: RHETORIC_PACKS.disagreement, alt: RHETORIC_PACKS.modality, subs: ['Reformuler la thèse adverse avec loyauté', 'Objecter sur le fond avec courtoisie', 'Convenir d’un désaccord fécond'] as [string, string, string] },
  { titleFr: 'Nuancer le degré de certitude avec modalité fine', titleEn: 'Calibrating Certainty with Subtle Modality', place: ['in a research roundtable', 'lors d’une table ronde d’analyse'] as [string, string], role: ['analyst', 'analyste'] as [string, string], topic: ['calibrating certainty with modality', 'la modalité fine et l’humilité épistémique'] as [string, string], pack: RHETORIC_PACKS.modality, alt: RHETORIC_PACKS.disagreement, subs: ['Graduer doute, vraisemblance et certitude', 'Formuler des conclusions prudentes', 'Éviter dogmatisme et flou excessif'] as [string, string, string] },
  { titleFr: 'Soigner la concision et la force d’une conclusion orale', titleEn: 'Crafting Concise, Memorable Spoken Conclusions', place: ['at the close of a symposium', 'en clôture de colloque'] as [string, string], role: ['symposium chair', 'président de colloque'] as [string, string], topic: ['memorable spoken conclusions', 'la concision d’une conclusion orale'] as [string, string], pack: RHETORIC_PACKS.conclusions, alt: RHETORIC_PACKS.persuasion, subs: ['Condenser l’essentiel en quelques mots', 'Trouver la touche finale juste', 'Laisser une impression durable'] as [string, string, string] },
];

const CTXS = [
  { fr: 'registre soutenu et élégance naturelle', en: 'Elevated Register and Natural Elegance', detailFr: 'la fluidité stylistique sans lourdeur académique', action: ['write and speak with natural elegance', 'manier un registre soutenu sans lourdeur'] as [string, string], pack: RHETORIC_PACKS.ctx_elevated, subs: ['Tenue stylistique naturelle', 'Clarté limpide et rythme équilibré', 'Porter son savoir avec légèreté'] as [string, string, string] },
  { fr: 'subtilités britanniques et américaines comparées', en: 'British vs American Subtle Contrasts', detailFr: 'la finesse des choix lexicaux des deux côtés de l’Atlantique', action: ['compare subtle British and American usage', 'comparer les subtilités UK et US'] as [string, string], pack: RHETORIC_PACKS.ctx_ukus, subs: ['Oreille fine aux nuances transatlantiques', 'Connotations divergentes Londres / New York', 'Cohérence éditoriale maîtrisée'] as [string, string, string] },
  { fr: 'éviter les pièges avancés des francophones', en: 'Avoiding Advanced French Interference', detailFr: 'la correction des anglicismes inversés et faux amis subtils', action: ['eliminate subtle French interference', 'éliminer les interférences avancées du français'] as [string, string], pack: RHETORIC_PACKS.ctx_interference, subs: ['Traquer les faux amis savants', 'Remplacer les calques discrets', 'Acquérir une justesse idiomatique native'] as [string, string, string] },
  { fr: 'oral spontané de niveau quasi natif', en: 'Near-Native Spontaneous Fluency', detailFr: 'les marqueurs de discours et transitions fluides', action: ['speak with near-native spontaneous fluency', 'improviser à l’oral avec fluidité quasi native'] as [string, string], pack: RHETORIC_PACKS.ctx_spontaneous, subs: ['Transitions sans couture en direct', 'Répartie lucide et cadence naturelle', 'Se reprendre avec grâce à l’oral'] as [string, string, string] },
  { fr: 'analyse critique et reformulation experte', en: 'Critical Analysis and Expert Paraphrasing', detailFr: 'la capacité à reformuler une idée sous plusieurs registres', action: ['paraphrase and analyse critically', 'reformuler et analyser avec maîtrise'] as [string, string], pack: RHETORIC_PACKS.ctx_paraphrase, subs: ['Reformuler sans trahir la nuance', 'Passer d’un registre à l’autre avec aisance', 'Exercer un discernement critique net'] as [string, string, string] },
];

const SLOTS: Array<[number, number, number]> = [
  [601,0,0],[608,1,0],[611,2,0],[614,3,0],[617,4,0],[624,5,0],[627,6,0],[630,7,0],[633,8,0],[640,9,0],
  [643,0,1],[646,1,1],[649,2,1],[656,3,1],[659,4,1],[662,5,1],[665,6,1],[672,7,1],[675,8,1],[678,9,1],
  [681,0,2],[688,1,2],[691,2,2],[694,3,2],[697,4,2],[704,5,2],[707,6,2],[710,7,2],[713,8,2],[720,9,2],
  [723,0,3],[726,1,3],[729,2,3],[736,3,3],[739,4,3],[742,5,3],[745,6,3],[752,7,3],[755,8,3],[758,9,3],
  [761,0,4],[768,1,4],[771,2,4],[774,3,4],[777,4,4],[784,5,4],[787,6,4],[790,7,4],[793,8,4],[800,9,4],
];

const ALL_POOLS = [
  RHETORIC_PACKS.ctx_elevated, RHETORIC_PACKS.ctx_ukus, RHETORIC_PACKS.ctx_interference,
  RHETORIC_PACKS.ctx_spontaneous, RHETORIC_PACKS.ctx_paraphrase, RHETORIC_PACKS.litotes, RHETORIC_PACKS.precision,
];

export const BATCH7_C2_RHETORIC: BatchModuleSpec[] = SLOTS.map(([id, bIdx, cIdx]) => {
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
    domain: D10,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Atteindre une maîtrise stylistique ${lvl} autour de « ${b.titleFr.toLowerCase()} » en cultivant ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Déployer inversions rhétoriques, litotes, modalité fine et parallélismes avec une clarté naturelle.`,
      `Mener 20 dialogues bilingues exigeants ${b.place[1]} au plus haut niveau de justesse.`,
      `Consolider chaque finesse par 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: RHETORIC_SPOTS,
    ukUs: RHETORIC_UK_US,
    ff: RHETORIC_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
