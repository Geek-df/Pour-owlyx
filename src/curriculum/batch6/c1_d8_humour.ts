import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

export const HUMOUR_PACKS: Record<string, RawVocab[]> = {
  british_wit: [
    ['deadpan delivery', 'n. uncount.', '/ˈded.pæn dɪˈlɪv.ər.i/', '/ˈded.pæn dɪˈlɪv.ɚ.i/', 'DEAD-pan de-LI-ve-ry', 'humour pince-sans-rire / air imperturbable', 'His deadpan delivery made the absurd story twice as funny around the table.', 'Son ton pince-sans-rire a rendu l’histoire absurde deux fois plus drôle à table.', 'Essence même de l’humour britannique.'],
    ['self-deprecating joke', 'n.', '/ˌselfˈdep.rə.keɪ.tɪŋ dʒəʊk/', '/ˌselfˈdep.rə.keɪ.tɪŋ dʒoʊk/', 'self-DE-pre-ca-ting joke', 'blague d’autodérision', 'A light self-deprecating joke immediately puts strangers at ease in Britain.', 'Une légère blague d’autodérision met aussitôt les inconnus à l’aise en Grande-Bretagne.', 'Prononciation : DE-pre-ca-ting (et non « depreciating »).'],
    ['tongue-in-cheek remark', 'n.', '/ˌtʌŋ.ɪnˈtʃiːk rɪˈmɑːk/', '/ˌtʌŋ.ɪnˈtʃiːk rɪˈmɑːrk/', 'TONGUE-in-cheek re-MARK', 'remarque taquine / à prendre au second degré', 'Don’t take that comment literally—it was completely tongue-in-cheek.', 'Ne prenez pas cette remarque au pied de la lettre : c’était purement au second degré.', 'Idiome indispensable pour comprendre l’ironie.'],
    ['dry sense of humour', 'n. phr.', '/draɪ sens əv ˈhjuː.mə/', '/draɪ sens əv ˈhjuː.mɚ/', 'DRY sense of HU-mour', 'humour sec et subtil', 'My grandmother has such a dry sense of humour that newcomers sometimes miss her jokes.', 'Ma grand-mère a un humour si pince-sans-rire que les nouveaux ratent parfois ses blagues.', 'UK « humour » / US « humor ».'],
    ['to laugh it off', 'v. phr.', '/lɑːf ɪt ɒf/', '/læf ɪt ɔːf/', 'LAUGH it off', 'en rire pour dédramatiser', 'When he spilled tea on his notebook, he simply laughed it off and carried on.', 'Quand il a renversé son thé sur son carnet, il en a simplement ri et continué.', 'Phrasal verb chaleureux de la vie courante.'],
  ],
  american_wit: [
    ['playful banter', 'n. uncount.', '/ˈpleɪ.fəl ˈbæn.tə/', '/ˈpleɪ.fəl ˈbæn.tɚ/', 'PLAY-ful BAN-ter', 'taquinerie amicale / joute verbale légère', 'Good friends love a bit of playful banter while watching Sunday matches together.', 'Les bons amis adorent se taquiner gentiment en regardant le match du dimanche.', '« Banter » est très courant des deux côtés de l’Atlantique.'],
    ['quick comeback', 'n.', '/kwɪk ˈkʌm.bæk/', '', 'QUICK COME-back', 'répartie vive et spirituelle', 'She always has a warm, quick comeback ready before anyone else finishes laughing.', 'Elle a toujours une répartie vive et chaleureuse avant que les autres aient fini de rire.', 'Signifie aussi « retour sur scène » selon contexte.'],
    ['comic exaggeration', 'n. uncount.', '/ˈkɒm.ɪk ɪɡˌzædʒ.əˈreɪ.ʃən/', '/ˈkɑː.mɪk ɪɡˌzædʒ.əˈreɪ.ʃən/', 'CO-mic ex-ag-ge-RA-tion', 'exagération comique (hyperbole américaine)', 'American storytelling often uses cheerful comic exaggeration for laughs.', 'Les récits américains utilisent volontiers l’exagération comique pour faire sourire.', 'Contraste savoureux avec l’understatement britannique.'],
    ['knowing wink', 'n.', '/ˈnəʊ.ɪŋ wɪŋk/', '/ˈnoʊ.ɪŋ wɪŋk/', 'KNO-wing wink', 'clin d’œil complice', 'The comedian added a knowing wink that got the whole front row chuckling.', 'L’humoriste a lancé un clin d’œil complice qui a fait rire tout le premier rang.', 'Complicité culturelle.'],
    ['to crack someone up', 'v. phr.', '/kræk ˈsʌm.wʌn ʌp/', '', 'CRACK some-one up', 'faire éclater de rire quelqu’un', 'That story about the dog stealing the picnic basket still cracks me up every time.', 'Cette histoire du chien volant le panier de pique-nique me fait encore éclater de rire.', 'Très naturel en anglais américain et international.'],
  ],
  phrasal_daily: [
    ['to catch up properly', 'v. phr.', '/kætʃ ʌp ˈprɒp.ə.li/', '/kætʃ ʌp ˈprɑː.pɚ.li/', 'CATCH up PRO-per-ly', 'rattraper le temps perdu / prendre des nouvelles', 'It’s been ages—let’s meet for lunch next week and catch up properly.', 'Ça fait une éternité : déjeunons ensemble la semaine prochaine pour bien se raconter nos vies.', 'Phrasal verb amical n°1.'],
    ['to work something out', 'v. phr.', '/wɜːk ˈsʌm.θɪŋ aʊt/', '/wɝːk ˈsʌm.θɪŋ aʊt/', 'WORK some-thing out', 'trouver une solution / démêler', 'Don’t stress about the train strike—we’ll work something out together.', 'Ne stresse pas pour la grève : on va trouver une solution ensemble.', 'Polyvalent et indispensable à l’oral.'],
    ['to turn out well', 'v. phr.', '/tɜːn aʊt wel/', '/tɝːn aʊt wel/', 'TURN out well', 'bien tourner / finalement réussir', 'The weather looked grim at noon, yet the garden party turned out wonderfully.', 'Le temps semblait sombre à midi, pourtant la fête au jardin a merveilleusement réussi.', 'Bien plus idiomatique que « finish well ».'],
    ['to bring up a topic', 'v. phr.', '/brɪŋ ʌp ə ˈtɒp.ɪk/', '/brɪŋ ʌp ə ˈtɑː.pɪk/', 'BRING up a TO-pic', 'aborder / soulever un sujet', 'Funny you should bring that up—I was reading an article about it this morning!', 'Amusant que tu soulèves ce sujet : je lisais un article dessus ce matin !', 'Oral courant vs « raise » (formel).'],
    ['to bump into someone', 'v. phr.', '/bʌmp ˈɪn.tuː ˈsʌm.wʌn/', '', 'BUMP in-to some-one', 'croiser quelqu’un par hasard', 'Guess who I bumped into at the farmer’s market on Saturday morning?', 'Devine qui j’ai croisé par hasard au marché samedi matin ?', 'Plus vivant que « meet by chance ».'],
  ],
  idioms_daily: [
    ['in the same boat', 'phr.', '/ɪn ðə seɪm bəʊt/', '/ɪn ðə seɪm boʊt/', 'in the SAME boat', 'dans le même bateau / la même situation', 'Don’t feel embarrassed—everyone learning a new language is in the same boat.', 'Ne sois pas gêné : tous ceux qui apprennent une langue sont dans le même bateau.', 'Idiome universel et rassurant.'],
    ['to hit the nail on the head', 'v. phr.', '/hɪt ðə neɪl ɒn ðə hed/', '/hɪt ðə neɪl ɑːn ðə hed/', 'HIT the NAIL on the head', 'mettre le doigt exactement dessus', 'You’ve hit the nail on the head—that explains the whole confusion.', 'Tu as mis exactement le doigt dessus : cela explique toute la confusion.', 'Pour valider brillamment une idée.'],
    ['once in a blue moon', 'adv. phr.', '/wʌns ɪn ə bluː muːn/', '', 'ONCE in a BLUE moon', 'très rarement / tous les trente-six du mois', 'He’s usually an early bird, so he stays up past midnight only once in a blue moon.', 'Il est d’habitude lève-tôt, donc il veille après minuit tous les trente-six du mois.', 'Expression imagée très répandue.'],
    ['to get the hang of it', 'v. phr.', '/ɡet ðə hæŋ əv ɪt/', '', 'GET the HANG of it', 'prendre le coup de main', 'Sourdough bread seems fiddly at first, then suddenly you get the hang of it.', 'Le pain au levain paraît minutieux au début, puis d’un coup on prend le coup de main.', 'Oral très naturel.'],
    ['a piece of cake', 'n. phr.', '/ə piːs əv keɪk/', '', 'a PIECE of cake', 'un jeu d’enfant / facile comme bonjour', 'Once you know the local bus lines, getting around Edinburgh is a piece of cake.', 'Une fois les lignes de bus connues, circuler à Édimbourg est un jeu d’enfant.', 'Idiome joyeux de tous les jours.'],
  ],
  fast_chat: [
    ['fair enough', 'phr.', '/feər ɪˈnʌf/', '/fer ɪˈnʌf/', 'FAIR e-NOUGH', 'c’est juste / je comprends tout à fait', 'You’d rather stay in tonight after a long week? Fair enough—let’s do Sunday instead.', 'Tu préfères rester chez toi après une grosse semaine ? Je comprends : faisons ça dimanche.', 'L’une des réponses les plus fréquentes de l’anglais oral.'],
    ['tell me about it', 'phr.', '/tel mi əˈbaʊt ɪt/', '', 'TELL me a-BOUT it', 'ne m’en parle pas / je connais ça !', '“Monday morning trains were packed again.” — “Tell me about it, I stood the whole way!”', '« Les trains du lundi étaient encore bondés. » — « Ne m’en parle pas, j’ai fait tout le trajet debout ! »', 'Attention : ne veut pas dire « raconte-moi », mais « je ne le sais que trop bien ! ».'],
    ['you’re telling me', 'phr.', '/jʊə ˈtel.ɪŋ mi/', '/jʊr ˈtel.ɪŋ mi/', 'YOU’RE tel-ling me', 'tu m’étonnes / c’est clair !', '“This summer heat came out of nowhere.” — “You’re telling me—I bought a fan yesterday!”', '« Cette chaleur d’été a surgi d’un coup. » — « Tu m’étonnes, j’ai acheté un ventilateur hier ! »', 'Rebond spontané très naturel.'],
    ['speaking of which', 'phr.', '/ˈspiː.kɪŋ əv wɪtʃ/', '', 'SPEA-king of which', 'à ce propos / puisque tu en parles', 'Speaking of which, did you ever finish that detective novel I lent you?', 'À ce propos, as-tu finalement terminé ce polar que je t’avais prêté ?', 'Transition fluide par excellence.'],
    ['no wonder', 'phr.', '/nəʊ ˈwʌn.də/', '/noʊ ˈwʌn.dɚ/', 'NO WON-der', 'pas étonnant / rien d’étonnant', 'You walked twenty kilometres yesterday? No wonder your legs feel heavy today!', 'Tu as marché vingt kilomètres hier ? Pas étonnant que tu aies les jambes lourdes !', 'Réaction immédiate pleine d’empathie.'],
  ],
  funny_timing: [
    ['comic timing', 'n. uncount.', '/ˈkɒm.ɪk ˈtaɪ.mɪŋ/', '/ˈkɑː.mɪk ˈtaɪ.mɪŋ/', 'CO-mic TI-ming', 'sens du rythme comique', 'A half-second pause before the punchline is the secret of great comic timing.', 'Une demi-seconde de pause avant la chute est le secret d’un bon rythme comique.', 'Clé pour raconter une anecdote drôle.'],
    ['to build up suspense', 'v. phr.', '/bɪld ʌp səˈspens/', '', 'BUILD up sus-PENSE', 'faire monter gentiment le suspense', 'Keep the setup short so you build up suspense without losing the room.', 'Gardez la mise en place courte pour faire monter le suspense sans perdre votre auditoire.', 'Narration orale efficace.'],
    ['punchline', 'n.', '/ˈpʌntʃ.laɪn/', '', 'PUNCH-line', 'chute d’une blague ou d’une anecdote', 'Never rush the punchline—let the listener connect the final dot themselves.', 'Ne précipitez jamais la chute : laissez l’auditeur faire le lien final lui-même.', 'Mot indispensable de l’humour.'],
    ['funny twist', 'n.', '/ˈfʌn.i twɪst/', '', 'FUN-ny twist', 'rebondissement amusant', 'Just when we thought the picnic was ruined, the afternoon took a funny twist.', 'Juste quand on croyait le pique-nique fichu, l’après-midi a pris un tour amusant.', 'Donne du relief à un récit.'],
    ['in stitches', 'adj. phr.', '/ɪn ˈstɪtʃ.ɪz/', '', 'in STIT-ches', 'mort de rire / plié en deux', 'By the end of his imitation of the grumpy waiter, we were all in stitches.', 'À la fin de son imitation du serveur grognon, nous étions tous pliés de rire.', 'Idiome très expressif UK/US.'],
  ],
  series_podcasts: [
    ['everyday slang', 'n. uncount.', '/ˈev.ri.deɪ slæŋ/', '', 'EV-ry-day slang', 'argot courant et familier de tous les jours', 'Watching sitcoms with English subtitles helps you absorb everyday slang painlessly.', 'Regarder des comédies sous-titrées en anglais aide à assimiler le familier sans effort.', '« Slang » est indénombrable (jamais « slangs »).'],
    ['connected speech', 'n. uncount.', '/kəˈnek.tɪd spiːtʃ/', '', 'con-NEC-ted speech', 'enchaînement naturel des sons à l’oral rapide', 'Understanding connected speech explains why “going to” often sounds like “gonna” in podcasts.', 'Comprendre l’enchaînement oral explique pourquoi « going to » sonne « gonna » en podcast.', 'Clé de la compréhension orale rapide.'],
    ['filler expression', 'n.', '/ˈfɪl.ər ɪkˈspreʃ.ən/', '/ˈfɪl.ɚ ɪkˈspreʃ.ən/', 'FIL-ler ex-PRES-sion', 'petite formule d’appui de l’oral (« sort of, I mean »)', 'Recognising filler expressions like “you know” and “kind of” stops you over-translating them.', 'Repérer les appuis comme « you know » ou « kind of » évite de vouloir tout traduire mot à mot.', 'Aide à suivre les conversations rapides.'],
    ['binge-worthy show', 'n.', '/ˈbɪndʒ.wɜː.ði ʃəʊ/', '/ˈbɪndʒ.wɝː.ði ʃoʊ/', 'BINGE-wor-thy show', 'série captivante qu’on enchaîne volontiers', 'Have you come across a clever, binge-worthy British drama lately?', 'As-tu découvert récemment une série britannique captivante à enchaîner ?', 'Vocabulaire culturel contemporain.'],
    ['podcast banter', 'n. uncount.', '/ˈpɒd.kɑːst ˈbæn.tə/', '/ˈpɑːd.kæst ˈbæn.tɚ/', 'POD-cast BAN-ter', 'conversation détendue entre animateurs de podcast', 'Listening to warm podcast banter trains your ear for natural laughs and overlaps.', 'Écouter des échanges de podcast entraîne l’oreille aux rires et enchaînements naturels.', 'Excellente ressource d’immersion.'],
  ],
  no_calques: [
    ['natural phrasing', 'n. uncount.', '/ˈnætʃ.ər.əl ˈfreɪ.zɪŋ/', '/ˈnætʃ.ɚ.əl ˈfreɪ.zɪŋ/', 'NA-tu-ral PHRA-sing', 'tournure véritablement idiomatique', 'Instead of translating word for word, ask what natural phrasing an English speaker uses.', 'Au lieu de traduire mot à mot, demandez-vous quelle tournure un anglophone emploie.', 'Réflexe anti-calque essentiel.'],
    ['to make sense', 'v. phr.', '/meɪk sens/', '', 'MAKE sense', 'avoir du sens / se tenir', 'Say “That makes total sense”, never “It has sense”!', 'Dites « That makes total sense », jamais « It has sense » !', 'Corrige l’un des calques français les plus fréquents.'],
    ['to miss the point', 'v. phr.', '/mɪs ðə pɔɪnt/', '', 'MISS the point', 'passer à côté de l’essentiel', 'Translating idioms literally often misses the playful point completely.', 'Traduire les idiomes littéralement fait souvent rater tout le sel de la phrase.', 'Souplesse de traduction mentale.'],
    ['to take someone’s word for it', 'v. phr.', '/teɪk ˈsʌm.wʌnz wɜːd fər ɪt/', '/teɪk ˈsʌm.wʌnz wɝːd fɚ ɪt/', 'TAKE some-one’s WORD for it', 'croire quelqu’un sur parole', 'You’ve tried that bakery twice? I’ll take your word for it and go tomorrow!', 'Tu as testé cette boulangerie deux fois ? Je te crois sur parole et j’y vais demain !', 'Remplace le calque « believe you on word ».'],
    ['on the tip of my tongue', 'phr.', '/ɒn ðə tɪp əv maɪ tʌŋ/', '/ɑːn ðə tɪp əv maɪ tʌŋ/', 'on the TIP of my tongue', 'sur le bout de la langue', 'The actor’s name is right on the tip of my tongue—give me two seconds!', 'Le nom de l’acteur est juste sur le bout de ma langue : laisse-moi deux secondes !', 'Expression partagée avec une préposition exacte (« on »).'],
  ],
  wordplay: [
    ['clever pun', 'n.', '/ˈklev.ər pʌn/', '/ˈklev.ɚ pʌn/', 'CLE-ver pun', 'jeu de mots malin / calembour', 'British newspaper headlines and shop signs adore a clever pun.', 'Les titres de presse et enseignes britanniques adorent les jeux de mots malins.', '« Pun » = jeu de mots sur le son ou le double sens.'],
    ['double meaning', 'n.', '/ˌdʌb.əl ˈmiː.nɪŋ/', '', 'DOU-ble MEA-ning', 'double sens volontaire', 'Half the fun of classic English comedy lies in spotting a cheeky double meaning.', 'La moitié du plaisir de la comédie anglaise tient au repérage d’un double sens malicieux.', 'Affûte l’oreille lexicale.'],
    ['play on words', 'n. phr.', '/pleɪ ɒn wɜːdz/', '/pleɪ ɑːn wɝːdz/', 'PLAY on words', 'jeu de mots', 'Naming a neighbourhood florist “Back to the Fuchsia” is a classic English play on words.', 'Appeler un fleuriste « Back to the Fuchsia » est un jeu de mots anglais typique.', 'Fait sourire dans la rue anglophone.'],
    ['sharp wit', 'n. uncount.', '/ʃɑːp wɪt/', '/ʃɑːrp wɪt/', 'SHARP wit', 'esprit vif et brillant', 'Her sharp wit brightened even the dreariest rainy Tuesday evening.', 'Son esprit vif égayait même les mardis soirs pluvieux les plus gris.', '« Wit » = finesse d’esprit.'],
    ['groan-worthy joke', 'n.', '/ˈɡrəʊn.wɜː.ði dʒəʊk/', '/ˈɡroʊn.wɝː.ði dʒoʊk/', 'GROAN-wor-thy joke', 'jeu de mots si mauvais qu’il fait sourire en soupirant', 'Every family dinner needs at least one delightfully groan-worthy dad joke.', 'Chaque dîner de famille mérite au moins un délicieux jeu de mots qui fait soupirer en riant.', 'Humour familial anglophone authentique.'],
  ],
  dinner_flow: [
    ['effortless segue', 'n.', '/ˈef.ət.ləs ˈseɡ.weɪ/', '/ˈef.ɚt.ləs ˈseɡ.weɪ/', 'EF-fort-less SEG-way', 'transition naturelle d’un sujet à l’autre', 'She made an effortless segue from holiday recipes to everyone’s favourite childhood books.', 'Elle a glissé sans effort des recettes de vacances aux livres d’enfance de chacun.', 'Prononciation surprenante : « segue » se dit /ˈseɡ.weɪ/ !'],
    ['to draw someone in', 'v. phr.', '/drɔː ˈsʌm.wʌn ɪn/', '', 'DRAW some-one in', 'inclure gentiment quelqu’un dans la discussion', 'A gracious host notices quieter guests and draws them into the chat naturally.', 'Un hôte attentif remarque les invités plus discrets et les inclut naturellement.', 'Art de la conversation conviviale.'],
    ['lively tangent', 'n.', '/ˈlaɪv.li ˈtæn.dʒənt/', '', 'LIVE-ly TAN-gent', 'digression amusante et vivante', 'We went off on a hilarious twenty-minute tangent about worst train snacks ever.', 'Nous sommes partis dans une digression hilarante sur les pires snacks de train.', '« Go off on a tangent » = digresser joyeusement.'],
    ['to pick up the thread', 'v. phr.', '/pɪk ʌp ðə θred/', '', 'PICK up the thread', 'reprendre le fil de la conversation', 'Anyway, to pick up the thread from earlier—how did your sister’s concert go?', 'Bref, pour reprendre le fil de tout à l’heure : comment s’est passé le concert de ta sœur ?', 'Transition chaleureuse et maîtrisée.'],
    ['to keep the evening flowing', 'v. phr.', '/kiːp ði ˈiːv.nɪŋ ˈfləʊ.ɪŋ/', '/kiːp ði ˈiːv.nɪŋ ˈfloʊ.ɪŋ/', 'KEEP the EVE-ning FLO-wing', 'maintenir une soirée fluide et agréable', 'Good music, warm lighting and curious questions keep the whole evening flowing.', 'Une belle musique, une lumière douce et des questions curieuses assurent une soirée fluide.', 'Savoir-vivre et aisance sociale.'],
  ],
  angle_intonation: [
    ['rising intonation', 'n. phr.', '/ˈraɪ.zɪŋ ˌɪn.təˈneɪ.ʃən/', '', 'RI-sing in-to-NA-tion', 'intonation montante (curiosité, question ouverte)', 'A gentle rising intonation turns a flat remark into an inviting question.', 'Une légère intonation montante transforme une remarque plate en question ouverte.', 'Musicalité essentielle à l’oral.'],
    ['playful stress', 'n. uncount.', '/ˈpleɪ.fəl stres/', '', 'PLAY-ful stress', 'accentuation malicieuse d’un mot clé', 'Notice how playful stress on “really” flips the sentence from literal to teasing.', 'Observez comment l’accent malicieux sur « really » fait basculer la phrase vers la taquinerie.', 'Fait toute la différence en humour.'],
    ['pause for effect', 'n. phr.', '/pɔːz fər ɪˈfekt/', '/pɔːz fɚ ɪˈfekt/', 'PAUSE for ef-FECT', 'courte pause expressive', 'A tiny pause for effect gives your listener time to enjoy the irony.', 'Une minuscule pause expressive laisse à l’auditeur le temps de savourer l’ironie.', 'Rythme oral naturel.'],
    ['warm tone of voice', 'n. phr.', '/wɔːm təʊn əv vɔɪs/', '/wɔːrm toʊn əv vɔɪs/', 'WARM tone of voice', 'ton de voix chaleureux', 'Teasing only works when your warm tone of voice signals genuine affection.', 'La taquinerie ne fonctionne que lorsque la chaleur de la voix marque l’affection.', 'Évite tout malentendu ironique.'],
    ['conversational rhythm', 'n. uncount.', '/ˌkɒn.vəˈseɪ.ʃən.əl ˈrɪð.əm/', '/ˌkɑːn.vɚˈseɪ.ʃən.əl ˈrɪð.əm/', 'con-ver-SA-tio-nal RHY-thm', 'rythme naturel de la conversation anglaise', 'English stresses meaning words and glides over small words, creating its signature rhythm.', 'L’anglais appuie sur les mots porteurs de sens et glisse sur les petits mots, créant son rythme.', 'Fondamental pour les francophones.'],
  ],
  angle_uk_us_chat: [
    ['cheers / thanks a bunch', 'phr.', '/tʃɪəz/', '/θæŋks ə bʌntʃ/', 'CHEERS / THANKS a bunch', 'merci bien (UK « cheers » vs US « thanks a bunch »)', 'In Britain “cheers” means both “thank you” and “goodbye” in casual chat.', 'En Grande-Bretagne « cheers » signifie aussi bien « merci » que « salut » à l’oral.', 'Indispensable dès le premier séjour à Londres.'],
    ['brilliant / awesome', 'adj.', '/ˈbrɪl.jənt/', '/ˈɑː.səm/', 'BRIL-liant / AWE-some', 'génial ! (UK « brilliant » vs US « awesome »)', 'Where a Londoner says “That’s brilliant!”, a New Yorker might say “That’s awesome!”.', 'Là où un Londonien dit « That’s brilliant ! », un New-Yorkais dira volontiers « Awesome ! ».', 'Couleur locale authentique.'],
    ['cheeky / sassy', 'adj.', '/ˈtʃiː.ki/', '/ˈsæs.i/', 'CHEE-ky / SAS-sy', 'malicieux / effronté gentiment (UK vs US)', 'She flashed a cheeky grin before revealing she’d already baked the cake.', 'Elle lança un sourire malicieux avant de révéler qu’elle avait déjà cuit le gâteau.', 'Mot britannique adore-des-natifs : « cheeky ».'],
    ['fortnight / two weeks', 'n.', '/ˈfɔːt.naɪt/', '/tuː wiːks/', 'FORT-night / TWO weeks', 'quinzaine de jours (UK « fortnight »)', '“We’re off to Devon for a fortnight” is everyday British English, rarely heard in the US.', '« Pour une quinzaine » se dit couramment « a fortnight » au Royaume-Uni.', 'Vocabulaire transatlantique classique.'],
    ['mate / buddy', 'n.', '/meɪt/', '/ˈbʌd.i/', 'MATE / BUD-dy', 'pote / l’ami (UK/AU « mate » vs US « buddy »)', '“Thanks, mate!” sounds instantly friendly in London, Dublin or Sydney.', '« Thanks, mate ! » sonne immédiatement amical à Londres, Dublin ou Sydney.', 'Comprendre les termes d’adresse familiers.'],
  ],
  angle_reactions: [
    ['you’re kidding me', 'phr.', '/jʊə ˈkɪd.ɪŋ mi/', '/jʊr ˈkɪd.ɪŋ mi/', 'YOU’RE KID-ding me', 'sans blague / tu plaisantes !', 'You bumped into your old music teacher in Lisbon? You’re kidding me!', 'Tu as croisé ton ancien prof de musique à Lisbonne ? Sans blague !', 'Réaction de surprise joyeuse.'],
    ['what are the odds', 'phr.', '/wɒt ə ði ɒdz/', '/wɑːt ɚ ði ɑːdz/', 'WHAT are the odds', 'quelles étaient les chances / quelle coïncidence !', 'Both of us booked the exact same cottage for May—what are the odds?', 'Nous avons réservé le même cottage pour mai : quelle coïncidence incroyable !', 'Idiome spontané UK/US.'],
    ['just my luck', 'phr.', '/dʒʌst maɪ lʌk/', '', 'JUST my luck', 'quelle chance j’ai (ironique, avec sourire)', 'I washed the car this morning and now it’s pouring—just my luck!', 'J’ai lavé la voiture ce matin et il pleut des cordes : quelle veine !', 'Autodérision douce face aux petits imprévus.'],
    ['that makes two of us', 'phr.', '/ðæt meɪks tuː əv ʌs/', '', 'THAT makes TWO of us', 'ça fait deux / moi pareil !', '“I can never remember where I put my sunglasses.” — “Ha, that makes two of us!”', '« Je ne sais jamais où je pose mes lunettes de soleil. » — « Ha, moi exactement pareil ! »', 'Crée une connivence immédiate.'],
    ['good for you', 'phr.', '/ɡʊd fə juː/', '/ɡʊd fɚ juː/', 'GOOD for you', 'bravo à toi / tant mieux pour toi !', 'You finally signed up for pottery classes? Good for you—you’ll love it!', 'Tu t’es enfin inscrite à la poterie ? Bravo à toi, tu vas adorer !', 'Attention à l’intonation : chaleureux si sincère, ironique si sec.'],
  ],
  angle_informal_tact: [
    ['light-hearted humour', 'n. uncount.', '/ˌlaɪtˈhɑː.tɪd ˈhjuː.mə/', '/ˌlaɪtˈhɑːr.t̬ɪd ˈhjuː.mɚ/', 'light-HEAR-ted HU-mour', 'humour léger et bienveillant', 'Light-hearted humour bonds a group without ever singling anyone out unkindly.', 'Un humour léger soude un groupe sans jamais viser personne méchamment.', 'Règle d’or du tact social.'],
    ['to keep it friendly', 'v. phr.', '/kiːp ɪt ˈfrend.li/', '', 'KEEP it FRIEND-ly', 'rester cordial et bon enfant', 'Even informal banter works best when everyone keeps it friendly and inclusive.', 'Même les taquineries fonctionnent mieux quand tout reste amical et inclusif.', 'Sens du cadre social.'],
    ['know your audience', 'v. phr.', '/nəʊ jɔːr ˈɔː.di.əns/', '/noʊ jʊr ˈɑː.di.əns/', 'KNOW your AU-di-ence', 'connaître ses interlocuteurs avant de plaisanter', 'Good humour always starts with one habit: know your audience first.', 'Le bon humour commence toujours par un réflexe : bien connaître son public.', 'Évite les impairs en milieu mixte.'],
    ['easy-going charm', 'n. uncount.', '/ˌiː.ziˈɡəʊ.ɪŋ tʃɑːm/', '/ˌiː.ziˈɡoʊ.ɪŋ tʃɑːrm/', 'EA-sy-go-ing charm', 'charme simple et détendu', 'Mixing one or two warm idioms into clear English gives you real easy-going charm.', 'Glisser un ou deux idiomes chaleureux dans un anglais clair donne une vraie aisance.', 'Naturel sans forcer.'],
    ['without crossing a line', 'phr.', '/wɪˈðaʊt ˈkrɒs.ɪŋ ə laɪn/', '/wɪˈðaʊt ˈkrɔːs.ɪŋ ə laɪn/', 'wi-THOUT CROS-sing a line', 'sans dépasser les bornes', 'Good-natured teasing sparkles without ever crossing a line.', 'La taquinerie bienveillante pétille sans jamais dépasser les limites.', 'Savoir-vivre conversationnel.'],
  ],
};

export const HUMOUR_SPOTS: SpotTuple[] = [
  ['segue', '/ˈseɡ.weɪ/', '', 'orthographe piégeuse', 'Se prononce « SEG-oué » (2 syllabes), jamais « sé-gu » !'],
  ['irony', '/ˈaɪ.rə.ni/', '/ˈaɪ.rə.ni/', 'diphtongue initiale /aɪ/', 'Commence par « aï-re-ni », jamais « i-ro-ni » à la française.'],
  ['humour', '/ˈhjuː.mə/', '/ˈhjuː.mɚ/', '« h » aspiré + yod /hj/', 'Soufflez le « h » puis « you-meuh / you-meur ».'],
  ['laughter', '/ˈlɑːf.tə/', '/ˈlæf.tɚ/', '« gh » prononcé /f/', 'Prononcez « LAAF-teuh » (UK) ou « LÆF-teur » (US).'],
  ['colloquial', '/kəˈləʊ.kwi.əl/', '/kəˈloʊ.kwi.əl/', 'accent 2e syllabe', 'Accent sur LO : « ke-LO-kwi-eul ».'],
  ['sarcasm', '/ˈsɑː.kæz.əm/', '/ˈsɑːr.kæz.əm/', 'terminaison /zəm/', 'Accent sur la 1re syllabe : « SAR-ka-zeum ».'],
];

export const HUMOUR_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['cheeky / brilliant', '/ˈtʃiː.ki/', 'sassy / awesome', '/ˈɑː.səm/', 'malicieux / génial (familier positif)'],
  ['cheers! (thanks/bye)', '/tʃɪəz/', 'thanks a bunch!', '/θæŋks ə bʌntʃ/', 'merci bien / salut !'],
  ['having a laugh (joking)', '/ˈhæv.ɪŋ ə lɑːf/', 'kidding around', '/ˈkɪd.ɪŋ əˈraʊnd/', 'plaisanter / rigoler'],
];

export const HUMOUR_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['He made a very sympathetic joke. (= gentil ?)', 'He made a very warm / good-natured (= bienveillant) joke.', '« Sympathetic » signifie compatissant face à une peine, pas sympathique !'],
  ['It has no sense to translate word by word.', 'It makes no sense (= n’a aucun sens) to translate word for word.', 'En anglais, on utilise toujours « make sense », jamais « have sense ».'],
  ['She told a hilarious history at dinner.', 'She told a hilarious story (= histoire/anecdote) at dinner.', '« History » = l’Histoire ; une anecdote racontée est toujours « a story ».'],
];

const D8 = 'Humour, Idiomes & Conversation naturelle';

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
  { titleFr: 'Comprendre l’humour britannique et l’autodérision', titleEn: 'British Humour and Self-Deprecation', pack: HUMOUR_PACKS.british_wit, altPack: HUMOUR_PACKS.angle_uk_us_chat, place: ['in a lively British pub or dinner', 'dans un pub ou un dîner britannique'], role: ['British friend', 'ami britannique'], topic: ['British humour and self-deprecation', 'l’humour britannique et l’autodérision'], subs: ['Saisir le ton pince-sans-rire', 'Manier l’autodérision avec légèreté', 'Décoder second degré et humour sec'] },
  { titleFr: 'Saisir l’ironie douce et les clins d’œil américains', titleEn: 'Gentle Irony and American Wit', pack: HUMOUR_PACKS.american_wit, altPack: HUMOUR_PACKS.angle_uk_us_chat, place: ['with American friends over dinner', 'avec des amis américains au dîner'], role: ['American friend', 'ami américain'], topic: ['gentle irony and American wit', 'l’ironie douce et les clins d’œil américains'], subs: ['Apprécier taquineries et réparties', 'Reconnaître l’hyperbole comique', 'Répondre avec sourire et complicité'] },
  { titleFr: 'Utiliser les verbes à particule de la vie courante', titleEn: 'Everyday Phrasal Verbs in Action', pack: HUMOUR_PACKS.phrasal_daily, altPack: HUMOUR_PACKS.fast_chat, place: ['in spontaneous everyday chats', 'dans les conversations quotidiennes spontanées'], role: ['close English-speaking friend', 'ami anglophone'], topic: ['everyday phrasal verbs', 'les verbes à particule du quotidien'], subs: ['Retrouver des amis et prendre des nouvelles', 'Résoudre les petits imprévus avec « work out »', 'Raconter des rencontres et sujets spontanés'] },
  { titleFr: 'Maîtriser les expressions idiomatiques du quotidien', titleEn: 'Essential Everyday Idioms', pack: HUMOUR_PACKS.idioms_daily, altPack: HUMOUR_PACKS.no_calques, place: ['during a relaxed weekend brunch', 'lors d’un brunch détendu entre amis'], role: ['chatty friend', 'ami expressif'], topic: ['essential everyday idioms', 'les expressions idiomatiques courantes'], subs: ['Employer les idiomes justes sans forcer', 'Comprendre les images familières anglophones', 'Enrichir ses réactions spontanées'] },
  { titleFr: 'Rebondir spontanément dans une conversation rapide', titleEn: 'Reacting Spontaneously in Fast Chat', pack: HUMOUR_PACKS.fast_chat, altPack: HUMOUR_PACKS.angle_reactions, place: ['in a fast-paced group chat', 'dans une conversation animée à plusieurs'], role: ['lively friend', 'interlocuteur vif'], topic: ['spontaneous reactions in fast chat', 'le rebond spontané en conversation rapide'], subs: ['Valider et approuver en un éclair', 'Réagir avec humour et complicité', 'Enchaîner naturellement d’une idée à l’autre'] },
  { titleFr: 'Raconter une anecdote drôle avec un bon rythme', titleEn: 'Telling a Funny Story with Good Timing', pack: HUMOUR_PACKS.funny_timing, altPack: HUMOUR_PACKS.british_wit, place: ['around a lively dinner table', 'autour d’une table animée entre amis'], role: ['delighted listener', 'auditeur ravi'], topic: ['telling a funny story with timing', 'le récit d’une anecdote drôle bien rythmée'], subs: ['Poser la situation sans longueur', 'Gérer pause, tension et chute', 'Faire rire naturellement sans surjouer'] },
  { titleFr: 'Décoder l’anglais familier des séries et podcasts', titleEn: 'Informal English in Series and Podcasts', pack: HUMOUR_PACKS.series_podcasts, altPack: HUMOUR_PACKS.phrasal_daily, place: ['when chatting about series and podcasts', 'en discutant de séries et podcasts'], role: ['podcast enthusiast', 'amateur de séries et podcasts'], topic: ['informal English in series and podcasts', 'l’anglais naturel des séries et podcasts'], subs: ['Apprivoiser l’enchaînement rapide des sons', 'Comprendre argot courant et appuis oraux', 'Suivre humour et échanges sans blocage'] },
  { titleFr: 'Éviter les calques du français dans le discours spontané', titleEn: 'Avoiding French Calques in Spontaneous Speech', pack: HUMOUR_PACKS.no_calques, altPack: HUMOUR_PACKS.idioms_daily, place: ['in natural bilingual conversations', 'en conversation spontanée en anglais'], role: ['bilingual friend', 'ami bilingue'], topic: ['avoiding French calques in speech', 'la chasse aux calques du français à l’oral'], subs: ['Penser directement en tournures anglaises', 'Corriger les réflexes « have sense / history »', 'Gagner en naturel et en fluidité'] },
  { titleFr: 'Maîtriser les jeux de mots et traits d’esprit courants', titleEn: 'Everyday Wordplay and Quick Wit', pack: HUMOUR_PACKS.wordplay, altPack: HUMOUR_PACKS.american_wit, place: ['in a playful evening quiz or dinner', 'lors d’une soirée conviviale et ludique'], role: ['witty friend', 'ami à l’esprit vif'], topic: ['everyday wordplay and quick wit', 'les jeux de mots et traits d’esprit'], subs: ['Repérer calembours et doubles sens', 'Apprécier l’esprit des enseignes et titres', 'Glisser un trait d’esprit léger'] },
  { titleFr: 'Improviser des transitions fluides dans un dîner entre amis', titleEn: 'Natural Transitions at a Dinner Party', pack: HUMOUR_PACKS.dinner_flow, altPack: HUMOUR_PACKS.fast_chat, place: ['at a warm dinner party with friends', 'lors d’un dîner chaleureux entre amis'], role: ['dinner-party guest', 'convive chaleureux'], topic: ['natural transitions at a dinner party', 'les transitions fluides en dîner entre amis'], subs: ['Passer d’un thème à l’autre avec aisance', 'Inclure les convives plus réservés', 'Reprendre le fil après une digression'] },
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
  { fr: 'intonation, rythme et sous-entendus', en: 'Intonation, Pacing and Implied Meaning', detailFr: 'la musicalité qui rend une réplique authentique', pack: HUMOUR_PACKS.angle_intonation, altPack: HUMOUR_PACKS.funny_timing, action: ['mastering intonation and playful rhythm', 'maîtriser intonation, rythme et sous-entendus'], subs: ['Jouer sur l’intonation montante et expressive', 'Utiliser la pause pour souligner l’ironie', 'Épouser le rythme naturel de l’anglais parlé'] },
  { fr: 'variantes UK vs US dans la conversation', en: 'UK vs US Everyday Variations', detailFr: 'les équivalences lexicales et culturelles transatlantiques', pack: HUMOUR_PACKS.angle_uk_us_chat, altPack: HUMOUR_PACKS.british_wit, action: ['navigating UK vs US everyday chat', 'naviguer entre variantes UK et US à l’oral'], subs: ['Reconnaître les expressions amicales UK et US', 'Saisir les nuances culturelles d’humour', 'S’adapter aisément aux deux rives'] },
  { fr: 'tournures vives pour réagir à l’imprévu', en: 'Lively Reactions to the Unexpected', detailFr: 'les interjections et réponses naturelles à l’oral', pack: HUMOUR_PACKS.angle_reactions, altPack: HUMOUR_PACKS.fast_chat, action: ['reacting warmly to unexpected moments', 'réagir avec vivacité à l’imprévu'], subs: ['Exprimer surprise, amusement et complicité', 'Dédramatiser un petit contretemps avec humour', 'Partager l’enthousiasme de son interlocuteur'] },
  { fr: 'doser le familier sans commettre d’impair', en: 'Using Informal Speech Appropriately', detailFr: 'le choix du bon niveau de langue selon le contexte', pack: HUMOUR_PACKS.angle_informal_tact, altPack: HUMOUR_PACKS.dinner_flow, action: ['using informal English with social tact', 'doser l’anglais familier avec tact'], subs: ['Cultiver un humour léger et inclusif', 'Adapter son degré de familiarité au groupe', 'Allier aisance détendue et savoir-vivre'] },
];

const ID_SLOTS: Array<[id: number, baseIdx: number, ctxIdx: number]> = [
  [403, 0, 0], [406, 1, 0], [409, 2, 0], [416, 3, 0], [419, 4, 0], [422, 5, 0], [425, 6, 0], [432, 7, 0], [435, 8, 0], [438, 9, 0],
  [441, 0, 1], [448, 1, 1], [451, 2, 1], [454, 3, 1], [457, 4, 1], [464, 5, 1], [467, 6, 1], [470, 7, 1], [473, 8, 1], [480, 9, 1],
  [483, 0, 2], [486, 1, 2], [489, 2, 2], [496, 3, 2], [499, 4, 2], [502, 5, 2], [505, 6, 2], [512, 7, 2], [515, 8, 2], [518, 9, 2],
  [521, 0, 3], [528, 1, 3],
];

export const BATCH6_C1_HUMOUR: BatchModuleSpec[] = ID_SLOTS.map(([id, bIdx, cIdx]) => {
  const b = BASES[bIdx];
  const c = CONTEXTS[cIdx];
  const seen = new Set<RawVocab[]>();
  const candidates = [
    b.pack, c.pack, b.altPack, c.altPack,
    HUMOUR_PACKS.angle_intonation, HUMOUR_PACKS.angle_uk_us_chat,
    HUMOUR_PACKS.angle_reactions, HUMOUR_PACKS.angle_informal_tact,
    HUMOUR_PACKS.phrasal_daily, HUMOUR_PACKS.idioms_daily, HUMOUR_PACKS.fast_chat,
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
    domain: D8,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Maîtriser le vocabulaire idiomatique, la vivacité orale ${lvl} et le sens de l’humour liés à « ${b.titleFr.toLowerCase()} » dans le cadre de ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Passer avec aisance des verbes à particule aux registres soutenus, et décoder humour, rythme et implicite.`,
      `Jouer 20 dialogues vivants ${b.place[1]} avec spontanéité et justesse tonale.`,
      `Consolider chaque tournure à travers 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: HUMOUR_SPOTS,
    ukUs: HUMOUR_UK_US,
    ff: HUMOUR_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
