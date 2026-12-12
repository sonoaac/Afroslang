// ── Hausa word list for the talking guide (12/11, the Igbo blueprint: igboWords.ts / yorubaWords.ts) ──────────────
// Every word the new Hausa course uses (art/lessons/hausa_*.py), with its meaning and an English-style "say it" guide.
// Spelling = standard Boko: hooked ɓ ɗ ƙ (implosive b, d; ejective k), ' = glottal stop; tones and vowel length are
// not written (as in everyday Hausa). Say-it guides: CAPITALS = the stressed / high syllable, "ch" = c, "'" = a catch.
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/HAUSA_RESEARCH.md. Dictionaries: notes/dictionaries.md (Bargery 1934, Newman 2007, CNHN Ƙamusun Hausa).
// Dictionary check 12/11 (Wiktionary, which cites Newman 2007 / Robinson 1913): jarrabawa, fitila, kujera, akwati, sannu
// (hello AND sorry), kunya, goro, zauna confirmed. Not checkable online yet (Bargery site down, Newman lending-only): the
// rest. NEEDS native review.

export interface HausaWord { mean: string; meanFr: string; say: string }

export const HAUSA_WORDS: Record<string, HausaWord> = {
  // people, you / me
  'ni':        { mean: 'me', meanFr: 'moi', say: 'nee' },
  'na':        { mean: 'I (did); also "my" at the end of a word (suna-na)', meanFr: "j'ai ; aussi « mon » en fin de mot", say: 'nah' },
  'kai':       { mean: 'you (to a boy or man); also head', meanFr: 'toi (à un garçon) ; aussi tête', say: 'kye' },
  'ke':        { mean: 'you (to a girl or woman)', meanFr: 'toi (à une fille)', say: 'keh' },
  'ku':        { mean: 'you (to a group)', meanFr: 'vous', say: 'koo' },
  'ka':        { mean: 'you (to a boy, before a verb)', meanFr: 'tu (à un garçon, devant un verbe)', say: 'kah' },
  'shi':       { mean: 'he, him', meanFr: 'il, lui', say: 'shee' },
  'ya':        { mean: 'he, it (did)', meanFr: 'il (a fait)', say: 'yah' },
  'ta':        { mean: 'she (did)', meanFr: 'elle (a fait)', say: 'tah' },
  'mu':        { mean: 'we, us; let us', meanFr: 'nous ; allons', say: 'moo' },
  'an':        { mean: 'one, someone (did)', meanFr: 'on (a fait)', say: 'ahn' },
  'musa':      { mean: 'Musa (a boy\'s name)', meanFr: 'Musa (prénom de garçon)', say: 'MOO-sah' },
  'amina':     { mean: 'Amina (a girl\'s name)', meanFr: 'Amina (prénom de fille)', say: 'ah-MEE-nah' },
  'malam':     { mean: 'sir, teacher, learned man', meanFr: 'monsieur, maître, savant', say: 'MAH-lahm' },
  'malama':    { mean: 'madam, teacher', meanFr: 'madame, maîtresse', say: 'MAH-lah-mah' },
  'baba':      { mean: 'father', meanFr: 'père', say: 'BAH-bah' },
  'inna':      { mean: 'mother', meanFr: 'mère', say: 'IN-nah' },
  'innata':    { mean: 'my mother', meanFr: 'ma mère', say: 'IN-nah-tah' },
  'ɗa':        { mean: 'son, child', meanFr: 'fils, enfant', say: "d'ah (a deep d)" },
  'ɗan':       { mean: 'son of, child of', meanFr: 'fils de, enfant de', say: "d'ahn" },
  'ɗana':      { mean: 'my son, my child', meanFr: 'mon fils, mon enfant', say: "d'AH-nah" },
  "'yata":     { mean: 'my daughter, my child (a girl)', meanFr: 'ma fille', say: "'YAH-tah" },
  'yaro':      { mean: 'boy', meanFr: 'garçon', say: 'YAH-roh' },
  'yarinya':   { mean: 'girl', meanFr: 'fille', say: 'yah-RIN-yah' },
  'yara':      { mean: 'children', meanFr: 'enfants', say: 'YAH-rah' },
  'aboki':     { mean: 'friend', meanFr: 'ami', say: 'ah-BOH-kee' },
  'abokina':   { mean: 'my friend', meanFr: 'mon ami', say: 'ah-boh-KEE-nah' },
  'iyali':     { mean: 'family', meanFr: 'famille', say: 'ee-YAH-lee' },
  'ƙane':      { mean: 'younger brother', meanFr: 'petit frère', say: "k'AH-neh (a popped k)" },
  'ƙanwa':     { mean: 'younger sister', meanFr: 'petite sœur', say: "k'AHN-wah" },
  'mutumin':   { mean: 'the man, the person (of)', meanFr: "l'homme, la personne (de)", say: 'moo-TOO-min' },
  'kirki':     { mean: 'good character', meanFr: 'bon caractère', say: 'KIR-kee' },
  'sarki':     { mean: 'king, emir', meanFr: 'roi, émir', say: 'SAR-kee' },
  // greetings
  'sannu':     { mean: 'hello; well done; sorry', meanFr: 'bonjour ; bravo ; désolé', say: 'SAN-noo' },
  'yauwa':     { mean: 'yes, good (a happy reply)', meanFr: 'oui, bien (réponse joyeuse)', say: 'YOW-wah' },
  'ina':       { mean: 'where, how (in greetings); also "I am ..."', meanFr: 'où, comment (salutations) ; aussi « je suis en train de »', say: 'ee-NAH' },
  'lafiya':    { mean: 'health, well-being; fine', meanFr: 'santé ; ça va', say: 'lah-FEE-yah' },
  'lau':       { mean: 'fully, well', meanFr: 'tout à fait, bien', say: 'low' },
  'ƙalau':     { mean: 'perfectly, very well', meanFr: 'parfaitement', say: "k'ah-LOW" },
  'yaya':      { mean: 'how', meanFr: 'comment', say: 'YAH-yah' },
  'suna':      { mean: 'name; also "they are" (suna lafiya = they are fine)', meanFr: 'nom ; aussi « ils sont »', say: 'SOO-nah' },
  'sunana':    { mean: 'my name (is)', meanFr: 'mon nom (est)', say: 'soo-NAH-nah' },
  'sunanka':   { mean: 'your name (to a boy)', meanFr: 'ton nom (à un garçon)', say: 'soo-NAHN-kah' },
  'sunanki':   { mean: 'your name (to a girl)', meanFr: 'ton nom (à une fille)', say: 'soo-NAHN-kee' },
  'barka':     { mean: 'blessing, greetings', meanFr: 'bénédiction, salutations', say: 'BAR-kah' },
  'zuwa':      { mean: 'coming, arriving', meanFr: 'venue, arrivée', say: 'ZOO-wah' },
  'sai':       { mean: 'until', meanFr: "jusqu'à", say: 'sigh' },
  'jima':      { mean: 'a while', meanFr: 'un moment', say: 'JEE-mah' },
  'kwana':     { mean: 'spend the night, sleep', meanFr: 'passer la nuit', say: 'KWAH-nah' },
  'wuni':      { mean: 'spend the day', meanFr: 'passer la journée', say: 'WOO-nee' },
  'safe':      { mean: 'morning', meanFr: 'matin', say: 'SAH-feh' },
  'rana':      { mean: 'sun, daytime', meanFr: 'soleil, journée', say: 'RAH-nah' },
  'yamma':     { mean: 'evening', meanFr: 'soir', say: 'YAM-mah' },
  'dare':      { mean: 'night', meanFr: 'nuit', say: 'DAH-reh' },
  'tashi':     { mean: 'wake up, get up', meanFr: 'se réveiller, se lever', say: 'TAH-shee' },
  'gajiya':    { mean: 'tiredness', meanFr: 'fatigue', say: 'gah-JEE-yah' },
  'aiki':      { mean: 'work', meanFr: 'travail', say: 'EYE-kee' },
  'dawowa':    { mean: 'coming back', meanFr: 'retour', say: 'dah-WOH-wah' },
  'dawo':      { mean: 'come back', meanFr: 'revenir', say: 'dah-WOH' },
  'hutawa':    { mean: 'resting', meanFr: 'repos', say: 'hoo-TAH-wah' },
  'gaisuwa':   { mean: 'greeting', meanFr: 'salutation', say: 'guy-SOO-wah' },
  'gaida':     { mean: 'greet (for me)', meanFr: 'saluer (de ma part)', say: 'GUY-dah' },
  'madalla':   { mean: 'excellent, good', meanFr: 'excellent', say: 'mah-DAL-lah' },
  'sallah':    { mean: 'Sallah, the big festival (Eid)', meanFr: 'Sallah, la grande fête (Aïd)', say: 'SAL-lah' },
  'taya':      { mean: 'share in, help with', meanFr: 'partager, aider', say: 'TAH-yah' },
  'murna':     { mean: 'joy', meanFr: 'joie', say: 'MUR-nah' },
  'biyu':      { mean: 'two', meanFr: 'deux', say: 'bee-YOO' },
  'gode':      { mean: 'thank', meanFr: 'remercier', say: 'GOH-deh' },
  'haƙuri':    { mean: 'patience', meanFr: 'patience', say: "hah-K'OO-ree" },
  'komai':     { mean: 'anything; (with ba) nothing', meanFr: "quoi que ce soit ; (avec ba) rien", say: 'KOH-my' },
  'don':       { mean: 'for, for the sake of', meanFr: 'pour', say: 'dohn' },
  'allah':     { mean: 'God', meanFr: 'Dieu', say: 'AL-lah' },
  'ee':        { mean: 'yes', meanFr: 'oui', say: 'eh' },
  "a'a":       { mean: 'no', meanFr: 'non', say: "ah-'ah" },
  'ƙoƙari':    { mean: 'effort, trying hard', meanFr: 'effort', say: "k'oh-K'AH-ree" },
  'kunya':     { mean: 'modesty, restraint', meanFr: 'pudeur, retenue', say: 'KOON-yah' },
  'durƙusa':   { mean: 'kneel, squat down', meanFr: "s'agenouiller, s'accroupir", say: "dur-K'OO-sah" },
  // little words
  'da':        { mean: 'with, and', meanFr: 'avec, et', say: 'dah' },
  'a':         { mean: 'at, in; also "one, people" (a kwana = may one sleep)', meanFr: 'à, dans ; aussi « on »', say: 'ah' },
  'ba':        { mean: 'not; give', meanFr: 'ne ... pas ; donner', say: 'bah' },
  'ban':       { mean: 'I did not', meanFr: "je n'ai pas", say: 'bahn' },
  'wa':        { mean: 'to, for (someone)', meanFr: 'à, pour (quelqu\'un)', say: 'wah' },
  'ga':        { mean: 'here is, there is', meanFr: 'voici, voilà', say: 'gah' },
  'ne':        { mean: 'is, it is', meanFr: "est, c'est", say: 'neh' },
  'me':        { mean: 'what', meanFr: 'quoi', say: 'meh' },
  'ake':       { mean: 'one is (doing)', meanFr: 'on (fait)', say: 'AH-keh' },
  'cewa':      { mean: 'say', meanFr: 'dire', say: 'CHEH-wah' },
  'iya':       { mean: 'can, know how to', meanFr: 'savoir, pouvoir', say: 'EE-yah' },
  'za':        { mean: 'will (going to)', meanFr: 'va (futur)', say: 'zah' },
  'ji':        { mean: 'hear, feel', meanFr: 'entendre, sentir', say: 'jee' },
  'take':      { mean: 'it is (for a place, a thing)', meanFr: "c'est, se trouve", say: 'TAH-keh' },
  'yanzu':     { mean: 'now', meanFr: 'maintenant', say: 'YAHN-zoo' },
  'wani':      { mean: 'another, some', meanFr: 'un autre', say: 'WAH-nee' },
  'lokaci':    { mean: 'time', meanFr: 'temps, moment', say: 'loh-KAH-chee' },
  'kullum':    { mean: 'every day, always', meanFr: 'chaque jour, toujours', say: 'KOOL-loom' },
  // time
  'yau':       { mean: 'today', meanFr: "aujourd'hui", say: 'yow' },
  'gobe':      { mean: 'tomorrow', meanFr: 'demain', say: 'GOH-beh' },
  'jiya':      { mean: 'yesterday', meanFr: 'hier', say: 'JEE-yah' },
  'mako':      { mean: 'week', meanFr: 'semaine', say: 'MAH-koh' },
  // the room, the way
  'ƙofa':      { mean: 'door', meanFr: 'porte', say: "K'OH-fah" },
  'fitila':    { mean: 'lantern, lamp', meanFr: 'lanterne, lampe', say: 'fee-TEE-lah' },
  'ɗaki':      { mean: 'room', meanFr: 'chambre', say: "d'AH-kee" },
  'ɗakin':     { mean: 'the room of', meanFr: 'la chambre de', say: "d'AH-kin" },
  'buɗe':      { mean: 'open', meanFr: 'ouvrir', say: "boo-D'EH" },
  'rufe':      { mean: 'close', meanFr: 'fermer', say: 'ROO-feh' },
  'kunna':     { mean: 'light, switch on', meanFr: 'allumer', say: 'KOON-nah' },
  'kashe':     { mean: 'put out, switch off', meanFr: 'éteindre', say: 'KAH-sheh' },
  'gari':      { mean: 'town; the day (gari ya waye = day has dawned)', meanFr: 'ville ; le jour', say: 'GAH-ree' },
  'waye':      { mean: 'dawn, become light', meanFr: 'se lever (le jour)', say: 'WAH-yeh' },
  'kasuwa':    { mean: 'market', meanFr: 'marché', say: 'kah-SOO-wah' },
  'gida':      { mean: 'home, house', meanFr: 'maison', say: 'GEE-dah' },
  'gidan':     { mean: 'the house of', meanFr: 'la maison de', say: 'GEE-dahn' },
  'makaranta': { mean: 'school', meanFr: 'école', say: 'mah-kah-RAHN-tah' },
  'dama':      { mean: 'right (side)', meanFr: 'droite', say: 'DAH-mah' },
  'hagu':      { mean: 'left', meanFr: 'gauche', say: 'HAH-goo' },
  'gaba':      { mean: 'front, ahead', meanFr: 'devant', say: 'GAH-bah' },
  'baya':      { mean: 'back, behind', meanFr: 'derrière', say: 'BAH-yah' },
  'wuce':      { mean: 'pass, go on', meanFr: 'passer, continuer', say: 'WOO-cheh' },
  'koma':      { mean: 'go back, return', meanFr: 'retourner', say: 'KOH-mah' },
  'yi':        { mean: 'do, make; go (a way)', meanFr: 'faire ; prendre (un chemin)', say: 'yee' },
  'kujera':    { mean: 'chair', meanFr: 'chaise', say: 'koo-JEH-rah' },
  'akwati':    { mean: 'box, chest', meanFr: 'coffre', say: 'ahk-WAH-tee' },
  'sa':        { mean: 'put', meanFr: 'mettre', say: 'sah' },
  'ƙwallo':    { mean: 'ball', meanFr: 'ballon', say: "K'WAL-loh" },
  'kan':       { mean: 'top (a kan = on)', meanFr: 'dessus (a kan = sur)', say: 'kahn' },
  'ƙarƙashin': { mean: 'under', meanFr: 'sous', say: "k'ar-K'AH-shin" },
  'cikin':     { mean: 'inside, in', meanFr: 'dans', say: 'CHEE-kin' },
  'gefen':     { mean: 'beside', meanFr: 'à côté de', say: 'GEH-fen' },
  'zo':        { mean: 'come', meanFr: 'venir', say: 'zoh' },
  'nan':       { mean: 'here', meanFr: 'ici', say: 'nahn' },
  'shigo':     { mean: 'come in', meanFr: 'entrer', say: 'SHEE-goh' },
  'zauna':     { mean: 'sit down', meanFr: "s'asseoir", say: 'ZOW-nah' },
  'tafi':      { mean: 'go', meanFr: 'aller', say: 'TAH-fee' },
  'je':        { mean: 'go (went)', meanFr: 'aller (allé)', say: 'jeh' },
  'kawo':      { mean: 'bring', meanFr: 'apporter', say: 'KAH-woh' },
  'ɗauki':     { mean: 'pick up, take', meanFr: 'prendre, ramasser', say: "d'OW-kee" },
  'karɓa':     { mean: 'take (it), receive', meanFr: 'prendre, recevoir', say: "KAR-b'ah" },
  'kwando':    { mean: 'basket', meanFr: 'panier', say: 'KWAN-doh' },
  'kwandona':  { mean: 'my basket', meanFr: 'mon panier', say: 'kwan-DOH-nah' },
  'ruwa':      { mean: 'water', meanFr: 'eau', say: 'ROO-wah' },
  'goro':      { mean: 'kola nut', meanFr: 'noix de kola', say: 'GOH-roh' },
  // sounds lesson
  'ƙasa':      { mean: 'ground, land, country', meanFr: 'sol, terre, pays', say: "K'AH-sah" },
  'ɓera':      { mean: 'mouse', meanFr: 'souris', say: "b'EH-rah (a deep b)" },
  'gane':      { mean: 'understand, see', meanFr: 'comprendre, voir', say: 'GAH-neh' },
  'sake':      { mean: 'again', meanFr: 'encore', say: 'SAH-keh' },
  'faɗa':      { mean: 'say, tell', meanFr: 'dire', say: "FAH-d'ah" },
  'ci':        { mean: 'eat; pass (an exam)', meanFr: 'manger ; réussir (un examen)', say: 'chee' },
  'jarrabawa': { mean: 'exam, test', meanFr: 'examen, épreuve', say: 'jar-rah-BAH-wah' },
}

/** Whole phrases (the word cards still break them down word by word). */
export interface HausaPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const HAUSA_PHRASES: Record<string, HausaPhrase> = {
  'sannu':             { mean: 'Hello', meanFr: 'Bonjour' },
  'ina lafiya':        { mean: 'How are you?', meanFr: 'Comment ça va ?', lit: 'where is health', litFr: 'où est la santé' },
  'lafiya lau':        { mean: 'I am fine', meanFr: 'Ça va bien', lit: 'health, fully', litFr: 'santé, tout à fait' },
  'yaya sunanka':      { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'how your name', litFr: 'comment ton nom' },
  'barka da zuwa':     { mean: 'Welcome', meanFr: 'Bienvenue', lit: 'blessing on coming', litFr: 'bénédiction sur la venue' },
  'sai an jima':       { mean: 'Goodbye', meanFr: 'Au revoir', lit: 'until a while', litFr: "jusqu'à tout à l'heure" },
  'ina kwana':         { mean: 'Good morning', meanFr: 'Bonjour (matin)', lit: 'how did you sleep', litFr: 'comment as-tu dormi' },
  'ina wuni':          { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'how is the day', litFr: 'comment va la journée' },
  'barka da yamma':    { mean: 'Good evening', meanFr: 'Bonsoir' },
  'sai da safe':       { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'until the morning', litFr: "jusqu'au matin" },
  'sai gobe':          { mean: 'See you tomorrow', meanFr: 'À demain' },
  'na gode':           { mean: 'Thank you', meanFr: 'Merci', lit: 'I thank', litFr: 'je remercie' },
  'don allah':         { mean: 'Please', meanFr: "S'il te plaît", lit: 'for God', litFr: 'pour Dieu' },
  'yi haƙuri':         { mean: 'Sorry', meanFr: 'Pardon', lit: 'have patience', litFr: 'aie de la patience' },
  'ba komai':          { mean: 'No problem', meanFr: 'Pas de souci', lit: 'not anything', litFr: "ce n'est rien" },
  'na gane':           { mean: 'I understand', meanFr: 'Je comprends' },
  'ban gane ba':       { mean: 'I do not understand', meanFr: 'Je ne comprends pas' },
  'sannu da aiki':     { mean: 'Well done at work', meanFr: 'Bon travail' },
  'barka da dawowa':   { mean: 'Welcome back', meanFr: 'Bon retour' },
  'suna lafiya':       { mean: 'They are fine', meanFr: 'Ils vont bien' },
  'gaida inna':        { mean: 'Greet your mother for me', meanFr: 'Salue ta mère pour moi' },
  'kwana biyu':        { mean: 'Long time no see', meanFr: 'Ça fait longtemps', lit: 'two nights', litFr: 'deux nuits' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface HausaAlso { main: string; also: string[]; note: string; noteFr: string }
export const HAUSA_ALSO: Record<string, HausaAlso> = {
  'sannu': { main: 'hello', also: ['well done', 'sorry'], note: 'sannu = hello, and also well done / sorry to someone busy or hurt', noteFr: 'sannu = bonjour, aussi bravo / désolé' },
  'kai':   { main: 'you (to a boy or man)', also: ['head'], note: 'kai = you (to a boy) and head', noteFr: 'kai = toi (à un garçon) et tête' },
  'suna':  { main: 'name', also: ['they are'], note: 'suna = name, and "they are" before a word', noteFr: 'suna = nom, et « ils sont »' },
  'rana':  { main: 'sun, daytime', also: ['day', 'sun'], note: 'rana = the sun and the day', noteFr: 'rana = soleil et jour' },
  'gari':  { main: 'town', also: ['day'], note: 'gari = town; gari ya waye = day has dawned', noteFr: 'gari = ville ; gari ya waye = le jour se lève' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const hausaKey = strip;

export function hausaPhrase(text: string): HausaPhrase | undefined {
  return HAUSA_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Hausa phrase; null when a word isn't in the list. */
export function hausaBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = HAUSA_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Hausa phrase that says it. */
export function hausaFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [ha, p] of Object.entries(HAUSA_PHRASES)) if (bare(p.mean) === t) return ha;
  for (const [ha, w] of Object.entries(HAUSA_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return ha;
  return undefined;
}
