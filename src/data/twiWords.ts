// ── Twi (Asante) word list for the talking guide (12/14, the Igbo blueprint: igboWords.ts / zuluWords.ts) ──────────
// Every word the new Twi course uses (art/lessons/twi_*.py), with its meaning and an English-style "say it" guide.
// Asante Twi in the standard Akan spelling: seven vowels a e ɛ i o ɔ u (ɛ = "eh", ɔ = "aw" in the guides), tones not
// written (the high syllable in CAPS where clear); ky ≈ ch, gy ≈ j, hy ≈ sh, tw ≈ chw, dw ≈ jw.
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/TWI_RESEARCH.md. Dictionaries: notes/dictionaries.md (Christaller, Kotey, Wiktionary).
// NEEDS native review.
export interface TwiWord { mean: string; meanFr: string; say: string }
export const TWI_WORDS: Record<string, TwiWord> = {
  // ── Stage 1 Abɔnten (12/14). NEEDS native review. ──
  'maakye':     { mean: 'good morning', meanFr: 'bonjour (le matin)', say: 'maa-CHEH' },
  'maaha':      { mean: 'good afternoon', meanFr: 'bon après-midi', say: 'maa-HA' },
  'maadwo':     { mean: 'good evening', meanFr: 'bonsoir', say: 'maa-JWO' },
  'yaa':        { mean: 'reply to a greeting', meanFr: 'réponse à une salutation', say: 'yaa' },
  'nua':        { mean: 'brother, sister, age-mate', meanFr: 'frère, sœur, égal', say: 'NOO-a' },
  'agya':       { mean: 'father, older man', meanFr: 'père, homme âgé', say: 'a-JA' },
  'ɛna':        { mean: 'mother, older woman', meanFr: 'mère, femme âgée', say: 'eh-NA' },
  'nana':       { mean: 'grandparent, chief', meanFr: 'grand-parent, chef', say: 'NA-na' },
  'maame':      { mean: 'mother', meanFr: 'mère', say: 'MAA-meh' },
  'wo':         { mean: 'you, your', meanFr: 'tu, ton', say: 'wo' },
  'w':          { mean: 'your (short for wo)', meanFr: 'ton (forme courte)', say: 'w' },
  'ho':         { mean: 'body, self', meanFr: 'corps, soi', say: 'ho' },
  'te':         { mean: 'is like, hear', meanFr: 'est comme, entendre', say: 'teh' },
  'sɛn':        { mean: 'how, what', meanFr: 'comment, quoi', say: 'sehn' },
  'me':         { mean: 'I, my, me', meanFr: 'je, mon, moi', say: 'meh' },
  'yɛ':         { mean: 'be, is good, do', meanFr: 'être, est bon, faire', say: 'yeh' },
  'ɛyɛ':        { mean: 'it is good, fine', meanFr: "c'est bien", say: 'eh-YEH' },
  'papa':       { mean: 'good, very good', meanFr: 'bon, très bon', say: 'PA-pa' },
  'din':        { mean: 'name', meanFr: 'nom', say: 'deen' },
  'de':         { mean: 'is called', meanFr: "s'appelle", say: 'deh' },
  'medaase':    { mean: 'thank you', meanFr: 'merci', say: 'meh-DAA-seh' },
  'pii':        { mean: 'a lot, very much', meanFr: 'beaucoup', say: 'pee' },
  'mepa':       { mean: 'I beg', meanFr: 'je prie', say: 'meh-PA' },
  'kyɛw':       { mean: 'beg (please)', meanFr: "prier (s'il te plaît)", say: 'chehw' },
  'akwaaba':    { mean: 'welcome', meanFr: 'bienvenue', say: 'a-KWAA-ba' },
  'aane':       { mean: 'yes', meanFr: 'oui', say: 'AA-neh' },
  'daabi':      { mean: 'no', meanFr: 'non', say: 'DAA-bee' },
  'kafra':      { mean: 'sorry, excuse me', meanFr: 'pardon', say: 'KA-fra' },
  'due':        { mean: 'sorry (sympathy)', meanFr: 'désolé (compassion)', say: 'DOO-eh' },
  'na':         { mean: 'and, then', meanFr: 'et, puis', say: 'na' },
  'nso':        { mean: 'also, too', meanFr: 'aussi', say: 'n-SO' },
  'ɛ':          { mean: 'and you? (question end)', meanFr: 'et toi ? (fin de question)', say: 'eh' },
  'ɔ':          { mean: 'he, she', meanFr: 'il, elle', say: 'aw' },
  'gye':        { mean: 'take, receive', meanFr: 'prendre, recevoir', say: 'jeh' },
  'ɛnnyɛ':      { mean: 'it is not', meanFr: "ce n'est pas", say: 'eh-N-YEH' },
  'hwee':       { mean: 'nothing', meanFr: 'rien', say: 'hweh' },
  'ɔpon':       { mean: 'door', meanFr: 'porte', say: 'aw-PON' },
  'kanea':      { mean: 'lamp, light', meanFr: 'lampe', say: 'ka-NEH-a' },
  'dan':        { mean: 'room, house', meanFr: 'chambre, maison', say: 'dan' },
  'bue':        { mean: 'open', meanFr: 'ouvrir', say: 'BOO-eh' },
  'to':         { mean: 'put, close (with mu)', meanFr: 'mettre, fermer (avec mu)', say: 'to' },
  'no':         { mean: 'the', meanFr: 'le, la', say: 'no' },
  'mu':         { mean: 'in, inside', meanFr: 'dans', say: 'moo' },
  'sɔ':         { mean: 'light (a fire, a lamp)', meanFr: 'allumer', say: 'saw' },
  'dum':        { mean: 'put out', meanFr: 'éteindre', say: 'doom' },
  'kɔ':         { mean: 'go', meanFr: 'aller', say: 'kaw' },
  'nsuo':       { mean: 'water', meanFr: 'eau', say: 'n-SOO-o' },
  'gyae':       { mean: 'stop', meanFr: 'arrête', say: 'JAY' },
  'mete':       { mean: 'I hear', meanFr: "j'entends", say: 'meh-TEH' },
  'mente':      { mean: 'I do not hear', meanFr: "je n'entends pas", say: 'mehn-TEH' },
  'aseɛ':       { mean: 'the meaning, the bottom of it', meanFr: 'le sens', say: 'a-SEH' },
  'ase':        { mean: 'under, down', meanFr: 'sous, en bas', say: 'A-seh' },
  'ka':         { mean: 'say', meanFr: 'dire', say: 'ka' },
  'bio':        { mean: 'again', meanFr: 'encore', say: 'BEE-o' },
  'brɛoo':      { mean: 'slowly', meanFr: 'doucement', say: 'breh-OO' },
  'dwam':       { mean: 'at the market', meanFr: 'au marché', say: 'jwam' },
  'fie':        { mean: 'home', meanFr: 'maison', say: 'FEE-eh' },
  'sukuu':      { mean: 'school', meanFr: 'école', say: 'soo-KOO' },
  'nifa':       { mean: 'right', meanFr: 'droite', say: 'NEE-fa' },
  'benkum':     { mean: 'left', meanFr: 'gauche', say: 'behn-KOOM' },
  'tee':        { mean: 'straight', meanFr: 'tout droit', say: 'teh' },
  'akonnwa':    { mean: 'chair, stool', meanFr: 'chaise, tabouret', say: 'a-KON-nwa' },
  'adaka':      { mean: 'box, chest', meanFr: 'coffre', say: 'a-DA-ka' },
  'wɔ':         { mean: 'is at, is in', meanFr: 'est (quelque part)', say: 'waw' },
  'he':         { mean: 'where', meanFr: 'où', say: 'heh' },
  'fa':         { mean: 'take', meanFr: 'prendre', say: 'fa' },
  'san':        { mean: 'return, turn back', meanFr: 'revenir', say: 'san' },
  'akyi':       { mean: 'back, behind', meanFr: 'derrière', say: 'a-CHEE' },
  'bɔɔl':       { mean: 'ball', meanFr: 'ballon', say: 'bawl' },
  'so':         { mean: 'on, on top', meanFr: 'sur', say: 'so' },
  'nkyɛn':      { mean: 'beside', meanFr: 'à côté de', say: 'n-CHEHN' },
  'ma':         { mean: 'give', meanFr: 'donner', say: 'ma' },
  'da':         { mean: 'sleep, day', meanFr: 'dormir, jour', say: 'da' },
  'yie':        { mean: 'well', meanFr: 'bien', say: 'YEE-eh' },
  'ba':         { mean: 'child', meanFr: 'enfant', say: 'ba' },
  'anɔpa':      { mean: 'morning', meanFr: 'le matin', say: 'a-NAW-pa' },
  'wodaa':      { mean: 'you slept', meanFr: 'tu as dormi', say: 'wo-DAA' },
  'medaa':      { mean: 'I slept', meanFr: "j'ai dormi", say: 'meh-DAA' },
  'menndaa':    { mean: 'I did not sleep', meanFr: "je n'ai pas dormi", say: 'mehn-n-DAA' },
  'ahyɛmu':     { mean: 'it is daylight', meanFr: 'il fait jour', say: 'a-sheh-MOO' },
  'tena':       { mean: 'sit, stay', meanFr: "s'asseoir, rester", say: 'TEH-na' },
  'ɛnnɛ':       { mean: 'today', meanFr: "aujourd'hui", say: 'eh-N-NEH' },
  'awia':       { mean: 'afternoon, sun', meanFr: 'après-midi, soleil', say: 'a-WEE-a' },
  'hyew':       { mean: 'hot, burn', meanFr: 'chaud, brûler', say: 'shehw' },
  'bra':        { mean: 'come', meanFr: 'viens', say: 'bra' },
  'ha':         { mean: 'here', meanFr: 'ici', say: 'ha' },
  'home':       { mean: 'rest, breathe', meanFr: 'se reposer, respirer', say: 'HO-meh' },
  'anwummerɛ':  { mean: 'evening', meanFr: 'le soir', say: 'a-nwoom-meh-REH' },
  'anadwo':     { mean: 'night', meanFr: 'la nuit', say: 'a-NA-jwo' },
  'sum':        { mean: 'darkness', meanFr: "l'obscurité", say: 'soom' },
  'mabrɛ':      { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'ma-BREH' },
  'ɔkyena':     { mean: 'tomorrow', meanFr: 'demain', say: 'aw-CHEH-na' },
  'nnɛra':      { mean: 'yesterday', meanFr: 'hier', say: 'n-NEH-ra' },
  'mekɔɔ':      { mean: 'I went', meanFr: 'je suis allé', say: 'meh-KAW-aw' },
  'yɛbɛhyia':   { mean: 'we will meet', meanFr: 'nous nous verrons', say: 'yeh-beh-SHEE-a' },
  'yɛnkɔ':      { mean: "let's go", meanFr: 'allons-y', say: 'yehn-KAW' },
  'sɔre':       { mean: 'stand up', meanFr: 'lève-toi', say: 'SAW-reh' },
  'soa':        { mean: 'carry (on the head)', meanFr: 'porter (sur la tête)', say: 'SO-a' },
  'kɛntɛn':     { mean: 'basket', meanFr: 'panier', say: 'kehn-TEHN' },
  'wonim':      { mean: 'you know', meanFr: 'tu connais', say: 'wo-NEEM' },
  'nkyia':      { mean: 'greetings', meanFr: 'salutations', say: 'n-CHEE-a' },
  'woayɛ':      { mean: 'you have done', meanFr: 'tu as fait', say: 'wo-a-YEH' },
  'mema':       { mean: 'I give', meanFr: 'je donne', say: 'meh-MA' },
  'akye':       { mean: 'morning (greeting)', meanFr: 'le matin (salutation)', say: 'a-CHEH' },
  'mo':         { mean: 'you (many)', meanFr: 'vous (plusieurs)', say: 'mo' },
  'yɛn':        { mean: 'we, our', meanFr: 'nous, notre', say: 'yehn' },
  'nsa':        { mean: 'hand', meanFr: 'main', say: 'n-SA' },
  'nante':      { mean: 'walk', meanFr: 'marche', say: 'nan-TEH' },
  'mekɔ':       { mean: 'I am going', meanFr: "je m'en vais", say: 'meh-KAW' },
  'mesan':      { mean: 'I return', meanFr: 'je reviens', say: 'meh-SAN' },
  'aba':        { mean: 'have come', meanFr: 'suis venu', say: 'a-BA' },
  'mede':       { mean: 'I use', meanFr: "j'utilise", say: 'meh-DEH' },
  'wobu':       { mean: 'you respect', meanFr: 'tu respectes', say: 'wo-BOO' },
  'bu':         { mean: 'respect', meanFr: 'respecter', say: 'boo' },
  'nnipa':      { mean: 'people', meanFr: 'les gens', say: 'n-NEE-pa' },
  'onipa':      { mean: 'person', meanFr: 'personne', say: 'o-NEE-pa' },
  'aaa':        { mean: 'ouch', meanFr: 'aïe', say: 'aaa' },
  'ama':        { mean: 'Ama (a girl born on Saturday)', meanFr: 'Ama (fille née un samedi)', say: 'A-ma' },
  'kwabena':    { mean: 'Kwabena (a boy born on Tuesday)', meanFr: 'Kwabena (garçon né un mardi)', say: 'kwa-BEH-na' },
  'owusu':      { mean: 'Owusu (a family name)', meanFr: 'Owusu (nom de famille)', say: 'o-WOO-soo' },
  'kofi':       { mean: 'Kofi (a boy born on Friday)', meanFr: 'Kofi (garçon né un vendredi)', say: 'KO-fee' },
  'kumasi':     { mean: 'Kumasi, the Asante capital', meanFr: 'Kumasi, la capitale ashanti', say: 'koo-MA-see' },
  'esi':        { mean: 'Esi (a girl born on Sunday, Fante form)', meanFr: 'Esi (fille née un dimanche)', say: 'EH-see' },
  'twi':        { mean: 'Twi, the language', meanFr: 'le twi, la langue', say: 'chwee' },
}

export interface TwiPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const TWI_PHRASES: Record<string, TwiPhrase> = {
  // Stage 1 Abɔnten (12/14), NEEDS native review
  'maakye':            { mean: 'Good morning', meanFr: 'Bonjour (le matin)' },
  'yaa nua':           { mean: 'Hello back, my age-mate', meanFr: 'Bonjour à toi, mon égal', lit: 'answer, sibling', litFr: 'réponse, frère' },
  'wo ho te sɛn':      { mean: 'How are you?', meanFr: 'Comment ça va ?', lit: 'how is your body', litFr: 'comment est ton corps' },
  'me ho yɛ':          { mean: 'I am fine', meanFr: 'Je vais bien', lit: 'my body is good', litFr: 'mon corps va bien' },
  'wo din de sɛn':     { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'your name is called what', litFr: "ton nom s'appelle comment" },
  'mepa wo kyɛw':      { mean: 'Please', meanFr: "S'il te plaît", lit: 'I beg you', litFr: 'je te prie' },
  'ɛnnyɛ hwee':        { mean: 'It is nothing', meanFr: "Ce n'est rien" },
  'to ɔpon no mu':     { mean: 'Close the door', meanFr: 'Ferme la porte', lit: 'put the door in', litFr: 'mets la porte dedans' },
  'mete aseɛ':         { mean: 'I understand', meanFr: 'Je comprends' },
  'mente aseɛ':        { mean: 'I do not understand', meanFr: 'Je ne comprends pas' },
  'ka bio':            { mean: 'Say it again', meanFr: 'Répète' },
  'kɔ tee':            { mean: 'Go straight', meanFr: 'Va tout droit' },
  'da yie':            { mean: 'Sleep well', meanFr: 'Dors bien' },
  'wo nso':            { mean: 'You too', meanFr: 'Toi aussi' },
  'nante yie':         { mean: 'Walk well, goodbye', meanFr: 'Marche bien, au revoir' },
  'kɔ na bra':         { mean: 'Go and come back', meanFr: 'Va et reviens' },
  'yɛbɛhyia ɔkyena':   { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'we will meet tomorrow', litFr: 'nous nous verrons demain' },
  'mema wo akye':      { mean: 'Good morning (polite)', meanFr: 'Bonjour (poli)', lit: 'I give you morning', litFr: 'je te donne le matin' },
  'woayɛ papa':        { mean: 'You did well', meanFr: 'Tu as bien fait' },
  'wobu nnipa':        { mean: 'You respect people', meanFr: 'Tu respectes les gens' },
  'dwam no wɔ he':     { mean: 'Where is the market?', meanFr: 'Où est le marché ?' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface TwiAlso { main: string; also: string[]; note: string; noteFr: string }
export const TWI_ALSO: Record<string, TwiAlso> = {
  'da':    { main: 'sleep', also: ['day', 'lie down'], note: 'da = sleep / lie down, and also day (da mu nyinaa = all day)', noteFr: 'da = dormir / se coucher, et aussi jour' },
  'me':    { main: 'my', also: ['i', 'me'], note: 'me = I, me and my (me din = my name)', noteFr: 'me = je, moi et mon (me din = mon nom)' },
  'yɛ':    { main: 'is good', also: ['be', 'do', 'make', 'we'], note: 'yɛ = be, do, make, be good; yɛ- at the start = we', noteFr: 'yɛ = être, faire, être bon ; yɛ- au début = nous' },
  'ɛyɛ':   { main: 'it is good', also: ['fine', 'ok', "it's fine"], note: 'ɛyɛ = it is good, fine, OK', noteFr: "ɛyɛ = c'est bien, d'accord" },
  'ba':    { main: 'child', also: ['come', 'came'], note: 'ba = child, and also come (aba = has come)', noteFr: 'ba = enfant, et aussi venir' },
  'ho':    { main: 'body, self', also: ['there'], note: 'ho = body, self (wo ho = you); also there', noteFr: 'ho = corps, soi ; aussi là-bas' },
  'awia':  { main: 'afternoon', also: ['sun', 'sunshine'], note: 'awia = afternoon, and the sun', noteFr: 'awia = après-midi, et le soleil' },
  'nana':  { main: 'grandparent', also: ['chief', 'grandchild', 'elder'], note: 'nana = grandparent, grandchild, and the title of a chief', noteFr: 'nana = grand-parent, petit-enfant, et titre de chef' },
  'agya':  { main: 'father', also: ['sir', 'older man'], note: 'agya = father; also how you address an older man', noteFr: 'agya = père ; aussi pour un homme âgé' },
  'ɛna':   { main: 'mother', also: ['madam', 'older woman'], note: 'ɛna = mother; also how you address an older woman', noteFr: 'ɛna = mère ; aussi pour une femme âgée' },
  'kafra': { main: 'sorry', also: ['excuse me', 'pardon'], note: 'kafra = sorry, excuse me', noteFr: 'kafra = pardon, excuse-moi' },
  'home':  { main: 'rest', also: ['breathe', 'breath'], note: 'home (HO-meh) = rest, breathe; not the English word home (= fie)', noteFr: 'home = se reposer, respirer' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const twiKey = strip;

export function twiPhrase(text: string): TwiPhrase | undefined {
  return TWI_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Twi phrase; null when a word isn't in the list. */
export function twiBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = TWI_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Twi phrase that says it. */
export function twiFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(TWI_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(TWI_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
