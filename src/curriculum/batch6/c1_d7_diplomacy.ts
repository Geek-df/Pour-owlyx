import { assembleVocab, mkSpec, type FalseFriendTuple, type RawVocab, type SpotTuple, type UkUsTuple } from '../batch5/helpers';
import type { BatchModuleSpec } from '../batch3/composer';

export const DIPLO_PACKS: Record<string, RawVocab[]> = {
  register_shift: [
    ['tone calibration', 'n. uncount.', '/təʊn ˌkæl.ɪˈbreɪ.ʃən/', '/toʊn ˌkæl.əˈbreɪ.ʃən/', 'TONE ca-li-BRA-tion', 'ajustement fin du ton au contexte', 'Good tone calibration lets you sound warm among friends and crisp in formal letters.', 'Un bon ajustement du ton permet d’être chaleureux entre amis et net par écrit formel.', 'Compétence centrale du palier B2–C1.'],
    ['polished phrasing', 'n. uncount.', '/ˈpɒl.ɪʃt ˈfreɪ.zɪŋ/', '/ˈpɑː.lɪʃt ˈfreɪ.zɪŋ/', 'PO-lished PHRA-sing', 'formulation soignée et élégante', 'A little polished phrasing turns a blunt request into a courteous invitation.', 'Une formulation soignée transforme une demande sèche en invitation courtoise.', '« Polished » = soigné, raffiné.'],
    ['colloquial shortcut', 'n.', '/kəˈləʊ.kwi.əl ˈʃɔːt.kʌt/', '/kəˈloʊ.kwi.əl ˈʃɔːrt.kʌt/', 'col-LO-qui-al SHORT-cut', 'raccourci familier de l’oral', 'Know which colloquial shortcuts shine over lunch and which feel out of place in writing.', 'Sachez quels raccourcis familiers brillent au déjeuner et lesquels détonnent à l’écrit.', 'Maîtrise consciente des registres.'],
    ['to strike the right note', 'v. phr.', '/straɪk ðə raɪt nəʊt/', '/straɪk ðə raɪt noʊt/', 'STRIKE the RIGHT note', 'trouver le ton juste', 'Her opening speech struck the exact right note—warm, concise and dignified.', 'Son discours d’ouverture a trouvé le ton exact : chaleureux, concis et digne.', 'Idiome musical très apprécié en anglais.'],
    ['overly stiff', 'adj. phr.', '/ˈəʊ.və.li stɪf/', '/ˈoʊ.vɚ.li stɪf/', 'O-ver-ly stiff', 'trop guindé / excessivement formel', 'Even formal English today avoids sounding overly stiff or archaic.', 'Même l’anglais soutenu actuel évite aujourd’hui de paraître guindé ou archaïque.', 'Aide les francophones à rester naturels.'],
  ],
  constructive_crit: [
    ['candid yet kind', 'adj. phr.', '/ˈkæn.dɪd jet kaɪnd/', '', 'CAN-did yet kind', 'franc tout en restant bienveillant', 'The most helpful mentors are candid yet kind when pointing out blind spots.', 'Les meilleurs mentors sont francs tout en restant bienveillants sur les points à améliorer.', '« Candid » = franc, sincère (faux ami avec « candide » !).'],
    ['room for refinement', 'n. phr.', '/ruːm fə rɪˈfaɪn.mənt/', '/ruːm fɚ rɪˈfaɪn.mənt/', 'ROOM for re-FINE-ment', 'marge d’amélioration / potentiel d’affinage', 'The overall concept is strong, with a little room for refinement in the ending.', 'Le concept global est solide, avec une petite marge d’affinage dans la conclusion.', 'Bien plus élégant que « some mistakes ».'],
    ['to focus on the work', 'v. phr.', '/ˈfəʊ.kəs ɒn ðə wɜːk/', '/ˈfoʊ.kəs ɑːn ðə wɝːk/', 'FO-cus on the work', 'porter le retour sur le travail, pas la personne', 'Always focus on the work itself rather than making personal judgements.', 'Concentrez toujours le retour sur le travail plutôt que sur la personne.', 'Règle d’or de la critique constructive.'],
    ['actionable suggestion', 'n.', '/ˈæk.ʃən.ə.bəl səˈdʒes.tʃən/', '', 'AC-tio-na-ble sug-GES-tion', 'suggestion concrète et applicable', 'Pairing a concern with one actionable suggestion keeps people motivated.', 'Associer une remarque à une suggestion concrète maintient la motivation.', 'Clarté et tact réunis.'],
    ['to take feedback in good spirit', 'v. phr.', '/teɪk ˈfiːd.bæk ɪn ɡʊd ˈspɪr.ɪt/', '', 'TAKE FEED-back in good SPI-rit', 'accueillir un retour dans un bon esprit', 'He took every comment in good spirit and immediately strengthened the second draft.', 'Il a accueilli chaque remarque dans un excellent esprit et enrichi la deuxième version.', 'Savoir recevoir une critique avec élégance.'],
  ],
  graceful_refusal: [
    ['to decline gracefully', 'v. phr.', '/dɪˈklaɪn ˈɡreɪs.fəl.i/', '', 'de-CLINE GRACE-ful-ly', 'décliner avec tact et élégance', 'Learning to decline gracefully protects your energy while keeping goodwill intact.', 'Apprendre à décliner avec grâce protège votre énergie tout en préservant l’entente.', 'Bien plus doux que « refuse ».'],
    ['stretched too thin', 'adj. phr.', '/stretʃt tuː θɪn/', '', 'STRETCHED too thin', 'trop dispersé / débordé d’engagements', 'I’d love to help, though I’m stretched too thin this month to do it justice.', 'J’adorerais aider, mais je suis trop sollicité ce mois-ci pour le faire sérieusement.', 'Idiome authentique et compréhensible.'],
    ['to pass this time', 'v. phr.', '/pɑːs ðɪs taɪm/', '/pæs ðɪs taɪm/', 'PASS this time', 'passer son tour cette fois-ci', 'Thank you for asking—I’ll have to pass this time, though do keep me in mind later.', 'Merci d’avoir proposé : je passe mon tour cette fois, mais pensez à moi plus tard.', 'Refus chaleureux sans lourdeur.'],
    ['warm alternative', 'n.', '/wɔːm ɔːlˈtɜː.nə.tɪv/', '/wɔːrm ɔːlˈtɝː.nə.tɪv/', 'WARM al-TER-na-tive', 'solution de repli aimable', 'When saying no, offering a warm alternative or another contact softens the answer.', 'En disant non, proposer une piste de repli adoucit immédiatement la réponse.', 'Diplomatie quotidienne.'],
    ['firm but courteous', 'adj. phr.', '/fɜːm bət ˈkɜː.ti.əs/', '/fɝːm bət ˈkɝː.t̬i.əs/', 'FIRM but COUR-te-ous', 'ferme tout en restant courtois', 'A firm but courteous refusal avoids false hopes and awkward follow-up messages.', 'Un refus ferme mais courtois évite les faux espoirs et les relances gênantes.', 'Clarté respectueuse.'],
  ],
  win_win: [
    ['mutual benefit', 'n. uncount.', '/ˈmjuː.tʃu.əl ˈben.ɪ.fɪt/', '', 'MU-tu-al BE-ne-fit', 'bénéfice réciproque', 'Lasting agreements rest on clear mutual benefit rather than one-sided pressure.', 'Les accords durables reposent sur un bénéfice mutuel plutôt que sur la pression.', 'Base de toute négociation saine.'],
    ['middle ground', 'n. uncount.', '/ˌmɪd.əl ˈɡraʊnd/', '', 'MID-dle ground', 'voie médiane / juste milieu', 'Surely there is a sensible middle ground that respects both schedules.', 'Il existe sûrement un juste milieu raisonnable qui respecte nos deux agendas.', 'Expression clé en compromis.'],
    ['give and take', 'n. uncount.', '/ˌɡɪv ənd ˈteɪk/', '', 'GIVE and take', 'concessions mutuelles / souplesse réciproque', 'Any shared project thrives on a fair spirit of give and take.', 'Tout projet commun s’épanouit grâce à un esprit équitable de concessions mutuelles.', 'Idiome incontournable UK et US.'],
    ['to sweeten the arrangement', 'v. phr.', '/ˈswiː.tən ði əˈreɪndʒ.mənt/', '', 'SWEE-ten the ar-RANGE-ment', 'rendre l’accord plus attractif', 'Offering flexible delivery dates helped sweeten the arrangement for everyone.', 'Proposer des dates souples a rendu l’accord plus attractif pour chacun.', 'Créativité en négociation.'],
    ['both sides walk away pleased', 'phr.', '/bəʊθ saɪdz wɔːk əˈweɪ pliːzd/', '/boʊθ saɪdz wɔːk əˈweɪ pliːzd/', 'BOTH sides walk a-WAY pleased', 'les deux parties repartent satisfaites', 'The hallmark of a good deal is that both sides walk away genuinely pleased.', 'La marque d’un bon accord est que chaque partie reparte sincèrement satisfaite.', 'Philosophie gagnant-gagnant.'],
  ],
  deescalate: [
    ['to lower the temperature', 'v. phr.', '/ˈləʊ.ə ðə ˈtem.prə.tʃə/', '/ˈloʊ.ɚ ðə ˈtem.pɚ.ə.tʃɚ/', 'LO-wer the TEM-pe-ra-ture', 'faire baisser la tension dans un échange', 'Speaking slowly and acknowledging frustration immediately lowers the temperature.', 'Parler calmement et reconnaître la frustration fait aussitôt baisser la tension.', 'Métaphore diplomatique ultra-naturelle.'],
    ['to defuse a tense moment', 'v. phr.', '/ˌdiːˈfjuːz ə tens ˈməʊ.mənt/', '/ˌdiːˈfjuːz ə tens ˈmoʊ.mənt/', 'de-FUSE a TENSE mo-ment', 'désamorcer un moment tendu', 'A brief five-minute pause did wonders to defuse a tense moment in the meeting.', 'Une courte pause de cinq minutes a fait merveille pour désamorcer la tension.', '« Defuse » = désamorcer (ne pas confondre avec « diffuse »).'],
    ['to step back from blame', 'v. phr.', '/step bæk frəm bleɪm/', '', 'STEP back from blame', 'sortir de la logique du reproche', 'Let’s step back from blame and focus on how to fix this smoothly by tomorrow.', 'Sortons des reproches et concentrons-nous sur la façon de régler cela d’ici demain.', 'Oriente vers la solution.'],
    ['calm composure', 'n. uncount.', '/kɑːm kəmˈpəʊ.ʒə/', '/kɑːm kəmˈpoʊ.ʒɚ/', 'CALM com-PO-sure', 'sang-froid calme et posé', 'Her calm composure steadied the whole group when plans changed last minute.', 'Son sang-froid apaisé a rassuré tout le groupe lors du changement de dernière minute.', 'Qualité diplomatique majeure.'],
    ['to hear someone out', 'v. phr.', '/hɪə ˈsʌm.wʌn aʊt/', '/hɪr ˈsʌm.wʌn aʊt/', 'HEAR some-one out', 'écouter quelqu’un jusqu’au bout sans couper', 'Before replying, let’s hear him out completely so nothing gets misread.', 'Avant de répondre, écoutons-le jusqu’au bout afin que rien ne soit mal interprété.', 'Phrasal verb essentiel de médiation.'],
  ],
  formal_speak: [
    ['opening remarks', 'n. pl.', '/ˈəʊ.pən.ɪŋ rɪˈmɑːks/', '/ˈoʊ.pən.ɪŋ rɪˈmɑːrks/', 'O-pe-ning re-MARKS', 'mots d’ouverture d’une intervention', 'Keep your opening remarks crisp and welcoming to win the room within thirty seconds.', 'Gardez vos mots d’ouverture nets et chaleureux pour capter la salle en trente secondes.', 'Prise de parole en public.'],
    ['to address the gathering', 'v. phr.', '/əˈdres ðə ˈɡæð.ər.ɪŋ/', '/əˈdres ðə ˈɡæð.ɚ.ɪŋ/', 'ad-DRESS the GA-the-ring', 's’adresser à l’assemblée', 'It is a genuine pleasure to address this gathering on such a milestone evening.', 'C’est un véritable plaisir de m’adresser à cette assemblée en cette soirée marquante.', 'Formule soignée sans rigidité.'],
    ['measured delivery', 'n. uncount.', '/ˈmeʒ.əd dɪˈlɪv.ər.i/', '/ˈmeʒ.ɚd dɪˈlɪv.ɚ.i/', 'MEA-sured de-LI-ve-ry', 'élocution posée et maîtrisée', 'A slower, measured delivery carries far more quiet authority than rushing through slides.', 'Un débit posé et maîtrisé porte bien plus d’autorité calme que courir sur ses notes.', '« Delivery » ici = manière de prononcer un discours.'],
    ['to yield the floor', 'v. phr.', '/jiːld ðə flɔː/', '/jiːld ðə flɔːr/', 'YIELD the floor', 'céder la parole', 'With that summary in place, I’ll gladly yield the floor to our next speaker.', 'Sur cette synthèse, je cède volontiers la parole à notre intervenante suivante.', 'Expression formelle de conférence/réunion.'],
    ['vote of thanks', 'n. phr.', '/vəʊt əv θæŋks/', '/voʊt əv θæŋks/', 'VOTE of thanks', 'remerciements officiels à l’auditoire ou aux organisateurs', 'May I close with a warm vote of thanks to everyone who organised today’s event.', 'Permettez-moi de clore par de chaleureux remerciements aux organisateurs de cette journée.', 'Tradition oratoire britannique.'],
  ],
  apology_amends: [
    ['unreserved apology', 'n.', '/ˌʌn.rɪˈzɜːvd əˈpɒl.ə.dʒi/', '/ˌʌn.rɪˈzɝːvd əˈpɑː.lə.dʒi/', 'un-re-SERVED a-PO-lo-gy', 'excuses pleines et sans réserve', 'An unreserved apology—without adding “but”—restores trust far faster.', 'Des excuses sans réserve, sans ajouter « mais », restaurent la confiance bien plus vite.', 'Force de l’honnêteté simple.'],
    ['to make amends', 'v. phr.', '/meɪk əˈmendz/', '', 'MAKE a-MENDS', 'réparer concrètement son erreur', 'Words help, yet taking prompt action is the truest way to make amends.', 'Les mots aident, mais agir rapidement est la meilleure façon de réparer son erreur.', 'Toujours au pluriel : « amends ».'],
    ['to own up promptly', 'v. phr.', '/əʊn ʌp ˈprɒmpt.li/', '/oʊn ʌp ˈprɑːmpt.li/', 'OWN up PROMPT-ly', 'reconnaître franchement et sans tarder', 'People almost always respect someone who owns up promptly to an honest mistake.', 'Les gens respectent presque toujours quelqu’un qui assume vite une erreur sincère.', 'Phrasal verb clé de responsabilité.'],
    ['regrettable oversight', 'n.', '/rɪˈɡret.ə.bəl ˈəʊ.və.saɪt/', '/rɪˈɡret.ə.bəl ˈoʊ.vɚ.saɪt/', 're-GRET-ta-ble O-ver-sight', 'oubli regrettable / inadvertance', 'Please accept my sincere apologies for that regrettable oversight in the invitation list.', 'Veuillez accepter mes excuses sincères pour cet oubli regrettable sur la liste.', '« Oversight » = oubli involontaire (ou supervision selon contexte).'],
    ['clean slate', 'n.', '/kliːn sleɪt/', '', 'CLEAN slate', 'ardoise effacée / repartir sur de bonnes bases', 'Thank you for saying so—as far as I’m concerned, we have a completely clean slate.', 'Merci de l’avoir dit : pour ma part, nous repartons sur une page totalement blanche.', 'Idiome de réconciliation.'],
  ],
  complaint: [
    ['formal complaint', 'n.', '/ˈfɔː.məl kəmˈpleɪnt/', '/ˈfɔːr.məl kəmˈpleɪnt/', 'FOR-mal com-PLAINT', 'réclamation officielle et structurée', 'Before lodging a formal complaint, check whether a concise email resolves the issue.', 'Avant de déposer une réclamation officielle, voyez si un e-mail concis résout le souci.', '« To lodge / file a complaint » = déposer une réclamation.'],
    ['chronological facts', 'n. pl.', '/ˌkrɒn.əˈlɒdʒ.ɪ.kəl fækts/', '/ˌkrɑː.nəˈlɑː.dʒɪ.kəl fækts/', 'chro-no-LO-gi-cal facts', 'faits présentés dans l’ordre chronologique', 'Setting out chronological facts calmly makes your letter impossible to brush aside.', 'Exposer les faits chronologiquement avec calme rend votre courrier incontestable.', 'Efficacité sans colère.'],
    ['remedy requested', 'n. phr.', '/ˈrem.ə.di rɪˈkwes.tɪd/', '', 'RE-me-dy re-QUES-ted', 'solution ou réparation demandée', 'State the exact remedy requested—whether a refund, replacement or written apology.', 'Précisez la solution demandée : remboursement, remplacement ou excuse écrite.', '« Remedy » = réparation / recours en langage de réclamation.'],
    ['below expected standards', 'phr.', '/bɪˈləʊ ɪkˈspek.tɪd ˈstæn.dədz/', '/bɪˈloʊ ɪkˈspek.tɪd ˈstæn.dɚdz/', 'be-LOW ex-PEC-ted STAN-dards', 'en deçà du niveau de service attendu', 'The cleanliness of the cabin fell well below expected standards.', 'La propreté de la cabine était nettement en deçà du niveau attendu.', 'Tournure ferme, factuelle et irréprochable.'],
    ['swift acknowledgement', 'n.', '/swɪft əkˈnɒl.ɪdʒ.mənt/', '/swɪft əkˈnɑː.lɪdʒ.mənt/', 'SWIFT ac-KNOW-ledge-ment', 'accusé de réception rapide', 'I would appreciate a swift acknowledgement and a clear timeline for resolution.', 'J’apprécierais un accusé de réception rapide ainsi qu’un délai clair de résolution.', 'Clôture professionnelle d’une réclamation.'],
  ],
  renegotiate: [
    ['realistic extension', 'n.', '/ˌrɪəˈlɪs.tɪk ɪkˈsten.ʃən/', '/ˌriː.əˈlɪs.tɪk ɪkˈsten.ʃən/', 're-a-LIS-tic ex-TEN-sion', 'délai supplémentaire réaliste', 'Asking early for a realistic extension shows far better judgement than rushing.', 'Demander tôt un délai réaliste montre bien plus de sérieux que bâcler.', 'Anticipation diplomatique.'],
    ['changed circumstances', 'n. pl.', '/tʃeɪndʒd ˈsɜː.kəm.stɑːn.sɪz/', '/tʃeɪndʒd ˈsɝː.kəm.stæn.sɪz/', 'CHANGED CIR-cum-stan-ces', 'évolution des circonstances', 'Given our changed circumstances this autumn, could we revisit the original agreement?', 'Vu l’évolution de notre situation cet automne, pourrions-nous revoir l’accord initial ?', 'Ouvre une renégociation en douceur.'],
    ['revised terms', 'n. pl.', '/rɪˈvaɪzd tɜːmz/', '/rɪˈvaɪzd tɝːmz/', 're-VISED terms', 'conditions révisées d’un commun accord', 'Once we both sign off on the revised terms, the new schedule takes effect next month.', 'Une fois les conditions révisées validées, le nouveau calendrier s’applique le mois prochain.', 'Clarté contractuelle quotidienne.'],
    ['advance notice', 'n. uncount.', '/ədˈvɑːns ˈnəʊ.tɪs/', '/ədˈvæns ˈnoʊ.tɪs/', 'ad-VANCE NO-tice', 'préavis / information donnée à l’avance', 'Giving generous advance notice almost always unlocks flexibility from the other side.', 'Prévenir généreusement à l’avance ouvre presque toujours la souplesse en face.', 'Réflexe d’or en engagement.'],
    ['to honour a commitment', 'v. phr.', '/ˈɒn.ər ə kəˈmɪt.mənt/', '/ˈɑː.nɚ ə kəˈmɪt.mənt/', 'HO-nour a com-MIT-ment', 'honorer un engagement', 'Renegotiating openly is still a respectful way to honour a commitment without cutting corners.', 'Renégocier ouvertement reste une manière respectueuse d’honorer son engagement.', '« h » initial muet dans « honour / honor » !'],
  ],
  sensitive_talk: [
    ['safe space to speak', 'n. phr.', '/seɪf speɪs tə spiːk/', '', 'SAFE space to speak', 'cadre serein pour s’exprimer librement', 'Opening calmly creates a safe space to speak honestly about awkward topics.', 'Ouvrir calmement crée un cadre sûr pour aborder avec franchise les sujets délicats.', 'Entretien humain et équitable.'],
    ['neutral language', 'n. uncount.', '/ˈnjuː.trəl ˈlæŋ.ɡwɪdʒ/', '/ˈnuː.trəl ˈlæŋ.ɡwɪdʒ/', 'NEU-tral LAN-guage', 'vocabulaire neutre et non accusateur', 'Choosing neutral language keeps sensitive conversations anchored in shared facts.', 'Choisir un langage neutre ancre les échanges délicats dans des faits partagés.', 'Évite les mots chargés qui braquent.'],
    ['strict confidentiality', 'n. uncount.', '/strɪkt ˌkɒn.fɪ.den.ʃiˈæl.ə.ti/', '/strɪkt ˌkɑːn.fə.den.ʃiˈæl.ə.ti/', 'STRICT con-fi-den-ti-A-li-ty', 'confidentialité stricte', 'Everything shared in this room will be treated with strict confidentiality.', 'Tout ce qui est partagé dans cette pièce restera strictement confidentiel.', 'Pose le cadre de confiance.'],
    ['balanced hearing', 'n.', '/ˈbæl.ənst ˈhɪə.rɪŋ/', '/ˈbæl.ənst ˈhɪr.ɪŋ/', 'BA-lanced HEA-ring', 'écoute équitable de chaque point de vue', 'Make sure both perspectives receive a balanced hearing before drawing any conclusion.', 'Assurez-vous que chaque point de vue bénéficie d’une écoute équitable avant de conclure.', 'Équité relationnelle.'],
    ['dignity and tact', 'n. phr.', '/ˈdɪɡ.nə.ti ənd tækt/', '', 'DIG-ni-ty and tact', 'dignité et délicatesse', 'Handling tough news with dignity and tact is something people remember for years.', 'Annoncer une nouvelle difficile avec dignité et tact marque durablement les esprits.', 'Excellence relationnelle C1.'],
  ],
  angle_hedging: [
    ['gentle understatement', 'n. uncount.', '/ˈdʒen.təl ˌʌn.dəˈsteɪt.mənt/', '/ˈdʒen.təl ˌʌn.dɚˈsteɪt.mənt/', 'GEN-tle un-der-STATE-ment', 'litote / atténuation élégante', 'Calling a three-hour downpour “a spot of rain” is classic British gentle understatement.', 'Qualifier un déluge de trois heures de « petite averse » est une litote typiquement britannique.', 'Indispensable pour comprendre l’anglais UK.'],
    ['tentative suggestion', 'n.', '/ˈten.tə.tɪv səˈdʒes.tʃən/', '', 'TEN-ta-tive sug-GES-tion', 'proposition prudente et ouverte', 'May I offer a tentative suggestion that might save us both an extra trip?', 'Puis-je avancer une suggestion prudente qui nous éviterait à tous deux un trajet ?', 'Faux ami : « tentative » = prudent/provisoire (pas « une tentative » !).'],
    ['mild reservation', 'n.', '/maɪld ˌrez.əˈveɪ.ʃən/', '/maɪld ˌrez.ɚˈveɪ.ʃən/', 'MILD re-ser-VA-tion', 'légère réserve exprimée avec tact', 'I have one mild reservation about the timing—everything else looks spot on.', 'J’ai une légère réserve sur le calendrier ; tout le reste est parfait.', 'Permet d’objecter sans briser l’élan.'],
    ['to soften a directive', 'v. phr.', '/ˈsɒf.ən ə daɪˈrek.tɪv/', '/ˈsɔːf.ən ə dəˈrek.tɪv/', 'SOF-ten a di-REC-tive', 'adoucir une consigne par un modal', 'Adding “Could we possibly…” softens a directive without losing clarity.', 'Ajouter « Could we possibly… » adoucit une consigne sans perdre en clarté.', 'Le « t » de « soften » est muet !'],
    ['not entirely convinced', 'adj. phr.', '/nɒt ɪnˈtaɪə.li kənˈvɪnst/', '/nɑːt ɪnˈtaɪr.li kənˈvɪnst/', 'NOT en-TIRE-ly con-VINCED', 'pas entièrement convaincu (désaccord poli)', 'I’m not entirely convinced that rushing the launch helps our guests.', 'Je ne suis pas entièrement convaincu que précipiter le lancement aide nos invités.', 'Formule diplomatique d’or.'],
  ],
  angle_subtext: [
    ['to read between the lines', 'v. phr.', '/riːd bɪˈtwiːn ðə laɪnz/', '', 'READ be-TWEEN the lines', 'lire entre les lignes', 'Reading between the lines of her note, I think she’d prefer a smaller gathering.', 'En lisant entre les lignes de son mot, je crois qu’elle préférerait un plus petit comité.', 'Compréhension fine de l’implicite.'],
    ['unspoken hesitation', 'n.', '/ʌnˈspəʊ.kən ˌhez.ɪˈteɪ.ʃən/', '/ʌnˈspoʊ.kən ˌhez.əˈteɪ.ʃən/', 'un-SPO-ken he-si-TA-tion', 'hésitation non formulée', 'Sensing an unspoken hesitation, he paused and invited open questions.', 'Percevant une hésitation tacite, il fit une pause et invita aux questions ouvertes.', 'Sensibilité relationnelle.'],
    ['polite hint', 'n.', '/pəˈlaɪt hɪnt/', '', 'po-LITE hint', 'allusion polie / conseil discret', 'Saying “You must be busy” near nine o’clock is often a polite hint to wrap up.', 'Dire « Vous devez être très pris » vers vingt-et-une heures est souvent un signal poli de conclure.', 'Codes sociaux anglophones.'],
    ['to pick up on a cue', 'v. phr.', '/pɪk ʌp ɒn ə kjuː/', '/pɪk ʌp ɑːn ə kjuː/', 'PICK up on a cue', 'capter un signal discret', 'Good conversationalists pick up on subtle vocal cues effortlessly.', 'Les bons interlocuteurs captent sans effort les signaux subtils de la voix.', 'Phrasal verb clé de pragmatique.'],
    ['implied meaning', 'n.', '/ɪmˈplaɪd ˈmiː.nɪŋ/', '', 'im-PLIED MEA-ning', 'sens implicite / sous-entendu', 'Always listen for the implied meaning behind phrases like “with respect” or “interestingly”.', 'Écoutez toujours le sens implicite derrière « with respect » ou « interestingly ».', 'Clé du niveau C1.'],
  ],
  angle_adapt: [
    ['to read the room', 'v. phr.', '/riːd ðə ruːm/', '', 'READ the room', 'sentir l’atmosphère d’un groupe', 'Taking ten seconds to read the room tells you whether humour or gravity fits best.', 'Prendre dix secondes pour sentir la salle indique si l’humour ou la sobriété convient.', 'Expression moderne ultra-courante.'],
    ['audience awareness', 'n. uncount.', '/ˈɔː.di.əns əˈweə.nəs/', '/ˈɑː.di.əns əˈwer.nəs/', 'AU-di-ence a-WARE-ness', 'attention fine à son auditoire', 'Audience awareness shapes your pace, vocabulary and choice of stories automatically.', 'L’attention à l’auditoire façonne naturellement votre débit, lexique et récits.', 'Maîtrise communicative.'],
    ['to mirror warmth', 'v. phr.', '/ˈmɪr.ə wɔːmθ/', '/ˈmɪr.ɚ wɔːrmθ/', 'MIR-ror warmth', 'répondre sur le même degré de chaleur', 'Mirroring someone’s warmth and pace builds natural rapport within minutes.', 'Répondre à la chaleur et au rythme de l’autre crée un lien naturel en quelques minutes.', 'Communication interpersonnelle fine.'],
    ['code-switching effortlessly', 'n. phr.', '/ˈkəʊd.swɪtʃ.ɪŋ ˈef.ət.ləs.li/', '/ˈkoʊd.swɪtʃ.ɪŋ ˈef.ɚt.ləs.li/', 'CODE-swit-ching EF-fort-less-ly', 'changer de registre sans effort', 'Code-switching effortlessly between casual chat and formal prose is a hallmark of C1 English.', 'Passer sans effort de la conversation détendue à l’écrit soutenu caractérise le niveau C1.', 'Souplesse linguistique.'],
    ['tailored message', 'n.', '/ˈteɪ.ləd ˈmes.ɪdʒ/', '/ˈteɪ.lɚd ˈmes.ɪdʒ/', 'TAI-lored MES-sage', 'message ajusté à son destinataire', 'A tailored message takes two extra minutes to write and gets twice the response.', 'Un message ajusté prend deux minutes de plus à écrire et obtient deux fois plus de réponse.', '« Tailored » = taillé sur mesure.'],
  ],
  angle_boundaries: [
    ['clear personal boundary', 'n. phr.', '/klɪə ˈpɜː.sən.əl ˈbaʊn.dər.i/', '/klɪr ˈpɝː.sən.əl ˈbaʊn.dɚ.i/', 'CLEAR PER-so-nal BOUN-da-ry', 'limite personnelle claire et saine', 'Stating a clear personal boundary calmly is a sign of self-respect, not rudeness.', 'Poser calmement une limite claire est un signe de respect de soi, pas d’impolitesse.', 'Assertivité anglophone.'],
    ['without sounding defensive', 'phr.', '/wɪˈðaʊt ˈsaʊn.dɪŋ dɪˈfen.sɪv/', '', 'wi-THOUT SOUN-ding de-FEN-sive', 'sans paraître sur la défensive', 'Keep explanations brief so you sound confident without sounding defensive.', 'Gardez vos explications brèves afin de paraître sûr de vous sans être sur la défensive.', 'Conseil pragmatique précieux.'],
    ['non-negotiable limit', 'n.', '/ˌnɒn.nɪˈɡəʊ.ʃə.bəl ˈlɪm.ɪt/', '/ˌnɑːn.nəˈɡoʊ.ʃə.bəl ˈlɪm.ɪt/', 'non-ne-GO-tia-ble LI-mit', 'limite non négociable', 'Be open on flexible details while staying crystal clear on any non-negotiable limit.', 'Restez souple sur les détails secondaires tout en étant limpide sur vos limites fermes.', 'Clarté en négociation.'],
    ['kind firmness', 'n. uncount.', '/kaɪnd ˈfɜːm.nəs/', '/kaɪnd ˈfɝːm.nəs/', 'KIND FIRM-ness', 'fermeté bienveillante', 'Kind firmness works far better than either silent resentment or sudden anger.', 'La fermeté bienveillante fonctionne bien mieux que le ressentiment silencieux ou la colère.', 'Équilibre relationnel.'],
    ['to hold one’s ground', 'v. phr.', '/həʊld wʌnz ɡraʊnd/', '/hoʊld wʌnz ɡraʊnd/', 'HOLD one’s ground', 'tenir sa position avec calme', 'She held her ground politely until the agency honoured the written quote.', 'Elle a tenu sa position avec courtoisie jusqu’à ce que l’agence respecte le devis écrit.', 'Idiome d’assertivité calme.'],
  ],
};

export const DIPLO_SPOTS: SpotTuple[] = [
  ['subtle', '/ˈsʌt.əl/', '', '« b » totalement muet', 'Prononcez « SŒ-teul », ne faites jamais entendre le « b ».'],
  ['courteous', '/ˈkɜː.ti.əs/', '/ˈkɝː.t̬i.əs/', 'voyelle longue /ɜː/ + 3 syllabes', 'Prononcez « KŒR-ti-eus », accent net sur la 1re syllabe.'],
  ['soften', '/ˈsɒf.ən/', '/ˈsɔːf.ən/', '« t » muet', 'Comme dans « listen » et « often », le « t » ne se prononce pas : « SO-feun ».'],
  ['compromise', '/ˈkɒm.prə.maɪz/', '/ˈkɑːm.prə.maɪz/', 'diphtongue finale /aɪz/', 'Terminez par « -maïz », jamais « com-pro-MISE » à la française.'],
  ['honour', '/ˈɒn.ə/', '/ˈɑː.nɚ/', '« h » initial muet', 'Exception rare en anglais : le « h » est totalement muet (« O-neur »).'],
  ['negotiate', '/nɪˈɡəʊ.ʃi.eɪt/', '/nəˈɡoʊ.ʃi.eɪt/', 'son « sh » /ʃ/ au milieu', 'Accent sur la 2e syllabe : « ne-GO-shi-ate ».'],
];

export const DIPLO_UK_US: [UkUsTuple, UkUsTuple, UkUsTuple] = [
  ['apologise / formalise', '/əˈpɒl.ə.dʒaɪz/', 'apologize / formalize', '/əˈpɑː.lə.dʒaɪz/', 's’excuser / formaliser (-ise UK vs -ize US)'],
  ['quite disappointed (very)', '/kwaɪt/', 'quite disappointed (rather)', '/kwaɪt/', 'nuance d’intensité de « quite »'],
  ['with respect (firm)', '/wɪð rɪˈspekt/', 'respectfully (firm)', '/rɪˈspekt.fəl.i/', 'sauf votre respect (annonce une objection)'],
];

export const DIPLO_FF: [FalseFriendTuple, FalseFriendTuple, FalseFriendTuple] = [
  ['She made a tentative to negotiate. (= essai ?)', 'She made an attempt (= essai) with a tentative (= prudent) offer.', '« Tentative » est un adjectif (= prudent, provisoire), pas un nom !'],
  ['He is very candid, he believes everything.', 'He is very naive (= naïf) · She gave candid (= franche) feedback.', '« Candid » signifie franc et direct, jamais naïf.'],
  ['I demand you to send a refund immediately.', 'I would appreciate / request (= demander poliment) a prompt refund.', '« To demand » est très brusque (= exiger) ; utilisez « ask / request ».'],
];

const D7 = 'Registres, Diplomatie & Négociation';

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
  { titleFr: 'Passer du registre familier au registre soutenu', titleEn: 'Shifting from Casual to Formal Register', pack: DIPLO_PACKS.register_shift, altPack: DIPLO_PACKS.formal_speak, place: ['across social and formal settings', 'entre échanges familiers et formels'], role: ['communication coach', 'interlocuteur attentif au registre'], topic: ['shifting smoothly between registers', 'le passage du registre familier au soutenu'], subs: ['Calibrer le ton selon le cadre', 'Remplacer un raccourci oral par l’écrit soigné', 'Rester naturel sans paraître guindé'] },
  { titleFr: 'Formuler une critique constructive sans froisser', titleEn: 'Giving Constructive Criticism Tactfully', pack: DIPLO_PACKS.constructive_crit, altPack: DIPLO_PACKS.angle_hedging, place: ['in a one-to-one review', 'lors d’un retour individuel constructif'], role: ['colleague or collaborator', 'collègue ou partenaire'], topic: ['tactful constructive criticism', 'la critique constructive bienveillante'], subs: ['Allier franchise et bienveillance', 'Suggérer des améliorations concrètes', 'Accueillir un retour dans un bon esprit'] },
  { titleFr: 'Refuser une demande avec tact et fermeté', titleEn: 'Turning Down Requests with Grace', pack: DIPLO_PACKS.graceful_refusal, altPack: DIPLO_PACKS.angle_boundaries, place: ['when turning down an invitation or request', 'en déclinant une demande ou invitation'], role: ['requester', 'interlocuteur solliciteur'], topic: ['declining requests gracefully', 'le refus courtois et ferme'], subs: ['Décliner sans culpabiliser', 'Proposer une alternative aimable', 'Préserver durablement la relation'] },
  { titleFr: 'Négocier un compromis gagnant-gagnant', titleEn: 'Negotiating a Win-Win Compromise', pack: DIPLO_PACKS.win_win, altPack: DIPLO_PACKS.renegotiate, place: ['at the negotiating table', 'autour d’une table de négociation'], role: ['negotiating partner', 'partenaire de négociation'], topic: ['win-win compromise', 'la négociation gagnant-gagnant'], subs: ['Chercher le bénéfice réciproque', 'Trouver une voie médiane créative', 'Conclure dans la satisfaction mutuelle'] },
  { titleFr: 'Désamorcer une tension lors d’une discussion', titleEn: 'De-escalating Tension in Conversation', pack: DIPLO_PACKS.deescalate, altPack: DIPLO_PACKS.sensitive_talk, place: ['in a tense conversation', 'lors d’une discussion tendue'], role: ['frustrated counterpart', 'interlocuteur contrarié'], topic: ['de-escalating conversation tension', 'le désamorçage d’une tension'], subs: ['Faire retomber la pression calmement', 'Écouter jusqu’au bout sans interrompre', 'Quitter le reproche pour la solution'] },
  { titleFr: 'Prendre la parole dans un contexte formel', titleEn: 'Speaking Up in Formal Settings', pack: DIPLO_PACKS.formal_speak, altPack: DIPLO_PACKS.register_shift, place: ['in a formal assembly or ceremony', 'lors d’une intervention formelle'], role: ['event chair', 'président de séance'], topic: ['formal public speaking', 'la prise de parole en contexte formel'], subs: ['Soigner ses mots d’ouverture', 'Adopter un débit posé et assuré', 'Céder la parole et remercier avec grâce'] },
  { titleFr: 'Présenter des excuses sincères et réparer une erreur', titleEn: 'Making Sincere Apologies and Amends', pack: DIPLO_PACKS.apology_amends, altPack: DIPLO_PACKS.deescalate, place: ['when repairing a mistake', 'en présentant des excuses sincères'], role: ['affected party', 'personne concernée'], topic: ['sincere apologies and making amends', 'les excuses sincères et la réparation'], subs: ['Assumer franchement sans détour', 'Proposer une réparation concrète', 'Repartir sur des bases apaisées'] },
  { titleFr: 'Rédiger une réclamation solide et courtoise', titleEn: 'Writing a Firm, Courteous Complaint', pack: DIPLO_PACKS.complaint, altPack: DIPLO_PACKS.renegotiate, place: ['when writing to customer relations', 'en rédigeant une réclamation courtoise'], role: ['customer relations manager', 'responsable relations clients'], topic: ['firm, courteous complaints', 'la réclamation écrite ferme et polie'], subs: ['Exposer les faits chronologiquement', 'Formuler précisément la solution attendue', 'Demander un accusé de réception rapide'] },
  { titleFr: 'Demander un délai ou renégocier un engagement', titleEn: 'Requesting an Extension or Renegotiating Terms', pack: DIPLO_PACKS.renegotiate, altPack: DIPLO_PACKS.win_win, place: ['when revisiting agreed deadlines', 'en renégociant un délai ou un accord'], role: ['project partner', 'partenaire de projet'], topic: ['renegotiating deadlines and terms', 'la renégociation d’un délai ou engagement'], subs: ['Prévenir tôt avec transparence', 'Proposer de nouvelles conditions réalistes', 'Honorer l’engagement révisé'] },
  { titleFr: 'Mener un entretien délicat avec tact et équité', titleEn: 'Holding a Sensitive Conversation Fairly', pack: DIPLO_PACKS.sensitive_talk, altPack: DIPLO_PACKS.constructive_crit, place: ['in a private sensitive meeting', 'lors d’un entretien délicat en privé'], role: ['discussion participant', 'interlocuteur concerné'], topic: ['handling sensitive conversations fairly', 'la conduite équitable d’un entretien délicat'], subs: ['Créer un cadre confidentiel et sûr', 'Utiliser un langage neutre et juste', 'Conclure avec dignité et délicatesse'] },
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
  { fr: 'atténuateurs, modaux et litotes anglophones', en: 'Hedging, Modals and Understatement', detailFr: 'l’art britannique et international de la nuance polie', pack: DIPLO_PACKS.angle_hedging, altPack: DIPLO_PACKS.register_shift, action: ['using hedging and polite understatement', 'manier atténuateurs, modaux et litotes'], subs: ['Adoucir une demande par un modal', 'Exprimer une réserve sans brusquer', 'Maîtriser la litote anglophone'] },
  { fr: 'lire entre les lignes dans un échange poli', en: 'Reading Between the Lines Politely', detailFr: 'le décodage des sous-entendus courants en anglais', pack: DIPLO_PACKS.angle_subtext, altPack: DIPLO_PACKS.angle_hedging, action: ['reading polite subtext accurately', 'décoder les sous-entendus polis'], subs: ['Percevoir une hésitation tacite', 'Capter signaux vocaux et allusions', 'Répondre avec justesse à l’implicite'] },
  { fr: 's’adapter à son interlocuteur en temps réel', en: 'Adapting Tone to Your Listener', detailFr: 'la maîtrise des codes sociaux et professionnels', pack: DIPLO_PACKS.angle_adapt, altPack: DIPLO_PACKS.register_shift, action: ['adapting tone to your listener live', 'adapter son ton en temps réel'], subs: ['Sentir l’atmosphère du groupe', 'Ajuster chaleur, rythme et lexique', 'Personnaliser son message avec finesse'] },
  { fr: 'poser des limites claires sans agressivité', en: 'Setting Clear Boundaries Calmly', detailFr: 'l’assertivité bienveillante au quotidien', pack: DIPLO_PACKS.angle_boundaries, altPack: DIPLO_PACKS.graceful_refusal, action: ['setting clear boundaries calmly', 'poser des limites claires sans agressivité'], subs: ['Exprimer une limite ferme et courtoise', 'Rester posé sans paraître sur la défensive', 'Tenir sa position avec bienveillance'] },
];

const ID_SLOTS: Array<[id: number, baseIdx: number, ctxIdx: number]> = [
  [402, 0, 0], [405, 1, 0], [412, 2, 0], [415, 3, 0], [418, 4, 0], [421, 5, 0], [428, 6, 0], [431, 7, 0], [434, 8, 0], [437, 9, 0],
  [444, 0, 1], [447, 1, 1], [450, 2, 1], [453, 3, 1], [460, 4, 1], [463, 5, 1], [466, 6, 1], [469, 7, 1], [476, 8, 1], [479, 9, 1],
  [482, 0, 2], [485, 1, 2], [492, 2, 2], [495, 3, 2], [498, 4, 2], [501, 5, 2], [508, 6, 2], [511, 7, 2], [514, 8, 2], [517, 9, 2],
  [524, 0, 3], [527, 1, 3], [530, 2, 3],
];

export const BATCH6_C1_DIPLOMACY: BatchModuleSpec[] = ID_SLOTS.map(([id, bIdx, cIdx]) => {
  const b = BASES[bIdx];
  const c = CONTEXTS[cIdx];
  const seen = new Set<RawVocab[]>();
  const candidates = [
    b.pack, c.pack, b.altPack, c.altPack,
    DIPLO_PACKS.angle_hedging, DIPLO_PACKS.angle_subtext,
    DIPLO_PACKS.angle_adapt, DIPLO_PACKS.angle_boundaries,
    DIPLO_PACKS.win_win, DIPLO_PACKS.deescalate, DIPLO_PACKS.register_shift,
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
    domain: D7,
    titleFr: `${b.titleFr} : ${c.fr}`,
    titleEn: `${b.titleEn}: ${c.en}`,
    summaryFr: `Maîtriser le vocabulaire diplomatique, les nuances de registre ${lvl} et la pragmatique liés à « ${b.titleFr.toLowerCase()} » dans le cadre de ${c.detailFr}.`,
    subThemes: [...b.subs, ...c.subs],
    place: b.place,
    role: b.role,
    action: c.action,
    topic: b.topic,
    objectives: [
      `Maîtriser 150 expressions ${lvl} (API RP/US) pour ${c.action[1]} autour de ${b.topic[1]}.`,
      `Employer avec justesse atténuateurs, conditionnels inversés, subjonctif formel et lecture entre les lignes.`,
      `Pratiquer 20 dialogues réalistes ${b.place[1]} sur le ton exact attendu en contexte anglophone.`,
      `Valider chaque subtilité grâce à 60 exercices progressifs alignés 1 pour 1 avec leur corrigé.`,
    ],
    spots: DIPLO_SPOTS,
    ukUs: DIPLO_UK_US,
    ff: DIPLO_FF,
    vocab: assembleVocab(unique6 as [RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[], RawVocab[]]),
  });
});
