// ── Afroslang worlds ──────────────────────────────────────────────────────────
// Each language gets its own illustrated neighbourhood. A place = one stage of
// the curriculum: walk there, meet the person, do that stage's lessons.
// Data only (no drawing) so new languages, real artwork and, later, synced
// accounts can plug in without touching the scene code.
//
// Coordinates live in the scene's 1000 × 640 viewBox. `road` is the walking
// route in order; each place stands on one road point (`roadIndex`).
//
// Local-language names and lines below still need a native speaker's check.

import igboArt from './art/igbo.json';

export type PlaceKind = 'square' | 'obi' | 'compound' | 'shop' | 'market' | 'kitchen' | 'festival';

export interface PlaceDef {
  id: string;
  stageIndex: number;          // 0-based stage of the curriculum
  kind: PlaceKind;             // which placeholder building to draw
  roadIndex: number;           // where the character stands
  localName: string;           // name in the language being learnt
  name: string;                // English
  nameFr: string;              // French
  host: string;                // who you meet there
  hostFr: string;
  line: string;                // what they say, in the language being learnt
  lineEn: string;
  lineFr: string;
  sections?: Array<{ title: string; titleFr: string }>;   // the stage's sections, in order (subtitle under the place name)
}

// Rendered artwork (Blender, art/blender/<lang>_village.py). Positions are in
// the 1000 × 640 viewBox; the script writes them together with the pictures.
export interface WorldArt {
  ground: string;
  personScale: number;
  road: number[][];
  places: Record<string, {
    roadIndex: number;
    top: number;
    img: { href: string; x: number; y: number; w: number; h: number };
    hosts: { x: number; y: number; look: string; flip: boolean }[];
  }>;
}

export interface WorldDef {
  languageId: string;
  title: string;
  titleFr: string;
  road: [number, number][];
  places: PlaceDef[];
  art?: WorldArt;
}

/** Use rendered art: its road and stand points replace the hand-placed ones. */
function withArt(world: WorldDef, art: WorldArt): WorldDef {
  return {
    ...world,
    art,
    road: art.road.map(p => [p[0], p[1]] as [number, number]),
    places: world.places.map(p => ({ ...p, roadIndex: art.places[p.id]?.roadIndex ?? p.roadIndex })),
  };
}

const IGBO_WORLD: WorldDef = {
  languageId: 'igbo',
  title: 'Your neighbourhood',
  titleFr: 'Ton quartier',
  road: [
    [70, 610],              // 0 edge of town
    [175, 555],             // 1 village square
    [265, 520],
    [345, 488],             // 3 obi
    [455, 530],
    [565, 540],             // 5 family compound
    [700, 520],
    [815, 475],             // 7 corner shop
    [800, 395],
    [640, 368],             // 9 market
    [500, 352],
    [365, 318],             // 11 kitchen
    [420, 250],
    [600, 232],
    [790, 222],             // 14 festival ground
  ],
  places: [
    {
      id: 'ig-square', stageIndex: 0, kind: 'square', roadIndex: 1,
      localName: 'Ama Obodo', name: 'Village Square', nameFr: 'Place du village',
      host: 'Chidi, by the big tree', hostFr: 'Chidi, sous le grand arbre',
      line: 'Ndewo! Kedụ?', lineEn: 'Hello! How are you?', lineFr: 'Bonjour ! Comment vas-tu ?',
      sections: [{ title: "Greetings & Introductions", titleFr: "Salutations et présentations" }, { title: "Greetings through the day", titleFr: "Les salutations de la journée" }, { title: "Formal and everyday", titleFr: "Poli et familier" }],
    },
    {
      id: 'ig-obi', stageIndex: 1, kind: 'obi', roadIndex: 3,
      localName: 'Obi', name: "The Elder's Obi", nameFr: "L'Obi de l'aîné",
      host: 'Nna Okeke, the elder', hostFr: "Nna Okeke, l'aîné",
      line: 'Nnọọ, nwa m.', lineEn: 'Welcome, my child.', lineFr: 'Bienvenue, mon enfant.',
      sections: [{ title: "Polite & Formal Speech", titleFr: "Politesse et formules" }, { title: "Questions and answers", titleFr: "Questions et réponses" }, { title: "Wise words (proverbs)", titleFr: "Paroles sages (proverbes)" }],
    },
    {
      id: 'ig-compound', stageIndex: 2, kind: 'compound', roadIndex: 5,
      localName: 'Ụlọ akwụkwọ na Ahịa', name: 'School and Market', nameFr: "L'école et le marché",
      host: 'The teacher, the food stall, then the kitchen', hostFr: "L'enseignante, l'étal, puis la cuisine",
      line: 'Bilie! Were akpa gị.', lineEn: 'Get up! Take your bag.', lineFr: 'Lève-toi ! Prends ton sac.',
      sections: [{ title: "School, Food & Family", titleFr: "École, nourriture et famille" }, { title: "In the classroom", titleFr: "En classe" }, { title: "Numbers 11-20 and age", titleFr: "Nombres 11-20 et âge" }],
    },
    {
      id: 'ig-shop', stageIndex: 3, kind: 'shop', roadIndex: 7,
      localName: 'Ụlọ ahịa', name: 'Corner Shop', nameFr: 'La boutique du coin',
      host: 'Emeka, the shopkeeper', hostFr: 'Emeka, le boutiquier',
      line: 'Gịnị ka ị chọrọ?', lineEn: 'What would you like?', lineFr: 'Que veux-tu ?',
      sections: [{ title: "Shopping, Colours & Prices", titleFr: "Achats, couleurs et prix" }, { title: "I want, I have", titleFr: "Je veux, j'ai" }, { title: "Describing things", titleFr: "Décrire les choses" }],
    },
    {
      id: 'ig-market', stageIndex: 4, kind: 'market', roadIndex: 9,
      localName: 'Ahịa Nkwọ', name: 'Nkwọ Market', nameFr: 'Le marché Nkwọ',
      host: 'Mama Ngozi at her stall', hostFr: 'Mama Ngozi à son étal',
      line: 'Ọ bụ ole?', lineEn: 'How much is it?', lineFr: 'Combien ça coûte ?',
      sections: [{ title: "Clothes, Market Days & the Body", titleFr: "Vêtements, jours de marché et corps" }, { title: "Health", titleFr: "La santé" }, { title: "Getting around", titleFr: "Se déplacer" }],
    },
    {
      id: 'ig-kitchen', stageIndex: 5, kind: 'kitchen', roadIndex: 11,
      localName: 'Usekwu', name: "Nne's Kitchen", nameFr: 'La cuisine de Nne',
      host: 'Nne, cooking ofe onugbu', hostFr: "Nne, qui prépare l'ofe onugbu",
      line: 'Bịa rie nri!', lineEn: 'Come and eat!', lineFr: 'Viens manger !',
      sections: [{ title: "Food & Daily Life", titleFr: "Nourriture et vie quotidienne" }, { title: "Daily routine", titleFr: "La routine" }, { title: "Around the house", titleFr: "À la maison" }],
    },
    {
      id: 'ig-festival', stageIndex: 6, kind: 'festival', roadIndex: 14,
      localName: 'Iri Ji', name: 'New Yam Festival', nameFr: "Fête de l'igname",
      host: 'The whole village', hostFr: 'Tout le village',
      line: 'Ndewo nụ! Ka anyị kparịta ụka.', lineEn: "Hello, everyone! Let's talk.", lineFr: 'Bonjour à tous ! Parlons.',
      sections: [{ title: "Music, Masquerades & Wishes", titleFr: "Musique, mascarades et vœux" }, { title: "Igbo names", titleFr: "Les prénoms igbo" }, { title: "Folk tales", titleFr: "Les contes" }],
    },
  ],
};

const WORLDS: Record<string, WorldDef> = {
  igbo: withArt(IGBO_WORLD, igboArt as WorldArt),
};

export function getWorld(languageId?: string): WorldDef | null {
  return (languageId && WORLDS[languageId]) || null;
}
