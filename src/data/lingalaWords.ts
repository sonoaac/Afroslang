// ── Lingala word list for the talking guide (12/14, the Igbo blueprint: igboWords.ts) ────────────────────────────────
// Every word the new Lingala course uses (art/lessons/lingala_*.py), with its meaning and an English-style "say it" guide.
// Kinshasa Lingala in everyday spelling: plain a e i o u (no ɛ ɔ, no tone marks); mb nd ng nz nk are single sounds.
// Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/LINGALA_RESEARCH.md (dic.lingala.be). NEEDS native review.
export interface LingalaWord { mean: string; meanFr: string; say: string }
export const LINGALA_WORDS: Record<string, LingalaWord> = {
  // ── Stage 1 Balabala (12/14). NEEDS native review.. NEEDS native review. ──
  'mbote':      { mean: 'hello, greetings', meanFr: 'bonjour, salutations', say: 'm-BO-teh' },
  'boni':       { mean: 'how, how much', meanFr: 'comment, combien', say: 'BO-nee' },
  'malamu':     { mean: 'good, well', meanFr: 'bien, bon', say: 'ma-LA-moo' },
  'ozali':      { mean: 'you are', meanFr: 'tu es', say: 'o-ZA-lee' },
  'nazali':     { mean: 'I am', meanFr: 'je suis', say: 'na-ZA-lee' },
  'tozali':     { mean: 'we are', meanFr: 'nous sommes', say: 'to-ZA-lee' },
  'bozali':     { mean: 'you all are', meanFr: 'vous êtes', say: 'bo-ZA-lee' },
  'ezali':      { mean: 'it is', meanFr: "c'est, il est", say: 'eh-ZA-lee' },
  'kombo':      { mean: 'name', meanFr: 'nom', say: 'KOM-bo' },
  'na':         { mean: 'and, with, of, to', meanFr: 'et, avec, de, à', say: 'na' },
  'yo':         { mean: 'you', meanFr: 'toi', say: 'yo' },
  'ngai':       { mean: 'I, me', meanFr: 'moi', say: 'n-GAI' },
  'nani':       { mean: 'who', meanFr: 'qui', say: 'NA-nee' },
  'nini':       { mean: 'what', meanFr: 'quoi', say: 'NEE-nee' },
  'matondi':    { mean: 'thank you', meanFr: 'merci', say: 'ma-TON-dee' },
  'mingi':      { mean: 'a lot, very', meanFr: 'beaucoup, très', say: 'MEEN-gee' },
  'zwa':        { mean: 'take', meanFr: 'prends', say: 'zwa' },
  'bongo':      { mean: 'and (so), then', meanFr: 'alors, et', say: 'BON-go' },
  'pe':         { mean: 'also, too, and', meanFr: 'aussi, et', say: 'peh' },
  'ekuke':      { mean: 'door', meanFr: 'porte', say: 'eh-KOO-keh' },
  'mwinda':     { mean: 'lamp, light', meanFr: 'lampe, lumière', say: 'MWEEN-da' },
  'ndako':      { mean: 'house, room', meanFr: 'maison, chambre', say: 'n-DA-ko' },
  'fungola':    { mean: 'open', meanFr: 'ouvre', say: 'foon-GO-la' },
  'kanga':      { mean: 'close, shut', meanFr: 'ferme', say: 'KAN-ga' },
  'pelisa':     { mean: 'light (a lamp, a fire)', meanFr: 'allume', say: 'peh-LEE-sa' },
  'boma':       { mean: 'kill, put out', meanFr: 'tuer, éteindre', say: 'BO-ma' },
  'palado':     { mean: 'please, pardon', meanFr: "s'il te plaît, pardon", say: 'pa-LA-do' },
  'likambo':    { mean: 'matter, problem', meanFr: 'affaire, problème', say: 'lee-KAM-bo' },
  'te':         { mean: 'no, not', meanFr: 'non, ne pas', say: 'teh' },
  'mai':        { mean: 'water', meanFr: 'eau', say: 'MA-ee' },
  'nzala':      { mean: 'hunger', meanFr: 'faim', say: 'n-ZA-la' },
  'telema':     { mean: 'stand up', meanFr: 'lève-toi', say: 'teh-LEH-ma' },
  'nayoki':     { mean: 'I understand, I hear', meanFr: "je comprends, j'entends", say: 'na-YO-kee' },
  'loba':       { mean: 'speak, say', meanFr: 'parle, dis', say: 'LO-ba' },
  'lisusu':     { mean: 'again', meanFr: 'encore', say: 'lee-SOO-soo' },
  'malembe':    { mean: 'slowly, gently', meanFr: 'doucement', say: 'ma-LEM-beh' },
  'zando':      { mean: 'market', meanFr: 'marché', say: 'ZAN-do' },
  'eteyelo':    { mean: 'school', meanFr: 'école', say: 'eh-teh-YEH-lo' },
  'loboko':     { mean: 'hand, arm', meanFr: 'main, bras', say: 'lo-BO-ko' },
  'ya':         { mean: 'of', meanFr: 'de', say: 'ya' },
  'mobali':     { mean: 'man, husband', meanFr: 'homme, mari', say: 'mo-BA-lee' },
  'mwasi':      { mean: 'woman, wife', meanFr: 'femme', say: 'MWA-see' },
  'kende':      { mean: 'go', meanFr: 'va', say: 'KEN-deh' },
  'sembo':      { mean: 'straight', meanFr: 'droit', say: 'SEM-bo' },
  'kiti':       { mean: 'chair', meanFr: 'chaise', say: 'KEE-tee' },
  'sanduku':    { mean: 'box, chest', meanFr: 'coffre', say: 'san-DOO-koo' },
  'wapi':       { mean: 'where', meanFr: 'où', say: 'WA-pee' },
  'zonga':      { mean: 'go back, return', meanFr: 'reviens', say: 'ZON-ga' },
  'sima':       { mean: 'behind, back', meanFr: 'derrière', say: 'SEE-ma' },
  'tia':        { mean: 'put', meanFr: 'mets', say: 'TEE-a' },
  'ndembo':     { mean: 'ball', meanFr: 'ballon', say: 'n-DEM-bo' },
  'likolo':     { mean: 'top, above, on', meanFr: 'dessus, sur', say: 'lee-KO-lo' },
  'nse':        { mean: 'under, below', meanFr: 'sous, en bas', say: 'n-SEH' },
  'kati':       { mean: 'inside, middle', meanFr: 'dedans, milieu', say: 'KA-tee' },
  'pembeni':    { mean: 'beside, near', meanFr: 'à côté', say: 'pem-BEH-nee' },
  'ntongo':     { mean: 'morning', meanFr: 'matin', say: 'n-TON-go' },
  'olamuki':    { mean: 'you woke up', meanFr: "tu t'es réveillé", say: 'o-la-MOO-kee' },
  'nalamuki':   { mean: 'I woke up', meanFr: 'je me suis réveillé', say: 'na-la-MOO-kee' },
  'moi':        { mean: 'sun, midday', meanFr: 'soleil, midi', say: 'MO-ee' },
  'mpokwa':     { mean: 'evening', meanFr: 'soir', say: 'm-PO-kwa' },
  'butu':       { mean: 'night', meanFr: 'nuit', say: 'BOO-too' },
  'limbisa':    { mean: 'forgive', meanFr: 'pardonne', say: 'leem-BEE-sa' },
  'iyo':        { mean: 'yes', meanFr: 'oui', say: 'EE-yo' },
  'pesa':       { mean: 'give', meanFr: 'donne', say: 'PEH-sa' },
  'mwana':      { mean: 'child', meanFr: 'enfant', say: 'MWA-na' },
  'lobi':       { mean: 'tomorrow, yesterday', meanFr: 'demain, hier', say: 'LO-bee' },
  'tokomonana': { mean: 'we will see each other', meanFr: 'nous nous verrons', say: 'to-ko-mo-NA-na' },
  'osali':      { mean: 'you did', meanFr: 'tu as fait', say: 'o-SA-lee' },
  'ebimi':      { mean: 'has come out', meanFr: 'est sorti', say: 'eh-BEE-mee' },
  'fanda':      { mean: 'sit, stay', meanFr: 'assieds-toi, reste', say: 'FAN-da' },
  'lelo':       { mean: 'today', meanFr: "aujourd'hui", say: 'LEH-lo' },
  'molunge':    { mean: 'heat', meanFr: 'chaleur', say: 'mo-LOON-geh' },
  'yaka':       { mean: 'come', meanFr: 'viens', say: 'YA-ka' },
  'awa':        { mean: 'here', meanFr: 'ici', say: 'A-wa' },
  'mema':       { mean: 'carry, bring', meanFr: 'porte, apporte', say: 'MEH-ma' },
  'pema':       { mean: 'rest, breathe', meanFr: 'repose-toi, respire', say: 'PEH-ma' },
  'koko':       { mean: 'grandparent', meanFr: 'grand-parent', say: 'KO-ko' },
  'molili':     { mean: 'darkness', meanFr: 'obscurité', say: 'mo-LEE-lee' },
  'nalembi':    { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'na-LEM-bee' },
  'tokende':    { mean: "let's go", meanFr: 'allons-y', say: 'to-KEN-deh' },
  'memela':     { mean: 'carry for', meanFr: 'porte pour', say: 'meh-MEH-la' },
  'kitunga':    { mean: 'basket', meanFr: 'panier', say: 'kee-TOON-ga' },
  'nakendeki':  { mean: 'I went', meanFr: 'je suis allé', say: 'na-ken-DEH-kee' },
  'oyebi':      { mean: 'you know', meanFr: 'tu sais', say: 'o-YEH-bee' },
  'kopesa':     { mean: 'to give', meanFr: 'donner', say: 'ko-PEH-sa' },
  'mokolo':     { mean: 'day', meanFr: 'jour', say: 'mo-KO-lo' },
  'mobimba':    { mean: 'whole', meanFr: 'entier', say: 'mo-BEEM-ba' },
  'sango':      { mean: 'news', meanFr: 'nouvelles', say: 'SAN-go' },
  'ntango':     { mean: 'time', meanFr: 'temps', say: 'n-TAN-go' },
  'molai':      { mean: 'long, tall', meanFr: 'long', say: 'mo-LAI' },
  'tata':       { mean: 'father, sir', meanFr: 'père, monsieur', say: 'TA-ta' },
  'ndeko':      { mean: 'sibling, friend', meanFr: 'frère, sœur, ami', say: 'n-DEH-ko' },
  'mama':       { mean: 'mother, madam', meanFr: 'mère, madame', say: 'MA-ma' },
  'yaya':       { mean: 'older brother, older sister', meanFr: 'grand frère, grande sœur', say: 'YA-ya' },
  'leki':       { mean: 'younger brother, younger sister', meanFr: 'petit frère, petite sœur', say: 'LEH-kee' },
  'maboko':     { mean: 'hands, arms', meanFr: 'mains, bras', say: 'ma-BO-ko' },
  'mibale':     { mean: 'two', meanFr: 'deux', say: 'mee-BA-leh' },
  'bino':       { mean: 'you all', meanFr: 'vous', say: 'BEE-no' },
  'nakei':      { mean: 'I am off', meanFr: "je m'en vais", say: 'na-KEH-ee' },
  'tikala':     { mean: 'stay', meanFr: 'reste', say: 'tee-KA-la' },
  'oyei':       { mean: 'you came', meanFr: 'tu es venu', say: 'o-YEH-ee' },
  'nazongi':    { mean: 'I am back', meanFr: 'je suis revenu', say: 'na-ZON-gee' },
  'libota':     { mean: 'family', meanFr: 'famille', say: 'lee-BO-ta' },
  'mawa':       { mean: 'pity, so sorry', meanFr: 'pitié, désolé', say: 'MA-wa' },
  'esengo':     { mean: 'joy', meanFr: 'joie', say: 'eh-SEN-go' },
  'aaa':        { mean: 'ow!', meanFr: 'aïe !', say: 'aaa' },
  'kiese':      { mean: "Kiese (a boy's name)", meanFr: 'Kiese (prénom)', say: 'kee-EH-seh' },
  'ndombe':     { mean: 'Ndombe (a family name)', meanFr: 'Ndombe (nom)', say: 'n-DOM-beh' },
  'matadi':     { mean: 'Matadi (a city)', meanFr: 'Matadi (ville)', say: 'ma-TA-dee' },
  // ── ln2. NEEDS native review. ──
  'abungaka':   { mean: 'does not get lost (with te), gets lost', meanFr: 'se perd (avec te: ne se perd pas)', say: 'a-BOO-ngah-kah' },
  'atunaka':    { mean: 'he or she asks (always)', meanFr: 'il ou elle demande (toujours)', say: 'ah-TOO-nah-kah' },
  'bwanya':     { mean: 'wisdom', meanFr: 'sagesse', say: 'BWAH-nyah' },
  'enokelaka':  { mean: 'it rains on, falls on (always)', meanFr: 'elle tombe sur (toujours)', say: 'eh-noh-KEH-lah-kah' },
  'esalaka':    { mean: 'it makes, it does (always)', meanFr: 'il fait (toujours)', say: 'eh-SAH-lah-kah' },
  'kokende':    { mean: 'to go, going', meanFr: 'aller', say: 'koh-KEN-deh' },
  'kota':       { mean: 'come in, enter', meanFr: 'entre', say: 'KOH-tah' },
  'kotuna':     { mean: 'to ask', meanFr: 'demander', say: 'koh-TOO-nah' },
  'kuna':       { mean: 'there, over there', meanFr: 'là-bas', say: 'KOO-nah' },
  'lisese':     { mean: 'a saying, proverb', meanFr: 'un proverbe', say: 'lee-SEH-seh' },
  'masese':     { mean: 'sayings, proverbs', meanFr: 'proverbes', say: 'mah-SEH-seh' },
  'mbula':      { mean: 'rain', meanFr: 'pluie', say: 'MBOO-lah' },
  'moko':       { mean: 'one', meanFr: 'un', say: 'MOH-koh' },
  'moto':       { mean: 'person', meanFr: 'personne', say: 'MOH-toh' },
  'nzela':      { mean: 'road, way', meanFr: 'route, chemin', say: 'NZEH-lah' },
  'nzete':      { mean: 'tree', meanFr: 'arbre', say: 'NZEH-teh' },
  'obungi':     { mean: 'you are lost, you got it wrong', meanFr: "tu es perdu, tu t'es trompé", say: 'oh-BOO-ngee' },
  'okoya':      { mean: 'you will come', meanFr: 'tu viendras', say: 'oh-KOH-yah' },
  'otuni':      { mean: 'you asked', meanFr: 'tu as demandé', say: 'oh-TOO-nee' },
  'oyo':        { mean: 'this, that', meanFr: 'ceci, cela', say: 'OH-yoh' },
  'pasi':       { mean: 'pain, hardship', meanFr: 'douleur, peine', say: 'PAH-see' },
  'tika':       { mean: 'leave it, never mind', meanFr: "laisse, ce n'est rien", say: 'TEE-kah' },
  'yoka':       { mean: 'listen, hear', meanFr: 'écoute', say: 'YOH-kah' },
  'zamba':      { mean: 'forest', meanFr: 'forêt', say: 'ZAHM-bah' },
  // ── ln3. NEEDS native review. ──
  'banda':      { mean: 'from, since; start', meanFr: 'depuis, à partir de ; commence', say: 'BAHN-dah' },
  'kotanga':    { mean: 'to count, to read', meanFr: 'compter, lire', say: 'koh-TAHN-gah' },
  'koyekola':   { mean: 'to learn', meanFr: 'apprendre', say: 'koh-yeh-KOH-lah' },
  'krayo':      { mean: 'pencil', meanFr: 'crayon', say: 'krah-YOH' },
  'lingala':    { mean: 'Lingala (the language)', meanFr: 'le lingala', say: 'leen-GAH-lah' },
  'mbotama':    { mean: 'birth', meanFr: 'naissance', say: 'mboh-TAH-mah' },
  'mibu':       { mean: 'years', meanFr: 'ans, années', say: 'MEE-boo' },
  'moyekoli':   { mean: 'student', meanFr: 'élève', say: 'moh-yeh-KOH-lee' },
  'ntalo':      { mean: 'price', meanFr: 'prix', say: 'NTAH-loh' },
  'oyekoli':    { mean: 'you learned', meanFr: 'tu as appris', say: 'oh-yeh-KOH-lee' },
  'tanga':      { mean: 'count, read', meanFr: 'compte, lis', say: 'TAHN-gah' },
  'tii':        { mean: 'until, up to', meanFr: "jusqu'à", say: 'TEE' },
  'zomi':       { mean: 'ten', meanFr: 'dix', say: 'ZOH-mee' },
  // ── ln4. NEEDS native review. ──
  'biloko':     { mean: 'things', meanFr: 'les choses', say: 'bee-LOH-koh' },
  'kitoko':     { mean: 'beautiful, nice', meanFr: 'beau, joli', say: 'kee-TOH-koh' },
  'kolimbola':  { mean: 'to explain, describe', meanFr: 'expliquer, décrire', say: 'koh-leem-BOH-lah' },
  'liputa':     { mean: 'wax-print cloth, pagne', meanFr: 'pagne wax', say: 'lee-POO-tah' },
  'loso':       { mean: 'rice', meanFr: 'riz', say: 'LOH-soh' },
  'makasi':     { mean: 'strong, hard', meanFr: 'fort, dur', say: 'mah-KAH-see' },
  'maki':       { mean: 'eggs', meanFr: 'œufs', say: 'MAH-kee' },
  'mbongo':     { mean: 'money', meanFr: 'argent', say: 'MBOH-ngoh' },
  'mombongo':   { mean: 'trade, business', meanFr: 'commerce', say: 'mohm-BOH-ngoh' },
  'moteki':     { mean: 'seller', meanFr: 'vendeur', say: 'moh-TEH-kee' },
  'olingi':     { mean: 'you want, you like', meanFr: 'tu veux, tu aimes', say: 'oh-LEE-ngee' },
  'salisa':     { mean: 'help', meanFr: 'aide', say: 'sah-LEE-sah' },
  'tala':       { mean: 'look', meanFr: 'regarde', say: 'TAH-lah' },
}

export interface LingalaPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const LINGALA_PHRASES: Record<string, LingalaPhrase> = {
  // Stage 1 Balabala (12/14). NEEDS native review., NEEDS native review
  'mbote':             { mean: 'Hello', meanFr: 'Bonjour' },
  'boni':              { mean: 'How are you?', meanFr: 'Comment ça va ?', lit: 'how?', litFr: 'comment ?' },
  'ozali malamu':      { mean: 'Are you well?', meanFr: 'Tu vas bien ?' },
  'nazali malamu':     { mean: 'I am fine', meanFr: 'Je vais bien', lit: 'I am well', litFr: 'je suis bien' },
  'kombo na yo nani':  { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'name of you who', litFr: 'nom de toi qui' },
  'kombo na ngai':     { mean: 'My name is', meanFr: "Je m'appelle", lit: 'name of me', litFr: 'nom de moi' },
  'matondi':           { mean: 'Thank you', meanFr: 'Merci' },
  'matondi mingi':     { mean: 'Thank you very much', meanFr: 'Merci beaucoup' },
  'likambo te':        { mean: 'No problem', meanFr: 'Pas de problème', lit: 'matter not', litFr: 'affaire pas' },
  'boma mwinda':       { mean: 'Put out the light', meanFr: 'Éteins la lumière', lit: 'kill the light', litFr: 'tue la lumière' },
  'kanga ekuke':       { mean: 'Close the door', meanFr: 'Ferme la porte' },
  'nayoki te':         { mean: 'I do not understand', meanFr: 'Je ne comprends pas' },
  'loba lisusu':       { mean: 'Say it again', meanFr: 'Répète', lit: 'speak again', litFr: 'parle encore' },
  'zando ezali wapi':  { mean: 'Where is the market?', meanFr: 'Où est le marché ?' },
  'kende sembo':       { mean: 'Go straight', meanFr: 'Va tout droit' },
  'loboko ya mobali':  { mean: 'Right (hand)', meanFr: 'Droite', lit: "the man's hand", litFr: "la main de l'homme" },
  'loboko ya mwasi':   { mean: 'Left (hand)', meanFr: 'Gauche', lit: "the woman's hand", litFr: 'la main de la femme' },
  'ntongo malamu':     { mean: 'Good morning', meanFr: 'Bonjour (le matin)', lit: 'good morning', litFr: 'bon matin' },
  'moi malamu':        { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'good sun', litFr: 'bon soleil' },
  'mpokwa malamu':     { mean: 'Good evening', meanFr: 'Bonsoir' },
  'butu malamu':       { mean: 'Good night', meanFr: 'Bonne nuit' },
  'olamuki malamu':    { mean: 'Did you wake up well?', meanFr: "Tu t'es bien réveillé ?" },
  'nalamuki malamu':   { mean: 'I woke up well', meanFr: 'Je me suis bien réveillé' },
  'limbisa ngai':      { mean: 'Sorry, forgive me', meanFr: 'Pardon, pardonne-moi', lit: 'forgive me', litFr: 'pardonne-moi' },
  'tokomonana lobi':   { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'we will see each other tomorrow', litFr: 'nous nous verrons demain' },
  'osali malamu':      { mean: 'You did well', meanFr: 'Tu as bien fait' },
  'malamu mingi':      { mean: 'Very good', meanFr: 'Très bien' },
  'yo pe':             { mean: 'You too', meanFr: 'Toi aussi' },
  'ezali molunge':     { mean: 'It is hot', meanFr: 'Il fait chaud' },
  'ezali molili':      { mean: 'It is dark', meanFr: 'Il fait sombre' },
  'yaka awa':          { mean: 'Come here', meanFr: 'Viens ici' },
  'mema mai':          { mean: 'Bring water', meanFr: "Apporte de l'eau" },
  'sango nini':        { mean: "What's new?", meanFr: 'Quoi de neuf ?', lit: 'what news', litFr: 'quelles nouvelles' },
  'sango malamu':      { mean: 'Good news, all is well', meanFr: 'Bonnes nouvelles' },
  'ntango molai':      { mean: 'Long time no see', meanFr: 'Ça fait longtemps', lit: 'long time', litFr: 'longtemps' },
  'mwana na ngai':     { mean: 'My child', meanFr: 'Mon enfant', lit: 'child of me', litFr: 'enfant de moi' },
  'maboko mibale':     { mean: 'Both hands', meanFr: 'Les deux mains', lit: 'two hands', litFr: 'deux mains' },
  'mbote na bino':     { mean: 'Hello everyone', meanFr: 'Bonjour à tous' },
  'bozali malamu':     { mean: 'Are you all well?', meanFr: 'Vous allez bien ?' },
  'tozali malamu':     { mean: 'We are fine', meanFr: 'Nous allons bien' },
  'kende malamu':      { mean: 'Go well, goodbye', meanFr: 'Va bien, au revoir' },
  'tikala malamu':     { mean: 'Stay well, goodbye', meanFr: 'Reste bien, au revoir' },
  'oyei malamu':       { mean: 'Welcome', meanFr: 'Bienvenue', lit: 'you came well', litFr: 'tu es bien venu' },
  'pesa mama na yo mbote': { mean: 'Greet your mother for me', meanFr: 'Salue ta mère de ma part', lit: 'give your mother greetings', litFr: 'donne le bonjour à ta mère' },
  'ozali mwana malamu': { mean: 'You are a good child', meanFr: 'Tu es un bon enfant' },
  'oyebi kopesa mbote': { mean: 'You know how to greet', meanFr: 'Tu sais saluer' },
  'mwana mboka':       { mean: 'Child of the town', meanFr: 'Enfant de la ville' },
  // ln2, NEEDS native review
  'Nzete moko esalaka zamba te': { mean: 'One tree does not make a forest', meanFr: 'Un arbre ne fait pas une forêt', lit: 'one tree makes forest not', litFr: 'un arbre fait forêt pas' },
  'Moto oyo atunaka nzela abungaka te': { mean: 'Whoever asks the way does not get lost', meanFr: 'Qui demande le chemin ne se perd pas', lit: 'person who asks way gets lost not', litFr: 'personne qui demande chemin se perd pas' },
  'Mbula enokelaka moto moko te': { mean: 'Rain does not fall on one person only', meanFr: 'La pluie ne tombe pas sur une seule personne', lit: 'rain falls on person one not', litFr: 'pluie tombe sur personne une pas' },
  'Ndeko ya solo ayebanaka na mpasi': { mean: 'A true friend is known in hard times', meanFr: 'On reconnaît un vrai ami dans les difficultés', lit: 'friend of truth is known in hardship', litFr: 'ami de vérité se connaît dans la peine' },
  // ln3, NEEDS native review

  // ln4, NEEDS native review

}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface LingalaAlso { main: string; also: string[]; note: string; noteFr: string }
export const LINGALA_ALSO: Record<string, LingalaAlso> = {
  'lobi':  { main: 'tomorrow', also: ['yesterday'], note: 'lobi = tomorrow AND yesterday: the verb tense tells which', noteFr: 'lobi = demain ET hier : le temps du verbe le dit' },
  'moto':  { main: 'person', also: ['head', 'fire', 'hot'], note: 'moto = person, head, or fire (tones differ, spelling does not)', noteFr: 'moto = personne, tête ou feu (les tons diffèrent)' },
  'moi':   { main: 'sun', also: ['midday', 'afternoon', 'day'], note: 'moi = the sun, midday, daytime', noteFr: 'moi = le soleil, midi, le jour' },
  'te':    { main: 'not', also: ['no'], note: 'te = no; at the end of a sentence = not', noteFr: 'te = non ; en fin de phrase = ne ... pas' },
  'na':    { main: 'and', also: ['with', 'to', 'at', 'of', 'i'], note: 'na = and, with, to, at, of; na- at the start of a verb = I', noteFr: 'na = et, avec, à, de ; na- au début d\'un verbe = je' },
  'palado':{ main: 'please', also: ['excuse me', 'pardon', 'sorry'], note: 'palado = please, pardon, excuse me', noteFr: 'palado = s\'il te plaît, pardon' },
  'tata':  { main: 'father', also: ['sir', 'older man', 'dad'], note: 'tata = father; also how you greet an older man', noteFr: 'tata = père ; aussi pour un homme âgé' },
  'mama':  { main: 'mother', also: ['madam', 'older woman', 'mum'], note: 'mama = mother; also how you greet an older woman', noteFr: 'mama = mère ; aussi pour une femme âgée' },
  'koko':  { main: 'grandparent', also: ['grandfather', 'grandmother', 'grandchild', 'elder'], note: 'koko = grandparent (and grandchild); bakoko = the ancestors', noteFr: 'koko = grand-parent (et petit-enfant)' },
  'ndeko': { main: 'friend', also: ['brother', 'sister', 'sibling', 'relative'], note: 'ndeko = sibling, relative, friend', noteFr: 'ndeko = frère, sœur, parent, ami' },
  'loboko':{ main: 'hand', also: ['arm'], note: 'loboko = hand and arm', noteFr: 'loboko = main et bras' },
  'lokolo':{ main: 'leg', also: ['foot'], note: 'lokolo = leg and foot', noteFr: 'lokolo = jambe et pied' },
  'ndako': { main: 'house', also: ['room', 'home'], note: 'ndako = house, home, a room', noteFr: 'ndako = maison, chambre' },
  'mwinda':{ main: 'lamp', also: ['light'], note: 'mwinda = lamp, light', noteFr: 'mwinda = lampe, lumière' },
  'kanga': { main: 'close', also: ['catch', 'hold', 'shut'], note: 'kanga = close, shut; also catch, hold', noteFr: 'kanga = fermer ; aussi attraper, tenir' },
  'boma':  { main: 'kill', also: ['put out', 'switch off'], note: 'boma = kill; boma mwinda = put out the light', noteFr: 'boma = tuer ; boma mwinda = éteindre' },
  'mwambe':{ main: 'eight', also: ['palm-nut sauce', 'moambe'], note: 'mwambe = eight, and the palm-nut sauce (soso na mwambe)', noteFr: 'mwambe = huit, et la sauce aux noix de palme' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const lingalaKey = strip;

export function lingalaPhrase(text: string): LingalaPhrase | undefined {
  return LINGALA_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Lingala phrase; null when a word isn't in the list. */
export function lingalaBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = LINGALA_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Lingala phrase that says it. */
export function lingalaFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(LINGALA_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(LINGALA_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
