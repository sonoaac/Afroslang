// ── Wolof word list for the talking guide (12/15, the Igbo blueprint: igboWords.ts) ─────────────────────────────
// Every word the new Wolof course uses (art/lessons/wolof_*.py), with its meaning and an English-style "say it" guide.
// Wolof of Senegal (Dakar) in the official CLAD spelling: à é ë ó, ñ, ŋ, x (as in loch), c (as in church), double
// letters = long. No tones. Say-it guides put the stressed syllable in CAPS (Wolof stresses the first syllable).
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/WOLOF_RESEARCH.md; dictionary check notes/wolof-dictionary-check.md. NEEDS native review.
export interface WolofWord { mean: string; meanFr: string; say: string }
export const WOLOF_WORDS: Record<string, WolofWord> = {
  // ── Stage 1 Sunu gox (12/15). NEEDS native review. ──
  'salaam':     { mean: 'peace (greeting)', meanFr: 'paix (salutation)', say: 'sa-LAAM' },
  'aleekum':    { mean: 'be with you', meanFr: 'sur vous', say: 'a-LEE-kum' },
  'maalekum':   { mean: 'with you too', meanFr: 'sur vous aussi', say: 'MAA-le-kum' },
  'na':         { mean: 'it is; how', meanFr: "c'est ; comment", say: 'na' },
  'nga':        { mean: 'you', meanFr: 'tu', say: 'nga' },
  'def':        { mean: 'do, be doing', meanFr: 'faire', say: 'def' },
  'maa':        { mean: 'I (it is me)', meanFr: 'moi, je', say: 'maa' },
  'ngi':        { mean: 'am here, is', meanFr: 'suis là', say: 'ngee' },
  'fi':         { mean: 'here', meanFr: 'ici', say: 'fee' },
  'rekk':       { mean: 'only, just', meanFr: 'seulement', say: 'rekk' },
  'yow':        { mean: 'you (strong form)', meanFr: 'toi', say: 'yow' },
  'nag':        { mean: 'then, and', meanFr: 'alors, et', say: 'nag' },
  'tur':        { mean: 'name', meanFr: 'nom', say: 'toor' },
  'naka':       { mean: 'how', meanFr: 'comment', say: 'NA-ka' },
  'tudd':       { mean: 'be called, name', meanFr: "s'appeler", say: 'tood' },
  'jërëjëf':    { mean: 'thank you', meanFr: 'merci', say: 'JUH-ruh-juhf' },
  'ñoo':        { mean: 'it is we who', meanFr: "c'est nous qui", say: 'nyoh' },
  'ko':         { mean: 'it, him, her', meanFr: 'le, la', say: 'ko' },
  'bokk':       { mean: 'share', meanFr: 'partager', say: 'bok' },
  'dalal':      { mean: 'land, settle (welcome)', meanFr: 'pose-toi (bienvenue)', say: 'DA-lal' },
  'ak':         { mean: 'with, and', meanFr: 'avec, et', say: 'ak' },
  'jàmm':       { mean: 'peace', meanFr: 'paix', say: 'jaam' },
  'awa':        { mean: "a girl's name (Eve)", meanFr: 'un prénom de fille (Ève)', say: 'A-wa' },
  'sama':       { mean: 'my', meanFr: 'mon, ma', say: 'SA-ma' },
  'sa':         { mean: 'your', meanFr: 'ton, ta', say: 'sa' },
  'jëlal':      { mean: 'take (this)', meanFr: 'prends', say: 'JUH-lal' },
  'bunt':       { mean: 'door', meanFr: 'porte', say: 'boont' },
  'lampa':      { mean: 'lamp', meanFr: 'lampe', say: 'LAM-pa' },
  'kër':        { mean: 'house, home', meanFr: 'maison', say: 'kuhr' },
  'ubbil':      { mean: 'open (it)', meanFr: 'ouvre', say: 'OOB-bil' },
  'tëjal':      { mean: 'close (it)', meanFr: 'ferme', say: 'TUH-jal' },
  'bi':         { mean: 'the (this one)', meanFr: 'le, la', say: 'bee' },
  'taalal':     { mean: 'light (a lamp, a fire)', meanFr: 'allume', say: 'TAA-lal' },
  'feyal':      { mean: 'put out', meanFr: 'éteins', say: 'FEH-yal' },
  'su':         { mean: 'if', meanFr: 'si', say: 'soo' },
  'la':         { mean: 'you (object); it is', meanFr: "te ; c'est", say: 'la' },
  'neexee':     { mean: 'pleases', meanFr: 'plaît', say: 'NEH-kheh' },
  'baax':       { mean: 'good', meanFr: 'bon', say: 'baakh' },
  'ndox':       { mean: 'water', meanFr: 'eau', say: 'n-DOKH' },
  'dama':       { mean: 'I (am)', meanFr: 'je (suis)', say: 'DA-ma' },
  'xiif':       { mean: 'be hungry', meanFr: 'avoir faim', say: 'kheef' },
  'jógal':      { mean: 'stand up', meanFr: 'lève-toi', say: 'JOH-gal' },
  'dégg':       { mean: 'hear, understand', meanFr: 'entendre, comprendre', say: 'degg' },
  'naa':        { mean: 'I (after the verb)', meanFr: 'je (après le verbe)', say: 'naa' },
  'dégguma':    { mean: 'I do not understand', meanFr: 'je ne comprends pas', say: 'DEG-goo-ma' },
  'waxaatal':   { mean: 'say it again', meanFr: 'répète', say: 'wa-KHAA-tal' },
  'ndànk':      { mean: 'slowly', meanFr: 'doucement', say: 'n-DANK' },
  'marse':      { mean: 'market', meanFr: 'marché', say: 'MAR-seh' },
  'lekkool':    { mean: 'school', meanFr: 'école', say: 'lek-KOHL' },
  'ndeyjoor':   { mean: 'right (side)', meanFr: 'droite', say: 'n-DEY-johr' },
  'càmmooñ':    { mean: 'left (side)', meanFr: 'gauche', say: 'CHAM-mohny' },
  'jubal':      { mean: 'go straight', meanFr: 'va tout droit', say: 'JOO-bal' },
  'siis':       { mean: 'chair', meanFr: 'chaise', say: 'sees' },
  'kees':       { mean: 'box, chest', meanFr: 'coffre', say: 'kehs' },
  'ana':        { mean: 'where is', meanFr: 'où est', say: 'A-na' },
  'demal':      { mean: 'go', meanFr: 'va', say: 'DEH-mal' },
  'ci':         { mean: 'at, to, on', meanFr: 'à, dans, sur', say: 'chee' },
  'dellul':     { mean: 'go back', meanFr: 'reviens', say: 'DEL-lool' },
  'tegal':      { mean: 'put', meanFr: 'mets', say: 'TEH-gal' },
  'bal':        { mean: 'ball', meanFr: 'ballon', say: 'bal' },
  'kow':        { mean: 'top', meanFr: 'dessus', say: 'kow' },
  'suufu':      { mean: 'under (the ground of)', meanFr: 'sous', say: 'SOO-foo' },
  'biir':       { mean: 'inside', meanFr: 'dedans', say: 'beer' },
  'wetu':       { mean: 'the side of, beside', meanFr: 'à côté de', say: 'WEH-too' },
  'fanaane':    { mean: 'spent the night', meanFr: 'passé la nuit', say: 'fa-NAA-neh' },
  'yendoo':     { mean: 'spent the day', meanFr: 'passé la journée', say: 'YEN-doh' },
  'baal':       { mean: 'forgive', meanFr: 'pardonne', say: 'baal' },
  'ma':         { mean: 'me', meanFr: 'moi', say: 'ma' },
  'waaw':       { mean: 'yes', meanFr: 'oui', say: 'waaw' },
  'nanu':       { mean: 'let us', meanFr: 'allons', say: 'NA-noo' },
  'dem':        { mean: 'go', meanFr: 'aller', say: 'dem' },
  'may':        { mean: 'give', meanFr: 'donner', say: 'my' },
  'lool':       { mean: 'very', meanFr: 'très', say: 'lohl' },
  'ngoon':      { mean: 'evening', meanFr: 'soir', say: 'ngohn' },
  'doom':       { mean: 'child', meanFr: 'enfant', say: 'dohm' },
  'maam':       { mean: 'grandparent', meanFr: 'grand-parent', say: 'maam' },
  'fanaanal':   { mean: 'spend the night', meanFr: 'passe la nuit', say: 'fa-NAA-nal' },
  'itam':       { mean: 'too, also', meanFr: 'aussi', say: 'EE-tam' },
  'ba':         { mean: 'until', meanFr: "jusqu'à", say: 'ba' },
  'suba':       { mean: 'morning; tomorrow', meanFr: 'matin ; demain', say: 'SOO-ba' },
  'tey':        { mean: 'today', meanFr: "aujourd'hui", say: 'tey' },
  'déedéet':    { mean: 'no', meanFr: 'non', say: 'DEH-deht' },
  'jant':       { mean: 'sun', meanFr: 'soleil', say: 'jant' },
  'fenk':       { mean: 'rise (the sun)', meanFr: 'se lever (le soleil)', say: 'fenk' },
  'fanaanuma':  { mean: 'I did not spend the night', meanFr: "je n'ai pas passé la nuit", say: 'fa-NAA-noo-ma' },
  'bu':         { mean: 'that, which', meanFr: 'qui', say: 'boo' },
  'toogal':     { mean: 'sit down', meanFr: 'assieds-toi', say: 'TOH-gal' },
  'bëccëg':     { mean: 'midday', meanFr: 'midi', say: 'BUCH-chug' },
  'tàng':       { mean: 'be hot', meanFr: 'être chaud', say: 'tang' },
  'kaay':       { mean: 'come', meanFr: 'viens', say: 'kaay' },
  'fii':        { mean: 'here', meanFr: 'ici', say: 'fee' },
  'indil':      { mean: 'bring', meanFr: 'apporte', say: 'IN-dil' },
  'noppalul':   { mean: 'rest', meanFr: 'repose-toi', say: 'nop-PA-lool' },
  'guddi':      { mean: 'night', meanFr: 'nuit', say: 'GOOD-dee' },
  'lëndëm':     { mean: 'be dark', meanFr: 'être sombre', say: 'LUN-dum' },
  'sonn':       { mean: 'be tired', meanFr: 'être fatigué', say: 'sonn' },
  'ëllëg':      { mean: 'tomorrow', meanFr: 'demain', say: 'UL-lug' },
  'démb':       { mean: 'yesterday', meanFr: 'hier', say: 'demb' },
  'beneen':     { mean: 'another', meanFr: 'un autre', say: 'BEH-nehn' },
  'yoon':       { mean: 'time, way', meanFr: 'fois, chemin', say: 'yohn' },
  'pañe':       { mean: 'basket', meanFr: 'panier', say: 'PA-nyeh' },
  'xarit':      { mean: 'friend', meanFr: 'ami', say: 'KHA-rit' },
  'xam':        { mean: 'know', meanFr: 'savoir', say: 'kham' },
  'nuyu':       { mean: 'greet', meanFr: 'saluer', say: 'NOO-yoo' },
  'am':         { mean: 'have', meanFr: 'avoir', say: 'am' },
  'alxamdulilaa': { mean: 'praise be to God', meanFr: 'Dieu merci', say: 'al-kham-doo-li-LAA' },
  'danga':      { mean: 'you (are)', meanFr: 'tu (es)', say: 'DAN-ga' },
  'réer':       { mean: 'be lost', meanFr: 'être perdu', say: 'rehr' },
  'baay':       { mean: 'father, sir', meanFr: 'père, monsieur', say: 'baay' },
  'yaay':       { mean: 'mother, madam', meanFr: 'mère, madame', say: 'yaay' },
  'mag':        { mean: 'elder, older sibling', meanFr: 'aîné', say: 'mag' },
  'rakk':       { mean: 'younger sibling', meanFr: 'cadet', say: 'rakk' },
  'loxo':       { mean: 'hand', meanFr: 'main', say: 'LO-kho' },
  'ñépp':       { mean: 'everyone', meanFr: 'tout le monde', say: 'nyepp' },
  'ngeen':      { mean: 'you (many)', meanFr: 'vous', say: 'ngehn' },
  'ñu':         { mean: 'we', meanFr: 'nous', say: 'nyoo' },
  'kanam':      { mean: 'front, ahead', meanFr: 'devant', say: 'KA-nam' },
  'ñibbi':      { mean: 'come back home', meanFr: 'rentrer', say: 'NYIB-bee' },
  'njaboot':    { mean: 'family', meanFr: 'famille', say: 'n-JA-boht' },
  'waa':        { mean: 'the people of', meanFr: 'les gens de', say: 'waa' },
  'ga':         { mean: 'the (that one)', meanFr: 'le, la (là-bas)', say: 'ga' },
  'nuyul':      { mean: 'greet (for me)', meanFr: 'salue', say: 'NOO-yool' },
  'ndeysaan':   { mean: 'poor you, sorry', meanFr: 'le pauvre, désolé', say: 'n-DEY-saan' },
  'waay':       { mean: 'ouch, oh no', meanFr: 'aïe', say: 'waay' },
  'ju':         { mean: 'who is, that is', meanFr: 'qui est', say: 'joo' },
  'fa':         { mean: 'there', meanFr: 'là-bas', say: 'fa' },
  // ── Stage 1 extra. NEEDS native review. ──
  'si':         { mean: 'the (this, near)', meanFr: 'le, la (proche)', say: 'see' },
}

export interface WolofPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const WOLOF_PHRASES: Record<string, WolofPhrase> = {
  // Stage 1 Sunu gox (12/15), NEEDS native review
  'Salaam aleekum':    { mean: 'Hello', meanFr: 'Bonjour', lit: 'peace on-you', litFr: 'paix sur-vous' },
  'Maalekum salaam':   { mean: 'Hello (the answer)', meanFr: 'Bonjour (la réponse)', lit: 'on-you peace', litFr: 'sur-vous paix' },
  'Na nga def':        { mean: 'How are you', meanFr: 'Comment ça va', lit: 'how you do', litFr: 'comment tu fais' },
  'Maa ngi fi rekk':   { mean: 'I am fine', meanFr: 'Je vais bien', lit: 'I am here only', litFr: 'je suis ici seulement' },
  'Yow nag':           { mean: 'And you', meanFr: 'Et toi', lit: 'you then', litFr: 'toi alors' },
  'Naka nga tudd':     { mean: 'What is your name', meanFr: "Comment tu t'appelles", lit: 'how you are-called', litFr: "comment tu t'appelles" },
  'Maa ngi tudd':      { mean: 'My name is', meanFr: "Je m'appelle", lit: 'I am called', litFr: 'je suis appelé' },
  'Ñoo ko bokk':       { mean: 'You are welcome', meanFr: 'De rien', lit: 'we-who it share', litFr: 'nous-qui le partageons' },
  'Dalal ak jàmm':     { mean: 'Welcome', meanFr: 'Bienvenue', lit: 'land with peace', litFr: 'pose-toi avec paix' },
  'Tëjal bunt bi':     { mean: 'Close the door', meanFr: 'Ferme la porte', lit: 'close door the', litFr: 'ferme porte la' },
  'Ubbil bunt bi':     { mean: 'Open the door', meanFr: 'Ouvre la porte', lit: 'open door the', litFr: 'ouvre porte la' },
  'Taalal lampa bi':   { mean: 'Light the lamp', meanFr: 'Allume la lampe', lit: 'light lamp the', litFr: 'allume lampe la' },
  'Feyal lampa bi':    { mean: 'Put out the lamp', meanFr: 'Éteins la lampe', lit: 'put-out lamp the', litFr: 'éteins lampe la' },
  'Su la neexee':      { mean: 'Please', meanFr: "S'il te plaît", lit: 'if you it-pleases', litFr: 'si te plaît' },
  'Baax na':           { mean: 'It is good', meanFr: "C'est bien", lit: 'good it-is', litFr: "bon c'est" },
  'Baax na lool':      { mean: 'Very good', meanFr: 'Très bien', lit: 'good it-is very', litFr: "bon c'est très" },
  'Dama xiif':         { mean: 'I am hungry', meanFr: "J'ai faim", lit: 'I-am hungry', litFr: 'je-suis affamé' },
  'Dégg naa':          { mean: 'I understand', meanFr: 'Je comprends', lit: 'understand I', litFr: 'comprends je' },
  'Ndànk ndànk':       { mean: 'Slowly', meanFr: 'Doucement', lit: 'slowly slowly', litFr: 'doucement doucement' },
  'Ana marse bi':      { mean: 'Where is the market', meanFr: 'Où est le marché', lit: 'where-is market the', litFr: 'où-est marché le' },
  'Jàmm nga fanaane':  { mean: 'Good morning', meanFr: 'Bonjour (le matin)', lit: 'peace you spent-the-night', litFr: 'paix tu as-passé-la-nuit' },
  'Jàmm nga yendoo':   { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'peace you spent-the-day', litFr: 'paix tu as-passé-la-journée' },
  'Jàmm rekk':         { mean: 'Peace only', meanFr: 'La paix seulement', lit: 'peace only', litFr: 'paix seulement' },
  'Naka ngoon si':     { mean: 'Good evening', meanFr: 'Bonsoir', lit: 'how evening the', litFr: 'comment soir le' },
  'Fanaanal jàmm':     { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'spend-the-night peace', litFr: 'passe-la-nuit paix' },
  'Yow itam':          { mean: 'You too', meanFr: 'Toi aussi', lit: 'you too', litFr: 'toi aussi' },
  'Ba suba':           { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'until morning', litFr: "jusqu'au matin" },
  'Ba ëllëg':          { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'until tomorrow', litFr: "jusqu'à demain" },
  'Baal ma':           { mean: 'Sorry', meanFr: 'Pardon', lit: 'forgive me', litFr: 'pardonne moi' },
  'May ma ndox':       { mean: 'Give me water', meanFr: "Donne-moi de l'eau", lit: 'give me water', litFr: 'donne moi eau' },
  'Jant bi fenk na':   { mean: 'The sun is up', meanFr: 'Le soleil est levé', lit: 'sun the rose', litFr: "soleil le s'est-levé" },
  'Tàng na':           { mean: 'It is hot', meanFr: 'Il fait chaud', lit: 'hot it-is', litFr: "chaud c'est" },
  'Kaay fii':          { mean: 'Come here', meanFr: 'Viens ici', lit: 'come here', litFr: 'viens ici' },
  'Indil ndox':        { mean: 'Bring water', meanFr: "Apporte de l'eau", lit: 'bring water', litFr: 'apporte eau' },
  'Lëndëm na':         { mean: 'It is dark', meanFr: 'Il fait sombre', lit: 'dark it-is', litFr: "sombre c'est" },
  'Dama sonn':         { mean: 'I am tired', meanFr: 'Je suis fatigué', lit: 'I-am tired', litFr: 'je-suis fatigué' },
  'Ba beneen yoon':    { mean: 'See you another time', meanFr: 'À une prochaine fois', lit: 'until another time', litFr: "jusqu'à une-autre fois" },
  'Nanu dem':          { mean: "Let's go", meanFr: 'Allons-y', lit: 'let-us go', litFr: 'allons aller' },
  'Xam nga nuyu':      { mean: 'You know how to greet', meanFr: 'Tu sais saluer', lit: 'know you greet', litFr: 'sais tu saluer' },
  'Jàmm nga am':       { mean: 'Are you at peace', meanFr: 'Es-tu en paix', lit: 'peace you have', litFr: 'paix tu as' },
  'Jàmm rekk, alxamdulilaa': { mean: 'Peace only, praise God', meanFr: 'La paix seulement, Dieu merci', lit: 'peace only praise-God', litFr: 'paix seulement Dieu-merci' },
  'Danga réer':        { mean: 'Long time no see', meanFr: 'Ça fait longtemps', lit: 'you-are lost', litFr: 'tu-es perdu' },
  'Sama xarit':        { mean: 'My friend', meanFr: 'Mon ami', lit: 'my friend', litFr: 'mon ami' },
  'Sama doom':         { mean: 'My child', meanFr: 'Mon enfant', lit: 'my child', litFr: 'mon enfant' },
  'Loxo ndeyjoor':     { mean: 'The right hand', meanFr: 'La main droite', lit: 'hand right', litFr: 'main droite' },
  'Na ngeen def':      { mean: 'How are you all', meanFr: 'Comment allez-vous', lit: 'how you-all do', litFr: 'comment vous faites' },
  'Ñu ngi fi rekk':    { mean: 'We are fine', meanFr: 'Nous allons bien', lit: 'we are here only', litFr: 'nous sommes ici seulement' },
  'Maa ngi dem':       { mean: 'I am going', meanFr: "Je m'en vais", lit: 'I am going', litFr: 'je suis allant' },
  'Demal ak jàmm':     { mean: 'Go in peace', meanFr: 'Va en paix', lit: 'go with peace', litFr: 'va avec paix' },
  'Ba ci kanam':       { mean: 'See you later', meanFr: 'À plus tard', lit: 'until at ahead', litFr: "jusqu'à devant" },
  'Ana waa kër ga':    { mean: 'How is everyone at home', meanFr: 'Comment va la famille', lit: 'where people house the', litFr: 'où gens maison la' },
  'Sa yaay':           { mean: 'Your mother', meanFr: 'Ta mère', lit: 'your mother', litFr: 'ta mère' },
  'Nuyul ma sa yaay':  { mean: 'Greet your mother for me', meanFr: 'Salue ta mère pour moi', lit: 'greet me your mother', litFr: 'salue moi ta mère' },
  'Doom ju baax nga':  { mean: 'You are a good child', meanFr: 'Tu es un bon enfant', lit: 'child who good you-are', litFr: 'enfant qui bon tu-es' },
  'Ñibbi naa':         { mean: 'I am back home', meanFr: 'Je suis rentré', lit: 'come-home I', litFr: 'rentré je' },
  'Salaam aleekum ñépp': { mean: 'Hello everyone', meanFr: 'Bonjour à tous', lit: 'peace on-you everyone', litFr: 'paix sur-vous tout-le-monde' },
  // Stage 1 extra, NEEDS native review

}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface WolofAlso { main: string; also: string[]; note: string; noteFr: string }
export const WOLOF_ALSO: Record<string, WolofAlso> = {
  'suba':   { main: 'morning', also: ['tomorrow'], note: 'suba = the morning, and tomorrow (ba suba = see you tomorrow)', noteFr: 'suba = le matin, et demain' },
  'baay':   { main: 'father', also: ['sir', 'mister', 'dad', 'older man'], note: 'baay = father; also sir', noteFr: 'baay = père ; aussi monsieur' },
  'yaay':   { main: 'mother', also: ['madam', 'mrs', 'mum', 'older woman'], note: 'yaay = mother; also madam', noteFr: 'yaay = mère ; aussi madame' },
  'maam':   { main: 'grandparent', also: ['grandfather', 'grandmother', 'elder', 'grandpa', 'grandma'], note: 'maam = grandparent, and any old person', noteFr: 'maam = grand-parent, et toute personne âgée' },
  'loxo':   { main: 'hand', also: ['arm'], note: 'loxo = hand and arm', noteFr: 'loxo = main et bras' },
  'jërëjëf': { main: 'thank you', also: ['thanks'], note: 'jërëjëf = thank you', noteFr: 'jërëjëf = merci' },
  'salaam aleekum': { main: 'hello', also: ['peace be with you', 'hi', 'greetings'], note: 'salaam aleekum = hello (peace be with you)', noteFr: 'salaam aleekum = bonjour' },
  'mag':    { main: 'elder', also: ['older brother', 'older sister', 'older sibling'], note: 'mag = an elder, an older brother or sister', noteFr: 'mag = un aîné' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const wolofKey = strip;

export function wolofPhrase(text: string): WolofPhrase | undefined {
  return WOLOF_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Wolof phrase; null when a word isn't in the list. */
export function wolofBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = WOLOF_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Wolof phrase that says it. */
export function wolofFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(WOLOF_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(WOLOF_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
