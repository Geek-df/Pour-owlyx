import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

const D12 = 'Littérature, Arts & Critique culturelle';

const ARTS_PACKS: Record<string, RawVocab[]> = {
  literature: [
    ['narrative voice', 'n.', '/ˈnær.ə.tɪv vɔɪs/', '/ˈner.ə.tɪv vɔɪs/', 'NA-rra-tive voice', 'voix narrative singulière d’un roman', 'From the opening paragraph, the novel’s dry, intimate narrative voice draws you in.', 'Dès le premier paragraphe, la voix narrative sobre et intime du roman vous happe.', 'Terme central de la critique littéraire anglophone.'],
    ['unreliable narrator', 'n.', '/ˌʌn.rɪˈlaɪ.ə.bəl nəˈreɪ.tə/', '/ˌʌn.rɪˈlaɪ.ə.bəl ˈner.eɪ.tɚ/', 'un-re-LI-a-ble na-RRA-tor', 'narrateur peu fiable dont le récit est biaisé', 'An unreliable narrator invites the reader to notice quiet contradictions between the lines.', 'Un narrateur peu fiable invite le lecteur à repérer de discrètes contradictions.', 'Procédé majeur de la fiction moderne.'],
    ['spare prose', 'n. uncount.', '/speə prəʊz/', '/sper proʊz/', 'SPARE prose', 'prose dépouillée et précise', 'Her spare prose leaves plenty of breathing room for the reader’s imagination.', 'Sa prose dépouillée laisse tout l’espace nécessaire à l’imagination du lecteur.', '« Spare » = sobre, sans ornement superflu.'],
    ['recurring motif', 'n.', '/rɪˈkɜː.rɪŋ məʊˈtiːf/', '/rɪˈkɝː.ɪŋ moʊˈtiːf/', 're-CUR-ring mo-TIF', 'motif récurrent porteur de sens', 'The sound of distant trains serves as a recurring motif of longing throughout the book.', 'Le bruit de trains lointains sert de motif récurrent de nostalgie dans le livre.', 'Prononciation finale : /məʊˈtiːf/.'],
    ['emotional resonance', 'n. uncount.', '/ɪˈməʊ.ʃən.əl ˈrez.ə.nəns/', '/ɪˈmoʊ.ʃən.əl ˈrez.ə.nəns/', 'e-MO-tio-nal RE-so-nance', 'résonance émotionnelle durable', 'A modest family story can achieve extraordinary emotional resonance when told truthfully.', 'Un récit familial modeste atteint une résonance émotionnelle rare s’il est dit juste.', 'Expression appréciée en critique culturelle.'],
  ],
  cinema: [
    ['visual storytelling', 'n. uncount.', '/ˈvɪʒ.u.əl ˈstɔː.riˌtel.ɪŋ/', '/ˈvɪʒ.u.əl ˈstɔːr.iˌtel.ɪŋ/', 'VI-su-al STO-ry-tel-ling', 'narration par l’image et le cadre', 'The director relies on patient visual storytelling rather than explaining every motive aloud.', 'Le cinéaste mise sur une narration visuelle patiente plutôt que de tout expliquer.', 'Critique cinématographique idiomatique.'],
    ['unhurried pacing', 'n. uncount.', '/ʌnˈhʌr.id ˈpeɪ.sɪŋ/', '/ʌnˈhɝː.id ˈpeɪ.sɪŋ/', 'un-HU-rried PA-cing', 'rythme posé qui laisse respirer les scènes', 'Its unhurried pacing rewards viewers willing to linger over small expressions.', 'Son rythme posé récompense le spectateur prêt à s’attarder sur chaque regard.', '« Pacing » = tempo narratif d’un film ou roman.'],
    ['understated score', 'n.', '/ˌʌn.dəˈsteɪ.tɪd skɔː/', '/ˌʌn.dɚˈsteɪ.tɪd skɔːr/', 'un-der-STA-ted score', 'musique de film discrète et juste', 'A solo cello provides an understated score that heightens rather than dictates feeling.', 'Un violoncelle solo offre une bande originale sobre qui soutient sans dicter l’émotion.', '« Film score » = partition musicale du film.'],
    ['long unbroken take', 'n.', '/lɒŋ ʌnˈbrəʊ.kən teɪk/', '/lɔːŋ ʌnˈbroʊ.kən teɪk/', 'LONG un-BRO-ken take', 'plan-séquence continu', 'The café conversation unfolds in a single long unbroken take that builds quiet tension.', 'La conversation au café se déroule en un seul plan-séquence qui installe la tension.', '« Take » = prise cinématographique.'],
    ['quiet subtext', 'n. uncount.', '/ˈkwaɪ.ət ˈsʌb.tekst/', '', 'QUI-et SUB-text', 'sous-texte discret sous le dialogue', 'Every line about the weather carries a quiet subtext of unspoken farewell.', 'Chaque réplique sur la météo porte un sous-texte discret d’adieu non prononcé.', 'Finesse d’analyse C2.'],
  ],
  theatre: [
    ['stage presence', 'n. uncount.', '/steɪdʒ ˈprez.əns/', '', 'STAGE PRE-sence', 'présence scénique magnétique', 'Even standing motionless at the edge of the stage, she commands effortless stage presence.', 'Même immobile en bord de scène, elle impose une présence scénique sans effort.', 'Terme exact du théâtre anglais.'],
    ['dramatic tension', 'n. uncount.', '/drəˈmæt.ɪk ˈten.ʃən/', '', 'dra-MA-tic TEN-sion', 'tension dramatique soutenue', 'Dramatic tension peaks in the hush just before the final confession is spoken.', 'La tension dramatique culmine dans le silence juste avant l’aveu final.', 'Vocabulaire dramaturgique clé.'],
    ['nuanced portrayal', 'n.', '/ˈnjuː.ɑːnst pɔːˈtreɪ.əl/', '/ˈnuː.ɑːnst pɔːrˈtreɪ.əl/', 'NU-anced por-TRAY-al', 'interprétation tout en nuances d’un rôle', 'His nuanced portrayal avoided caricature and revealed the character’s quiet vulnerability.', 'Son interprétation nuancée a évité la caricature pour révéler une faille discrète.', '« Portrayal » = composition d’un rôle.'],
    ['intimate staging', 'n. uncount.', '/ˈɪn.tɪ.mət ˈsteɪ.dʒɪŋ/', '', 'IN-ti-mate STA-ging', 'mise en scène intimiste', 'The intimate staging placed the audience close enough to hear every whispered aside.', 'La mise en scène intimiste plaçait le public assez près pour saisir chaque aparté.', '« Staging » = mise en scène théâtrale.'],
    ['crisp delivery', 'n. uncount.', '/krɪsp dɪˈlɪv.ər.i/', '/krɪsp dɪˈlɪv.ɚ.i/', 'CRISP de-LI-ve-ry', 'diction nette et sens du rythme scénique', 'Comic dialogue comes alive only through crisp delivery and fearless timing.', 'Un dialogue comique ne vit vraiment que par une diction nette et un timing assuré.', '« Delivery » = façon de dire un texte ou une réplique.'],
  ],
  music: [
    ['haunting melody', 'n.', '/ˈhɔːn.tɪŋ ˈmel.ə.di/', '', 'HAUN-ting ME-lo-dy', 'mélodie envoûtante qui reste en tête', 'The closing movement returns to a haunting melody first heard in the prelude.', 'Le mouvement final revient à une mélodie envoûtante entendue dès le prélude.', '« Haunting » = obsédant au sens poétique et beau.'],
    ['lyrical phrasing', 'n. uncount.', '/ˈlɪr.ɪ.kəl ˈfreɪ.zɪŋ/', '', 'LY-ri-cal PHRA-sing', 'phrasé musical chantant et expressif', 'The pianist’s lyrical phrasing made the nocturne sound like an intimate spoken letter.', 'Le phrasé chantant de la pianiste faisait sonner le nocturne comme une lettre intime.', 'Vocabulaire musical raffiné.'],
    ['harmonic warmth', 'n. uncount.', '/hɑːˈmɒn.ɪk wɔːmθ/', '/hɑːrˈmɑː.nɪk wɔːrmθ/', 'har-MO-nic warmth', 'chaleur harmonique d’un ensemble', 'Acoustic strings gave the live recording an unmistakable harmonic warmth.', 'Les cordes acoustiques donnaient à l’enregistrement une chaleur harmonique indubitable.', 'Attention au groupe final /mθ/ de « warmth ».'],
    ['poignant lyrics', 'n. pl.', '/ˈpɔɪ.njənt ˈlɪr.ɪks/', '', 'POIG-nant LY-rics', 'paroles poignantes et ciselées', 'Behind the lively guitar rhythm hide deeply poignant lyrics about leaving home.', 'Derrière le rythme vif de la guitare se cachent des paroles poignantes sur le départ.', '« Lyrics » = toujours au pluriel pour les paroles d’une chanson.'],
    ['dynamic contrast', 'n.', '/daɪˈnæm.ɪk ˈkɒn.trɑːst/', '/daɪˈnæm.ɪk ˈkɑːn.træst/', 'dy-NA-mic CON-trast', 'contraste d’intensité entre murmure et éclat', 'Masterful dynamic contrast keeps a chamber recital riveting from start to finish.', 'Un contraste d’intensité maîtrisé rend un récital captivant du début à la fin.', 'Nom : « CON-trast » ; verbe : « con-TRAST ».'],
  ],
  visual_arts: [
    ['interplay of light', 'n. phr.', '/ˈɪn.tə.pleɪ əv laɪt/', '/ˈɪn.tɚ.pleɪ əv laɪt/', 'IN-ter-play of light', 'jeu subtil de la lumière et des ombres', 'Northern painters are celebrated for their delicate interplay of light across quiet rooms.', 'Les peintres du Nord sont célèbres pour le jeu délicat de la lumière dans leurs intérieurs.', '« Interplay » = interaction vivante.'],
    ['composed framing', 'n. uncount.', '/kəmˈpəʊzd ˈfreɪ.mɪŋ/', '/kəmˈpoʊzd ˈfreɪ.mɪŋ/', 'com-POSED FRA-ming', 'cadrage composé avec rigueur', 'Her composed framing turned an ordinary rain-slicked street into quiet geometry.', 'Son cadrage rigoureux transformait une rue mouillée en géométrie silencieuse.', 'Critique photographique et picturale.'],
    ['tactile brushwork', 'n. uncount.', '/ˈtæk.taɪl ˈbrʌʃ.wɜːk/', '/ˈtæk.təl ˈbrʌʃ.wɝːk/', 'TAC-tile BRUSH-work', 'touche picturale expressive et palpable', 'Standing close to the canvas reveals the painter’s bold, tactile brushwork.', 'S’approcher de la toile révèle la touche picturale franche et vibrante du peintre.', 'UK /ˈtæk.taɪl/ vs US /ˈtæk.təl/.'],
    ['curatorial eye', 'n.', '/ˌkjʊə.rəˈtɔː.ri.əl aɪ/', '/ˌkjʊr.əˈtɔːr.i.əl aɪ/', 'cu-ra-TO-ri-al eye', 'regard avisé de commissaire d’exposition', 'A sharp curatorial eye placed two centuries-apart landscapes side by side in dialogue.', 'Un regard avisé de commissaire a fait dialoguer deux paysages séparés de deux siècles.', 'Vocabulaire des musées et galeries.'],
    ['quiet stillness', 'n. uncount.', '/ˈkwaɪ.ət ˈstɪl.nəs/', '', 'QUI-et STILL-ness', 'calme suspendu d’une œuvre', 'What strikes visitors most in these photographs is their luminous, quiet stillness.', 'Ce qui frappe le plus dans ces photographies est leur calme lumineux et suspendu.', '« Stillness » = immobilité sereine.'],
  ],
  architecture: [
    ['human scale', 'n. uncount.', '/ˈhjuː.mən skeɪl/', '', 'HU-man scale', 'échelle humaine d’un bâtiment ou quartier', 'Courtyard streets built at a human scale invite conversation and unhurried strolling.', 'Les rues à cour bâties à échelle humaine invitent à la conversation et à la flânerie.', 'Notion cardinale d’architecture et d’urbanisme.'],
    ['natural daylighting', 'n. uncount.', '/ˈnætʃ.ər.əl ˈdeɪ.laɪ.tɪŋ/', '/ˈnætʃ.ɚ.əl ˈdeɪ.laɪ.tɪŋ/', 'NA-tu-ral DAY-ligh-ting', 'éclairage naturel généreux des espaces', 'Generous natural daylighting makes the reading room welcoming even in midwinter.', 'Un éclairage naturel généreux rend la salle de lecture accueillante même en hiver.', 'Vocabulaire architectural contemporain.'],
    ['harmonious proportions', 'n. pl.', '/hɑːˈməʊ.ni.əs prəˈpɔː.ʃənz/', '/hɑːrˈmoʊ.ni.əs prəˈpɔːr.ʃənz/', 'har-MO-ni-ous pro-POR-tions', 'proportions harmonieuses', 'Even before noticing the carvings, visitors sense the hall’s harmonious proportions.', 'Avant même les sculptures, les visiteurs ressentent les proportions harmonieuses de la salle.', 'Prononciation : /hɑːˈməʊ.ni.əs/.'],
    ['adaptive reuse', 'n. uncount.', '/əˈdæp.tɪv ˌriːˈjuːs/', '', 'a-DAP-tive re-USE', 'réhabilitation créative d’un bâtiment ancien', 'Converting the old railway depot into a book market is a triumph of adaptive reuse.', 'Transformer l’ancien dépôt ferroviaire en marché aux livres est une belle réhabilitation.', '« Reuse » nom : /ˌriːˈjuːs/ (s sourd).'],
    ['sense of place', 'n.', '/sens əv pleɪs/', '', 'SENSE of place', 'âme et identité singulière d’un lieu', 'Local limestone and shaded arcades give the old quarter an unmistakable sense of place.', 'La pierre locale et les arcades ombragées donnent au vieux quartier une âme singulière.', 'Expression incontournable d’esthétique urbaine.'],
  ],
  satire: [
    ['deadpan irony', 'n. uncount.', '/ˈded.pæn ˈaɪə.rə.ni/', '/ˈded.pæn ˈaɪ.rə.ni/', 'DEAD-pan I-ro-ny', 'ironie pince-sans-rire imperturbable', 'Delivered with deadpan irony, his mock praise had the whole room laughing softly.', 'Prononcé sur un ton pince-sans-rire, son faux éloge a fait rire doucement toute la salle.', '« Deadpan » = visage et ton parfaitement sérieux.'],
    ['gentle parody', 'n.', '/ˈdʒen.təl ˈpær.ə.di/', '/ˈdʒen.təl ˈper.ə.di/', 'GEN-tle PA-ro-dy', 'parodie malicieuse sans méchanceté', 'Her affectionate, gentle parody of nineteenth-century manners amused every reader.', 'Sa parodie tendre et malicieuse des manières du XIXe siècle a amusé chaque lecteur.', 'Différence entre satire mordante et parodie tendre.'],
    ['wry observation', 'n.', '/raɪ ˌɒb.zəˈveɪ.ʃən/', '/raɪ ˌɑːb.zɚˈveɪ.ʃən/', 'WRY ob-ser-VA-tion', 'remarque ironique et lucide', 'A single wry observation can puncture pomposity more effectively than a sermon.', 'Une seule remarque ironique dégonfle la grandiloquence mieux qu’un sermon.', 'Prononciation : « wry » /raɪ/ (w muet).'],
    ['playful wit', 'n. uncount.', '/ˈpleɪ.fəl wɪt/', '', 'PLAY-ful wit', 'esprit vif et enjoué', 'British essays have long prized playful wit paired with genuine affection for humanity.', 'Les essais britanniques prisent de longue date l’esprit vif allié à la tendresse.', '« Wit » = finesse d’esprit, répartie brillante.'],
    ['biting satire', 'n. uncount.', '/ˈbaɪ.tɪŋ ˈsæt.aɪə/', '/ˈbaɪ.tɪŋ ˈsæt.aɪr/', 'BI-ting SA-tire', 'satire mordante des travers sociaux', 'Beneath its sparkling surface, the comedy offers biting satire of social vanity.', 'Sous son vernis pétillant, la comédie offre une satire mordante de la vanité sociale.', 'Accent initial : « SA-tire » /ˈsæt.aɪə/.'],
  ],
  biography: [
    ['illuminating portrait', 'n.', '/ɪˈluː.mɪ.neɪ.tɪŋ ˈpɔː.trət/', '/ɪˈluː.mə.neɪ.tɪŋ ˈpɔːr.trət/', 'il-LU-mi-na-ting POR-trait', 'portrait éclairant et fidèle', 'Through letters and notebooks, the author crafts an illuminating portrait of a quiet pioneer.', 'Par lettres et carnets, l’auteur compose un portrait éclairant d’une pionnière discrète.', 'Prononciation : /ˈpɔː.trət/ (le « t » final se prononce bien en anglais !).'],
    ['revealing detail', 'n.', '/rɪˈviː.lɪŋ ˈdiː.teɪl/', '/rɪˈviː.lɪŋ dɪˈteɪl/', 're-VEA-ling DE-tail', 'détail révélateur d’un caractère', 'A biography lives or dies on the telling, revealing detail rather than endless dates.', 'Une biographie vit grâce au détail révélateur plutôt qu’à une liste de dates.', 'UK /ˈdiː.teɪl/ vs US /dɪˈteɪl/ ou /ˈdiː.teɪl/.'],
    ['sympathetic distance', 'n. uncount.', '/ˌsɪm.pəˈθet.ɪk ˈdɪs.təns/', '', 'sym-pa-THE-tic DIS-tance', 'juste distance bienveillante mais lucide', 'Great biographers keep a sympathetic distance, admiring their subject without idolising them.', 'Les grands biographes gardent une juste distance, admirant leur sujet sans l’idolâtrer.', 'Nuance fine de « sympathetic ».'],
    ['turning point', 'n.', '/ˈtɜː.nɪŋ pɔɪnt/', '/ˈtɝː.nɪŋ pɔɪnt/', 'TUR-ning point', 'tournant décisif d’une vie', 'That winter spent in Lisbon proved a quiet turning point in her artistic voice.', 'Cet hiver passé à Lisbonne fut un tournant décisif pour sa voix artistique.', 'Expression narrative essentielle.'],
    ['intimate memoir', 'n.', '/ˈɪn.tɪ.mət ˈmem.wɑː/', '/ˈɪn.tɪ.mət ˈmem.wɑːr/', 'IN-ti-mate MEM-oir', 'récit de vie intime et réfléchi', 'An intimate memoir turns personal recollection into a mirror for universal experience.', 'Un récit intime transforme le souvenir personnel en miroir d’expérience universelle.', 'Prononciation anglaise : /ˈmem.wɑː(r)/.'],
  ],
  translation: [
    ['fidelity of tone', 'n. phr.', '/fɪˈdel.ə.ti əv təʊn/', '/fɪˈdel.ə.ti əv toʊn/', 'fi-DE-li-ty of tone', 'fidélité au ton et à la musique du texte', 'Literary translation prizes fidelity of tone far above mechanical word-for-word matching.', 'La traduction littéraire place la fidélité au ton bien au-dessus du mot à mot.', 'Principe d’or des traducteurs.'],
    ['untranslatable shade', 'n.', '/ˌʌn.trænzˈleɪ.tə.bəl ʃeɪd/', '', 'un-trans-LA-ta-ble shade', 'nuance culturelle quasi intraduisible', 'Translators delight in finding creative echoes for an untranslatable shade of feeling.', 'Les traducteurs aiment trouver des échos créatifs aux nuances intraduisibles.', 'Sensibilité bilingue de niveau C2.'],
    ['rhythm and cadence', 'n. phr.', '/ˈrɪð.əm ənd ˈkeɪ.dəns/', '', 'RHY-thm and CA-dence', 'rythme et musicalité d’une phrase traduite', 'Reading a translation aloud tests whether its rhythm and cadence breathe naturally.', 'Lire une traduction à voix haute vérifie si son rythme respire naturellement.', 'Critère esthétique concret.'],
    ['cultural transposition', 'n.', '/ˈkʌl.tʃər.əl ˌtræn.spəˈzɪʃ.ən/', '/ˈkʌl.tʃɚ.əl ˌtræn.spəˈzɪʃ.ən/', 'CUL-tu-ral trans-po-SI-tion', 'transposition culturelle adaptée au lecteur', 'Smart cultural transposition keeps a joke funny without burying it under footnotes.', 'Une transposition culturelle habile garde une plaisanterie drôle sans notes lourdes.', 'Savoir-faire bilingue avancé.'],
    ['idiomatic equivalence', 'n. uncount.', '/ˌɪd.i.əˈmæt.ɪk ɪˈkwɪv.ə.ləns/', '', 'i-di-o-MA-tic e-QUI-va-lence', 'équivalence idiomatique naturelle', 'Seeking idiomatic equivalence lets a translated dialogue sound truly spoken.', 'Chercher l’équivalence idiomatique rend un dialogue traduit vraiment vivant.', 'Accent sur « QUI » : /ɪˈkwɪv.ə.ləns/.'],
  ],
  gastronomy: [
    ['culinary heritage', 'n. uncount.', '/ˈkʌl.ɪ.nər.i ˈher.ɪ.tɪdʒ/', '/ˈkʌl.ə.ner.i ˈher.ɪ.tɪdʒ/', 'CU-li-na-ry HE-ri-tage', 'patrimoine culinaire vivant', 'Regional bread-making traditions form a cherished pillar of culinary heritage.', 'Les traditions boulangères régionales forment un pilier précieux du patrimoine culinaire.', 'Prononciation : /ˈkʌl.ɪ.nər.i/ (UK) / /ˈkʌl.ə.ner.i/ (US).'],
    ['layered flavours', 'n. pl.', '/ˈleɪ.əd ˈfleɪ.vəz/', '/ˈleɪ.ɚd ˈfleɪ.vɚz/', 'LA-yered FLA-vours', 'saveurs superposées et complexes', 'Slow simmering coaxed deep, layered flavours from a handful of autumn vegetables.', 'Une cuisson lente a révélé des saveurs profondes à partir de légumes d’automne.', 'UK « flavours » vs US « flavors ».'],
    ['convivial table', 'n.', '/kənˈvɪv.i.əl ˈteɪ.bəl/', '', 'con-VI-vi-al TA-ble', 'table conviviale et chaleureuse', 'Food writing at its finest celebrates the convivial table as much as the recipe.', 'La meilleure critique gastronomique célèbre la table conviviale autant que la recette.', 'Art de vivre et culture.'],
    ['unpretentious cooking', 'n. uncount.', '/ˌʌn.prɪˈten.ʃəs ˈkʊk.ɪŋ/', '', 'un-pre-TEN-tious COO-king', 'cuisine sincère et sans prétention', 'Critics praised the bistro’s honest, unpretentious cooking and seasonal market menu.', 'Les critiques ont salué la cuisine sincère et sans prétention du bistrot.', '« Unpretentious » = éloge très courant en critique anglaise.'],
    ['sensory precision', 'n. uncount.', '/ˈsen.sər.i prɪˈsɪʒ.ən/', '/ˈsen.sɚ.i prɪˈsɪʒ.ən/', 'SEN-so-ry pre-CI-sion', 'précision sensorielle des textures et arômes', 'Great culinary writing relies on sensory precision instead of overused adjectives like “tasty”.', 'Un grand texte culinaire s’appuie sur la précision sensorielle plutôt que sur des clichés.', 'Évite les adjectifs plats.'],
  ],
  ctx_aesthetic: [
    ['luminous restraint', 'n. uncount.', '/ˈluː.mɪ.nəs rɪˈstreɪnt/', '', 'LU-mi-nous re-STRAINT', 'sobriété lumineuse sans surcharge', 'The exhibition won quiet admiration for its luminous restraint and clarity.', 'L’exposition a suscité une admiration calme par sa sobriété lumineuse.', 'Vocabulaire critique non cliché.'],
    ['evocative texture', 'n.', '/ɪˈvɒk.ə.tɪv ˈteks.tʃə/', '/ɪˈvɑː.kə.tɪv ˈteks.tʃɚ/', 'e-VO-ca-tive TEX-ture', 'matière évocatrice d’une œuvre', 'Her prose carries an evocative texture that recalls wool, salt air, and winter dusk.', 'Sa prose possède une texture évocatrice qui rappelle la laine, l’air marin et le soir.', 'Accent sur « VO » : /ɪˈvɒk.ə.tɪv/.'],
    ['avoiding tired clichés', 'n. phr.', '/əˈvɔɪ.dɪŋ taɪəd ˈkliː.ʃeɪz/', '/əˈvɔɪ.dɪŋ taɪrd kliːˈʃeɪz/', 'a-VOI-ding tired CLI-chés', 'éviter les clichés éculés de la critique', 'Describing what a work actually does is the surest way of avoiding tired clichés.', 'Décrire ce qu’une œuvre produit réellement reste le meilleur moyen d’éviter les clichés.', 'Notez : UK /ˈkliː.ʃeɪ/ vs US /kliːˈʃeɪ/.'],
    ['formal elegance', 'n. uncount.', '/ˈfɔː.məl ˈel.ɪ.ɡəns/', '/ˈfɔːr.məl ˈel.ɪ.ɡəns/', 'FOR-mal E-le-gance', 'élégance de la forme et de la structure', 'Formal elegance never calls attention to itself; it simply makes the piece feel inevitable.', 'L’élégance formelle ne se fait pas remarquer ; elle rend l’œuvre comme évidente.', 'Esthétique raffinée C2.'],
    ['taut craftsmanship', 'n. uncount.', '/tɔːt ˈkrɑːfts.mən.ʃɪp/', '/tɔːt ˈkræfts.mən.ʃɪp/', 'TAUT CRAFTS-man-ship', 'maîtrise artisanale tendue et sans gras', 'Every chapter displays taut craftsmanship with not a single redundant scene.', 'Chaque chapitre témoigne d’une maîtrise tendue sans aucune scène superflue.', '« Taut » = tendu, resserré, rigoureux.'],
  ],
  ctx_symbols: [
    ['deliberate ambiguity', 'n. uncount.', '/dɪˈlɪb.ər.ət ˌæm.bɪˈɡjuː.ə.ti/', '/dɪˈlɪb.ɚ.ət ˌæm.bɪˈɡjuː.ə.ti/', 'de-LI-be-rate am-bi-GUI-ty', 'ambiguïté voulue et féconde', 'The ending’s deliberate ambiguity keeps readers discussing the story weeks later.', 'L’ambiguïté voulue de la fin fait encore débattre les lecteurs des semaines plus tard.', 'Prononciation : /ˌæm.bɪˈɡjuː.ə.ti/.'],
    ['layered symbolism', 'n. uncount.', '/ˈleɪ.əd ˈsɪm.bəl.ɪ.zəm/', '/ˈleɪ.ɚd ˈsɪm.bəl.ɪ.zəm/', 'LA-yered SYM-bo-lism', 'symbolique à plusieurs niveaux de lecture', 'A second viewing uncovers layered symbolism in the smallest background props.', 'Un second visionnage révèle une symbolique riche jusque dans les accessoires discrets.', 'Analyse critique approfondie.'],
    ['open-ended reading', 'n.', '/ˌəʊ.pənˈen.dɪd ˈriː.dɪŋ/', '/ˌoʊ.pənˈen.dɪd ˈriː.dɪŋ/', 'O-pen-EN-ded REA-ding', 'interprétation ouverte et plurielle', 'Rich artworks resist single labels and welcome an open-ended reading.', 'Les œuvres riches résistent aux étiquettes uniques et invitent une lecture ouverte.', '« Open-ended » = ouvert, non fermé.'],
    ['quiet allegory', 'n.', '/ˈkwaɪ.ət ˈæl.ɪ.ɡər.i/', '/ˈkwaɪ.ət ˈæl.ə.ɡɔːr.i/', 'QUI-et A-lle-go-ry', 'allégorie discrète sans lourdeur', 'The coastal village functions as a quiet allegory of memory and change.', 'Le village côtier agit comme une allégorie discrète de la mémoire et du changement.', 'Accent initial : « A-lle-go-ry ».'],
    ['subtle resonance', 'n. uncount.', '/ˈsʌt.əl ˈrez.ə.nəns/', '', 'SUB-tle RE-so-nance', 'écho subtil entre deux motifs', 'An early remark acquires subtle resonance only when recalled in the final act.', 'Une remarque du début prend une résonance subtile lorsqu’elle revient au dernier acte.', 'Clé de la lecture attentive.'],
  ],
  ctx_epoch: [
    ['cultural backdrop', 'n.', '/ˈkʌl.tʃər.əl ˈbæk.drɒp/', '/ˈkʌl.tʃɚ.əl ˈbæk.drɑːp/', 'CUL-tu-ral BACK-drop', 'arrière-plan culturel d’une époque', 'Understanding the post-war cultural backdrop illuminates the play’s quiet urgency.', 'Comprendre le contexte culturel d’après-guerre éclaire l’urgence discrète de la pièce.', '« Backdrop » = toile de fond.'],
    ['spirit of the age', 'n. phr.', '/ˈspɪr.ɪt əv ði eɪdʒ/', '', 'SPI-rit of the age', 'air du temps d’une époque', 'Few novels capture the restless spirit of the age with such lightness of touch.', 'Peu de romans saisissent l’esprit de leur époque avec tant de légèreté de touche.', 'Équivalent anglais naturel de « zeitgeist ».'],
    ['artistic lineage', 'n.', '/ɑːˈtɪs.tɪk ˈlɪn.i.ɪdʒ/', '/ɑːrˈtɪs.tɪk ˈlɪn.i.ɪdʒ/', 'ar-TIS-tic LI-ne-age', 'filiation artistique et influences', 'The exhibition traces a lively artistic lineage from nineteenth-century sketches to modern printmaking.', 'L’exposition retrace une filiation vivante des esquisses du XIXe à la gravure moderne.', 'Prononciation : /ˈlɪn.i.ɪdʒ/ (3 syllabes).'],
    ['timeless appeal', 'n. uncount.', '/ˈtaɪm.ləs əˈpiːl/', '', 'TIME-less ap-PEAL', 'portée intemporelle qui traverse les siècles', 'Rooted in one concrete town, the story nevertheless holds timeless appeal everywhere.', 'Ancré dans une ville précise, le récit garde pourtant une portée intemporelle partout.', '« Appeal » = attrait, force d’émotion.'],
    ['dialogue with tradition', 'n. phr.', '/ˈdaɪ.ə.lɒɡ wɪð trəˈdɪʃ.ən/', '/ˈdaɪ.ə.lɔːɡ wɪð trəˈdɪʃ.ən/', 'DI-a-logue with tra-DI-tion', 'dialogue créatif avec la tradition', 'True originality often emerges through an inventive dialogue with tradition.', 'La vraie originalité naît souvent d’un dialogue inventif avec la tradition.', 'UK « dialogue » vs US « dialog / dialogue ».'],
  ],
  ctx_taste: [
    ['reasoned admiration', 'n. uncount.', '/ˈriː.zənd ˌæd.məˈreɪ.ʃən/', '/ˈriː.zənd ˌæd.məˈreɪ.ʃən/', 'REA-soned ad-mi-RA-tion', 'admiration argumentée et personnelle', 'Good criticism moves beyond “I liked it” toward clear, reasoned admiration.', 'La bonne critique dépasse le simple « j’ai aimé » vers une admiration argumentée.', 'Qualité centrale d’un échange culturel C2.'],
    ['personal sensibility', 'n.', '/ˈpɜː.sən.əl ˌsen.səˈbɪl.ə.ti/', '/ˈpɝː.sən.əl ˌsen.səˈbɪl.ə.ti/', 'PER-so-nal sen-si-BI-li-ty', 'sensibilité esthétique propre', 'Honest critics acknowledge their personal sensibility without mistaking it for universal law.', 'Les critiques honnêtes assument leur sensibilité sans la prendre pour loi universelle.', 'Faux ami : « sensibility » = sensibilité artistique et morale.'],
    ['unfashionable gem', 'n.', '/ʌnˈfæʃ.ən.ə.bəl dʒem/', '', 'un-FA-shio-na-ble gem', 'pépite méconnue hors des modes', 'Championing an unfashionable gem takes more courage than echoing unanimous praise.', 'Défendre une pépite hors des modes demande plus de courage que répéter l’unanimité.', '« Gem » = bijou, merveille culturelle.'],
    ['generous attention', 'n. uncount.', '/ˈdʒen.ər.əs əˈten.ʃən/', '/ˈdʒen.ɚ.əs əˈten.ʃən/', 'GE-ne-rous at-TEN-tion', 'attention généreuse portée à une œuvre', 'Even a flawed piece deserves generous attention before we pass brisk judgement.', 'Même une œuvre imparfaite mérite une attention généreuse avant un jugement hâtif.', 'Posture critique élégante.'],
    ['critical independence', 'n. uncount.', '/ˈkrɪt.ɪ.kəl ˌɪn.dɪˈpen.dəns/', '', 'CRI-ti-cal in-de-PEN-dence', 'indépendance de goût et de jugement', 'Reading widely across eras cultivates calm, joyful critical independence.', 'Lire largement à travers les époques cultive une indépendance de goût sereine.', 'Autonomie culturelle C2.'],
  ],
  ctx_column: [
    ['captivating review', 'n.', '/ˈkæp.tɪ.veɪ.tɪŋ rɪˈvjuː/', '', 'CAP-ti-va-ting re-VIEW', 'chronique culturelle captivante', 'A captivating review gives readers a taste of the work without spoiling its surprises.', 'Une chronique captivante donne le goût de l’œuvre sans en déflorer les surprises.', '« Review » = critique culturelle (pas revue !).'],
    ['vivid opening scene', 'n.', '/ˈvɪv.ɪd ˈəʊ.pən.ɪŋ siːn/', '/ˈvɪv.ɪd ˈoʊ.pən.ɪŋ siːn/', 'VI-vid O-pe-ning scene', 'scène d’ouverture vivante d’un papier', 'Beginning a column with a vivid opening scene immediately grounds abstract commentary.', 'Ouvrir une chronique sur une scène vivante ancre aussitôt le commentaire abstrait.', 'Technique de presse anglo-saxonne.'],
    ['lightness of touch', 'n. phr.', '/ˈlaɪt.nəs əv tʌtʃ/', '', 'LIGHT-ness of touch', 'légèreté de touche et grâce stylistique', 'Her arts column combines deep erudition with enviable lightness of touch.', 'Sa chronique culturelle allie érudition profonde et enviable légèreté de touche.', 'Éloge suprême en critique anglaise.'],
    ['memorable closing line', 'n.', '/ˈmem.ər.ə.bəl ˈkləʊ.zɪŋ laɪn/', '/ˈmem.ɚ.ə.bəl ˈkloʊ.zɪŋ laɪn/', 'ME-mo-ra-ble CLO-sing line', 'phrase de chute mémorable', 'A crisp, memorable closing line stays with the reader long after closing the magazine.', 'Une phrase de chute nette reste en mémoire longtemps après avoir fermé la revue.', 'Art du journalisme culturel.'],
    ['balanced verdict', 'n.', '/ˈbæl.ənst ˈvɜː.dɪkt/', '/ˈbæl.ənst ˈvɝː.dɪkt/', 'BA-lanced VER-dict', 'verdict critique équilibré et juste', 'Readers trust a columnist whose balanced verdict weighs both ambition and execution.', 'Les lecteurs font confiance au chroniqueur qui pèse ambition et réalisation.', 'Style éditorial C2.'],
  ],
};

const ARTS_SPOTS: SpotTuple[] = [
  ['genre', '/ˈʒɒn.rə/', '/ˈʒɑːn.rə/', 'consonne initiale /ʒ/ empruntée', 'En anglais, prononcez « ZHON-re » (2 syllabes), jamais « djenre ».'],
  ['memoir', '/ˈmem.wɑː/', '/ˈmem.wɑːr/', 'accent initial « MEM »', 'Emprunt au français mais accentué nettement sur la première syllabe.'],
  ['lineage', '/ˈlɪn.i.ɪdʒ/', '/ˈlɪn.i.ɪdʒ/', '3 syllabes « LI-ni-idge »', 'Ne prononcez pas « line-age » avec /aɪ/ : la voyelle est brève /ɪ/.'],
  ['satire', '/ˈsæt.aɪə/', '/ˈsæt.aɪr/', 'accent initial + diphtongue /aɪ/', 'À ne pas confondre à l’oral avec « satyr » ; accent net sur « SAT ».'],
];

const ARTS_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['cinema', '/ˈsɪn.ə.mə/', 'movie theater', '/ˈmuː.vi ˌθiː.ə.tɚ/', 'salle de cinéma'],
  ['interval', '/ˈɪn.tə.vəl/', 'intermission', '/ˌɪn.tɚˈmɪʃ.ən/', 'entracte au théâtre ou au concert'],
  ['theatre', '/ˈθɪə.tə/', 'theater', '/ˈθiː.ə.tɚ/', 'théâtre (orthographe UK -re / US -er)'],
];

const ARTS_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['I read an excellent critique in a literary review.', 'I read an excellent review in a literary magazine.', '« Review » = critique d’œuvre ; « magazine / journal » = revue'],
  ['This novel has a very original lecture of history.', 'This novel offers a very original reading of history.', '« Lecture » = conférence magistrale ; « reading » = lecture / interprétation'],
  ['The actor played his partition brilliantly.', 'The actor delivered his role brilliantly (while the orchestra played the score).', '« Score » = partition musicale ; « role / part » = rôle dramatique'],
];

const BASES = [
  { titleFr: 'Critique littéraire : voix narrative, style et thèmes', titleEn: 'Literary Criticism: Voice, Style and Themes', place: ['in a book club salon', 'dans un salon de lecture critique'] as [string, string], role: ['literary critic', 'critique littéraire'] as [string, string], topic: ['literary criticism and narrative voice', 'la critique littéraire et la voix narrative'] as [string, string], pack: ARTS_PACKS.literature, alt: ARTS_PACKS.translation, subs: ['Voix narrative et point de vue', 'Prose sobre et motifs récurrents', 'Résonance émotionnelle d’un roman'] as [string, string, string] },
  { titleFr: 'Cinéma d’auteur : mise en scène et sous-texte', titleEn: 'Auteur Cinema: Direction and Subtext', place: ['after a festival screening', 'après une projection de festival'] as [string, string], role: ['film critic', 'critique de cinéma'] as [string, string], topic: ['auteur cinema and visual subtext', 'le cinéma d’auteur et le sous-texte'] as [string, string], pack: ARTS_PACKS.cinema, alt: ARTS_PACKS.theatre, subs: ['Narration par l’image et le cadre', 'Rythme posé et plans-séquences', 'Partition discrète et sous-texte'] as [string, string, string] },
  { titleFr: 'Théâtre, dramaturgie et jeu d’acteur', titleEn: 'Theatre, Dramaturgy and Performance', place: ['in a theatre foyer', 'dans le foyer d’un théâtre'] as [string, string], role: ['drama reviewer', 'chroniqueur dramatique'] as [string, string], topic: ['theatre dramaturgy and performance', 'le théâtre et le jeu d’acteur'] as [string, string], pack: ARTS_PACKS.theatre, alt: ARTS_PACKS.cinema, subs: ['Présence scénique et diction nette', 'Tension dramatique et silences', 'Interprétation nuancée d’un rôle'] as [string, string, string] },
  { titleFr: 'Musique, paroles et émotion esthétique', titleEn: 'Music, Lyrics and Aesthetic Emotion', place: ['after a chamber concert', 'à la sortie d’un concert de chambre'] as [string, string], role: ['music writer', 'chroniqueur musical'] as [string, string], topic: ['music, lyrics and aesthetic emotion', 'la musique et l’émotion esthétique'] as [string, string], pack: ARTS_PACKS.music, alt: ARTS_PACKS.literature, subs: ['Phrasé expressif et chaleur harmonique', 'Contrastes dynamiques et écoute fine', 'Paroles ciselées et mélodies durables'] as [string, string, string] },
  { titleFr: 'Arts visuels, photographie et regard critique', titleEn: 'Visual Arts, Photography and Critique', place: ['in a museum gallery', 'dans une salle de musée'] as [string, string], role: ['art curator', 'commissaire d’exposition'] as [string, string], topic: ['visual arts and photography critique', 'les arts visuels et la photographie'] as [string, string], pack: ARTS_PACKS.visual_arts, alt: ARTS_PACKS.architecture, subs: ['Jeu de lumière et cadrage composé', 'Touche picturale et calme suspendu', 'Dialogue curatorial entre œuvres'] as [string, string, string] },
  { titleFr: 'Architecture, espaces publics et art de vivre', titleEn: 'Architecture, Public Space and Living Well', place: ['during an architectural walk', 'lors d’une promenade architecturale'] as [string, string], role: ['architectural writer', 'critique d’architecture'] as [string, string], topic: ['architecture and public space', 'l’architecture et les espaces publics'] as [string, string], pack: ARTS_PACKS.architecture, alt: ARTS_PACKS.visual_arts, subs: ['Échelle humaine et proportions justes', 'Lumière naturelle et matériaux locaux', 'Réhabilitation créative et âme d’un lieu'] as [string, string, string] },
  { titleFr: 'Satire, parodie et humour intellectuel', titleEn: 'Satire, Parody and Intellectual Wit', place: ['at a literary comedy evening', 'lors d’une soirée d’humour littéraire'] as [string, string], role: ['essayist and satirist', 'essayiste satirique'] as [string, string], topic: ['satire, parody and intellectual wit', 'la satire et l’humour intellectuel'] as [string, string], pack: ARTS_PACKS.satire, alt: ARTS_PACKS.literature, subs: ['Ironie pince-sans-rire et remarques fines', 'Parodie tendre vs satire mordante', 'Esprit vif et justesse culturelle'] as [string, string, string] },
  { titleFr: 'L’art du portrait et du récit biographique', titleEn: 'The Art of Portraiture and Biography', place: ['at a biography book launch', 'lors d’une rencontre biographique'] as [string, string], role: ['biographer', 'biographe'] as [string, string], topic: ['portraiture and biographical writing', 'l’art du portrait et de la biographie'] as [string, string], pack: ARTS_PACKS.biography, alt: ARTS_PACKS.literature, subs: ['Détail révélateur et juste distance', 'Tournants de vie et correspondances', 'Récit intime à portée universelle'] as [string, string, string] },
  { titleFr: 'Traduction littéraire, intraduisibles et fidélité de ton', titleEn: 'Literary Translation, Untranslatables and Tone', place: ['in a translation workshop', 'dans un atelier de traduction littéraire'] as [string, string], role: ['literary translator', 'traducteur littéraire'] as [string, string], topic: ['literary translation and fidelity of tone', 'la traduction littéraire et les intraduisibles'] as [string, string], pack: ARTS_PACKS.translation, alt: ARTS_PACKS.satire, subs: ['Fidélité au ton et à la cadence', 'Équivalences idiomatiques vivantes', 'Transposer sans perdre la musique'] as [string, string, string] },
  { titleFr: 'Gastronomie culturelle, récits de table et critique culinaire', titleEn: 'Culinary Writing, Food Culture and Critique', place: ['at a neighbourhood bistro table', 'autour d’une table de bistrot'] as [string, string], role: ['food writer', 'chroniqueur gastronomique'] as [string, string], topic: ['culinary writing and food culture', 'la gastronomie culturelle et les récits de table'] as [string, string], pack: ARTS_PACKS.gastronomy, alt: ARTS_PACKS.biography, subs: ['Patrimoine culinaire et cuisine sincère', 'Précision sensorielle sans clichés', 'Récits de table et art de la convivialité'] as [string, string, string] },
];

const CTXS = [
  { fr: 'vocabulaire esthétique précis et non cliché', en: 'Precise, Cliché-Free Aesthetic Vocabulary', detailFr: 'l’abandon des adjectifs convenus au profit d’un lexique esthétique juste', action: ['use precise, cliché-free aesthetic vocabulary', 'employer un vocabulaire esthétique précis'] as [string, string], pack: ARTS_PACKS.ctx_aesthetic, subs: ['Remplacer les adjectifs éculés', 'Nommer la texture et la sobriété', 'Saluer la maîtrise artisanale'] as [string, string, string] },
  { fr: 'interpréter les symboles et ambiguïtés', en: 'Interpreting Symbolism and Ambiguity', detailFr: 'la lecture fine des échos symboliques et des fins ouvertes', action: ['interpret symbolism and deliberate ambiguity', 'interpréter symboles et ambiguïtés'] as [string, string], pack: ARTS_PACKS.ctx_symbols, subs: ['Accueillir l’ambiguïté féconde', 'Relier motifs et symbolique', 'Défendre une lecture ouverte'] as [string, string, string] },
  { fr: 'mettre une œuvre en dialogue avec son époque', en: 'Placing a Work in Its Cultural Context', detailFr: 'la mise en perspective historique, artistique et intemporelle d’une œuvre', action: ['place a work in its cultural and historical context', 'mettre une œuvre en dialogue avec son époque'] as [string, string], pack: ARTS_PACKS.ctx_epoch, subs: ['Situer la toile de fond culturelle', 'Retracer une filiation artistique', 'Dégager la portée intemporelle'] as [string, string, string] },
  { fr: 'défendre un goût singulier avec conviction', en: 'Defending a Personal Taste Persuasively', detailFr: 'l’expression d’une sensibilité personnelle argumentée et indépendante', action: ['defend a personal taste persuasively', 'défendre un goût singulier avec conviction'] as [string, string], pack: ARTS_PACKS.ctx_taste, subs: ['Passer de l’impression à l’argument', 'Assumer son indépendance critique', 'Faire découvrir une pépite méconnue'] as [string, string, string] },
  { fr: 'écrire une chronique culturelle captivante', en: 'Writing a Compelling Cultural Column', detailFr: 'la construction d’une chronique vive, équilibrée et mémorable', action: ['write a compelling cultural column', 'écrire une chronique culturelle captivante'] as [string, string], pack: ARTS_PACKS.ctx_column, subs: ['Accrocher par une scène vivante', 'Allier érudition et légèreté de touche', 'Conclure par une chute mémorable'] as [string, string, string] },
];

const SLOTS: Array<[number, number, number]> = [
  [603,0,0],[606,1,0],[609,2,0],[616,3,0],[619,4,0],[622,5,0],[625,6,0],[632,7,0],[635,8,0],[638,9,0],
  [641,0,1],[648,1,1],[651,2,1],[654,3,1],[657,4,1],[664,5,1],[667,6,1],[670,7,1],[673,8,1],[680,9,1],
  [683,0,2],[686,1,2],[689,2,2],[696,3,2],[699,4,2],[702,5,2],[705,6,2],[712,7,2],[715,8,2],[718,9,2],
  [721,0,3],[728,1,3],[731,2,3],[734,3,3],[737,4,3],[744,5,3],[747,6,3],[750,7,3],[753,8,3],[760,9,3],
  [763,0,4],[766,1,4],[769,2,4],[776,3,4],[779,4,4],[782,5,4],[785,6,4],[792,7,4],[795,8,4],[798,9,4],
];

const ALL_POOLS = [
  ARTS_PACKS.ctx_aesthetic, ARTS_PACKS.ctx_symbols, ARTS_PACKS.ctx_epoch,
  ARTS_PACKS.ctx_taste, ARTS_PACKS.ctx_column, ARTS_PACKS.literature, ARTS_PACKS.cinema,
];

export const BATCH7_C2_ARTS: BatchModuleSpec[] = SLOTS.map(([id, bIdx, cIdx]) => {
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
    domain: D12,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Affiner votre regard critique ${lvl} sur « ${b.titleFr.toLowerCase()} » en cultivant ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Commenter œuvres, nuances esthétiques, symboles et registres avec une grande justesse.`,
      `Participer à 20 dialogues culturels bilingues ${b.place[1]} riches et naturels.`,
      `Consolider chaque finesse par 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: ARTS_SPOTS,
    ukUs: ARTS_UK_US,
    ff: ARTS_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
