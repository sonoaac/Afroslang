// ── Zulu word list for the talking guide (12/13, the Igbo blueprint: igboWords.ts / swahiliWords.ts) ──────────────
// Every word the new Zulu course uses (art/lessons/zulu_*.py), with its meaning and an English-style "say it" guide.
// Standard isiZulu: five pure vowels, tones not written, stress on the second-last syllable (CAPS in the say-it guides);
// clicks c (dental "tsk"), q (a pop from the roof of the mouth), x (a side click) are spelled out in the guides.
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/ZULU_RESEARCH.md. Dictionaries: notes/dictionaries.md (Doke & Vilakazi, isiZulu.net, Wiktionary).
// NEEDS native review.
export interface ZuluWord { mean: string; meanFr: string; say: string }
export const ZULU_WORDS: Record<string, ZuluWord> = {
  // ── Stage 1 Esigcawini (12/13). NEEDS native review. ──
  // ── Stage 1 Esigcawini (12/13). NEEDS native review. ──
  'sawubona':   { mean: 'hello (to one)', meanFr: 'bonjour (à une personne)', say: 'sa-woo-BO-na' },
  'sanibonani': { mean: 'hello (to many, or to an elder)', meanFr: 'bonjour (à plusieurs, ou à un ancien)', say: 'sa-nee-bo-NA-nee' },
  'yebo':       { mean: 'yes', meanFr: 'oui', say: 'YEH-bo' },
  'cha':        { mean: 'no', meanFr: 'non', say: 'cha' },
  'unjani':     { mean: 'how are you (to one)', meanFr: 'comment vas-tu', say: 'oon-JA-nee' },
  'ninjani':    { mean: 'how are you all', meanFr: 'comment allez-vous', say: 'neen-JA-nee' },
  'ngiyaphila': { mean: 'I am well', meanFr: 'je vais bien', say: 'ngee-ya-PEE-la' },
  'siyaphila':  { mean: 'we are well', meanFr: 'nous allons bien', say: 'see-ya-PEE-la' },
  'igama':      { mean: 'name', meanFr: 'nom', say: 'ee-GA-ma' },
  'lami':       { mean: 'my', meanFr: 'mon, ma', say: 'LA-mee' },
  'lakho':      { mean: 'your', meanFr: 'ton, ta', say: 'LA-ko' },
  'ngubani':    { mean: 'who is it', meanFr: 'qui est-ce', say: 'ngoo-BA-nee' },
  'ngunomsa':   { mean: 'it is Nomsa', meanFr: "c'est Nomsa", say: 'ngoo-NOM-sa' },
  'ngiyabonga': { mean: 'thank you', meanFr: 'merci', say: 'ngee-ya-BO-nga' },
  'siyabonga':  { mean: 'we thank you', meanFr: 'nous vous remercions', say: 'see-ya-BO-nga' },
  'kakhulu':    { mean: 'very, very much', meanFr: 'très, beaucoup', say: 'ka-KOO-loo' },
  'kuhle':      { mean: 'it is good, nice', meanFr: "c'est bien, beau", say: 'KOO-hleh' },
  'kahle':      { mean: 'well', meanFr: 'bien', say: 'KA-hleh' },
  'nanti':      { mean: 'here it is', meanFr: 'le voici', say: 'NAN-tee' },
  'kulungile':  { mean: 'it is fine, OK', meanFr: "c'est bon, d'accord", say: 'koo-loo-NGEE-leh' },
  'umnyango':   { mean: 'door', meanFr: 'porte', say: 'oom-NYA-ngo' },
  'isibani':    { mean: 'lamp, light', meanFr: 'lampe', say: 'ee-see-BA-nee' },
  'ikamelo':    { mean: 'room', meanFr: 'chambre', say: 'ee-ka-MEH-lo' },
  'vula':       { mean: 'open', meanFr: 'ouvrir', say: 'VOO-la' },
  'vala':       { mean: 'close', meanFr: 'fermer', say: 'VA-la' },
  'uvule':      { mean: '(that you) open', meanFr: '(que tu) ouvres', say: 'oo-VOO-leh' },
  'uvale':      { mean: '(that you) close', meanFr: '(que tu) fermes', say: 'oo-VA-leh' },
  'khanyisa':   { mean: 'switch on, light', meanFr: 'allumer', say: 'ka-NYEE-sa' },
  'cisha':      { mean: 'put out', meanFr: 'éteindre', say: '(click c)EE-sha' },
  'ngicela':    { mean: 'please, I ask for', meanFr: "s'il te plaît, je demande", say: 'ngee-(click c)EH-la' },
  'iqanda':     { mean: 'egg', meanFr: 'œuf', say: 'ee-(click q)A-nda' },
  'ixoxo':      { mean: 'frog', meanFr: 'grenouille', say: 'ee-(click x)O-(click x)o' },
  'hlala':      { mean: 'sit, stay', meanFr: "s'asseoir, rester", say: 'HLA-la' },
  'dla':        { mean: 'eat', meanFr: 'manger', say: 'dla' },
  'ngiyezwa':   { mean: 'I understand', meanFr: 'je comprends', say: 'ngee-YEH-zwa' },
  'angizwa':    { mean: 'I do not understand', meanFr: 'je ne comprends pas', say: 'a-NGEE-zwa' },
  'uphinde':    { mean: '(that you) repeat', meanFr: '(que tu) répètes', say: 'oo-PEEN-deh' },
  'phinda':     { mean: 'repeat', meanFr: 'répéter', say: 'PEEN-da' },
  'kancane':    { mean: 'slowly, a little', meanFr: 'doucement, un peu', say: 'ka-(click c)A-neh' },
  'imakethe':   { mean: 'market', meanFr: 'marché', say: 'ee-ma-KEH-teh' },
  'emakethe':   { mean: 'at, to the market', meanFr: 'au marché', say: 'eh-ma-KEH-teh' },
  'ikuphi':     { mean: 'where is it', meanFr: 'où est-il', say: 'ee-KOO-pee' },
  'kuphi':      { mean: 'where', meanFr: 'où', say: 'KOO-pee' },
  'ekhaya':     { mean: 'at home', meanFr: 'à la maison', say: 'eh-KA-ya' },
  'ikhaya':     { mean: 'home', meanFr: 'maison', say: 'ee-KA-ya' },
  'isikole':    { mean: 'school', meanFr: 'école', say: 'ee-see-KO-leh' },
  'kwesokudla': { mean: 'right', meanFr: 'droite', say: 'kweh-so-KOO-dla' },
  'kwesobunxele': { mean: 'left', meanFr: 'gauche', say: 'kweh-so-boon-(click x)EH-leh' },
  'qonda':      { mean: 'go straight', meanFr: 'va tout droit', say: '(click q)O-nda' },
  'phambili':   { mean: 'ahead', meanFr: 'devant', say: 'pam-BEE-lee' },
  'jikela':     { mean: 'turn to', meanFr: 'tourne vers', say: 'jee-KEH-la' },
  'buyela':     { mean: 'go back to', meanFr: 'retourne à', say: 'boo-YEH-la' },
  'emuva':      { mean: 'back, behind', meanFr: 'en arrière', say: 'eh-MOO-va' },
  'isitulo':    { mean: 'chair', meanFr: 'chaise', say: 'ee-see-TOO-lo' },
  'kwesitulo':  { mean: 'of the chair', meanFr: 'de la chaise', say: 'kweh-see-TOO-lo' },
  'ibhokisi':   { mean: 'box, chest', meanFr: 'coffre', say: 'ee-bo-KEE-see' },
  'ebhokisini': { mean: 'in the box', meanFr: 'dans le coffre', say: 'eh-bo-kee-SEE-nee' },
  'beka':       { mean: 'put', meanFr: 'mettre', say: 'BEH-ka' },
  'ibhola':     { mean: 'ball', meanFr: 'ballon', say: 'ee-BO-la' },
  'phezu':      { mean: 'on top', meanFr: 'sur', say: 'PEH-zoo' },
  'ngaphansi':  { mean: 'under', meanFr: 'sous', say: 'nga-PAN-see' },
  'eduze':      { mean: 'near, next to', meanFr: 'près de', say: 'eh-DOO-zeh' },
  'ulale':      { mean: 'did you sleep', meanFr: 'as-tu dormi', say: 'oo-LA-leh' },
  'ngilale':    { mean: 'I slept', meanFr: "j'ai dormi", say: 'ngee-LA-leh' },
  'angilalanga': { mean: 'I did not sleep', meanFr: "je n'ai pas dormi", say: 'a-ngee-la-LA-nga' },
  'lala':       { mean: 'sleep', meanFr: 'dormir', say: 'LA-la' },
  'ube':        { mean: 'may you have', meanFr: 'que tu aies', say: 'OO-beh' },
  'nosuku':     { mean: 'with a day', meanFr: 'avec une journée', say: 'no-SOO-koo' },
  'oluhle':     { mean: 'good, nice', meanFr: 'bon, belle', say: 'o-LOO-hleh' },
  'uxolo':      { mean: 'sorry, excuse me; peace', meanFr: 'pardon, excuse-moi ; paix', say: 'oo-(click x)O-lo' },
  'amanzi':     { mean: 'water', meanFr: 'eau', say: 'a-MA-nzee' },
  'mntanami':   { mean: 'my child', meanFr: 'mon enfant', say: 'mnta-NA-mee' },
  'mkhulu':     { mean: 'grandfather', meanFr: 'grand-père', say: 'MKOO-loo' },
  'gogo':       { mean: 'grandmother', meanFr: 'grand-mère', say: 'GO-go' },
  'baba':       { mean: 'father, sir', meanFr: 'père, monsieur', say: 'BA-ba' },
  'mama':       { mean: 'mother, madam', meanFr: 'mère, madame', say: 'MA-ma' },
  'sizobonana': { mean: 'we will see each other', meanFr: 'nous nous verrons', say: 'see-zo-bo-NA-na' },
  'sobonana':   { mean: 'see you', meanFr: 'à bientôt', say: 'so-bo-NA-na' },
  'kusasa':     { mean: 'tomorrow', meanFr: 'demain', say: 'koo-SA-sa' },
  'izolo':      { mean: 'yesterday', meanFr: 'hier', say: 'ee-ZO-lo' },
  'namhlanje':  { mean: 'today', meanFr: "aujourd'hui", say: 'nam-HLA-njeh' },
  'usuku':      { mean: 'day', meanFr: 'jour', say: 'oo-SOO-koo' },
  'lonke':      { mean: 'whole, all', meanFr: 'tout, entier', say: 'LO-nkeh' },
  'wenze':      { mean: 'you did', meanFr: 'tu as fait', say: 'WEH-nzeh' },
  'ekuseni':    { mean: 'in the morning', meanFr: 'le matin', say: 'eh-koo-SEH-nee' },
  'emini':      { mean: 'at midday, in the daytime', meanFr: 'à midi, en journée', say: 'eh-MEE-nee' },
  'ilanga':     { mean: 'sun', meanFr: 'soleil', say: 'ee-LA-nga' },
  'kuyashisa':  { mean: 'it is hot', meanFr: 'il fait chaud', say: 'koo-ya-SHEE-sa' },
  'woza':       { mean: 'come', meanFr: 'viens', say: 'WO-za' },
  'wozani':     { mean: 'come (to many)', meanFr: 'venez', say: 'wo-ZA-nee' },
  'lapha':      { mean: 'here', meanFr: 'ici', say: 'LA-pa' },
  'letha':      { mean: 'bring', meanFr: 'apporter', say: 'LEH-ta' },
  'ulethe':     { mean: '(that you) bring', meanFr: '(que tu) apportes', say: 'oo-LEH-teh' },
  'phumula':    { mean: 'rest', meanFr: 'se reposer', say: 'poo-MOO-la' },
  'sekusile':   { mean: 'it is already morning', meanFr: "c'est déjà le matin", say: 'seh-koo-SEE-leh' },
  'phansi':     { mean: 'down', meanFr: 'en bas', say: 'PAN-see' },
  'namuhla':    { mean: 'today', meanFr: "aujourd'hui", say: 'na-MOO-hla' },
  'kusihlwa':   { mean: 'evening, dusk', meanFr: 'le soir', say: 'koo-SEE-hlwa' },
  'ebusuku':    { mean: 'at night', meanFr: 'la nuit', say: 'eh-boo-SOO-koo' },
  'kumnyama':   { mean: 'it is dark', meanFr: 'il fait sombre', say: 'koom-NYA-ma' },
  'ngikhathele': { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'ngee-ka-TEH-leh' },
  'nawe':       { mean: 'you too, and you', meanFr: 'toi aussi, et toi', say: 'NA-weh' },
  'ngiye':      { mean: 'I went', meanFr: 'je suis allé', say: 'NGEE-yeh' },
  'uthwale':    { mean: '(that you) carry', meanFr: '(que tu) portes', say: 'oo-TWA-leh' },
  'thwala':     { mean: 'carry', meanFr: 'porter', say: 'TWA-la' },
  'ubhasikidi': { mean: 'basket', meanFr: 'panier', say: 'oo-ba-see-KEE-dee' },
  'wami':       { mean: 'my', meanFr: 'mon, ma', say: 'WA-mee' },
  'asihambe':   { mean: "let's go", meanFr: 'allons-y', say: 'a-see-HA-mbeh' },
  'sukuma':     { mean: 'stand up', meanFr: 'lève-toi', say: 'soo-KOO-ma' },
  'uyazazi':    { mean: 'you know them', meanFr: 'tu les connais', say: 'oo-ya-ZA-zee' },
  'izibingelelo': { mean: 'greetings', meanFr: 'salutations', say: 'ee-zee-bee-ngeh-LEH-lo' },
  'isitsha':    { mean: 'dish, plate', meanFr: 'plat, assiette', say: 'ee-SEE-tsha' },
  'kumkhulu':   { mean: 'to grandfather', meanFr: 'à grand-père', say: 'koom-KOO-loo' },
  'kumama':     { mean: 'to mother', meanFr: 'à maman', say: 'koo-MA-ma' },
  'yisa':       { mean: 'take to', meanFr: 'apporter à', say: 'YEE-sa' },
  'abangane':   { mean: 'friends', meanFr: 'amis', say: 'a-ba-NGA-neh' },
  'umngane':    { mean: 'friend', meanFr: 'ami', say: 'oom-NGA-neh' },
  'bantwana':   { mean: 'children', meanFr: 'enfants', say: 'ba-NTWA-na' },
  'bami':       { mean: 'my (people)', meanFr: 'mes', say: 'BA-mee' },
  'sala':       { mean: 'stay', meanFr: 'rester', say: 'SA-la' },
  'hamba':      { mean: 'go', meanFr: 'aller', say: 'HA-mba' },
  'salani':     { mean: 'stay (many)', meanFr: 'restez', say: 'sa-LA-nee' },
  'hambani':    { mean: 'go (many)', meanFr: 'allez', say: 'ha-MBA-nee' },
  'ngiyahamba': { mean: 'I am going', meanFr: "je m'en vais", say: 'ngee-ya-HA-mba' },
  'ngiyaxolisa': { mean: 'I apologise', meanFr: "je m'excuse", say: 'ngee-ya-(click x)o-LEE-sa' },
  'kunjani':    { mean: 'how is it', meanFr: 'comment ça va', say: 'koo-NJA-nee' },
  'abazali':    { mean: 'parents', meanFr: 'parents', say: 'a-ba-ZA-lee' },
  'ngezandla':  { mean: 'with the hands', meanFr: 'avec les mains', say: 'ngeh-ZA-ndla' },
  'zombili':    { mean: 'both', meanFr: 'les deux', say: 'zo-MBEE-lee' },
  'hlonipha':   { mean: 'respect', meanFr: 'respecter', say: 'hlo-NEE-pa' },
  'inhlonipho': { mean: 'respect', meanFr: 'respect', say: 'een-hlo-NEE-po' },
  'unenhlonipho': { mean: 'you are respectful', meanFr: 'tu es respectueux', say: 'oo-neh-nhlo-NEE-po' },
  'hhayi':      { mean: 'ouch; no', meanFr: 'aïe ; non', say: 'HA-yee' },
  'idolo':      { mean: 'knee', meanFr: 'genou', say: 'ee-DO-lo' },
  'ngena':      { mean: 'come in', meanFr: 'entre', say: 'NGEH-na' },
  'imisindo':   { mean: 'sounds', meanFr: 'sons', say: 'ee-mee-SEE-ndo' },
  'isivivinyo': { mean: 'test', meanFr: 'épreuve', say: 'ee-see-vee-VEE-nyo' },
  'ekamelweni': { mean: 'in the room', meanFr: 'dans la chambre', say: 'eh-ka-meh-LWEH-nee' },
  'likanomsa':  { mean: 'of Nomsa', meanFr: 'de Nomsa', say: 'lee-ka-NOM-sa' },
  'sikamkhulu': { mean: 'of grandfather', meanFr: 'de grand-père', say: 'see-kam-KOO-loo' },
  'sezibingelelo': { mean: 'of the greetings', meanFr: 'des salutations', say: 'seh-zee-bee-ngeh-LEH-lo' },
  'senhlonipho': { mean: 'of respect', meanFr: 'du respect', say: 'seh-nhlo-NEE-po' },
  'nobusuku':   { mean: 'and the night', meanFr: 'et la nuit', say: 'no-boo-SOO-koo' },
  'ngu':        { mean: 'it is', meanFr: "c'est", say: 'ngoo' },
}

export interface ZuluPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const ZULU_PHRASES: Record<string, ZuluPhrase> = {
  // Stage 1 Esigcawini (12/13), NEEDS native review
  'sawubona':          { mean: 'Hello', meanFr: 'Bonjour', lit: 'I see you', litFr: 'je te vois' },
  'yebo sawubona':     { mean: 'Yes, hello', meanFr: 'Oui, bonjour', lit: 'yes, I see you', litFr: 'oui, je te vois' },
  'ngubani igama lakho': { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'who is your name', litFr: 'qui est ton nom' },
  'igama lami ngu':    { mean: 'My name is', meanFr: "Je m'appelle", lit: 'my name is', litFr: 'mon nom est' },
  'ngicela uphinde':   { mean: 'Please say it again', meanFr: "Répète, s'il te plaît", lit: 'I ask that you repeat', litFr: 'je demande que tu répètes' },
  'ulale kahle':       { mean: 'Did you sleep well?', meanFr: 'Tu as bien dormi ?', lit: 'did you sleep well', litFr: 'as-tu bien dormi' },
  'yebo ngilale kahle': { mean: 'Yes, I slept well', meanFr: "Oui, j'ai bien dormi" },
  'ube nosuku oluhle': { mean: 'Have a good day', meanFr: 'Bonne journée', lit: 'may you have a good day', litFr: 'que tu aies une bonne journée' },
  'lala kahle':        { mean: 'Sleep well', meanFr: 'Dors bien', lit: 'sleep well', litFr: 'dors bien' },
  'sala kahle':        { mean: 'Goodbye (from the one leaving)', meanFr: 'Au revoir (dit par celui qui part)', lit: 'stay well', litFr: 'reste bien' },
  'hamba kahle':       { mean: 'Goodbye (to the one leaving)', meanFr: 'Au revoir (à celui qui part)', lit: 'go well', litFr: 'va bien' },
  'salani kahle':      { mean: 'Goodbye (leaving many)', meanFr: 'Au revoir (en quittant plusieurs)', lit: 'stay well, all', litFr: 'restez bien' },
  'hambani kahle':     { mean: 'Goodbye (to many leaving)', meanFr: 'Au revoir (à plusieurs qui partent)', lit: 'go well, all', litFr: 'allez bien' },
  'kuhle kakhulu':     { mean: 'Very good', meanFr: 'Très bien' },
  'woza lapha':        { mean: 'Come here', meanFr: 'Viens ici' },
  'letha amanzi':      { mean: 'Bring water', meanFr: "Apporte de l'eau" },
  'hlala phansi':      { mean: 'Sit down', meanFr: 'Assieds-toi', lit: 'sit down', litFr: 'assieds-toi en bas' },
  'qonda phambili':    { mean: 'Go straight on', meanFr: 'Va tout droit' },
  'kunjani ekhaya':    { mean: 'How is it at home?', meanFr: 'Comment ça va à la maison ?' },
  'ngezandla zombili': { mean: 'With both hands', meanFr: 'Avec les deux mains' },
  'imakethe ikuphi':   { mean: 'Where is the market?', meanFr: 'Où est le marché ?', lit: 'the market, where is it', litFr: 'le marché, où est-il' },
  'sizobonana kusasa': { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'we will see each other tomorrow', litFr: 'nous nous verrons demain' },
  'sobonana kusasa':   { mean: 'See you tomorrow', meanFr: 'À demain' },
  'wenze kahle':       { mean: 'You did well', meanFr: 'Tu as bien fait' },
  'uyazazi izibingelelo': { mean: 'You know the greetings!', meanFr: 'Tu connais les salutations !' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface ZuluAlso { main: string; also: string[]; note: string; noteFr: string }
export const ZULU_ALSO: Record<string, ZuluAlso> = {
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const zuluKey = strip;

export function zuluPhrase(text: string): ZuluPhrase | undefined {
  return ZULU_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Zulu phrase; null when a word isn't in the list. */
export function zuluBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = ZULU_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Zulu phrase that says it. */
export function zuluFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(ZULU_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(ZULU_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
