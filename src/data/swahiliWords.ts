// ── Swahili word list for the talking guide (12/13, the Igbo blueprint: igboWords.ts / hausaWords.ts) ──────────────
// Every word the new Swahili course uses (art/lessons/swahili_*.py), with its meaning and an English-style "say it" guide.
// Standard Swahili (Kiswahili sanifu): five pure vowels, no tones, stress on the second-last syllable (CAPS in the
// say-it guides). Used for the word cards after each answer, "you picked X: X means ...", and `npm run check:language`.
// Sources: art/SWAHILI_RESEARCH.md. Dictionaries: notes/dictionaries.md (TUKI Kamusi, Kamusi Project, Wiktionary).
// NEEDS native review.

export interface SwahiliWord { mean: string; meanFr: string; say: string }
export const SWAHILI_WORDS: Record<string, SwahiliWord> = {
  // ── Stage 1 Barazani (12/13). NEEDS native review. ──
  'jambo':      { mean: 'hello', meanFr: 'bonjour', say: 'JAM-bo' },
  'hujambo':    { mean: 'how are you (to one)', meanFr: 'comment vas-tu', say: 'hoo-JAM-bo' },
  'sijambo':    { mean: 'I am fine', meanFr: 'je vais bien', say: 'see-JAM-bo' },
  'hamjambo':   { mean: 'how are you all', meanFr: 'comment allez-vous', say: 'ham-JAM-bo' },
  'hatujambo':  { mean: 'we are fine', meanFr: 'nous allons bien', say: 'ha-too-JAM-bo' },
  'jina':       { mean: 'name', meanFr: 'nom', say: 'JEE-na' },
  'lako':       { mean: 'your (name)', meanFr: 'ton (nom)', say: 'LA-ko' },
  'langu':      { mean: 'my (name)', meanFr: 'mon (nom)', say: 'LAN-goo' },
  'nani':       { mean: 'who', meanFr: 'qui', say: 'NA-nee' },
  'ni':         { mean: 'is, am, are', meanFr: 'est, suis', say: 'nee' },
  'karibu':     { mean: 'welcome', meanFr: 'bienvenue', say: 'ka-REE-boo' },
  'karibuni':   { mean: 'welcome (to many)', meanFr: 'bienvenue (à plusieurs)', say: 'ka-ree-BOO-nee' },
  'kwa':        { mean: 'with, by, to', meanFr: 'avec, par, à', say: 'kwa' },
  'heri':       { mean: 'blessing, good fortune', meanFr: 'bonheur', say: 'HEH-ree' },
  'herini':     { mean: 'blessing (to many)', meanFr: 'bonheur (à plusieurs)', say: 'heh-REE-nee' },
  'asante':     { mean: 'thank you', meanFr: 'merci', say: 'a-SAN-teh' },
  'asanteni':   { mean: 'thank you (to many)', meanFr: 'merci (à plusieurs)', say: 'a-san-TEH-nee' },
  'sana':       { mean: 'very, a lot', meanFr: 'très, beaucoup', say: 'SA-na' },
  'tafadhali':  { mean: 'please', meanFr: "s'il te plaît", say: 'ta-fa-DHA-lee' },
  'mlango':     { mean: 'door', meanFr: 'porte', say: 'm-LAN-go' },
  'taa':        { mean: 'lamp', meanFr: 'lampe', say: 'TA-a' },
  'chumba':     { mean: 'room', meanFr: 'chambre', say: 'CHOOM-ba' },
  'fungua':     { mean: 'open', meanFr: 'ouvrir', say: 'foon-GOO-a' },
  'funga':      { mean: 'close', meanFr: 'fermer', say: 'FOON-ga' },
  'washa':      { mean: 'switch on, light', meanFr: 'allumer', say: 'WA-sha' },
  'zima':       { mean: 'put out, switch off', meanFr: 'éteindre', say: 'ZEE-ma' },
  "ng'ombe":    { mean: 'cow', meanFr: 'vache', say: "NG'OM-beh" },
  'nyumba':     { mean: 'house', meanFr: 'maison', say: 'NYOOM-ba' },
  'ghali':      { mean: 'expensive', meanFr: 'cher', say: 'GHA-lee' },
  'chai':       { mean: 'tea', meanFr: 'thé', say: 'CHA-ee' },
  'ninaelewa':  { mean: 'I understand', meanFr: 'je comprends', say: 'nee-na-eh-LEH-wa' },
  'sielewi':    { mean: 'I do not understand', meanFr: 'je ne comprends pas', say: 'see-eh-LEH-wee' },
  'rudia':      { mean: 'repeat', meanFr: 'répéter', say: 'roo-DEE-a' },
  'pole':       { mean: 'sorry (for your trouble), slowly', meanFr: 'désolé (pour toi), doucement', say: 'POH-leh' },
  'soko':       { mean: 'market', meanFr: 'marché', say: 'SO-ko' },
  'sokoni':     { mean: 'at the market', meanFr: 'au marché', say: 'so-KO-nee' },
  'nyumbani':   { mean: 'at home', meanFr: 'à la maison', say: 'nyoom-BA-nee' },
  'shule':      { mean: 'school', meanFr: 'école', say: 'SHOO-leh' },
  'shuleni':    { mean: 'at school', meanFr: "à l'école", say: 'shoo-LEH-nee' },
  'kulia':      { mean: 'right', meanFr: 'droite', say: 'koo-LEE-a' },
  'kushoto':    { mean: 'left', meanFr: 'gauche', say: 'koo-SHO-to' },
  'moja':       { mean: 'one', meanFr: 'un', say: 'MO-ja' },
  'kiti':       { mean: 'chair', meanFr: 'chaise', say: 'KEE-tee' },
  'sanduku':    { mean: 'box, chest', meanFr: 'coffre', say: 'san-DOO-koo' },
  'liko':       { mean: 'it is (there)', meanFr: 'il est (là)', say: 'LEE-ko' },
  'wapi':       { mean: 'where', meanFr: 'où', say: 'WA-pee' },
  'nenda':      { mean: 'go', meanFr: 'va', say: 'NEN-da' },
  'pinda':      { mean: 'turn', meanFr: 'tourne', say: 'PEEN-da' },
  'rudi':       { mean: 'go back, return', meanFr: 'reviens', say: 'ROO-dee' },
  'nyuma':      { mean: 'behind, back', meanFr: 'derrière', say: 'NYOO-ma' },
  'weka':       { mean: 'put', meanFr: 'mets', say: 'WEH-ka' },
  'mpira':      { mean: 'ball', meanFr: 'ballon', say: 'm-PEE-ra' },
  'juu':        { mean: 'top, up', meanFr: 'haut', say: 'JOO-oo' },
  'ya':         { mean: 'of', meanFr: 'de', say: 'ya' },
  'chini':      { mean: 'under, down', meanFr: 'sous, en bas', say: 'CHEE-nee' },
  'ndani':      { mean: 'inside', meanFr: 'dedans', say: 'n-DA-nee' },
  'kando':      { mean: 'side', meanFr: 'côté', say: 'KAN-do' },
  'habari':     { mean: 'news, how are you', meanFr: 'nouvelles, comment ça va', say: 'ha-BA-ree' },
  'za':         { mean: 'of', meanFr: 'de', say: 'za' },
  'asubuhi':    { mean: 'morning', meanFr: 'matin', say: 'a-soo-BOO-hee' },
  'nzuri':      { mean: 'good, fine', meanFr: 'bien, bon', say: 'n-ZOO-ree' },
  'mchana':     { mean: 'afternoon, daytime', meanFr: 'après-midi, journée', say: 'm-CHA-na' },
  'jioni':      { mean: 'evening', meanFr: 'soir', say: 'jee-OH-nee' },
  'usiku':      { mean: 'night', meanFr: 'nuit', say: 'oo-SEE-koo' },
  'mwema':      { mean: 'good (night)', meanFr: 'bonne (nuit)', say: 'MWEH-ma' },
  'samahani':   { mean: 'excuse me, sorry', meanFr: 'excuse-moi, pardon', say: 'sa-ma-HA-nee' },
  'nipe':       { mean: 'give me', meanFr: 'donne-moi', say: 'NEE-peh' },
  'maji':       { mean: 'water', meanFr: 'eau', say: 'MA-jee' },
  'mzee':       { mean: 'elder, sir', meanFr: 'ancien, monsieur', say: 'm-ZEH-eh' },
  'mwanangu':   { mean: 'my child', meanFr: 'mon enfant', say: 'mwa-NAN-goo' },
  'wanangu':    { mean: 'my children', meanFr: 'mes enfants', say: 'wa-NAN-goo' },
  'tutaonana':  { mean: 'see you, we will meet', meanFr: 'à bientôt', say: 'too-ta-oh-NA-na' },
  'kesho':      { mean: 'tomorrow', meanFr: 'demain', say: 'KEH-sho' },
  'jana':       { mean: 'yesterday', meanFr: 'hier', say: 'JA-na' },
  'leo':        { mean: 'today', meanFr: "aujourd'hui", say: 'LEH-o' },
  'siku':       { mean: 'day', meanFr: 'jour', say: 'SEE-koo' },
  'umefanya':   { mean: 'you have done', meanFr: 'tu as fait', say: 'oo-meh-FA-nya' },
  'vizuri':     { mean: 'well', meanFr: 'bien', say: 'vee-ZOO-ree' },
  'sasa':       { mean: 'now', meanFr: 'maintenant', say: 'SA-sa' },
  'wewe':       { mean: 'you', meanFr: 'toi', say: 'WEH-weh' },
  'mwenyeji':   { mean: 'local, host', meanFr: 'enfant du pays, hôte', say: 'mweh-NYEH-jee' },
  'umeamkaje':  { mean: 'how did you wake up', meanFr: "comment t'es-tu réveillé", say: 'oo-meh-am-KA-jeh' },
  'salama':     { mean: 'peace, safely', meanFr: 'paix, en sécurité', say: 'sa-LA-ma' },
  'ndiyo':      { mean: 'yes', meanFr: 'oui', say: 'n-DEE-yo' },
  'hapana':     { mean: 'no', meanFr: 'non', say: 'ha-PA-na' },
  'kumekucha':  { mean: 'it has dawned', meanFr: "le jour s'est levé", say: 'koo-meh-KOO-cha' },
  'kaa':        { mean: 'sit', meanFr: 'assieds-toi', say: 'KA-a' },
  'jua':        { mean: 'sun', meanFr: 'soleil', say: 'JOO-a' },
  'joto':       { mean: 'heat', meanFr: 'chaleur', say: 'JO-to' },
  'kuna':       { mean: 'there is', meanFr: 'il y a', say: 'KOO-na' },
  'njoo':       { mean: 'come', meanFr: 'viens', say: 'N-JOH-o' },
  'hapa':       { mean: 'here', meanFr: 'ici', say: 'HA-pa' },
  'lete':       { mean: 'bring', meanFr: 'apporte', say: 'LEH-teh' },
  'pumzika':    { mean: 'rest', meanFr: 'repose-toi', say: 'poom-ZEE-ka' },
  'giza':       { mean: 'darkness', meanFr: 'obscurité', say: 'GEE-za' },
  'lala':       { mean: 'sleep', meanFr: 'dors', say: 'LA-la' },
  'choka':      { mean: 'get tired', meanFr: 'se fatiguer', say: 'CHO-ka' },
  'nimechoka':  { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'nee-meh-CHO-ka' },
  'nawe':       { mean: 'and you, you too', meanFr: 'toi aussi', say: 'NA-weh' },
  'pia':        { mean: 'also', meanFr: 'aussi', say: 'PEE-a' },
  'twende':     { mean: "let's go", meanFr: 'allons-y', say: 'TWEN-deh' },
  'simama':     { mean: 'stand up', meanFr: 'lève-toi', say: 'see-MA-ma' },
  'haya':       { mean: 'OK, all right', meanFr: "d'accord", say: 'HA-ya' },
  'nilikwenda': { mean: 'I went', meanFr: 'je suis allé', say: 'nee-lee-KWEN-da' },
  'beba':       { mean: 'carry', meanFr: 'porte', say: 'BEH-ba' },
  'kikapu':     { mean: 'basket', meanFr: 'panier', say: 'kee-KA-poo' },
  'changu':     { mean: 'my (basket)', meanFr: 'mon (panier)', say: 'CHAN-goo' },
  'unajua':     { mean: 'you know', meanFr: 'tu sais', say: 'oo-na-JOO-a' },
  'salamu':     { mean: 'greetings', meanFr: 'salutations', say: 'sa-LA-moo' },
  'shikamoo':   { mean: 'respectful greeting to an elder', meanFr: 'mes respects', say: 'shee-ka-MOH-o' },
  'marahaba':   { mean: 'delighted (reply to shikamoo)', meanFr: 'ravi (réponse)', say: 'ma-ra-HA-ba' },
  'bibi':       { mean: 'grandmother, lady', meanFr: 'grand-mère, madame', say: 'BEE-bee' },
  'babu':       { mean: 'grandfather', meanFr: 'grand-père', say: 'BA-boo' },
  'tende':      { mean: 'dates (fruit)', meanFr: 'dattes', say: 'TEN-deh' },
  'rafiki':     { mean: 'friend', meanFr: 'ami', say: 'ra-FEE-kee' },
  'amekuja':    { mean: 'he has come', meanFr: 'il est arrivé', say: 'a-meh-KOO-ja' },
  'mambo':      { mean: "things; what's up", meanFr: 'les choses ; quoi de neuf', say: 'MAM-bo' },
  'poa':        { mean: 'cool, fine', meanFr: 'cool', say: 'POH-a' },
  'safi':       { mean: 'clean, fine', meanFr: 'propre, nickel', say: 'SA-fee' },
  'gani':       { mean: 'what, which', meanFr: 'quel', say: 'GA-nee' },
  'je':         { mean: 'and? (question word)', meanFr: 'et ? (question)', say: 'jeh' },
  'na':         { mean: 'and, with', meanFr: 'et, avec', say: 'na' },
  'wazazi':     { mean: 'parents', meanFr: 'parents', say: 'wa-ZA-zee' },
  'mama':       { mean: 'mother', meanFr: 'mère', say: 'MA-ma' },
  'baba':       { mean: 'father', meanFr: 'père', say: 'BA-ba' },
  'peleka':     { mean: 'take (to)', meanFr: 'apporte (à)', say: 'peh-LEH-ka' },
  'aah':        { mean: 'ouch', meanFr: 'aïe', say: 'aah' },
  'mguu':       { mean: 'leg, foot', meanFr: 'jambe, pied', say: 'm-GOO-oo' },
  'wangu':      { mean: 'my', meanFr: 'mon', say: 'WAN-goo' },
  'hodi':       { mean: 'may I come in', meanFr: 'je peux entrer', say: 'HO-dee' },
  'mtoto':      { mean: 'child', meanFr: 'enfant', say: 'm-TOH-to' },
  'mwenye':     { mean: 'having, with', meanFr: 'qui a', say: 'MWEH-nyeh' },
  'adabu':      { mean: 'good manners', meanFr: 'bonnes manières', say: 'a-DA-boo' },
  'zawadi':     { mean: 'gift (also a name)', meanFr: 'cadeau (aussi un prénom)', say: 'za-WA-dee' },
  'unatoka':    { mean: 'you come from', meanFr: 'tu viens de', say: 'oo-na-TOH-ka' },
  // ── Stage 2 Nyumba ya Mzee (12/13). NEEDS native review. ──
  'apone':      { mean: 'may (he) prosper', meanFr: "qu'il prospère", say: 'a-POH-neh' },
  'chawa':      { mean: 'louse', meanFr: 'pou', say: 'CHA-wa' },
  'haba':       { mean: 'a little', meanFr: 'un peu', say: 'HA-ba' },
  'hakivunji':  { mean: 'it does not crush', meanFr: "il n'écrase pas", say: 'ha-kee-VOON-jee' },
  'hekima':     { mean: 'wisdom', meanFr: 'sagesse', say: 'heh-KEE-ma' },
  'hii':        { mean: 'this', meanFr: 'ce, cette', say: 'HEE-ee' },
  'hiki':       { mean: 'this (thing)', meanFr: 'ceci', say: 'HEE-kee' },
  'hujaza':     { mean: 'fills', meanFr: 'remplit', say: 'hoo-JA-za' },
  'huyu':       { mean: 'this (person)', meanFr: 'celui-ci', say: 'HOO-yoo' },
  'iko':        { mean: 'it is (there)', meanFr: 'il est (là)', say: 'EE-ko' },
  'kahawa':     { mean: 'coffee', meanFr: 'café', say: 'ka-HA-wa' },
  'kibaba':     { mean: 'small measure', meanFr: 'petite mesure', say: 'kee-BA-ba' },
  'kidole':     { mean: 'finger', meanFr: 'doigt', say: 'kee-DOH-leh' },
  'kimetokea':  { mean: 'it has happened', meanFr: "c'est arrivé", say: 'kee-meh-to-KEH-a' },
  'kimoja':     { mean: 'one (thing)', meanFr: 'un (objet)', say: 'kee-MO-ja' },
  'lini':       { mean: 'when', meanFr: 'quand', say: 'LEE-nee' },
  'mbele':      { mean: 'in front, ahead', meanFr: 'devant', say: 'm-BEH-leh' },
  'methali':    { mean: 'proverb', meanFr: 'proverbe', say: 'meh-THA-lee' },
  'mgeni':      { mean: 'guest', meanFr: 'invité', say: 'm-GEH-nee' },
  'moto':       { mean: 'hot, fire', meanFr: 'chaud, feu', say: 'MO-to' },
  'mvua':       { mean: 'rain', meanFr: 'pluie', say: 'm-VOO-a' },
  'mwendo':     { mean: 'journey, the way', meanFr: 'la marche', say: 'MWEN-do' },
  'ndio':       { mean: 'it is, that is', meanFr: "c'est", say: 'n-DEE-o' },
  'nini':       { mean: 'what', meanFr: 'quoi', say: 'NEE-nee' },
  'sababu':     { mean: 'reason', meanFr: 'raison', say: 'sa-BA-boo' },
  'sema':       { mean: 'say', meanFr: 'dis', say: 'SEH-ma' },
  'sikiliza':   { mean: 'listen', meanFr: 'écoute', say: 'see-kee-LEE-za' },
  'sikilizeni': { mean: 'listen (all of you)', meanFr: 'écoutez', say: 'see-kee-lee-ZEH-nee' },
  'starehe':    { mean: 'make yourself comfortable', meanFr: "mets-toi à l'aise", say: 'sta-REH-heh' },
  'tamu':       { mean: 'sweet, tasty', meanFr: 'sucré, bon', say: 'TA-moo' },
  'una':        { mean: 'you have', meanFr: 'tu as', say: 'OO-na' },
  'unaenda':    { mean: 'you are going', meanFr: 'tu vas', say: 'oo-na-EN-da' },
  'unauliza':   { mean: 'you ask', meanFr: 'tu demandes', say: 'oo-na-oo-LEE-za' },
  'utarudi':    { mean: 'you will come back', meanFr: 'tu reviendras', say: 'oo-ta-ROO-dee' },
}

export interface SwahiliPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const SWAHILI_PHRASES: Record<string, SwahiliPhrase> = {
  // Stage 1 Barazani (12/13), NEEDS native review
  'jina lako nani':    { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'your name is who', litFr: 'ton nom est qui' },
  'jina langu ni':     { mean: 'My name is', meanFr: "Je m'appelle", lit: 'my name is', litFr: 'mon nom est' },
  'kwa heri':          { mean: 'Goodbye', meanFr: 'Au revoir', lit: 'with blessing', litFr: 'avec bénédiction' },
  'kwa herini':        { mean: 'Goodbye (to many)', meanFr: 'Au revoir (à plusieurs)' },
  'tafadhali rudia':   { mean: 'Please say it again', meanFr: "Répète, s'il te plaît" },
  'moja kwa moja':     { mean: 'Straight on', meanFr: 'Tout droit', lit: 'one by one', litFr: 'un par un' },
  'habari za asubuhi': { mean: 'Good morning', meanFr: 'Bonjour (matin)', lit: 'news of the morning', litFr: 'nouvelles du matin' },
  'habari za mchana':  { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'news of the afternoon', litFr: "nouvelles de l'après-midi" },
  'habari za jioni':   { mean: 'Good evening', meanFr: 'Bonsoir', lit: 'news of the evening', litFr: 'nouvelles du soir' },
  'usiku mwema':       { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'a good night', litFr: 'une bonne nuit' },
  'lala salama':       { mean: 'Sleep well', meanFr: 'Dors bien', lit: 'sleep in peace', litFr: 'dors en paix' },
  'habari gani':       { mean: 'How are things?', meanFr: 'Comment ça va ?', lit: 'what news', litFr: 'quelles nouvelles' },
  'habari za nyumbani': { mean: 'How is the family?', meanFr: 'Comment va la famille ?', lit: 'news of home', litFr: 'nouvelles de la maison' },
  'vizuri sana':       { mean: 'Very well', meanFr: 'Très bien' },
  'pole sana':         { mean: 'So sorry', meanFr: 'Vraiment désolé' },
  'njoo hapa':         { mean: 'Come here', meanFr: 'Viens ici' },
  'lete maji':         { mean: 'Bring water', meanFr: "Apporte de l'eau" },
  'asante sana':       { mean: 'Thank you very much', meanFr: 'Merci beaucoup' },
  'mtoto mwenye adabu': { mean: 'A well-mannered child', meanFr: 'Un enfant bien élevé', lit: 'a child with manners', litFr: 'un enfant qui a des manières' },
  // Stage 2 Nyumba ya Mzee (12/13), NEEDS native review
  'haba na haba hujaza kibaba': { mean: 'Little by little fills the measure', meanFr: 'Petit à petit on remplit la mesure' },
  'pole pole ndio mwendo': { mean: 'Slowly is the way', meanFr: "Doucement, c'est le chemin" },
  'kidole kimoja hakivunji chawa': { mean: 'One finger cannot crush a louse', meanFr: "Un doigt seul n'écrase pas un pou" },
  'mgeni njoo mwenyeji apone': { mean: 'Guest come, so the host may prosper', meanFr: "Invité, viens, pour que l'hôte prospère" },
  'huyu ni nani':      { mean: 'Who is this?', meanFr: 'Qui est-ce ?' },
  'hiki ni nini':      { mean: 'What is this?', meanFr: "Qu'est-ce que c'est ?" },
  'kwa nini':          { mean: 'Why?', meanFr: 'Pourquoi ?', lit: 'for what', litFr: 'pour quoi' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface SwahiliAlso { main: string; also: string[]; note: string; noteFr: string }
export const SWAHILI_ALSO: Record<string, SwahiliAlso> = {
  'karibu':   { main: 'welcome', also: ['come in', "you're welcome", 'near'], note: "karibu = welcome, come in, you're welcome (after asante), and near", noteFr: 'karibu = bienvenue, entre, de rien (après asante), et près' },
  'pole':     { main: 'sorry (sympathy)', also: ['slowly', 'gently'], note: 'pole = sorry for your trouble; pole pole = slowly', noteFr: 'pole = désolé pour toi ; pole pole = doucement' },
  'habari':   { main: 'news', also: ['how are you', 'hello'], note: 'habari = news; Habari? = how are you?', noteFr: 'habari = nouvelles ; Habari ? = comment ça va ?' },
  'samahani': { main: 'excuse me', also: ['sorry', "i'm sorry"], note: 'samahani = excuse me, and sorry for a fault', noteFr: 'samahani = excuse-moi, et pardon pour une faute' },
  'mama':     { main: 'mother', also: ['madam', 'mrs'], note: 'mama = mother, and a polite way to address a woman', noteFr: 'mama = mère, et une façon polie de s\'adresser à une femme' },
  'nzuri':    { main: 'good', also: ['fine', 'nice', 'well'], note: 'nzuri = good, fine (the answer to Habari?)', noteFr: 'nzuri = bon, bien' },
  'kaa':      { main: 'sit', also: ['stay', 'live'], note: 'kaa = sit, also stay / live (unakaa wapi? = where do you live?)', noteFr: 'kaa = s\'asseoir, aussi rester / habiter' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const swahiliKey = strip;

export function swahiliPhrase(text: string): SwahiliPhrase | undefined {
  return SWAHILI_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Swahili phrase; null when a word isn't in the list. */
export function swahiliBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = SWAHILI_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Swahili phrase that says it. */
export function swahiliFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(SWAHILI_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(SWAHILI_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
