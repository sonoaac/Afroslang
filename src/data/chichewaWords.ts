// ── Chichewa word list for the talking guide (12/14, the Igbo blueprint: igboWords.ts) ─────────────────────────────
// Every word the new Chichewa course uses (art/lessons/chichewa_*.py), with its meaning and an English-style "say it" guide.
// Chichewa (Chinyanja) of Malawi in the standard spelling: plain letters, no tone marks; ch, ng' (as in sing), aspirated
// ph th kh, prenasal mb nd ng nj. Stress on the second-last syllable (CAPS in the say-it guide).
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/CHICHEWA_RESEARCH.md. NEEDS native review.
export interface ChichewaWord { mean: string; meanFr: string; say: string }
export const CHICHEWA_WORDS: Record<string, ChichewaWord> = {
  // ── Stage 1 Pamudzi (12/14). NEEDS native review. ──
  'moni':       { mean: 'hello', meanFr: 'bonjour', say: 'MO-ni' },
  'muli':       { mean: 'you are (polite)', meanFr: 'vous êtes', say: 'MOO-li' },
  'uli':        { mean: 'you are (to a friend)', meanFr: 'tu es', say: 'OO-li' },
  'bwanji':     { mean: 'how', meanFr: 'comment', say: 'BWAN-ji' },
  'ndili':      { mean: 'I am', meanFr: 'je suis', say: 'ndi-li' },
  'bwino':      { mean: 'well, fine', meanFr: 'bien', say: 'BWEE-no' },
  'kaya':       { mean: 'and, what about', meanFr: 'et, quant à', say: 'KA-ya' },
  'inu':        { mean: 'you (polite)', meanFr: 'vous', say: 'EE-nu' },
  'iwe':        { mean: 'you (to a friend)', meanFr: 'toi', say: 'EE-we' },
  'dzina':      { mean: 'name', meanFr: 'nom', say: 'DZEE-na' },
  'lanu':       { mean: 'your (polite)', meanFr: 'votre', say: 'LA-nu' },
  'langa':      { mean: 'my', meanFr: 'mon', say: 'LAN-ga' },
  'ndani':      { mean: 'who is it', meanFr: "c'est qui", say: 'NDA-ni' },
  'ndi':        { mean: 'is', meanFr: 'est', say: 'ndi' },
  'zikomo':     { mean: 'thank you', meanFr: 'merci', say: 'zi-KO-mo' },
  'kwambiri':   { mean: 'very, a lot', meanFr: 'très, beaucoup', say: 'kwam-BEE-ri' },
  'landirani':  { mean: 'receive, take this (polite)', meanFr: 'recevez, prenez', say: 'lan-di-RA-ni' },
  'chikondi':   { mean: 'love (a name)', meanFr: "l'amour (un prénom)", say: 'chi-KON-di' },
  'chitseko':   { mean: 'door', meanFr: 'porte', say: 'chi-TSE-ko' },
  'nyali':      { mean: 'lamp', meanFr: 'lampe', say: 'NYA-li' },
  'nyumba':     { mean: 'house, home', meanFr: 'maison', say: 'NYOOM-ba' },
  'tsegula':    { mean: 'open', meanFr: 'ouvre', say: 'tse-GU-la' },
  'tseka':      { mean: 'close', meanFr: 'ferme', say: 'TSE-ka' },
  'yatsa':      { mean: 'light (a lamp, a fire)', meanFr: 'allume', say: 'YA-tsa' },
  'zimitsa':    { mean: 'put out, switch off', meanFr: 'éteins', say: 'zi-MEE-tsa' },
  'chonde':     { mean: 'please', meanFr: "s'il te plaît", say: 'CHON-de' },
  'palibe':     { mean: 'there is no', meanFr: "il n'y a pas", say: 'pa-LEE-be' },
  'vuto':       { mean: 'problem', meanFr: 'problème', say: 'VOO-to' },
  'zabwino':    { mean: 'good, fine', meanFr: 'bien', say: 'za-BWEE-no' },
  'madzi':      { mean: 'water', meanFr: 'eau', say: 'MA-dzi' },
  'njala':      { mean: 'hunger', meanFr: 'faim', say: 'N-JA-la' },
  'imirira':    { mean: 'stand up', meanFr: 'lève-toi', say: 'i-mi-REE-ra' },
  'imirirani':  { mean: 'stand up (polite)', meanFr: 'levez-vous', say: 'i-mi-ri-RA-ni' },
  'ndikumva':   { mean: 'I understand, I hear', meanFr: 'je comprends', say: 'ndi-KOOM-va' },
  'sindikumva': { mean: 'I do not understand', meanFr: 'je ne comprends pas', say: 'sin-di-KOOM-va' },
  'bwerezani':  { mean: 'say it again (polite)', meanFr: 'répétez', say: 'bwe-re-ZA-ni' },
  "pang'ono":   { mean: 'a little, slowly', meanFr: 'un peu, doucement', say: "pa-NG'O-no" },
  'msika':      { mean: 'market', meanFr: 'marché', say: 'm-SEE-ka' },
  'kumsika':    { mean: 'to the market', meanFr: 'au marché', say: 'kum-SEE-ka' },
  'sukulu':     { mean: 'school', meanFr: 'école', say: 'su-KOO-lu' },
  'kumanja':    { mean: 'to the right', meanFr: 'à droite', say: 'ku-MAN-ja' },
  'kumanzere':  { mean: 'to the left', meanFr: 'à gauche', say: 'ku-man-ZE-re' },
  'pitani':     { mean: 'go (polite)', meanFr: 'allez', say: 'pi-TA-ni' },
  'molunjika':  { mean: 'straight on', meanFr: 'tout droit', say: 'mo-lun-JEE-ka' },
  'mpando':     { mean: 'chair', meanFr: 'chaise', say: 'm-PAN-do' },
  'bokosi':     { mean: 'box, chest', meanFr: 'coffre', say: 'bo-KO-si' },
  'kuti':       { mean: 'where', meanFr: 'où', say: 'KOO-ti' },
  'bwererani':  { mean: 'go back, come back (polite)', meanFr: 'revenez', say: 'bwe-re-RA-ni' },
  'ika':        { mean: 'put', meanFr: 'mets', say: 'EE-ka' },
  'mpira':      { mean: 'ball', meanFr: 'ballon', say: 'm-PEE-ra' },
  'pa':         { mean: 'on, at', meanFr: 'sur, à', say: 'pa' },
  'pansi':      { mean: 'down, under', meanFr: 'en bas, sous', say: 'PAN-si' },
  'mu':         { mean: 'in', meanFr: 'dans', say: 'mu' },
  'pambali':    { mean: 'beside', meanFr: 'à côté', say: 'pam-BA-li' },
  'mwadzuka':   { mean: 'you woke up (polite)', meanFr: 'vous vous êtes réveillé', say: 'mwa-DZOO-ka' },
  'ndadzuka':   { mean: 'I woke up', meanFr: 'je me suis réveillé', say: 'nda-DZOO-ka' },
  'sindinadzuke': { mean: 'I did not wake up', meanFr: 'je ne me suis pas réveillé', say: 'sin-di-na-DZOO-ke' },
  'mwaswera':   { mean: 'you spent the day (polite)', meanFr: 'vous avez passé la journée', say: 'mwa-SWE-ra' },
  'ndaswera':   { mean: 'I spent the day', meanFr: "j'ai passé la journée", say: 'nda-SWE-ra' },
  'pepani':     { mean: 'sorry', meanFr: 'pardon, désolé', say: 'pe-PA-ni' },
  'ndipatseni': { mean: 'give me (polite)', meanFr: 'donnez-moi', say: 'ndi-pa-TSE-ni' },
  'madzulo':    { mean: 'evening', meanFr: 'le soir', say: 'ma-DZOO-lo' },
  'abwino':     { mean: 'good', meanFr: 'bon', say: 'a-BWEE-no' },
  'mwana':      { mean: 'child', meanFr: 'enfant', say: 'MWA-na' },
  'wanga':      { mean: 'my', meanFr: 'mon', say: 'WAN-ga' },
  'agogo':      { mean: 'grandparent', meanFr: 'grand-parent', say: 'a-GO-go' },
  'gonani':     { mean: 'sleep (polite)', meanFr: 'dormez', say: 'go-NA-ni' },
  'inunso':     { mean: 'you too (polite)', meanFr: 'vous aussi', say: 'i-NOON-so' },
  'iwenso':     { mean: 'you too (to a friend)', meanFr: 'toi aussi', say: 'i-WEN-so' },
  'tionana':    { mean: 'we will see each other', meanFr: 'nous nous verrons', say: 'ti-o-NA-na' },
  'mawa':       { mean: 'tomorrow', meanFr: 'demain', say: 'MA-wa' },
  'inde':       { mean: 'yes', meanFr: 'oui', say: 'EEN-de' },
  'ayi':        { mean: 'no', meanFr: 'non', say: 'A-yi' },
  'mwachita':   { mean: 'you did (polite)', meanFr: 'vous avez fait', say: 'mwa-CHEE-ta' },
  'mmawa':      { mean: 'morning', meanFr: 'le matin', say: 'm-MA-wa' },
  'dzuwa':      { mean: 'the sun', meanFr: 'le soleil', say: 'DZOO-wa' },
  'latuluka':   { mean: 'has come out', meanFr: 'est sorti', say: 'la-tu-LOO-ka' },
  'khalani':    { mean: 'sit, stay (polite)', meanFr: 'asseyez-vous, restez', say: 'kha-LA-ni' },
  'lero':       { mean: 'today', meanFr: "aujourd'hui", say: 'LE-ro' },
  'masana':     { mean: 'afternoon, midday', meanFr: "l'après-midi, midi", say: 'ma-SA-na' },
  'kukutentha': { mean: 'it is hot', meanFr: 'il fait chaud', say: 'ku-ku-TEN-tha' },
  'bwerani':    { mean: 'come (polite)', meanFr: 'venez', say: 'bwe-RA-ni' },
  'kuno':       { mean: 'here', meanFr: 'ici', say: 'KOO-no' },
  'bweretsani': { mean: 'bring (polite)', meanFr: 'apportez', say: 'bwe-re-TSA-ni' },
  'pumulani':   { mean: 'rest (polite)', meanFr: 'reposez-vous', say: 'pu-mu-LA-ni' },
  'usiku':      { mean: 'night', meanFr: 'la nuit', say: 'u-SEE-ku' },
  'kwada':      { mean: 'it is dark', meanFr: 'il fait sombre', say: 'KWA-da' },
  'ndatopa':    { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'nda-TO-pa' },
  'dzulo':      { mean: 'yesterday', meanFr: 'hier', say: 'DZOO-lo' },
  'ndinapita':  { mean: 'I went', meanFr: 'je suis allé', say: 'ndi-na-PEE-ta' },
  'tiyeni':     { mean: 'let us go', meanFr: 'allons-y', say: 'ti-YE-ni' },
  'dengu':      { mean: 'basket', meanFr: 'panier', say: 'DEN-gu' },
  'nyamula':    { mean: 'carry', meanFr: 'porte', say: 'nya-MOO-la' },
  'mnzanga':    { mean: 'my friend', meanFr: 'mon ami', say: 'm-NZAN-ga' },
  'mukudziwa':  { mean: 'you know (polite)', meanFr: 'vous savez', say: 'mu-ku-DZEE-wa' },
  'kupereka':   { mean: 'to give', meanFr: 'donner', say: 'ku-pe-RE-ka' },
  'tsiku':      { mean: 'day', meanFr: 'jour', say: 'TSEE-ku' },
  'lonse':      { mean: 'whole, all', meanFr: 'tout entier', say: 'LON-se' },
  'kwanthawi':  { mean: 'for a time', meanFr: 'depuis un moment', say: 'kwan-THA-wi' },
  'yaitali':    { mean: 'long', meanFr: 'longue', say: 'ya-i-TA-li' },
  'bambo':      { mean: 'father, sir', meanFr: 'père, monsieur', say: 'BAM-bo' },
  'mayi':       { mean: 'mother, madam', meanFr: 'mère, madame', say: 'MA-yi' },
  'mchimwene':  { mean: 'brother', meanFr: 'frère', say: 'm-chim-WE-ne' },
  'mlongo':     { mean: 'sister', meanFr: 'sœur', say: 'm-LON-go' },
  'kugwada':    { mean: 'to kneel', meanFr: "s'agenouiller", say: 'ku-GWA-da' },
  'nonse':      { mean: 'all of you', meanFr: 'vous tous', say: 'NON-se' },
  'tili':       { mean: 'we are', meanFr: 'nous sommes', say: 'TEE-li' },
  'ndikupita':  { mean: 'I am going', meanFr: "je m'en vais", say: 'ndi-ku-PEE-ta' },
  'tsalani':    { mean: 'stay (polite)', meanFr: 'restez', say: 'tsa-LA-ni' },
  'takulandirani': { mean: 'welcome', meanFr: 'bienvenue', say: 'ta-ku-lan-di-RA-ni' },
  'ndabwera':   { mean: 'I have come back', meanFr: 'je suis revenu', say: 'nda-BWE-ra' },
  'lilongwe':   { mean: 'Lilongwe, the capital', meanFr: 'Lilongwe, la capitale', say: 'li-LON-gwe' },
  'banja':      { mean: 'family', meanFr: 'famille', say: 'BAN-ja' },
  'lili':       { mean: 'it is', meanFr: 'il est', say: 'LEE-li' },
  'amayi':      { mean: 'mother (respectful)', meanFr: 'mère (respectueux)', say: 'a-MA-yi' },
  'anu':        { mean: 'your (polite)', meanFr: 'votre', say: 'A-nu' },
  'kwa':        { mean: 'to', meanFr: 'à', say: 'kwa' },
  'mayo':       { mean: 'ouch, oh dear', meanFr: 'aïe', say: 'MA-yo' },
  'ndinu':      { mean: 'you are (polite)', meanFr: 'vous êtes', say: 'NDEE-nu' },
  'wabwino':    { mean: 'good', meanFr: 'bon', say: 'wa-BWEE-no' },
  'kondwani':   { mean: 'rejoice (a name)', meanFr: 'réjouissez-vous (un prénom)', say: 'kon-DWA-ni' },
  'mudzi':      { mean: 'village', meanFr: 'village', say: 'MOO-dzi' },
  'wa':         { mean: 'of', meanFr: 'de', say: 'wa' },
  'banda':      { mean: 'Banda (a clan name)', meanFr: 'Banda (un nom de clan)', say: 'BAN-da' },
  "ng'oma":     { mean: 'drum', meanFr: 'tambour', say: "NG'O-ma" },
}

export interface ChichewaPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const CHICHEWA_PHRASES: Record<string, ChichewaPhrase> = {
  // Stage 1 Pamudzi (12/14), NEEDS native review
  'Muli bwanji?':      { mean: 'How are you?', meanFr: 'Comment allez-vous ?' },
  'Uli bwanji?':       { mean: 'How are you? (to a friend)', meanFr: 'Comment ça va ?' },
  'Ndili bwino':       { mean: 'I am fine', meanFr: 'Je vais bien', lit: 'I-am well', litFr: 'je-suis bien' },
  'Dzina lanu ndani?': { mean: 'What is your name?', meanFr: 'Comment vous appelez-vous ?', lit: 'name your who', litFr: 'nom votre qui' },
  'Palibe vuto':       { mean: 'No problem', meanFr: 'Pas de problème', lit: 'there-is-no problem', litFr: "il-n'y-a-pas problème" },
  'Mwadzuka bwanji?':  { mean: 'Good morning', meanFr: 'Bonjour (le matin)', lit: 'you-woke-up how', litFr: 'vous-êtes-réveillé comment' },
  'Mwaswera bwanji?':  { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'you-spent-the-day how', litFr: 'vous-avez-passé-la-journée comment' },
  'Madzulo abwino':    { mean: 'Good evening', meanFr: 'Bonsoir', lit: 'evening good', litFr: 'soir bon' },
  'Gonani bwino':      { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'sleep well', litFr: 'dormez bien' },
  'Tionana mawa':      { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'we-will-see-each-other tomorrow', litFr: 'nous-nous-verrons demain' },
  'Zikomo kwambiri':   { mean: 'Thank you very much', meanFr: 'Merci beaucoup' },
  'Pitani bwino':      { mean: 'Go well', meanFr: 'Allez bien' },
  'Tsalani bwino':     { mean: 'Stay well', meanFr: 'Restez bien' },
  'Banja lanu lili bwanji?': { mean: 'How is your family?', meanFr: 'Comment va votre famille ?', lit: 'family your it-is how', litFr: 'famille votre elle-est comment' },
  'Kwanthawi yaitali': { mean: 'Long time no see', meanFr: 'Ça fait longtemps', lit: 'for-a-time long', litFr: 'depuis-un-moment long' },
  'Ndinu mwana wabwino': { mean: 'You are a good child', meanFr: 'Tu es un bon enfant' },
  'Mwachita bwino':    { mean: 'You did well', meanFr: 'Tu as bien fait', lit: 'you-did well', litFr: 'vous-avez-fait bien' },
  'Khalani pansi':     { mean: 'Sit down', meanFr: 'Asseyez-vous', lit: 'sit down', litFr: 'asseyez-vous en-bas' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface ChichewaAlso { main: string; also: string[]; note: string; noteFr: string }
export const CHICHEWA_ALSO: Record<string, ChichewaAlso> = {
  'zikomo':  { main: 'thank you', also: ['excuse me', 'sorry', 'well done', 'thanks'], note: 'zikomo = thank you; also excuse me, and sorry for your trouble', noteFr: 'zikomo = merci ; aussi pardon, excusez-moi' },
  'bambo':   { main: 'father', also: ['sir', 'mister', 'dad', 'older man'], note: 'bambo = father; also sir, Mr', noteFr: 'bambo = père ; aussi monsieur' },
  'mayi':    { main: 'mother', also: ['madam', 'mrs', 'mum', 'older woman'], note: 'mayi = mother; also madam, Mrs', noteFr: 'mayi = mère ; aussi madame' },
  'agogo':   { main: 'grandparent', also: ['grandfather', 'grandmother', 'elder', 'grandpa', 'grandma'], note: 'agogo = grandparent, and any old person', noteFr: 'agogo = grand-parent, et toute personne âgée' },
  'madzi':   { main: 'water', also: ['juice'], note: 'madzi = water; also juice, liquid', noteFr: 'madzi = eau ; aussi jus' },
  'dzanja':  { main: 'hand', also: ['arm'], note: 'dzanja = hand and arm', noteFr: 'dzanja = main et bras' },
  'mwendo':  { main: 'leg', also: ['foot'], note: 'mwendo = leg and foot', noteFr: 'mwendo = jambe et pied' },
  'mtengo':  { main: 'price', also: ['tree', 'cost'], note: 'mtengo = tree, and price', noteFr: 'mtengo = arbre, et prix' },
  'moni':    { main: 'hello', also: ['hi', 'greetings'], note: 'moni = hello', noteFr: 'moni = bonjour' },
  'kwacha':  { main: 'the money of Malawi', also: ['dawn', 'it has dawned'], note: 'kwacha = dawn, and the money of Malawi', noteFr: "kwacha = l'aube, et la monnaie du Malawi" },
  'nyumba':  { main: 'house', also: ['home', 'building'], note: 'nyumba = house, home', noteFr: 'nyumba = maison' },
  'moto':    { main: 'fire', also: ['heat'], note: 'moto = fire', noteFr: 'moto = feu' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const chichewaKey = strip;

export function chichewaPhrase(text: string): ChichewaPhrase | undefined {
  return CHICHEWA_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Chichewa phrase; null when a word isn't in the list. */
export function chichewaBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = CHICHEWA_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Chichewa phrase that says it. */
export function chichewaFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(CHICHEWA_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(CHICHEWA_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
