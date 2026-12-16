import type { PhoneticSpotlight } from './types';

export interface PhoneticRuleSection {
  title: string;
  symbols: string;
  explanationFr: string;
  examples: Array<{
    word: string;
    rp: string;
    us?: string;
    noteFr: string;
  }>;
}

export const PHONETICS_PAGE_4_SECTIONS: PhoneticRuleSection[] = [
  {
    title: '1. Voyelles brèves vs voyelles longues : un contraste qui change le sens',
    symbols: '/ɪ/ vs /iː/ · /ʊ/ vs /uː/ · /æ/ vs /e/ · /ɒ/ vs /ɔː/',
    explanationFr:
      'En français, la durée d’une voyelle ne modifie presque jamais le sens d’un mot. En anglais, confondre une voyelle brève et une voyelle longue (marquée par « ː » en API) crée un autre mot. Gardez la bouche détendue sur les voyelles brèves et tendez légèrement les lèvres ou la langue sur les voyelles longues.',
    examples: [
      { word: 'live / leave', rp: '/lɪv/ vs /liːv/', noteFr: 'habiter (bref, relâché) vs partir (long, souriant)' },
      { word: 'full / fool', rp: '/fʊl/ vs /fuːl/', noteFr: 'plein (lèvres peu arrondies) vs imbécile (très tendu)' },
      { word: 'bad / bed', rp: '/bæd/ vs /bed/', noteFr: 'mauvais (mâchoire ouverte) vs lit (mi-fermé)' },
      { word: 'cot / caught', rp: '/kɒt/ vs /kɔːt/', us: '/kɑːt/ vs /kɔːt/', noteFr: 'lit bébé vs attrapé (plus fermé en RP)' },
    ],
  },
  {
    title: '2. Les diphtongues anglaises : deux cibles vocaliques dans une seule syllabe',
    symbols: '/eɪ/ · /aɪ/ · /ɔɪ/ · /əʊ/ (US /oʊ/) · /aʊ/ · /ɪə/ · /eə/',
    explanationFr:
      'Une diphtongue glisse d’une première voyelle vers une seconde sans coupure. Un francophone a tendance à prononcer une voyelle fixe (« go » comme « gô »). Laissez la bouche bouger nettement vers la fin du son : /ɡəʊ/ en anglais britannique RP, /ɡoʊ/ en américain général US.',
    examples: [
      { word: 'day / say', rp: '/deɪ/ · /seɪ/', noteFr: 'glisse de « é » vers un léger « i »' },
      { word: 'time / right', rp: '/taɪm/ · /raɪt/', noteFr: 'démarre ouvert sur « a » puis monte vers « i »' },
      { word: 'home / know', rp: '/həʊm/ · /nəʊ/', us: '/hoʊm/ · /noʊ/', noteFr: 'RP part du schwa /ə/, US part d’un « o »' },
      { word: 'now / house', rp: '/naʊ/ · /haʊs/', noteFr: 'glisse de « a » vers un « ou » relâché' },
    ],
  },
  {
    title: '3. Le schwa /ə/ et l’accent tonique : le cœur du rythme anglais',
    symbols: 'ˈ (accent principal) · ˌ (accent secondaire) · /ə/ (voyelle neutre)',
    explanationFr:
      'En anglais, chaque mot de plusieurs syllabes porte une syllabe accentuée plus longue, plus haute et plus nette (précédée du signe ˈ en API). Toutes les syllabes non accentuées s’affaiblissent souvent en schwa /ə/, un « e » ultra-bref et relâché. Un mot prononcé sans accent tonique devient difficile à reconnaître, même avec de bonnes consonnes.',
    examples: [
      { word: 'about', rp: '/əˈbaʊt/', noteFr: 'a-BOUT : la 1re syllabe est un schwa très court' },
      { word: 'comfortable', rp: '/ˈkʌmf.tə.bəl/', us: '/ˈkʌmf.tɚ.bəl/', noteFr: 'COMF-tə-bəl : 3 syllabes réelles, jamais 4' },
      { word: 'photograph / photography', rp: '/ˈfəʊ.tə.ɡrɑːf/ · /fəˈtɒɡ.rə.fi/', us: '/ˈfoʊ.t̬ə.ɡræf/ · /fəˈtɑː.ɡrə.fi/', noteFr: 'l’accent se déplace et change toutes les voyelles' },
    ],
  },
];

export const PHONETICS_PAGE_5_SECTIONS: PhoneticRuleSection[] = [
  {
    title: '4. Le « th » sourd /θ/ et sonore /ð/ : jamais /s/, /z/, /f/ ou /d/',
    symbols: '/θ/ (think, thank, three) · /ð/ (this, that, weather)',
    explanationFr:
      'Placez délicatement la pointe de la langue juste entre les dents de devant (sans mordre) et laissez passer un filet d’air continu. Pour /θ/ (sourd), les cordes vocales ne vibrent pas. Pour /ð/ (sonore), posez la main sur la gorge : vous devez sentir une vibration franche.',
    examples: [
      { word: 'thank / think', rp: '/θæŋk/ · /θɪŋk/', noteFr: 'souffle continu, sans vibration dans la gorge' },
      { word: 'this / brother', rp: '/ðɪs/ · /ˈbrʌð.ər/', us: '/ˈbrʌð.ɚ/', noteFr: 'même position de langue, mais avec vibration' },
      { word: 'both / clothes', rp: '/bəʊθ/ · /kləʊðz/', us: '/boʊθ/ · /kloʊðz/', noteFr: 'ne transformez pas « clothes » en « close »' },
    ],
  },
  {
    title: '5. Le « h » aspiré /h/ et le « r » anglais /r/ (RP vs US)',
    symbols: '/h/ (expiré) · /r/ (rétroflexe doux, jamais grasseyé)',
    explanationFr:
      'Le « h » anglais s’entend comme une petite buée soufflée sur une vitre : ne l’omettez pas (« hungry » ≠ « angry »), mais n’en ajoutez pas devant les voyelles (« an apple »). Pour le « r », reculez légèrement la pointe de la langue vers le palais sans la toucher. En britannique RP, le « r » final ou devant consonne ne se prononce pas (« car » /kɑː/) ; en américain US, il reste audible (/kɑːr/).',
    examples: [
      { word: 'hello / happy', rp: '/həˈləʊ/ · /ˈhæp.i/', us: '/həˈloʊ/', noteFr: 'expiration légère et nette dès le début du mot' },
      { word: 'water / better', rp: '/ˈwɔː.tər/ · /ˈbet.ər/', us: '/ˈwɑː.t̬ɚ/ · /ˈbet̬.ɚ/', noteFr: 'en US, le « t » intervocalique devient un « d » très léger' },
      { word: 'morning / park', rp: '/ˈmɔː.nɪŋ/ · /pɑːk/', us: '/ˈmɔːr.nɪŋ/ · /pɑːrk/', noteFr: 'RP non-rhotique vs US rhotique' },
    ],
  },
  {
    title: '6. Liaisons naturelles, formes faibles et intonation à l’oral',
    symbols: 'Linking · Weak forms · Falling vs Rising Intonation',
    explanationFr:
      'L’anglais parlé enchaîne les mots : une consonne finale se lie à la voyelle suivante (« an_apple », « get_up »). Les petits mots grammaticaux (to, for, of, can, at) s’affaiblissent en /tə/, /fə/, /əv/, /kən/. Les questions ouvertes (What, Where, How) descendent en fin de phrase, tandis que les questions fermées (Yes/No) montent légèrement.',
    examples: [
      { word: 'What do you do?', rp: '/ˈwɒt dʒuː ˈduː/', us: '/ˈwɑːt dʒu ˈduː/', noteFr: '« do you » se contracte naturellement à l’oral' },
      { word: 'a cup of tea', rp: '/ə ˈkʌp əv ˈtiː/', noteFr: '« a » et « of » restent courts ; « cup » et « tea » portent le rythme' },
      { word: 'Nice to meet you', rp: '/ˈnaɪs tə ˈmiːt juː/', noteFr: 'liaison fluide entre « meet » et « you »' },
    ],
  },
];

export function formatSpotlightNote(spot: PhoneticSpotlight): string {
  const usPart = spot.ipaUs ? ` (US ${spot.ipaUs})` : '';
  return `${spot.word} — RP ${spot.ipaRp}${usPart} · ${spot.focusSound} : ${spot.tipFr}`;
}
