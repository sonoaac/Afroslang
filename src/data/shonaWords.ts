// ── Shona word list for the talking guide (12/14, the Igbo blueprint: igboWords.ts) ────────────────────────────────
// Every word the new Shona course uses (art/lessons/shona_*.py), with its meaning and an English-style "say it" guide.
// Standard Shona (Zimbabwe) in the official spelling: plain letters, no tone marks; sv / zv are whistled, bh dh vh breathy,
// mb nd ng nz single sounds. Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/SHONA_RESEARCH.md. NEEDS native review.
export interface ShonaWord { mean: string; meanFr: string; say: string }
export const SHONA_WORDS: Record<string, ShonaWord> = {
  // ── Stage 1 Mumusha (12/14). NEEDS native review. ──
  'mhoro':      { mean: 'hello (to a friend)', meanFr: 'bonjour (à un ami)', say: 'MHO-ro' },
  'mhoroi':     { mean: 'hello (polite, or to many)', meanFr: 'bonjour (poli, ou à plusieurs)', say: 'mho-RO-ee' },
  'wakadii':    { mean: 'how are you (to a friend)', meanFr: 'comment ça va (à un ami)', say: 'wa-ka-DEE-ee' },
  'wakadiiwo':  { mean: 'and how are you', meanFr: 'et toi, comment vas-tu', say: 'wa-ka-dee-EE-wo' },
  'makadii':    { mean: 'how are you (polite)', meanFr: 'comment allez-vous', say: 'ma-ka-DEE-ee' },
  'makadiiwo':  { mean: 'and how are you (polite)', meanFr: 'et vous, comment allez-vous', say: 'ma-ka-dee-EE-wo' },
  'ndiripo':    { mean: 'I am fine, I am here', meanFr: 'je vais bien, je suis là', say: 'ndee-REE-po' },
  'tiripo':     { mean: 'we are fine', meanFr: 'nous allons bien', say: 'tee-REE-po' },
  'zita':       { mean: 'name', meanFr: 'nom', say: 'ZEE-ta' },
  'rako':       { mean: 'your', meanFr: 'ton', say: 'RA-ko' },
  'rangu':      { mean: 'my', meanFr: 'mon', say: 'RAN-goo' },
  'ndiani':     { mean: 'is who, who is it', meanFr: "c'est qui", say: 'ndee-A-nee' },
  'ndi':        { mean: 'is, it is (joined to a name)', meanFr: "c'est (collé au nom)", say: 'ndee' },
  'tatenda':    { mean: 'thank you', meanFr: 'merci', say: 'ta-TEN-da' },
  'chaizvo':    { mean: 'very, really', meanFr: 'très, vraiment', say: 'cha-EE-zvo' },
  'tora':       { mean: 'take', meanFr: 'prends', say: 'TO-ra' },
  'rufaro':     { mean: 'joy (a name)', meanFr: 'la joie (un prénom)', say: 'roo-FA-ro' },
  'musuwo':     { mean: 'door', meanFr: 'porte', say: 'moo-SOO-wo' },
  'rambi':      { mean: 'lamp', meanFr: 'lampe', say: 'RAM-bee' },
  'imba':       { mean: 'house, room', meanFr: 'maison, chambre', say: 'EEM-ba' },
  'vhura':      { mean: 'open', meanFr: 'ouvre', say: 'VHOO-ra' },
  'vhara':      { mean: 'close', meanFr: 'ferme', say: 'VHA-ra' },
  'batidza':    { mean: 'light, switch on', meanFr: 'allume', say: 'ba-TEE-dza' },
  'dzima':      { mean: 'put out, switch off', meanFr: 'éteins', say: 'DZEE-ma' },
  'ndapota':    { mean: 'please', meanFr: "s'il te plaît", say: 'nda-PO-ta' },
  'hazvina':    { mean: 'it has no, it is not', meanFr: "ce n'a pas", say: 'ha-ZVEE-na' },
  'basa':       { mean: 'work, matter', meanFr: 'travail, affaire', say: 'BA-sa' },
  'zvakanaka':  { mean: 'good, well', meanFr: 'bien', say: 'zva-ka-NA-ka' },
  'mvura':      { mean: 'water', meanFr: 'eau', say: 'MVOO-ra' },
  'nzara':      { mean: 'hunger', meanFr: 'faim', say: 'n-ZA-ra' },
  'simuka':     { mean: 'stand up', meanFr: 'lève-toi', say: 'see-MOO-ka' },
  'ndinonzwisisa': { mean: 'I understand', meanFr: 'je comprends', say: 'ndee-no-nzwee-SEE-sa' },
  'handinzwisisi': { mean: 'I do not understand', meanFr: 'je ne comprends pas', say: 'han-dee-nzwee-SEE-see' },
  'dzokorora':  { mean: 'say it again, repeat', meanFr: 'répète', say: 'dzo-ko-RO-ra' },
  'zvishoma':   { mean: 'slowly, a little', meanFr: 'doucement, un peu', say: 'zvee-SHO-ma' },
  'musika':     { mean: 'market', meanFr: 'marché', say: 'moo-SEE-ka' },
  'chikoro':    { mean: 'school', meanFr: 'école', say: 'chee-KO-ro' },
  'kurudyi':    { mean: 'to the right', meanFr: 'à droite', say: 'koo-ROO-dyee' },
  'kuruboshwe': { mean: 'to the left', meanFr: 'à gauche', say: 'koo-roo-BO-shweh' },
  'enda':       { mean: 'go', meanFr: 'va', say: 'EN-da' },
  'wakananga':  { mean: 'straight on', meanFr: 'tout droit', say: 'wa-ka-NAN-ga' },
  'chigaro':    { mean: 'chair', meanFr: 'chaise', say: 'chee-GA-ro' },
  'bhokisi':    { mean: 'box, chest', meanFr: 'coffre', say: 'BHO-kee-see' },
  'uri':        { mean: 'it is, you are', meanFr: 'il est, tu es', say: 'OO-ree' },
  'kupi':       { mean: 'where', meanFr: 'où', say: 'KOO-pee' },
  'dzoka':      { mean: 'go back, come back', meanFr: 'reviens', say: 'DZO-ka' },
  'isa':        { mean: 'put', meanFr: 'mets', say: 'EE-sa' },
  'bhora':      { mean: 'ball', meanFr: 'ballon', say: 'BHO-ra' },
  'pachigaro':  { mean: 'on the chair', meanFr: 'sur la chaise', say: 'pa-chee-GA-ro' },
  'pasi':       { mean: 'down, under, the ground', meanFr: 'en bas, sous, le sol', say: 'PA-see' },
  'pechigaro':  { mean: 'of the chair', meanFr: 'de la chaise', say: 'peh-chee-GA-ro' },
  'mubhokisi':  { mean: 'in the box', meanFr: 'dans le coffre', say: 'moo-BHO-kee-see' },
  'parutivi':   { mean: 'beside', meanFr: 'à côté', say: 'pa-roo-TEE-vee' },
  'mangwanani': { mean: 'morning, good morning', meanFr: 'le matin, bonjour', say: 'man-gwa-NA-nee' },
  'wamuka':     { mean: 'you woke up', meanFr: "tu t'es réveillé", say: 'wa-MOO-ka' },
  'ndamuka':    { mean: 'I woke up', meanFr: 'je me suis réveillé', say: 'nda-MOO-ka' },
  'sei':        { mean: 'how', meanFr: 'comment', say: 'SEH-ee' },
  'masikati':   { mean: 'afternoon, good afternoon', meanFr: "l'après-midi, bon après-midi", say: 'ma-see-KA-tee' },
  'ndine':      { mean: 'I have', meanFr: "j'ai", say: 'NDEE-neh' },
  'urombo':     { mean: 'sorrow, regret', meanFr: 'regret, tristesse', say: 'oo-ROM-bo' },
  'ndipe':      { mean: 'give me', meanFr: 'donne-moi', say: 'NDEE-peh' },
  'manheru':    { mean: 'evening, good evening', meanFr: 'le soir, bonsoir', say: 'man-HEH-roo' },
  'mwana':      { mean: 'child', meanFr: 'enfant', say: 'MWA-na' },
  'wangu':      { mean: 'my', meanFr: 'mon', say: 'WAN-goo' },
  'murare':     { mean: 'sleep (well)', meanFr: 'dormez (bien)', say: 'moo-RA-reh' },
  'newewo':     { mean: 'you too', meanFr: 'toi aussi', say: 'neh-WEH-wo' },
  'nemiwo':     { mean: 'you too (polite)', meanFr: 'vous aussi', say: 'neh-MEE-wo' },
  'tichaonana': { mean: 'we will see each other', meanFr: 'nous nous verrons', say: 'tee-cha-o-NA-na' },
  'mangwana':   { mean: 'tomorrow', meanFr: 'demain', say: 'man-GWA-na' },
  'hongu':      { mean: 'yes', meanFr: 'oui', say: 'HON-goo' },
  'kwete':      { mean: 'no', meanFr: 'non', say: 'KWEH-teh' },
  'waita':      { mean: 'you have done', meanFr: 'tu as fait', say: 'wa-EE-ta' },
  'sekuru':     { mean: 'grandfather', meanFr: 'grand-père', say: 'seh-KOO-roo' },
  'zuva':       { mean: 'sun, day', meanFr: 'soleil, jour', say: 'ZOO-va' },
  'rabuda':     { mean: 'has come out', meanFr: 'est sorti', say: 'ra-BOO-da' },
  'handina':    { mean: 'I did not', meanFr: "je n'ai pas", say: 'han-DEE-na' },
  'kumuka':     { mean: 'to wake up', meanFr: 'se réveiller', say: 'koo-MOO-ka' },
  'gara':       { mean: 'sit, stay', meanFr: 'assieds-toi', say: 'GA-ra' },
  'nhasi':      { mean: 'today', meanFr: "aujourd'hui", say: 'NHA-see' },
  'maswera':    { mean: 'you spent the day', meanFr: 'vous avez passé la journée', say: 'ma-SWEH-ra' },
  'kuri':       { mean: 'it is', meanFr: 'il fait', say: 'KOO-ree' },
  'kupisa':     { mean: 'hot, to be hot', meanFr: 'chaud, avoir chaud', say: 'koo-PEE-sa' },
  'huya':       { mean: 'come', meanFr: 'viens', say: 'HOO-ya' },
  'pano':       { mean: 'here', meanFr: 'ici', say: 'PA-no' },
  'nemvura':    { mean: 'with water', meanFr: "avec de l'eau", say: 'neh-MVOO-ra' },
  'zorora':     { mean: 'rest', meanFr: 'repose-toi', say: 'zo-RO-ra' },
  'zororai':    { mean: 'rest (polite)', meanFr: 'reposez-vous', say: 'zo-ro-RA-ee' },
  'usiku':      { mean: 'night', meanFr: 'la nuit', say: 'oo-SEE-koo' },
  'kwasviba':   { mean: 'it is dark', meanFr: 'il fait sombre', say: 'kwa-SVEE-ba' },
  'ndaneta':    { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'nda-NEH-ta' },
  'nezuro':     { mean: 'yesterday', meanFr: 'hier', say: 'neh-ZOO-ro' },
  'ndakaenda':  { mean: 'I went', meanFr: 'je suis allé', say: 'nda-ka-EN-da' },
  'kumusika':   { mean: 'to the market', meanFr: 'au marché', say: 'koo-moo-SEE-ka' },
  'ngatiende':  { mean: 'let us go', meanFr: 'allons-y', say: 'nga-tee-EN-deh' },
  'tswanda':    { mean: 'basket', meanFr: 'panier', say: 'TSWAN-da' },
  'takura':     { mean: 'carry', meanFr: 'porte', say: 'ta-KOO-ra' },
  'unoziva':    { mean: 'you know', meanFr: 'tu sais', say: 'oo-no-ZEE-va' },
  'kukwazisa':  { mean: 'to greet', meanFr: 'saluer', say: 'koo-kwa-ZEE-sa' },
  'shamwari':   { mean: 'friend', meanFr: 'ami', say: 'sham-WA-ree' },
  'wanyangarika': { mean: 'you disappeared, long time no see', meanFr: 'tu as disparu, ça fait longtemps', say: 'wa-nya-nga-REE-ka' },
  'baba':       { mean: 'father, sir', meanFr: 'père, monsieur', say: 'BA-ba' },
  'amai':       { mean: 'mother, madam', meanFr: 'mère, madame', say: 'a-MA-ee' },
  'ambuya':     { mean: 'grandmother', meanFr: 'grand-mère', say: 'am-BOO-ya' },
  'mukoma':     { mean: 'older brother, older sister', meanFr: 'grand frère, grande sœur', say: 'moo-KO-ma' },
  'kuombera':   { mean: 'clapping to greet', meanFr: 'taper des mains pour saluer', say: 'koo-om-BEH-ra' },
  'mese':       { mean: 'all of you', meanFr: 'vous tous', say: 'MEH-seh' },
  'ndoenda':    { mean: 'I am going', meanFr: "je m'en vais", say: 'ndo-EN-da' },
  'fambai':     { mean: 'go, walk (polite)', meanFr: 'allez, marchez', say: 'fam-BA-ee' },
  'chisarai':   { mean: 'stay (polite)', meanFr: 'restez', say: 'chee-sa-RA-ee' },
  'mauya':      { mean: 'welcome, you have come', meanFr: 'bienvenue', say: 'ma-OO-ya' },
  'ndadzoka':   { mean: 'I am back', meanFr: 'je suis revenu', say: 'nda-DZO-ka' },
  'mhuri':      { mean: 'family', meanFr: 'famille', say: 'MHOO-ree' },
  'yako':       { mean: 'your', meanFr: 'ta', say: 'YA-ko' },
  'yakadii':    { mean: 'how is it', meanFr: 'comment va-t-elle', say: 'ya-ka-DEE-ee' },
  'vako':       { mean: 'your (for a person)', meanFr: 'ton, ta', say: 'VA-ko' },
  'ndikwazisirewo': { mean: 'greet for me', meanFr: 'salue de ma part', say: 'ndee-kwa-zee-see-REH-wo' },
  'pepi':       { mean: 'so sorry (sympathy)', meanFr: 'désolé (compassion)', say: 'PEH-pee' },
  'maiwe':      { mean: 'ouch, oh dear', meanFr: 'aïe, oh là là', say: 'ma-EE-weh' },
  'akanaka':    { mean: 'good, nice', meanFr: 'bon, beau', say: 'a-ka-NA-ka' },
  'tinashe':    { mean: 'God is with us (a name)', meanFr: 'Dieu est avec nous (un prénom)', say: 'tee-NA-sheh' },
  'shumba':     { mean: 'lion (a totem)', meanFr: 'lion (un totem)', say: 'SHOOM-ba' },
}


export interface ShonaPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const SHONA_PHRASES: Record<string, ShonaPhrase> = {
  // Stage 1 Mumusha (12/14), NEEDS native review
  'Wakadii?':          { mean: 'How are you?', meanFr: 'Comment ça va ?' },
  'Makadii?':          { mean: 'How are you? (polite)', meanFr: 'Comment allez-vous ?' },
  'Zita rako ndiani?': { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'your name is who', litFr: "ton nom c'est qui" },
  'Tatenda chaizvo':   { mean: 'Thank you very much', meanFr: 'Merci beaucoup' },
  'Hazvina basa':      { mean: 'No problem', meanFr: 'Pas de problème', lit: 'it has no matter', litFr: "ça n'a pas d'importance" },
  'Ndine urombo':      { mean: 'I am sorry', meanFr: 'Je suis désolé', lit: 'I have sorrow', litFr: "j'ai du regret" },
  'Murare zvakanaka':  { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'sleep well', litFr: 'dormez bien' },
  'Wamuka sei?':       { mean: 'How did you wake up?', meanFr: "Comment t'es-tu réveillé ?" },
  'Maswera sei?':      { mean: 'How was your day?', meanFr: "Comment s'est passée ta journée ?" },
  'Musika uri kupi?':  { mean: 'Where is the market?', meanFr: 'Où est le marché ?' },
  'Fambai zvakanaka':  { mean: 'Go well', meanFr: 'Allez bien' },
  'Chisarai zvakanaka': { mean: 'Stay well', meanFr: 'Restez bien' },
  'Mhuri yako yakadii?': { mean: 'How is your family?', meanFr: 'Comment va ta famille ?' },
  'Tichaonana mangwana': { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'we will see each other tomorrow', litFr: 'nous nous verrons demain' },
  'Gara pasi':         { mean: 'Sit down', meanFr: 'Assieds-toi' },
  'Uri mwana akanaka': { mean: 'You are a good child', meanFr: 'Tu es un bon enfant' },
  'Waita zvakanaka':   { mean: 'You did well', meanFr: 'Tu as bien fait' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface ShonaAlso { main: string; also: string[]; note: string; noteFr: string }
export const SHONA_ALSO: Record<string, ShonaAlso> = {
  'mangwana':{ main: 'tomorrow', also: ['the next day'], note: 'mangwana = tomorrow; mangwanani = morning', noteFr: 'mangwana = demain ; mangwanani = le matin' },
  'baba':    { main: 'father', also: ['sir', 'older man', 'dad'], note: 'baba = father; also how you greet an older man', noteFr: 'baba = père ; aussi pour un homme âgé' },
  'amai':    { main: 'mother', also: ['madam', 'older woman', 'mum'], note: 'amai = mother; also how you greet an older woman', noteFr: 'amai = mère ; aussi pour une femme âgée' },
  'sekuru':  { main: 'grandfather', also: ['uncle', 'elder', 'grandpa'], note: 'sekuru = grandfather, also the mother\'s brother, and an old man', noteFr: 'sekuru = grand-père, aussi l\'oncle maternel' },
  'imba':    { main: 'house', also: ['room', 'home', 'sing'], note: 'imba = house, room; also "sing!"', noteFr: 'imba = maison, chambre ; aussi « chante ! »' },
  'ruoko':   { main: 'hand', also: ['arm'], note: 'ruoko = hand and arm', noteFr: 'ruoko = main et bras' },
  'gumbo':   { main: 'leg', also: ['foot'], note: 'gumbo = leg and foot', noteFr: 'gumbo = jambe et pied' },
  'shamwari':{ main: 'friend', also: ['mate', 'buddy'], note: 'shamwari = friend', noteFr: 'shamwari = ami' },
  'tatenda': { main: 'thank you', also: ['thanks', 'we thank'], note: 'tatenda = we thank; also a name', noteFr: 'tatenda = nous remercions ; aussi un prénom' },
  'moto':    { main: 'fire', also: ['heat', 'hot'], note: 'moto = fire, heat', noteFr: 'moto = feu, chaleur' },
  'mhoro':   { main: 'hello', also: ['hi', 'greetings'], note: 'mhoro = hello; mhoroi = hello (polite or to many)', noteFr: 'mhoro = bonjour' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const shonaKey = strip;

export function shonaPhrase(text: string): ShonaPhrase | undefined {
  return SHONA_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Shona phrase; null when a word isn't in the list. */
export function shonaBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = SHONA_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Shona phrase that says it. */
export function shonaFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(SHONA_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(SHONA_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
