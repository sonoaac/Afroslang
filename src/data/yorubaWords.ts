// ── Yoruba word list for the talking guide (12/11, the Igbo blueprint: igboWords.ts) ──────────────────────────────
// Every word the new Yoruba course uses (art/lessons/yoruba_*.py), with its meaning and an English-style "say it"
// guide. Say-it guides: CAPITALS = high tone, lower case = mid or low tone; "aw" = the open ọ (as in "pot"),
// "eh" = the open ẹ (as in "bed"), "sh" = ṣ, "kp" = p, "gb" = g+b at once.
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/YORUBA_RESEARCH.md. Tone changes meaning (ọkọ husband / ọkọ̀ vehicle / ọkọ́ hoe). NEEDS native review.

export interface YorubaWord { mean: string; meanFr: string; say: string }

export const YORUBA_WORDS: Record<string, YorubaWord> = {
  // people, you / me
  'ẹ':        { mean: 'you (polite / plural)', meanFr: 'vous (poli / pluriel)', say: 'eh' },
  'ìwọ':      { mean: 'you (to a friend)', meanFr: 'tu, toi', say: 'ee-waw' },
  'o':        { mean: 'you (to a friend); also a warm "oh!" at the end', meanFr: 'tu ; aussi un « o ! » chaleureux à la fin', say: 'oh' },
  'ọ́':       { mean: 'you (after a verb)', meanFr: 'toi (après un verbe)', say: 'AW' },
  'mo':       { mean: 'I', meanFr: 'je', say: 'moh' },
  'mi':       { mean: 'me, my', meanFr: 'moi, mon', say: 'mee' },
  'n':        { mean: 'I (before kò: "I do not")', meanFr: 'je (devant kò)', say: 'n (a short hum)' },
  'rẹ':       { mean: 'your', meanFr: 'ton, ta', say: 'reh' },
  'wọ́n':     { mean: 'they', meanFr: 'ils, elles', say: 'WAWN' },
  'à':        { mean: 'we (people in general)', meanFr: 'on, nous', say: 'ah' },
  'àwọn':     { mean: 'the (more than one)', meanFr: 'les', say: 'ah-wawn' },
  'ọmọ':      { mean: 'child', meanFr: 'enfant', say: 'aw-maw' },
  'bàbá':     { mean: 'father, sir', meanFr: 'père, monsieur', say: 'bah-BAH' },
  'màmá':     { mean: 'mother, madam', meanFr: 'mère, madame', say: 'mah-MAH' },
  'sà':       { mean: 'sir', meanFr: 'monsieur', say: 'sah' },
  'mà':       { mean: 'madam', meanFr: 'madame', say: 'mah' },
  'ọ̀rẹ́':     { mean: 'friend', meanFr: 'ami', say: 'aw-REH' },
  'ẹ̀gbọ́n':   { mean: 'older brother or sister', meanFr: 'aîné, aînée', say: 'eh-GBAWN' },
  'àbúrò':    { mean: 'younger brother or sister', meanFr: 'cadet, cadette', say: 'ah-BOO-roh' },
  'ará':      { mean: 'people, relatives', meanFr: 'les gens, la famille', say: 'ah-RAH' },
  'olóyè':    { mean: 'chief (a titled man)', meanFr: 'chef (homme titré)', say: 'oh-LOH-yeh' },
  'bísí':     { mean: 'Bísí (a girl\'s name)', meanFr: 'Bísí (prénom de fille)', say: 'BEE-SEE' },
  'ọmọlúàbí': { mean: 'a person of good character', meanFr: 'une personne de bon caractère', say: 'aw-maw-LOO-ah-BEE' },
  'ìlú':      { mean: 'town', meanFr: 'ville', say: 'ee-LOO' },
  // greetings
  'ẹ n lẹ́':  { mean: 'hello (polite)', meanFr: 'bonjour (poli)', say: 'eh n LEH' },
  'lẹ́':      { mean: '(part of "Ẹ n lẹ́", hello)', meanFr: '(dans « Ẹ n lẹ́ », bonjour)', say: 'LEH' },
  'báwo':     { mean: 'how', meanFr: 'comment', say: 'BAH-woh' },
  'ni':       { mean: 'is, it is', meanFr: 'est, c\'est', say: 'nee' },
  'dáadáa':   { mean: 'well, fine', meanFr: 'bien', say: 'DAH-ah-DAH-ah' },
  'kú':       { mean: 'greetings for (Ẹ kú ...)', meanFr: 'salut pour (Ẹ kú ...)', say: 'KOO' },
  'àbọ̀':     { mean: 'arrival (Ẹ kú àbọ̀ = welcome)', meanFr: 'arrivée (Ẹ kú àbọ̀ = bienvenue)', say: 'ah-baw' },
  'káàbọ̀':   { mean: 'welcome back (to a friend)', meanFr: 'bon retour (à un ami)', say: 'KAH-ah-baw' },
  'dàbọ̀':    { mean: 'goodbye (Ó dàbọ̀)', meanFr: 'au revoir (Ó dàbọ̀)', say: 'dah-baw' },
  'àárọ̀':    { mean: 'morning', meanFr: 'matin', say: 'AH-AH-raw' },
  'káàárọ̀':  { mean: 'good morning', meanFr: 'bonjour (matin)', say: 'KAH-ah-AH-raw' },
  'ọ̀sán':    { mean: 'afternoon', meanFr: 'après-midi', say: 'aw-SAHN' },
  'káàsán':   { mean: 'good afternoon', meanFr: 'bon après-midi', say: 'KAH-ah-SAHN' },
  'ìrọ̀lẹ́':  { mean: 'evening', meanFr: 'soir', say: 'ee-raw-LEH' },
  'kúùrọ̀lẹ́': { mean: 'good evening', meanFr: 'bonsoir', say: 'KOO-oo-raw-LEH' },
  'alẹ́':     { mean: 'night', meanFr: 'nuit', say: 'ah-LEH' },
  'káalẹ́':   { mean: 'good evening (late)', meanFr: 'bonsoir (tard)', say: 'KAH-ah-LEH' },
  'dàárọ̀':   { mean: 'good night (Ó dàárọ̀: "till morning")', meanFr: 'bonne nuit (Ó dàárọ̀ : « à demain matin »)', say: 'dah-AH-raw' },
  'dìgbà':    { mean: 'until (another) time', meanFr: 'à une autre fois', say: 'dee-gbah' },
  'ìkíni':    { mean: 'greetings', meanFr: 'les salutations', say: 'ee-KEE-nee' },
  'àtijọ́':   { mean: 'a long time ago', meanFr: 'il y a longtemps', say: 'ah-tee-JAW' },
  'ìjókòó':   { mean: 'sitting', meanFr: 'le fait d\'être assis', say: 'ee-JOH-koh-OH' },
  'oríire':   { mean: 'good luck, good fortune', meanFr: 'la chance', say: 'oh-REE-ee-reh' },
  'ọdún':     { mean: 'year, festival', meanFr: 'année, fête', say: 'aw-DOON' },
  'ìkúnlẹ̀':  { mean: 'kneeling (to greet)', meanFr: 's\'agenouiller (pour saluer)', say: 'ee-KOON-leh' },
  'ìdọ̀bálẹ̀': { mean: 'lying flat (to greet)', meanFr: 'se prosterner (pour saluer)', say: 'ee-daw-BAH-leh' },
  // thanks, please, sorry, yes, no
  'ṣé':       { mean: 'thank (Ẹ ṣé / O ṣé = thank you)', meanFr: 'merci (Ẹ ṣé / O ṣé)', say: 'SHEH' },
  'jọ̀ọ́':     { mean: 'please', meanFr: 's\'il te plaît', say: 'jaw-AW' },
  'má':       { mean: 'don\'t', meanFr: 'ne ... pas (ordre)', say: 'MAH' },
  'bínú':     { mean: 'be angry', meanFr: 'se fâcher', say: 'BEE-NOO' },
  'bẹ́ẹ̀':    { mean: 'so (Bẹ́ẹ̀ ni = yes)', meanFr: 'ainsi (Bẹ́ẹ̀ ni = oui)', say: 'BEH-eh' },
  'rárá':     { mean: 'no', meanFr: 'non', say: 'RAH-RAH' },
  'kò':       { mean: 'not', meanFr: 'ne ... pas', say: 'koh' },
  'ó':        { mean: 'it, he, she', meanFr: 'il, elle, ça', say: 'OH' },
  'ṣe':       { mean: 'do, did', meanFr: 'faire', say: 'sheh' },
  'dáa':      { mean: 'good', meanFr: 'bien', say: 'DAH-ah' },
  // time
  'òní':      { mean: 'today', meanFr: 'aujourd\'hui', say: 'oh-NEE' },
  'ọ̀la':     { mean: 'tomorrow', meanFr: 'demain', say: 'aw-lah' },
  'àná':      { mean: 'yesterday', meanFr: 'hier', say: 'ah-NAH' },
  'ọjọ́':     { mean: 'day', meanFr: 'jour', say: 'aw-JAW' },
  'ọ̀sẹ̀':     { mean: 'week', meanFr: 'semaine', say: 'aw-seh' },
  'di':       { mean: 'become, until (Ó di ọ̀la = see you tomorrow)', meanFr: 'devenir, jusqu\'à (Ó di ọ̀la = à demain)', say: 'dee' },
  'ilẹ̀':     { mean: 'ground, the land, the day ("Ilẹ̀ ti mọ́" = day has broken)', meanFr: 'sol, le jour (« Ilẹ̀ ti mọ́ » = il fait jour)', say: 'ee-leh' },
  'mọ́':      { mean: 'be bright (day)', meanFr: 'être clair (jour)', say: 'MAW' },
  'ṣú':       { mean: 'be dark (night)', meanFr: 'faire nuit', say: 'SHOO' },
  'oòrùn':    { mean: 'sun', meanFr: 'soleil', say: 'oh-OH-roon' },
  // verbs
  'jí':       { mean: 'wake up', meanFr: 'se réveiller', say: 'JEE' },
  'sùn':      { mean: 'sleep', meanFr: 'dormir', say: 'soon' },
  'dé':       { mean: 'arrive, come back', meanFr: 'arriver, rentrer', say: 'DEH' },
  'lọ':       { mean: 'go, went', meanFr: 'aller', say: 'law' },
  'wá':       { mean: 'come', meanFr: 'venir', say: 'WAH' },
  'jókòó':    { mean: 'sit down', meanFr: 's\'asseoir', say: 'JOH-koh-OH' },
  'dìde':     { mean: 'stand up', meanFr: 'se lever', say: 'dee-deh' },
  'gbé':      { mean: 'carry, pick up (gbé ... wá = bring)', meanFr: 'porter, ramasser (gbé ... wá = apporter)', say: 'GBEH' },
  'gbà':      { mean: 'take, receive (Gbà! = here, take it)', meanFr: 'prendre, recevoir (Gbà ! = tiens)', say: 'gbah' },
  'fún':      { mean: 'give, for', meanFr: 'donner, pour', say: 'FOON' },
  'fi':       { mean: 'put', meanFr: 'mettre', say: 'fee' },
  'ṣí':       { mean: 'open', meanFr: 'ouvrir', say: 'SHEE' },
  'tì':       { mean: 'close', meanFr: 'fermer', say: 'tee' },
  'tan':      { mean: 'light, switch on', meanFr: 'allumer', say: 'tahn' },
  'pa':       { mean: 'put out, switch off', meanFr: 'éteindre', say: 'kpah' },
  'gbọ́':      { mean: 'hear, understand', meanFr: 'entendre, comprendre', say: 'GBAW' },
  'tún':      { mean: 'again', meanFr: 'encore, de nouveau', say: 'TOON' },
  'sọ':       { mean: 'say', meanFr: 'dire', say: 'saw' },
  'un':       { mean: 'it', meanFr: 'le, la', say: 'oon' },
  'yà':       { mean: 'turn', meanFr: 'tourner', say: 'yah' },
  'padà':     { mean: 'go back, return', meanFr: 'revenir', say: 'kpah-dah' },
  'kí':       { mean: 'greet; also: what (Kí ni = what is)', meanFr: 'saluer ; aussi : quoi (Kí ni = qu\'est-ce que)', say: 'KEE' },
  'wà':       { mean: 'be (somewhere, some way)', meanFr: 'être (quelque part)', say: 'wah' },
  'mọ':       { mean: 'know', meanFr: 'savoir, connaître', say: 'maw' },
  'yege':     { mean: 'pass (an exam)', meanFr: 'réussir (un examen)', say: 'yeh-geh' },
  'wọlé':     { mean: 'come in', meanFr: 'entrer', say: 'waw-LEH' },
  'ti':       { mean: 'has (done), already', meanFr: 'a (fait), déjà', say: 'tee' },
  'ń':        { mean: 'is ...-ing', meanFr: 'en train de', say: 'N (high hum)' },
  'jẹ́':      { mean: 'let (Ẹ jẹ́ ká lọ = let us go)', meanFr: 'laisser (Ẹ jẹ́ ká lọ = allons-y)', say: 'JEH' },
  'ká':       { mean: 'us, let us', meanFr: 'nous (allons)', say: 'KAH' },
  'nìyí':     { mean: 'here is, this is', meanFr: 'voici', say: 'nee-YEE' },
  'tó':       { mean: 'who, that', meanFr: 'qui, que', say: 'TOH' },
  // things and places
  'orúkọ':    { mean: 'name', meanFr: 'nom', say: 'oh-ROO-kaw' },
  'ilé':      { mean: 'house, home, family', meanFr: 'maison, famille', say: 'ee-LEH' },
  'ilé-ìwé':  { mean: 'school (house of books)', meanFr: 'école (maison des livres)', say: 'ee-LEH-ee-WEH' },
  'yàrá':     { mean: 'room', meanFr: 'chambre', say: 'yah-RAH' },
  'ilẹ̀kùn':  { mean: 'door', meanFr: 'porte', say: 'ee-leh-koon' },
  'fìtílà':   { mean: 'lantern', meanFr: 'lanterne', say: 'fee-TEE-lah' },
  'ọjà':      { mean: 'market', meanFr: 'marché', say: 'aw-jah' },
  'ibo':      { mean: 'where', meanFr: 'où', say: 'ee-boh' },
  'ní':       { mean: 'in, at; (fún ... ní) give ... to', meanFr: 'dans, à ; (fún ... ní) donner ... à', say: 'NEE' },
  'sí':       { mean: 'to, at', meanFr: 'à, vers', say: 'SEE' },
  'síbí':     { mean: 'here (to here)', meanFr: 'ici', say: 'SEE-BEE' },
  'sínú':     { mean: 'into', meanFr: 'dans', say: 'SEE-NOO' },
  'orí':      { mean: 'head; on top of (sí orí)', meanFr: 'tête ; sur (sí orí)', say: 'oh-REE' },
  'abẹ́':     { mean: 'under', meanFr: 'sous', say: 'ah-BEH' },
  'ẹ̀gbẹ́':    { mean: 'side, beside', meanFr: 'côté, à côté', say: 'eh-GBEH' },
  'sẹ́yìn':   { mean: 'behind, back', meanFr: 'derrière', say: 'SEH-yeen' },
  'ọ̀tún':    { mean: 'right', meanFr: 'droite', say: 'aw-TOON' },
  'òsì':      { mean: 'left', meanFr: 'gauche', say: 'oh-see' },
  'tààrà':    { mean: 'straight on', meanFr: 'tout droit', say: 'tah-ah-rah' },
  'àga':      { mean: 'chair', meanFr: 'chaise', say: 'ah-gah' },
  'àpótí':    { mean: 'box, chest', meanFr: 'coffre, boîte', say: 'ah-KPOH-TEE' },
  'bọ́ọ̀lù':   { mean: 'ball', meanFr: 'ballon', say: 'BAW-aw-loo' },
  'omi':      { mean: 'water', meanFr: 'eau', say: 'oh-mee' },
  'obì':      { mean: 'kola nut', meanFr: 'noix de kola', say: 'oh-bee' },
  'apẹ̀rẹ̀':   { mean: 'basket', meanFr: 'panier', say: 'ah-kpeh-reh' },
  'iṣẹ́':     { mean: 'work', meanFr: 'travail', say: 'ee-SHEH' },
  'ọkọ':      { mean: 'husband', meanFr: 'mari', say: 'aw-kaw (both middle)' },
  'ọkọ̀':     { mean: 'vehicle (car, boat)', meanFr: 'véhicule (voiture, bateau)', say: 'aw-kaw (last one low)' },
  'ọkọ́':     { mean: 'hoe', meanFr: 'houe', say: 'aw-KAW (last one high)' },
}

export interface YorubaPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }

/** Whole phrases whose meaning is more than its words (shown first on the word card). */
export const YORUBA_PHRASES: Record<string, YorubaPhrase> = {
  'ẹ n lẹ́':             { mean: 'Hello (polite)', meanFr: 'Bonjour (poli)' },
  'báwo ni':            { mean: 'How are you?', meanFr: 'Comment ça va ?', lit: 'how is it', litFr: 'comment est-ce' },
  'dáadáa ni':          { mean: 'I am fine', meanFr: 'Ça va bien', lit: 'it is well', litFr: "c'est bien" },
  'kí ni orúkọ rẹ':     { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'what is name your', litFr: "qu'est-ce que nom ton" },
  'ẹ kú àbọ̀':          { mean: 'Welcome', meanFr: 'Bienvenue', lit: 'greetings on arriving', litFr: "salut pour l'arrivée" },
  'ó dàbọ̀':            { mean: 'Goodbye', meanFr: 'Au revoir' },
  'ẹ káàárọ̀':          { mean: 'Good morning', meanFr: 'Bonjour (matin)' },
  'ẹ káàsán':           { mean: 'Good afternoon', meanFr: 'Bon après-midi' },
  'ẹ kúùrọ̀lẹ́':         { mean: 'Good evening', meanFr: 'Bonsoir' },
  'ó dàárọ̀':           { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'it becomes morning', litFr: 'que vienne le matin' },
  'ó di ọ̀la':          { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'it becomes tomorrow', litFr: 'que vienne demain' },
  'má bínú':            { mean: 'Sorry', meanFr: 'Pardon', lit: "don't be angry", litFr: 'ne te fâche pas' },
  'ẹ má bínú':          { mean: 'Sorry (polite)', meanFr: 'Pardon (poli)', lit: "don't be angry", litFr: 'ne vous fâchez pas' },
  'o ṣé':               { mean: 'Thank you (to a friend)', meanFr: 'Merci (à un ami)' },
  'ẹ ṣé':               { mean: 'Thank you (polite)', meanFr: 'Merci (poli)' },
  'ẹ kú iṣẹ́':          { mean: 'Well done at work', meanFr: 'Bon travail', lit: 'greetings on the work', litFr: 'salut pour le travail' },
  'ẹ kú ilé':           { mean: 'Greetings to all at home', meanFr: 'Salut à tous à la maison' },
  'ẹ kú àtijọ́':        { mean: 'Long time no see', meanFr: 'Ça fait longtemps' },
  'ẹ kú ìjókòó':        { mean: 'Greetings as you sit', meanFr: 'Salut, vous qui êtes assis' },
  'ẹ kú oríire':        { mean: 'Congratulations', meanFr: 'Félicitations', lit: 'greetings on good fortune', litFr: 'salut pour la chance' },
  'ẹ kú ọdún':          { mean: 'Happy festival', meanFr: 'Bonne fête' },
  'bẹ́ẹ̀ ni':           { mean: 'Yes', meanFr: 'Oui', lit: 'it is so', litFr: "c'est ainsi" },
  'mo gbọ́':            { mean: 'I understand', meanFr: 'Je comprends', lit: 'I hear', litFr: "j'entends" },
  'n kò gbọ́':          { mean: 'I do not understand', meanFr: 'Je ne comprends pas', lit: 'I do not hear', litFr: "je n'entends pas" },
  'ilé wà dáadáa':      { mean: 'The family is fine', meanFr: 'La famille va bien', lit: 'house is well', litFr: 'la maison va bien' },
  'wọ́n wà dáadáa':     { mean: 'They are fine', meanFr: 'Ils vont bien' },
  'ẹ kí màmá':          { mean: 'Greet your mother for me', meanFr: 'Salue ta mère pour moi' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface YorubaAlso { main: string; also: string[]; note: string; noteFr: string }
export const YORUBA_ALSO: Record<string, YorubaAlso> = {
  'ilé':  { main: 'house', also: ['home', 'family', 'home, house'], note: 'ilé = house, home and the family in it', noteFr: 'ilé = maison et la famille' },
  'orí':  { main: 'head', also: ['on top of', 'on'], note: 'orí = head; sí orí = on top of', noteFr: 'orí = tête ; sí orí = sur' },
  'ọdún': { main: 'year', also: ['festival'], note: 'ọdún = year and festival', noteFr: 'ọdún = année et fête' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const yorubaKey = strip;

export function yorubaPhrase(text: string): YorubaPhrase | undefined {
  return YORUBA_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Yoruba phrase; null when a word isn't in the list. "ẹ n lẹ́" is kept as one card. */
export function yorubaBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).replace(/\bẹ n lẹ́\b/g, 'ẹ n lẹ́').split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (let i = 0; i < words.length; i++) {
    const three = words.slice(i, i + 3).join(' ');
    const w = YORUBA_WORDS[three] && three.split(' ').length === 3 ? three : words[i];
    const e = YORUBA_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
    if (w !== words[i]) i += 2;
  }
  return out;
}

/** English -> the Yoruba phrase that says it. */
export function yorubaFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [yo, p] of Object.entries(YORUBA_PHRASES)) if (bare(p.mean) === t) return yo;
  for (const [yo, w] of Object.entries(YORUBA_WORDS)) if (w.mean.split(/,| \(/).some(m => bare(m) === t)) return yo;
  return undefined;
}
