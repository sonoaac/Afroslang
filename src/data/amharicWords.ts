// ── Amharic word list for the talking guide (12/17, the Igbo blueprint: igboWords.ts) ────────────────────────────
// Every word the new Amharic course uses (art/lessons/amharic_*.py), keyed in Ge'ez (fidel), with its meaning and the
// everyday Latin spelling as the "say it" guide (from src/utils/ethiopic.ts: ሰላም selam, እንጀራ injera). The app shows the
// Latin UNDER the Ge'ez (src/components/ui/Geez.tsx) and accepts typed Latin answers.
// Sources: Wiktionary (kaikki dump), the Wikivoyage phrasebook, the FSI Amharic Basic Course (1964); check
// notes/amharic-dictionary-check.md (Downloads/Afroslang_tests/amharic_dict/amdict.py). NEEDS native review.
export interface AmharicWord { mean: string; meanFr: string; say: string }
export const AMHARIC_WORDS: Record<string, AmharicWord> = {
  // ── Stage 1 (12/17). NEEDS native review. ──
  // ── Stage 1 Adebabay (12/17). NEEDS native review. ──
  'ሰላም':        { mean: 'peace, hello', meanFr: 'paix, bonjour', say: 'selam' },
  'ጤና':         { mean: 'health', meanFr: 'santé', say: 'tena' },
  'ይስጥልኝ':      { mean: 'may (God) give you, for me', meanFr: 'que (Dieu) vous donne, pour moi', say: 'yistilgn' },
  'ነው':         { mean: 'is', meanFr: 'est', say: 'new' },
  'ደህና':        { mean: 'well, fine', meanFr: 'bien', say: 'dehna' },
  'ነኝ':         { mean: 'I am', meanFr: 'je suis', say: 'negn' },
  'ነን':         { mean: 'we are', meanFr: 'nous sommes', say: 'nen' },
  'ናችሁ':        { mean: 'you are (many)', meanFr: 'vous êtes (plusieurs)', say: 'nachhu' },
  'ነዎት':        { mean: 'you are (polite)', meanFr: 'vous êtes (poli)', say: 'newot' },
  'እግዚአብሔር':    { mean: 'God', meanFr: 'Dieu', say: 'igziabher' },
  'ይመስገን':      { mean: 'be praised, thanks be', meanFr: 'soit loué', say: 'yimesgen' },
  'ስም':         { mean: 'name', meanFr: 'nom', say: 'sim' },
  'ስሜ':         { mean: 'my name', meanFr: 'mon nom', say: 'sime' },
  'ስምዎ':        { mean: 'your name (polite)', meanFr: 'votre nom', say: 'simwo' },
  'ማን':         { mean: 'who', meanFr: 'qui', say: 'man' },
  'አመሰግናለሁ':    { mean: 'thank you, I thank', meanFr: 'merci, je remercie', say: 'amesegnalehu' },
  'ሜሮን':        { mean: "Meron (a girl's name)", meanFr: 'Meron (prénom de fille)', say: 'meron' },
  'ይኸው':        { mean: 'here it is', meanFr: 'voici', say: 'yihew' },
  'በር':         { mean: 'door', meanFr: 'porte', say: 'ber' },
  'በሩን':        { mean: 'the door (object)', meanFr: 'la porte (objet)', say: 'berun' },
  'መብራት':       { mean: 'light, lamp', meanFr: 'lumière, lampe', say: 'mebrat' },
  'መብራቱን':      { mean: 'the light (object)', meanFr: 'la lumière (objet)', say: 'mebratun' },
  'ክፍል':        { mean: 'room', meanFr: 'pièce, chambre', say: 'kifl' },
  'ይክፈቱ':       { mean: 'open (polite)', meanFr: 'ouvrez', say: 'yikfetu' },
  'ይዝጉ':        { mean: 'close (polite)', meanFr: 'fermez', say: 'yizgu' },
  'ያብሩ':        { mean: 'switch on (polite)', meanFr: 'allumez', say: 'yabru' },
  'ያጥፉ':        { mean: 'switch off, put out (polite)', meanFr: 'éteignez', say: 'yatfu' },
  'ጨለማ':        { mean: 'darkness, dark', meanFr: 'obscurité, sombre', say: 'chelema' },
  'በጣም':        { mean: 'very', meanFr: 'très', say: 'betam' },
  'ምንም':        { mean: 'nothing, anything', meanFr: 'rien', say: 'minm' },
  'አይደለም':      { mean: 'it is not', meanFr: "ce n'est pas", say: 'aydelem' },
  'ጥሩ':         { mean: 'good', meanFr: 'bon', say: 'tiru' },
  'ውሃ':         { mean: 'water', meanFr: 'eau', say: 'wuha' },
  'ወተት':        { mean: 'milk', meanFr: 'lait', say: 'wetet' },
  'ይነሱ':        { mean: 'stand up (polite)', meanFr: 'levez-vous', say: 'yinesu' },
  'ገባኝ':        { mean: 'I understand', meanFr: 'je comprends', say: 'gebagn' },
  'አልገባኝም':     { mean: 'I do not understand', meanFr: 'je ne comprends pas', say: 'algebagnm' },
  'እባክዎ':       { mean: 'please (polite)', meanFr: "s'il vous plaît", say: 'ibakwo' },
  'ይድገሙ':       { mean: 'repeat (polite)', meanFr: 'répétez', say: 'yidgemu' },
  'ቀስ':         { mean: 'slow, gently', meanFr: 'doucement', say: 'kes' },
  'ብለው':        { mean: 'saying (ቀስ ብለው = slowly)', meanFr: 'en disant (ቀስ ብለው = doucement)', say: 'bilew' },
  'ገበያ':        { mean: 'market', meanFr: 'marché', say: 'gebeya' },
  'ገበያው':       { mean: 'the market', meanFr: 'le marché', say: 'gebeyaw' },
  'የት':         { mean: 'where', meanFr: 'où', say: 'yet' },
  'ትምህርት':      { mean: 'learning, lesson', meanFr: 'apprentissage, leçon', say: 'timhirt' },
  'ቤት':         { mean: 'house, home', meanFr: 'maison', say: 'bet' },
  'ቀኝ':         { mean: 'right', meanFr: 'droite', say: 'kegn' },
  'ግራ':         { mean: 'left', meanFr: 'gauche', say: 'gira' },
  'በቀጥታ':       { mean: 'straight', meanFr: 'tout droit', say: 'beketta' },
  'ይሂዱ':        { mean: 'go (polite)', meanFr: 'allez', say: 'yihidu' },
  'ወደ':         { mean: 'to, towards', meanFr: 'vers', say: 'wede' },
  'ይታጠፉ':       { mean: 'turn (polite)', meanFr: 'tournez', say: 'yitatefu' },
  'ይመለሱ':       { mean: 'go back (polite)', meanFr: 'retournez', say: 'yimelesu' },
  'ኳሱን':        { mean: 'the ball (object)', meanFr: 'le ballon (objet)', say: 'kwasun' },
  'ወንበር':       { mean: 'chair', meanFr: 'chaise', say: 'wenber' },
  'ወንበሩ':       { mean: 'the chair', meanFr: 'la chaise', say: 'wenberu' },
  'ላይ':         { mean: 'on', meanFr: 'sur', say: 'lay' },
  'ስር':         { mean: 'under', meanFr: 'sous', say: 'sir' },
  'ሳጥን':        { mean: 'box, chest', meanFr: 'boîte, coffre', say: 'satn' },
  'ሳጥኑ':        { mean: 'the box', meanFr: 'la boîte', say: 'satnu' },
  'ውስጥ':        { mean: 'inside, in', meanFr: 'dedans, dans', say: 'wust' },
  'አጠገብ':       { mean: 'beside, near', meanFr: 'à côté', say: 'ategeb' },
  'ያድርጉ':       { mean: 'put (polite)', meanFr: 'mettez', say: 'yadrigu' },
  'እንደምን':      { mean: 'how', meanFr: 'comment', say: 'indemn' },
  'አደሩ':        { mean: 'you spent the night (polite)', meanFr: 'vous avez passé la nuit', say: 'aderu' },
  'ዋሉ':         { mean: 'you spent the day (polite)', meanFr: 'vous avez passé la journée', say: 'walu' },
  'አመሹ':        { mean: 'you spent the evening (polite)', meanFr: 'vous avez passé la soirée', say: 'ameshu' },
  'እደሩ':        { mean: 'spend the night (polite)', meanFr: 'passez la nuit', say: 'ideru' },
  'ይቅርታ':       { mean: 'sorry, excuse me', meanFr: 'pardon, excusez-moi', say: 'yikrita' },
  'ይስጡኝ':       { mean: 'give me (polite)', meanFr: 'donnez-moi', say: 'yistugn' },
  'ጋሽ':         { mean: 'sir (to an older man)', meanFr: 'monsieur (à un homme âgé)', say: 'gash' },
  'ነገ':         { mean: 'tomorrow', meanFr: 'demain', say: 'nege' },
  'እንገናኝ':      { mean: 'let us meet', meanFr: 'rencontrons-nous', say: 'ingenagn' },
  'እሺ':         { mean: 'OK, all right', meanFr: "d'accord", say: 'ishi' },
  'ቻው':         { mean: 'bye', meanFr: 'salut', say: 'chaw' },
  'ጎበዝ':        { mean: 'clever, well done', meanFr: 'malin, bravo', say: 'gobez' },
  'ጠዋት':        { mean: 'morning', meanFr: 'le matin', say: 'tewat' },
  'አዎ':         { mean: 'yes', meanFr: 'oui', say: 'awo' },
  'አይ':         { mean: 'no', meanFr: 'non', say: 'ay' },
  'ቡና':         { mean: 'coffee', meanFr: 'café', say: 'buna' },
  'ይቀመጡ':       { mean: 'sit down (polite)', meanFr: 'asseyez-vous', say: 'yikemetu' },
  'ዛሬ':         { mean: 'today', meanFr: "aujourd'hui", say: 'zare' },
  'ቀን':         { mean: 'day, daytime', meanFr: 'jour, journée', say: 'ken' },
  'ሞቃት':        { mean: 'hot', meanFr: 'chaud', say: 'mokat' },
  'ወደዚህ':       { mean: 'here, this way', meanFr: 'par ici', say: 'wedezih' },
  'ይምጡ':        { mean: 'come (polite)', meanFr: 'venez', say: 'yimtu' },
  'ያምጡ':        { mean: 'bring (polite)', meanFr: 'apportez', say: 'yamtu' },
  'ያርፉ':        { mean: 'rest (polite)', meanFr: 'reposez-vous', say: 'yarfu' },
  'ማታ':         { mean: 'evening', meanFr: 'le soir', say: 'mata' },
  'ሌሊት':        { mean: 'night', meanFr: 'la nuit', say: 'lelit' },
  'ደክሞኛል':      { mean: 'I am tired', meanFr: 'je suis fatigué', say: 'dekmognal' },
  'እርስዎ':       { mean: 'you (polite)', meanFr: 'vous (poli)', say: 'irsiwo' },
  'እርስዎም':      { mean: 'you too (polite)', meanFr: 'vous aussi', say: 'irsiwom' },
  'ትናንት':       { mean: 'yesterday', meanFr: 'hier', say: 'tinant' },
  'እንሂድ':       { mean: "let's go", meanFr: 'allons-y', say: 'inhid' },
  'ቅርጫት':       { mean: 'basket', meanFr: 'panier', say: 'kirchat' },
  'ቅርጫቱን':      { mean: 'the basket (object)', meanFr: 'le panier (objet)', say: 'kirchatun' },
  'እመጣለሁ':      { mean: 'I will come', meanFr: 'je viendrai', say: 'imetalehu' },
  'ሄድኩ':        { mean: 'I went', meanFr: 'je suis allé', say: 'hedku' },
  'ይውሰዱ':       { mean: 'take (polite)', meanFr: 'prenez', say: 'yiwsedu' },
  'በደንብ':       { mean: 'well, properly', meanFr: 'bien, comme il faut', say: 'bedenb' },
  'ሰላምታ':       { mean: 'greeting, regards', meanFr: 'salutation', say: 'selamta' },
  'ያቀርባሉ':      { mean: 'you offer, you present (polite)', meanFr: 'vous présentez', say: 'yakerbalu' },
  'ጓደኛ':        { mean: 'friend', meanFr: 'ami', say: 'gwadegna' },
  'ጓደኛዬ':       { mean: 'my friend', meanFr: 'mon ami', say: 'gwadegnaye' },
  'ልጅ':         { mean: 'child', meanFr: 'enfant', say: 'lij' },
  'ልጆች':        { mean: 'children', meanFr: 'enfants', say: 'lijoch' },
  'አንተ':        { mean: 'you (to a boy or man)', meanFr: 'tu (à un garçon)', say: 'ante' },
  'እንኳን':       { mean: 'good that, even', meanFr: 'heureusement que', say: 'inkwan' },
  'መጡ':         { mean: 'you came (polite)', meanFr: 'vous êtes venu', say: 'metu' },
  'አባት':        { mean: 'father', meanFr: 'père', say: 'abat' },
  'እናት':        { mean: 'mother', meanFr: 'mère', say: 'inat' },
  'አያት':        { mean: 'grandparent', meanFr: 'grand-parent', say: 'ayat' },
  'እትዬ':        { mean: 'madam (to an older woman)', meanFr: 'madame (à une femme âgée)', say: 'itye' },
  'አጎት':        { mean: 'uncle', meanFr: 'oncle', say: 'agot' },
  'አክስት':       { mean: 'aunt', meanFr: 'tante', say: 'aksit' },
  'ሁላችሁም':      { mean: 'all of you', meanFr: 'vous tous', say: 'hulachhum' },
  'ልሂድ':        { mean: 'let me go, I must go', meanFr: 'que je parte', say: 'lihid' },
  'ይሁኑ':        { mean: 'be (polite)', meanFr: 'soyez', say: 'yihunu' },
  'መጣሁ':        { mean: 'I have come', meanFr: 'je suis venu', say: 'metahu' },
  'ቤተሰብ':       { mean: 'family', meanFr: 'famille', say: 'beteseb' },
  'እናትዎ':       { mean: 'your mother (polite)', meanFr: 'votre mère', say: 'inatwo' },
  'ለእናትዎ':      { mean: 'to your mother (polite)', meanFr: 'à votre mère', say: 'leinatwo' },
  'አይዞህ':       { mean: 'take heart (to a boy)', meanFr: 'courage (à un garçon)', say: 'ayzoh' },
  'ይሻልዎታል':     { mean: 'you will get better (polite)', meanFr: 'vous irez mieux', say: 'yishalwotal' },
  'የሰፈር':       { mean: 'of the neighbourhood', meanFr: 'du quartier', say: 'yesefer' },
  'ዳዊት':        { mean: "Dawit (a boy's name)", meanFr: 'Dawit (prénom de garçon)', say: 'dawit' },
  'ተስፋዬ':       { mean: "Tesfaye (a man's name: my hope)", meanFr: 'Tesfaye (prénom : mon espoir)', say: 'tesfaye' },
}

export interface AmharicPhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const AMHARIC_PHRASES: Record<string, AmharicPhrase> = {
  // ── Stage 1 (12/17). NEEDS native review. ──
  // Stage 1 Adebabay (12/17), NEEDS native review
  'ሰላም ነው':            { mean: 'How are you?', meanFr: 'Ça va ?', lit: 'is it peace', litFr: 'est-ce la paix' },
  'ደህና ነኝ':            { mean: 'I am fine', meanFr: 'Je vais bien', lit: 'well I am', litFr: 'bien je suis' },
  'እግዚአብሔር ይመስገን':     { mean: 'Thank God (I am fine)', meanFr: 'Dieu merci (ça va)', lit: 'God be praised', litFr: 'Dieu soit loué' },
  'ጤና ይስጥልኝ':          { mean: 'Hello (polite)', meanFr: 'Bonjour (poli)', lit: 'may he give you health for me', litFr: "qu'il vous donne la santé pour moi" },
  'ስምዎ ማን ነው':         { mean: 'What is your name?', meanFr: 'Comment vous appelez-vous ?', lit: 'your name who is', litFr: 'votre nom qui est' },
  'ስሜ ሜሮን ነው':         { mean: 'My name is Meron', meanFr: "Je m'appelle Meron", lit: 'my name Meron is', litFr: 'mon nom Meron est' },
  'በጣም አመሰግናለሁ':       { mean: 'Thank you very much', meanFr: 'Merci beaucoup' },
  'ምንም አይደለም':         { mean: 'It is nothing, you are welcome', meanFr: "Ce n'est rien, de rien", lit: 'nothing it is not', litFr: "rien ce n'est pas" },
  'በሩን ይዝጉ':           { mean: 'Close the door', meanFr: 'Fermez la porte' },
  'በሩን ይክፈቱ':          { mean: 'Open the door', meanFr: 'Ouvrez la porte' },
  'መብራቱን ያብሩ':         { mean: 'Switch on the light', meanFr: 'Allumez la lumière' },
  'መብራቱን ያጥፉ':         { mean: 'Switch off the light', meanFr: 'Éteignez la lumière' },
  'ጨለማ ነው':            { mean: 'It is dark', meanFr: 'Il fait sombre' },
  'ጥሩ ነው':             { mean: 'It is good', meanFr: "C'est bien" },
  'እባክዎ ይድገሙ':         { mean: 'Please say it again', meanFr: "Répétez, s'il vous plaît" },
  'ቀስ ብለው':            { mean: 'Slowly', meanFr: 'Doucement' },
  'ገበያው የት ነው':        { mean: 'Where is the market?', meanFr: 'Où est le marché ?' },
  'ትምህርት ቤት':          { mean: 'School', meanFr: 'École', lit: 'learning house', litFr: 'maison du savoir' },
  'በቀጥታ ይሂዱ':          { mean: 'Go straight', meanFr: 'Allez tout droit' },
  'ወደ ቀኝ ይታጠፉ':        { mean: 'Turn right', meanFr: 'Tournez à droite' },
  'ወደ ግራ ይታጠፉ':        { mean: 'Turn left', meanFr: 'Tournez à gauche' },
  'ወደ ቤት ይመለሱ':        { mean: 'Go back home', meanFr: 'Rentrez à la maison' },
  'ኳሱን ወንበሩ ላይ ያድርጉ':  { mean: 'Put the ball on the chair', meanFr: 'Mettez le ballon sur la chaise' },
  'ኳሱን ወንበሩ ስር ያድርጉ':  { mean: 'Put the ball under the chair', meanFr: 'Mettez le ballon sous la chaise' },
  'ኳሱን ሳጥኑ ውስጥ ያድርጉ':  { mean: 'Put the ball in the box', meanFr: 'Mettez le ballon dans la boîte' },
  'ኳሱን ወንበሩ አጠገብ ያድርጉ': { mean: 'Put the ball beside the chair', meanFr: 'Mettez le ballon à côté de la chaise' },
  'እንደምን አደሩ':         { mean: 'Good morning', meanFr: 'Bonjour (le matin)', lit: 'how did you spend the night', litFr: 'comment avez-vous passé la nuit' },
  'እንደምን ዋሉ':          { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'how did you spend the day', litFr: 'comment avez-vous passé la journée' },
  'እንደምን አመሹ':         { mean: 'Good evening', meanFr: 'Bonsoir', lit: 'how did you spend the evening', litFr: 'comment avez-vous passé la soirée' },
  'ደህና እደሩ':           { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'spend the night well', litFr: 'passez une bonne nuit' },
  'እባክዎ ውሃ ይስጡኝ':      { mean: 'Please give me water', meanFr: "Donnez-moi de l'eau, s'il vous plaît" },
  'ነገ እንገናኝ':          { mean: 'See you tomorrow', meanFr: 'À demain', lit: 'tomorrow let us meet', litFr: 'demain rencontrons-nous' },
  'በጣም ጥሩ':            { mean: 'Very good', meanFr: 'Très bien' },
  'ዛሬ ሰላም ነው':         { mean: 'Is all well today?', meanFr: "Tout va bien aujourd'hui ?" },
  'ሞቃት ነው':            { mean: 'It is hot', meanFr: 'Il fait chaud' },
  'ወደዚህ ይምጡ':          { mean: 'Come here', meanFr: 'Venez ici' },
  'ውሃ ያምጡ':            { mean: 'Bring water', meanFr: "Apportez de l'eau" },
  'ነገ እመጣለሁ':          { mean: 'I will come tomorrow', meanFr: 'Je viendrai demain' },
  'ትናንት ገበያ ሄድኩ':      { mean: 'Yesterday I went to the market', meanFr: 'Hier je suis allé au marché' },
  'ቅርጫቱን ይውሰዱ':        { mean: 'Take the basket', meanFr: 'Prenez le panier' },
  'በደንብ ሰላምታ ያቀርባሉ':   { mean: 'You greet well', meanFr: 'Vous saluez bien' },
  'እንኳን ደህና መጡ':       { mean: 'Welcome', meanFr: 'Bienvenue', lit: 'good that you came well', litFr: 'heureux que vous soyez bien venu' },
  'ሰላም ናችሁ':           { mean: 'How are you all?', meanFr: 'Comment allez-vous tous ?' },
  'ደህና ነን':            { mean: 'We are fine', meanFr: 'Nous allons bien' },
  'ሰላም ሁላችሁም':         { mean: 'Hello everyone', meanFr: 'Bonjour à tous' },
  'ደህና ይሁኑ':           { mean: 'Goodbye (polite)', meanFr: 'Au revoir (poli)', lit: 'be well', litFr: 'portez-vous bien' },
  'ቤተሰብ ደህና ነው':       { mean: 'Is the family well?', meanFr: 'La famille va bien ?' },
  'ለእናትዎ ሰላምታ':        { mean: 'Greetings to your mother', meanFr: 'Mes salutations à votre mère' },
  'ጥሩ ልጅ ነዎት':         { mean: 'You are a good child', meanFr: 'Vous êtes un bon enfant' },
  'የሰፈር ልጅ':           { mean: 'Child of the neighbourhood', meanFr: 'Enfant du quartier' },
  'ቡና ይውሰዱ':           { mean: 'Take some coffee', meanFr: 'Prenez du café' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface AmharicAlso { main: string; also: string[]; note: string; noteFr: string }
export const AMHARIC_ALSO: Record<string, AmharicAlso> = {
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”።፣፤፧]/g, '').replace(/\s+/g, ' ').trim();
export const amharicKey = strip;

export function amharicPhrase(text: string): AmharicPhrase | undefined {
  return AMHARIC_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Amharic phrase; null when a word isn't in the list. */
export function amharicBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = AMHARIC_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Amharic phrase that says it. */
export function amharicFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(AMHARIC_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(AMHARIC_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
