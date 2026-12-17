// ── Mooré word list for the talking guide (12/17, the Igbo blueprint: igboWords.ts) ─────────────────────────────
// Every word the new Mooré course uses (art/lessons/moore_*.py), with its meaning and an English-style "say it" guide.
// Mooré of Burkina Faso in the official Latin spelling: ɛ = open e (bed), ɩ = open i (between bit and bet), ʋ = open u (put);
// a tilde = a nasal vowel (ã ẽ ĩ õ ũ); double vowels are long. Tones are not written; say-it guides put the stressed syllable in CAPS.
// Sources: art/MOORE_RESEARCH.md (SIL Mooré dictionary 2021 + FSI Moré course); check notes/moore-dictionary-check.md. NEEDS native review.
export interface MooreWord { mean: string; meanFr: string; say: string }
export const MOORE_WORDS: Record<string, MooreWord> = {
  // ── Stage 1 Tẽn-sʋka (12/17). NEEDS native review. ──
  'a':          { mean: 'before a name', meanFr: 'devant un prénom', say: 'a' },
  'ayo':        { mean: 'no', meanFr: 'non', say: 'a-YOH' },
  'ba':         { mean: 'father', meanFr: 'père', say: 'ba' },
  'bala':       { mean: 'only', meanFr: 'seulement', say: 'BA-la' },
  'balle':      { mean: 'ball', meanFr: 'ballon', say: 'BAL-leh' },
  'ballã':      { mean: 'the ball', meanFr: 'le ballon', say: 'bal-LAN' },
  'barka':      { mean: 'thank you', meanFr: 'merci', say: 'BAR-ka' },
  'bee':        { mean: 'is there', meanFr: 'il y a', say: 'beh' },
  'beoogo':     { mean: 'tomorrow', meanFr: 'demain', say: 'beh-OH-go' },
  'biiga':      { mean: 'child', meanFr: 'enfant', say: 'BEE-ga' },
  'biig':       { mean: 'child', meanFr: 'enfant', say: 'beeg' },
  'bilfu':      { mean: 'a little', meanFr: 'un peu', say: 'BIL-foo' },
  'bilf-bilfu': { mean: 'slowly', meanFr: 'doucement', say: 'bilf-BIL-foo' },
  'boata':      { mean: 'box', meanFr: 'boîte', say: 'bo-A-ta' },
  'boatã':      { mean: 'the box', meanFr: 'la boîte', say: 'bo-a-TAN' },
  'bugum':      { mean: 'fire, light', meanFr: 'feu, lumière', say: 'BOO-goom' },
  'bugmã':      { mean: 'the light, the fire', meanFr: 'la lumière, le feu', say: 'boog-MAN' },
  'bãane':      { mean: 'in peace', meanFr: 'en paix', say: 'BAAN-neh (nasal a)' },
  'bõe':        { mean: 'what', meanFr: 'quoi', say: 'bohn (nasal o)' },
  'bĩisim':     { mean: 'milk', meanFr: 'lait', say: 'BEEN-sim (nasal ee)' },
  'bɛɛ':        { mean: 'where is', meanFr: 'où est', say: 'beh' },
  'd':          { mean: 'we', meanFr: 'nous', say: 'd' },
  'fo':         { mean: 'you, your', meanFr: 'tu, ton', say: 'foh' },
  'fãa':        { mean: 'all', meanFr: 'tous', say: 'fahn (nasal a)' },
  'fɩtla':      { mean: 'lamp', meanFr: 'lampe', say: 'FIT-la' },
  'goabga':     { mean: 'left', meanFr: 'gauche', say: 'go-AB-ga' },
  'goeele':     { mean: 'chair', meanFr: 'chaise', say: 'go-EH-leh' },
  'goeelã':     { mean: 'the chair', meanFr: 'la chaise', say: 'go-eh-LAN' },
  'gãneg-y':    { mean: 'lay you down', meanFr: 'vous coucher', say: 'GAH-neg-ee (nasal a)' },
  'gõdg':       { mean: 'turn', meanFr: 'tourne', say: 'gond-g (nasal o)' },
  'gũndgu':     { mean: 'basket', meanFr: 'panier', say: 'GOOND-goo (nasal oo)' },
  'gũs':        { mean: 'sleep', meanFr: 'dormir', say: 'goons (nasal oo)' },
  'ka':         { mean: 'not; here', meanFr: 'ne pas ; ici', say: 'ka' },
  'kabr':       { mean: 'excuse me', meanFr: 'pardon', say: 'kabr' },
  'kamba':      { mean: 'children', meanFr: 'enfants', say: 'KAM-ba' },
  'kiis':       { mean: 'put out', meanFr: 'éteins', say: 'kees' },
  'koom':       { mean: 'water', meanFr: 'eau', say: 'kohm' },
  'koomã':      { mean: 'the water', meanFr: "l'eau", say: 'koh-MAN' },
  'kuili':      { mean: 'go home', meanFr: 'rentrer chez soi', say: 'KWEE-lee' },
  'kõ-d':       { mean: 'give us', meanFr: 'nous donner', say: 'kohn-d (nasal o)' },
  'kõ-m':       { mean: 'give me', meanFr: 'donne-moi', say: 'kohn-m (nasal o)' },
  'kʋɩlenga':   { mean: 'door', meanFr: 'porte', say: 'kwi-LEN-ga' },
  'kʋɩlengã':   { mean: 'the door', meanFr: 'la porte', say: 'kwi-len-GAN' },
  'kẽng':       { mean: 'go', meanFr: 'va', say: 'keng (nasal e)' },
  'kẽnge':      { mean: 'go', meanFr: 'aller', say: 'KENG-eh (nasal e)' },
  'kẽnga':      { mean: 'went', meanFr: 'est allé', say: 'KENG-ga (nasal e)' },
  'la':         { mean: 'is', meanFr: 'est', say: 'la' },
  'laafɩ':      { mean: 'health, peace', meanFr: 'santé, paix', say: 'LAA-fi' },
  'lebg':       { mean: 'go back', meanFr: 'retourne', say: 'lebg' },
  'lekolle':    { mean: 'school', meanFr: 'école', say: 'leh-KOL-leh' },
  'lika':       { mean: 'dark', meanFr: 'sombre', say: 'LEE-ka' },
  'looge':      { mean: 'leave', meanFr: 'partir', say: 'LOH-geh' },
  'm':          { mean: 'I, me', meanFr: 'je, moi', say: 'm' },
  'ma':         { mean: 'mother', meanFr: 'mère', say: 'ma' },
  'mam':        { mean: 'I, my', meanFr: 'je, mon', say: 'mam' },
  'maneg':      { mean: 'again', meanFr: 'encore', say: 'MA-neg' },
  'maan-m':     { mean: 'do for me', meanFr: 'fais-moi', say: 'maan-m' },
  'n':          { mean: 'and, then', meanFr: 'et, puis', say: 'n' },
  'n-ye':       { mean: 'yes', meanFr: 'oui', say: 'n-YEH' },
  'na':         { mean: 'will', meanFr: 'va (futur)', say: 'na' },
  'naaba':      { mean: "chief; a man's answer to a greeting", meanFr: "chef ; réponse d'un homme à une salutation", say: 'NAA-ba' },
  'ne':         { mean: 'with', meanFr: 'avec', say: 'neh' },
  'neba':       { mean: 'people', meanFr: 'les gens', say: 'NEH-ba' },
  'nindaare':   { mean: 'another day', meanFr: 'un autre jour', say: 'nin-DAA-reh' },
  'ning':       { mean: 'put', meanFr: 'mets', say: 'ning' },
  'noaga':      { mean: "Noaga (a boy's name)", meanFr: 'Noaga (prénom de garçon)', say: 'no-A-ga' },
  'pag':        { mean: 'close', meanFr: 'ferme', say: 'pag' },
  'pak':        { mean: 'open', meanFr: 'ouvre', say: 'pak' },
  'pʋgdba':     { mean: "aunt (father's sister)", meanFr: 'tante (sœur du père)', say: 'PUG-dba' },
  'pʋgẽ':       { mean: 'inside', meanFr: 'dedans', say: 'pu-GEN (nasal e)' },
  'pʋʋs':       { mean: 'greet', meanFr: 'salue', say: 'poos' },
  'pʋʋsda':     { mean: 'greet (are greeting)', meanFr: 'salues', say: 'POOS-da' },
  'raaga':      { mean: 'market', meanFr: 'marché', say: 'RAA-ga' },
  'raagã':      { mean: 'the market', meanFr: 'le marché', say: 'raa-GAN' },
  'rasmata':    { mean: "Rasmata (a girl's name)", meanFr: 'Rasmata (prénom de fille)', say: 'ras-MA-ta' },
  'roogo':      { mean: 'room, house', meanFr: 'chambre, case', say: 'ROH-go' },
  'rãmba':      { mean: 'the people of', meanFr: 'les gens de', say: 'RAM-ba (nasal a)' },
  'rãmbã':      { mean: 'the people of', meanFr: 'les gens de', say: 'ram-BAN (nasal a)' },
  'rõbende':    { mean: 'crouch, bow down', meanFr: "s'accroupir, s'incliner", say: 'ron-BEN-deh (nasal o)' },
  'rũndã':      { mean: 'today', meanFr: "aujourd'hui", say: 'roon-DAN (nasal oo)' },
  'rɩk':        { mean: 'take', meanFr: 'prends', say: 'rik' },
  'rɩtgo':      { mean: 'right', meanFr: 'droite', say: 'RIT-go' },
  'saeegẽ':     { mean: 'beside', meanFr: 'à côté', say: 'sa-eh-GEN (nasal e)' },
  'sugri':      { mean: 'forgiveness', meanFr: 'pardon', say: 'SOOG-ree' },
  'susi':       { mean: 'straight', meanFr: 'tout droit', say: 'SOO-see' },
  'sõama':      { mean: 'good, well', meanFr: 'bien', say: 'son-A-ma (nasal o)' },
  'sõngo':      { mean: 'good', meanFr: 'bon', say: 'SONG-go (nasal o)' },
  'togs':       { mean: 'say', meanFr: 'dis', say: 'togs' },
  'tɩ':         { mean: 'so that', meanFr: 'pour que', say: 'ti' },
  'tʋʋlga':     { mean: 'hot', meanFr: 'chaud', say: 'TOOL-ga' },
  'tẽngre':     { mean: 'under', meanFr: 'sous', say: 'TENG-reh (nasal e)' },
  'tẽng':       { mean: 'town, land', meanFr: 'ville, pays', say: 'teng (nasal e)' },
  'vʋʋse':      { mean: 'rest', meanFr: 'repose-toi', say: 'VOO-seh' },
  'wa':         { mean: 'come', meanFr: 'viens', say: 'wa' },
  'waame':      { mean: 'have come', meanFr: 'suis venu', say: 'WAA-meh' },
  'waoongo':    { mean: 'welcome', meanFr: 'bienvenue', say: 'wa-OHN-go' },
  'widg':       { mean: 'switch on, light', meanFr: 'allume', say: 'widg' },
  'wĩndga':     { mean: 'sun, midday', meanFr: 'soleil, midi', say: 'WEEND-ga (nasal ee)' },
  'wʋmame':     { mean: 'have heard, understand', meanFr: 'ai entendu, comprends', say: 'wu-MA-meh' },
  'wʋmd':       { mean: 'hear, understand', meanFr: 'entendre, comprendre', say: 'wumd' },
  'wʋsgo':      { mean: 'a lot, very', meanFr: 'beaucoup, très', say: 'WUS-go' },
  'wẽnd':       { mean: 'God', meanFr: 'Dieu', say: 'wend (nasal e)' },
  'y':          { mean: 'you (polite, many)', meanFr: 'vous', say: 'ee' },
  'yaa':        { mean: 'it is', meanFr: "c'est", say: 'yaa' },
  'yaaba':      { mean: 'grandparent', meanFr: 'grand-parent', say: 'YAA-ba' },
  'yaab-raoogo': { mean: 'grandfather', meanFr: 'grand-père', say: 'yaab-ra-OH-go' },
  'yaab-poaka': { mean: 'grandmother', meanFr: 'grand-mère', say: 'yaab-po-A-ka' },
  'ba-bila':    { mean: "uncle (father's younger brother)", meanFr: 'oncle (frère cadet du père)', say: 'ba-BEE-la' },
  'yaame':      { mean: 'am tired', meanFr: 'suis fatigué', say: 'YAA-meh' },
  'yaamse':     { mean: 'tiredness', meanFr: 'fatigue', say: 'YAAM-seh' },
  'yaafa':      { mean: 'sorry', meanFr: 'désolé', say: 'YAA-fa' },
  'ye':         { mean: '(ends a "not")', meanFr: '(termine une négation)', say: 'yeh' },
  'yibeoog':    { mean: 'morning', meanFr: 'matin', say: 'yee-beh-OHG' },
  'yibeoogo':   { mean: 'morning', meanFr: 'matin', say: 'yee-beh-OH-go' },
  'yik':        { mean: 'stand up', meanFr: 'lève-toi', say: 'yik' },
  'yũ':         { mean: 'drink', meanFr: 'boire', say: 'yoon (nasal oo)' },
  'yʋngo':      { mean: 'night', meanFr: 'nuit', say: 'YUNG-go' },
  'yʋʋr':       { mean: 'name', meanFr: 'nom', say: 'yoor' },
  'yʋʋre':      { mean: 'name', meanFr: 'nom', say: 'YOO-reh' },
  'zaabre':     { mean: 'afternoon, evening', meanFr: 'après-midi, soir', say: 'ZAAB-reh' },
  'zaame':      { mean: 'yesterday', meanFr: 'hier', say: 'ZAA-meh' },
  'zak':        { mean: 'the home, compound', meanFr: 'la concession', say: 'zak' },
  'zoa':        { mean: 'friend', meanFr: 'ami', say: 'ZO-a' },
  'zugu':       { mean: 'on top', meanFr: 'dessus', say: 'ZOO-goo' },
  'zĩnd':       { mean: 'sit down', meanFr: 'assieds-toi', say: 'zeend (nasal ee)' },
  'ẽyyn':       { mean: "a woman's answer to a greeting", meanFr: "réponse d'une femme à une salutation", say: 'EH-yin (nasal e)' },
  'kulga':      { mean: "Kulga (a man's name)", meanFr: "Kulga (prénom d'homme)", say: 'KOOL-ga' },
  'tibo':       { mean: "Tibo (a boy's name)", meanFr: 'Tibo (prénom de garçon)', say: 'TEE-boh' },
  'me':         { mean: 'also', meanFr: 'aussi', say: 'meh' },
  'ouagadougou': { mean: 'Ouagadougou (the capital)', meanFr: 'Ouagadougou (la capitale)', say: 'wa-ga-DOO-goo' },
}

export interface MoorePhrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export const MOORE_PHRASES: Record<string, MoorePhrase> = {
  // Stage 1 Tẽn-sʋka (12/17), NEEDS native review
  'Ne y yibeoogo':     { mean: 'Good morning', meanFr: 'Bonjour (le matin)', lit: 'with you and the morning', litFr: 'avec vous et le matin' },
  'Laafɩ bee?':        { mean: 'How are you?', meanFr: 'Ça va ?', lit: 'peace is-there', litFr: 'la paix il-y-a' },
  'Laafɩ bala':        { mean: 'I am fine', meanFr: 'Ça va bien', lit: 'peace only', litFr: 'la paix seulement' },
  'Fo yʋʋr la bõe?':   { mean: 'What is your name?', meanFr: "Comment tu t'appelles ?", lit: 'your name is what', litFr: 'ton nom est quoi' },
  'Mam yʋʋr la a Rasmata': { mean: 'My name is Rasmata', meanFr: "Je m'appelle Rasmata" },
  'Pag kʋɩlengã':      { mean: 'Close the door', meanFr: 'Ferme la porte' },
  'Pak kʋɩlengã':      { mean: 'Open the door', meanFr: 'Ouvre la porte' },
  'Kiis bugmã':        { mean: 'Put out the light', meanFr: 'Éteins la lumière' },
  'Widg bugmã':        { mean: 'Switch on the light', meanFr: 'Allume la lumière' },
  'Widg bugmã tɩ yaa lika': { mean: 'Switch on the light, it is dark', meanFr: 'Allume la lumière, il fait sombre', lit: 'switch-on the-light so it-is dark', litFr: "allume la-lumière car c'est sombre" },
  'Y barka':           { mean: 'Thank you', meanFr: 'Merci', lit: 'you thanks', litFr: 'vous merci' },
  'Yaa sõama':         { mean: 'It is good', meanFr: "C'est bien" },
  'Yaa sõama wʋsgo':   { mean: 'Very good', meanFr: 'Très bien', lit: 'it-is good a-lot', litFr: "c'est bien beaucoup" },
  'Mam wʋmame':        { mean: 'I understand', meanFr: 'Je comprends', lit: 'I have-heard', litFr: "j'ai entendu" },
  'Mam ka wʋmd ye':    { mean: 'I do not understand', meanFr: 'Je ne comprends pas', lit: 'I not hear (not)', litFr: 'je ne entends pas' },
  'Maneg n togs':      { mean: 'Say it again', meanFr: 'Répète', lit: 'again and say', litFr: 'encore et dis' },
  'Raagã bɛɛ?':        { mean: 'Where is the market?', meanFr: 'Où est le marché ?', lit: 'the-market where-is', litFr: 'le-marché où-est' },
  'Kẽng susi':         { mean: 'Go straight', meanFr: 'Va tout droit' },
  'Gõdg rɩtgo':        { mean: 'Turn right', meanFr: 'Tourne à droite' },
  'Gõdg goabga':       { mean: 'Turn left', meanFr: 'Tourne à gauche' },
  'Lebg n kuili':      { mean: 'Go back home', meanFr: 'Retourne à la maison', lit: 'go-back and go-home', litFr: 'retourne et rentre' },
  'Ne y wĩndga':       { mean: 'Good afternoon', meanFr: 'Bon après-midi', lit: 'with you and the sun', litFr: 'avec vous et le soleil' },
  'Ne y zaabre':       { mean: 'Good evening', meanFr: 'Bonsoir', lit: 'with you and the evening', litFr: 'avec vous et le soir' },
  'Ne y yʋngo':        { mean: 'Good evening (at night)', meanFr: 'Bonsoir (la nuit)', lit: 'with you and the night', litFr: 'avec vous et la nuit' },
  'Maan-m sugri':      { mean: 'Forgive me', meanFr: 'Pardonne-moi', lit: 'do-me forgiveness', litFr: 'fais-moi pardon' },
  'Kõ-m koom tɩ m yũ': { mean: 'Give me water to drink', meanFr: "Donne-moi de l'eau à boire", lit: 'give-me water so I drink', litFr: 'donne-moi eau pour je boive' },
  'Wẽnd na gãneg-y bãane': { mean: 'Good night', meanFr: 'Bonne nuit', lit: 'God will lay-you-down in peace', litFr: 'Dieu va vous-coucher en paix' },
  'Wẽnd na kõ-d bilfu': { mean: 'See you soon', meanFr: 'À bientôt', lit: 'God will give-us a-little', litFr: 'Dieu va nous-donner un-peu' },
  'Wẽnd na kõ-d nindaare': { mean: 'Goodbye', meanFr: 'Au revoir', lit: 'God will give-us another-day', litFr: 'Dieu va nous-donner un-autre-jour' },
  'Y yibeoog yaa laafɩ?': { mean: 'How is your morning?', meanFr: 'Comment va ton matin ?', lit: 'your morning is peace', litFr: 'ton matin est paix' },
  'Ayo, mam ka gũs sõama ye': { mean: 'No, I did not sleep well', meanFr: "Non, je n'ai pas bien dormi" },
  'Yaa tʋʋlga':        { mean: 'It is hot', meanFr: 'Il fait chaud' },
  'Wa ka':             { mean: 'Come here', meanFr: 'Viens ici', lit: 'come here', litFr: 'viens ici' },
  'Wa ne koom':        { mean: 'Bring water', meanFr: "Apporte de l'eau", lit: 'come with water', litFr: 'viens avec eau' },
  'Yaa lika':          { mean: 'It is dark', meanFr: 'Il fait sombre' },
  'Mam yaame':         { mean: 'I am tired', meanFr: 'Je suis fatigué' },
  'Fo me':             { mean: 'You too', meanFr: 'Toi aussi', lit: 'you also', litFr: 'toi aussi' },
  'Mam na n wa beoogo': { mean: 'I will come tomorrow', meanFr: 'Je viendrai demain' },
  'Mam kẽnga raagã zaame': { mean: 'I went to the market yesterday', meanFr: 'Je suis allé au marché hier' },
  'D kẽnge':           { mean: "Let's go", meanFr: 'Allons-y', lit: 'we go', litFr: 'nous aller' },
  'Fo pʋʋsda sõama':   { mean: 'You greet well', meanFr: 'Tu salues bien' },
  'Ne y yaamse':       { mean: 'Hello (to someone who is tired)', meanFr: 'Bonjour (à quelqu’un de fatigué)', lit: 'with you and the tiredness', litFr: 'avec vous et la fatigue' },
  'Ne y waoongo':      { mean: 'Welcome', meanFr: 'Bienvenue' },
  'Neba fãa':          { mean: 'Everyone', meanFr: 'Tout le monde', lit: 'people all', litFr: 'les gens tous' },
  'Y kabr tɩ m looge': { mean: 'Excuse me, I must go', meanFr: 'Excusez-moi, je dois partir', lit: 'you excuse so I leave', litFr: 'vous pardon que je parte' },
  'Mam waame':         { mean: 'I have come', meanFr: 'Je suis venu' },
  'Zak rãmba':         { mean: 'Family (the household)', meanFr: 'Famille (la maisonnée)', lit: 'home people', litFr: 'maison gens' },
  'Zak rãmbã laafɩ?':  { mean: 'Is the family well?', meanFr: 'La famille va bien ?', lit: 'the-home-people peace', litFr: 'la-maisonnée paix' },
  'Fo ma':             { mean: 'Your mother', meanFr: 'Ta mère' },
  'Pʋʋs fo ma':        { mean: 'Greet your mother for me', meanFr: 'Salue ta mère pour moi', lit: 'greet your mother', litFr: 'salue ta mère' },
  'Rɩk koomã':         { mean: 'Take the water', meanFr: "Prends l'eau" },
  'Fo yaa biig sõngo': { mean: 'You are a good child', meanFr: 'Tu es un bon enfant', lit: 'you are child good', litFr: 'tu es enfant bon' },
  'Rɩk gũndgu':        { mean: 'Take the basket', meanFr: 'Prends le panier' },
}

/** Words with more than one meaning: the other meaning must never be offered as a WRONG option. */
export interface MooreAlso { main: string; also: string[]; note: string; noteFr: string }
export const MOORE_ALSO: Record<string, MooreAlso> = {
  'yʋʋre':  { main: 'name', also: ['water jar'], note: 'yʋʋre = name; also a water jar', noteFr: "yʋʋre = nom ; aussi une jarre d'eau" },
  'bugum':  { main: 'fire', also: ['light'], note: 'bugum = fire, and the light of a lamp', noteFr: 'bugum = feu, et la lumière' },
  'beoogo': { main: 'tomorrow', also: ['morning'], note: 'beoogo = tomorrow; also the morning', noteFr: 'beoogo = demain ; aussi le matin' },
  'naaba':  { main: 'chief', also: ['king', 'yes (a man answers)'], note: 'naaba = chief; also the answer a man gives to a greeting', noteFr: 'naaba = chef ; aussi la réponse d’un homme à une salutation' },
}

const strip = (s: string) => s.toLowerCase().normalize('NFC').replace(/[’‘]/g, "'").replace(/[?!.,…"“”]/g, '').replace(/\s+/g, ' ').trim();
export const mooreKey = strip;

export function moorePhrase(text: string): MoorePhrase | undefined {
  return MOORE_PHRASES[strip(text)];
}

export interface BrokenWord { word: string; mean: string; say: string }

/** Word-by-word breakdown of a Moore phrase; null when a word isn't in the list. */
export function mooreBreakdown(text: string, en: boolean): BrokenWord[] | null {
  const words = strip(text).split(' ').filter(Boolean);
  if (!words.length || words.length > 8) return null;
  const out: BrokenWord[] = [];
  for (const w of words) {
    const e = MOORE_WORDS[w];
    if (!e) return null;
    out.push({ word: w, mean: en ? e.mean : e.meanFr, say: e.say });
  }
  return out;
}

/** English -> the Moore phrase that says it. */
export function mooreFor(english: string): string | undefined {
  const bare = (s: string) => strip(s).replace(/^(the|a|an) /, '');
  const t = bare(english);
  for (const [sw, p] of Object.entries(MOORE_PHRASES)) if (bare(p.mean) === t) return sw;
  for (const [sw, w] of Object.entries(MOORE_WORDS)) if (w.mean.split(/,|;| \(/).some(m => bare(m) === t)) return sw;
  return undefined;
}
