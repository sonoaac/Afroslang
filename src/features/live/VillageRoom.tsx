// The open world (user 12/09: "an actual combination + free world, so free world like Lagos Life, actual interaction and
// movement like Sims, is the world it opens up after food: say walk out in the language, door opens, play becomes open
// world system"). Ama Obodo seen from above, 3.2x the kitchen's frame at the same scale, so the camera follows you.
// Walk anywhere; tap people to talk in Igbo (greetings by the real time of day, Kedụ?, names, dance with Obinna); tap a
// place to go in (Nne's house = the kitchen, Ahịa Nkwọ = the market) or to learn there: every place is a stage of the
// course and the ❗ marks the one with your next lesson. Goats and hens: name them in Igbo. The needs keep running.
// Art: art/blender/igbo_village_live.py (village.webp + a cropped layer per thing you can walk behind).
import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import ROOM from './art/village_live.json';
import { layers } from '../avatar/avatarCatalog';
import { useAvatar } from '../avatar/avatarState';
import { recordAnswer, recordEncounter } from '../game/gameState';
import { greetingNow } from '../game/stageCast';
import { sfxPop, sfxRight, sfxWrong } from '../game/sfx';
import { DECAY, loadNeeds, saveNeeds, clamp, type Need, type Needs } from './needs';
import { makeNav, stepWalker, keyMove, followCam, zoomFor, AV, NPC, NeedsBar, Bubble, type V, type Box, type Walker, type Line, type Said, type RoomBase, type SpriteFit } from './liveEngine';
import { INGREDIENTS, dishById, loadTrip, tripDone, iconOf } from './dishes';
import { JOBS, jobAt, jobStatus, mmss, updateJobs, draw, shiftPay, TEST_N, TEST_PASS, SHIFT_N, type Job, type Q } from './jobs';
import { JobQuiz } from './JobQuiz';
import { moneyWord } from './oneWorld';
import { earnEgo } from '../avatar/avatarState';
import './LiveRoom.css';

interface Place { at: V; box: Box; y: number; tag?: V; stage?: number; animal?: string }
interface VillageJson extends RoomBase {
  k: number; spawn: Record<string, V>; places: Record<string, Place>; seats: Record<string, V>;
  npcs: Record<string, { p: V; route: V[] }>; occluders: Record<string, { y: number; box: Box }>;
}
const J = ROOM as unknown as VillageJson;
const { scr, floorAt, nearestFree, blocked, body, walkTo } = makeNav(J);
const BASE = '/world/igbo/village';
const TALK = '/world/igbo/talk';
/** draw order by floor depth (nearer = on top); the village reaches further back than a room */
const zV = (y: number) => Math.round((14 - y) * 100) + 10;
/** the open world shows more around you than a room: about 7 m across on phones, 13 m on wider screens */
const kOf = (w: number) => J.k * (zoomFor(w) > 1 ? 1.25 / zoomFor(w) : 0.65);
const OBINNA: SpriteFit = { bottom: 0.914, span: 0.867, aspect: 300 / 360, tall: 1.6 };
const FIT: Record<string, SpriteFit> = { ...NPC, obinna: OBINNA };

type Tri = { ig: string; en: string; fr: string };
const PLACE_NAME: Record<string, Tri> = {
  home: { ig: 'Ụlọ Nne', en: "Nne's house (home)", fr: 'La maison de Nne' },
  square: { ig: 'Ama Obodo', en: 'Village square', fr: 'Place du village' },
  shop: { ig: 'Ụlọ ahịa', en: 'The shop', fr: 'La boutique' },
  obi: { ig: 'Obi', en: "The elder's Obi", fr: "L'Obi de l'aîné" },
  school: { ig: 'Ụlọ akwụkwọ', en: 'The school', fr: "L'école" },
  festival: { ig: 'Ebe Iri Ji', en: 'New Yam ground', fr: "Lieu de la fête de l'igname" },
  market: { ig: 'Ahịa Nkwọ', en: 'Nkwọ market', fr: 'Marché Nkwọ' },
  well: { ig: 'Olulu mmiri', en: 'The well', fr: 'Le puits' },
  drums: { ig: 'Igba', en: 'Drums', fr: 'Tambours' },
  bench: { ig: 'Oche', en: 'Bench', fr: 'Banc' },
};
const WHO: Record<string, { name: string; stage: number }> = {
  ugo: { name: 'Ugo', stage: 0 }, elder: { name: 'Ichie Nnamdi', stage: 1 }, woman: { name: 'Adaeze', stage: 4 }, obinna: { name: 'Obinna', stage: 6 },
};
const ANIMAL: Record<string, { word: string; en: string; fr: string }> = {
  ewu: { word: 'ewu', en: 'a goat', fr: 'une chèvre' }, okuko: { word: 'ọkụkọ', en: 'a chicken', fr: 'une poule' }, nkita: { word: 'nkịta', en: 'a dog', fr: 'un chien' },
};
const LOW: Record<Need, [string, string, string]> = {
  food: ['Agụụ na-agụ m!', "I'm hungry!", "J'ai faim !"],
  energy: ['Ike gwụrụ m.', "I'm tired.", 'Je suis fatigué(e).'],
  fun: ['Ka m gbaa egwu!', 'Let me dance!', 'Je vais danser !'],
};
/** the part of the day by the real clock (greetings follow the same clock) */
const dayPart = () => { const dev = localStorage.getItem('afroslang_dev_hour'); const d = new Date(); if (dev) d.setHours(+dev); return greetingNow(d).part; };
export type StageState = 'done' | 'next' | 'open' | 'locked';
type Pose = 'stand' | 'sit' | 'dance' | 'busy' | 'drum';
interface Act { ig: string; en: string; fr: string; run: () => void; star?: boolean }
interface Npc extends Walker { who: string; leg: number; waitUntil: number; talkUntil: number; dance: boolean; visitedAt: number; coming: boolean }
interface Game {
  me: Walker; pose: Pose; needs: Needs; menu: { item: string; title?: Tri; acts: Act[] } | null;
  meSay: Said; npcSay: (Said & { who: string }) | null; npcs: Npc[];
  marker: V | null; floaters: { id: number; text: string; p: V; at: number }[]; lowAt: Record<Need, number>;
  /** villagers come to you (12/10): when the next one may walk over; quick travel fade */
  nextVisit: number; blinkUntil: number;
}

interface Props {
  lang: string; en: boolean;
  /** where you appear: a place key ('home' = outside Nne's door, 'market' = the market gate, 'lesson' = beside the
   *  place with your next lesson, user 12/10: "feels like im walking too much") */
  spawn: string;
  /** first time out of the house: the open-world welcome card */
  welcome?: boolean;
  stages: StageState[];
  onLearn: (stage: number) => void;
  onEnter: (where: 'home' | 'market') => void;
  onExit: () => void;
  onBonusXp?: (xp: number) => void;
  /** timed job questions from a course stage (jobs.ts poolFor) */
  questionsFor: (stage: number) => Q[];
}

export function VillageRoom({ lang, en, spawn, welcome, stages, onLearn, onEnter, onExit, onBonusXp, questionsFor }: Props) {
  const look = useAvatar().look;
  const meLayers = useMemo(() => layers(look), [look]);
  const [hint, setHint] = useState(() => localStorage.getItem('afroslang_live_hint') === '1');
  const [card, setCard] = useState(!!welcome);
  const [leaving, setLeaving] = useState(false);
  const [quiz, setQuiz] = useState<{ job: Job; mode: 'test' | 'shift'; qs: Q[] } | null>(null);
  const [, redraw] = useReducer((x: number) => x + 1, 0);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cam = useRef({ w: 0, h: 0, x: 0, y: 0 });
  const camReady = useRef(false);
  const keys = useRef(new Set<string>());
  const run = useRef(0);
  const fid = useRef(0);
  const G = useRef<Game | null>(null);
  if (!G.current) {
    const nx = stages.indexOf('next');
    const lessonAt = spawn === 'lesson' ? Object.values(J.places).find(p => p.stage !== undefined && p.stage === nx)?.at : undefined;
    const start = lessonAt ?? J.places[spawn]?.at ?? J.spawn[spawn] ?? J.spawn.home;
    G.current = {
      me: { p: [start[0], start[1]], path: [], face: 1, walking: false }, pose: 'stand', needs: loadNeeds(lang), menu: null,
      meSay: null, npcSay: null, marker: null, floaters: [], lowAt: { food: 0, energy: 0, fun: 0 },
      nextVisit: Date.now() + (welcome ? 9000 : 2500), blinkUntil: 0,
      npcs: Object.entries(J.npcs).map(([who, n]) => ({ who, p: [n.p[0], n.p[1]] as V, path: [], face: -1 as const, walking: false,
        leg: 0, waitUntil: Date.now() + 1500 + Math.random() * 3000, talkUntil: 0, dance: who === 'obinna', visitedAt: 0, coming: false })),
    };
  }
  const g = G.current;
  const t = (x: { en: string; fr: string }) => (en ? x.en : x.fr);
  const trip = loadTrip(lang);
  const dish = trip ? dishById(trip.dish) : null;
  const shopping = !!trip && !tripDone(trip);
  const goingHome = !!trip && tripDone(trip);
  const nextStage = stages.indexOf('next');

  const say = (line: Line, ms = 4500) => { g.meSay = { ...line, until: Date.now() + ms }; };
  const npcSays = (who: string, line: Line, ms = 5000) => { g.npcSay = { who, ...line, until: Date.now() + ms }; };
  const floatUp = (text: string, p: V = g.me.p) => { g.floaters.push({ id: ++fid.current, text, p, at: Date.now() }); };
  const later = (ms: number, fn: () => void) => { const token = run.current; window.setTimeout(() => { if (token === run.current) { fn(); redraw(); } }, ms); };
  /** quick travel (12/10): anything further than a short walk is a fade-jump, nearby things you walk to */
  const FAR = 4.5;
  const goTo = (at: V, fn: () => void) => {
    const token = ++run.current; g.menu = null; if (g.pose !== 'stand') g.pose = 'stand';
    if (Math.hypot(at[0] - g.me.p[0], at[1] - g.me.p[1]) > FAR) {
      g.me.path = []; g.me.walking = false; g.blinkUntil = Date.now() + 520;
      window.setTimeout(() => {
        if (token !== run.current) return;
        g.me.p = [at[0], at[1]]; camReady.current = false;                // the camera jumps with you
        for (const n of g.npcs) if (n.coming) { n.coming = false; n.path = []; n.walking = false; }
        fn(); redraw();
      }, 260);
      return;
    }
    walkTo(g.me, at, () => { if (token === run.current) { fn(); redraw(); } });
  };
  const gain = (n: Need, v: number) => { g.needs[n] = clamp(g.needs[n] + v); floatUp(`+${Math.round(v)} ${['🍲', '⚡', '🎵'][['food', 'energy', 'fun'].indexOf(n)]}`); };
  const leave = (where: 'home' | 'market') => { setLeaving(true); saveNeeds(lang, g.needs); window.setTimeout(() => onEnter(where), 450); };

  // ── learning from the world: every place is a stage of the course ────────────
  const learnAct = (stageIx: number, at: V, who?: string): Act => ({
    ig: who ? 'Kụziere m Igbo' : 'Mụta ihe ebe a', en: who ? 'Teach me Igbo' : 'Learn here', fr: who ? "Apprends-moi l'igbo" : 'Apprendre ici',
    star: stages[stageIx] === 'next',
    run: () => goTo(at, () => {
      if (stages[stageIx] === 'locked') {
        sfxWrong();
        const line = { ig: 'Ọ bụbeghị oge. Buru ụzọ mụta ihe ndị ọzọ.', en: 'Not yet. First learn the other things.', fr: "Pas encore. Apprends d'abord le reste." };
        if (who) npcSays(who, line, 5000); else say(line, 5000);
        const nx = nextStage >= 0 ? Object.entries(J.places).find(([, p]) => p.stage === nextStage) : null;
        if (nx) later(1600, () => floatUp(`❗ ${PLACE_NAME[nx[0]]?.ig ?? ''}`));
        return;
      }
      say({ ig: who ? 'Kụziere m Igbo, biko!' : 'Ka m mụta ihe!', en: who ? 'Teach me Igbo, please!' : "Let me learn!", fr: who ? "Apprends-moi l'igbo, s'il te plaît !" : 'Je vais apprendre !' }, 2000);
      later(900, () => { saveNeeds(lang, g.needs); onLearn(stageIx); });
    }),
  });

  // ── villagers ────────────────────────────────────────────────────────────────
  const meetAt = (n: Npc): V => nearestFree([n.p[0] + (g.me.p[0] < n.p[0] ? -1.1 : 1.1), n.p[1] - 0.2]);
  const talk = (n: Npc, mine: Line, theirs: Line, after?: () => void) => {
    n.path = []; n.walking = false; n.talkUntil = Date.now() + 15000;
    goTo(meetAt(n), () => {
      g.me.face = n.p[0] < g.me.p[0] ? -1 : 1; n.face = g.me.p[0] < n.p[0] ? -1 : 1;
      say(mine, 3000);
      later(1200, () => { npcSays(n.who, theirs, 5500); after?.(); });
    });
  };
  function npcActs(n: Npc): Act[] {
    const name = WHO[n.who].name, gr = greetingNow();
    const A: Act[] = [];
    if (n.who === 'elder') A.push({ ig: 'Ichie, ndewo!', en: 'Greetings, Ichie!', fr: 'Salutations, Ichie !',
      run: () => talk(n, { ig: 'Ichie, ndewo!', en: 'Greetings, Ichie!', fr: 'Salutations, Ichie !' }, { ig: 'Ndewo, nwa m! Kedụ?', en: 'Greetings, my child! How are you?', fr: 'Salut, mon enfant ! Comment vas-tu ?' },
        () => recordAnswer(lang, true, ['ndewo', 'ichie'], 0)) });
    A.push({ ig: gr.line, en: gr.en, fr: gr.fr, run: () => talk(n, { ig: gr.line, en: gr.en, fr: gr.fr }, { ig: gr.line, en: gr.en, fr: gr.fr },
      () => recordAnswer(lang, true, gr.line.toLowerCase().replace(/[!?]/g, '').split(' ').filter(w => w !== 'ọma' && w !== 'ka' && w !== 'chi' && w !== 'foo'), 0)) });
    A.push({ ig: 'Kedụ?', en: 'How are you?', fr: 'Comment vas-tu ?', run: () => talk(n, { ig: 'Kedụ?', en: 'How are you?', fr: 'Comment vas-tu ?' },
      { ig: 'Adị m mma. Ị kwa?', en: "I'm fine. And you?", fr: 'Je vais bien. Et toi ?' },
      () => { recordAnswer(lang, true, ['kedụ', 'mma'], 0); later(1800, () => say({ ig: 'Adị m mma, daalụ.', en: "I'm fine, thank you.", fr: 'Je vais bien, merci.' }, 3500)); }) });
    A.push({ ig: 'Kedụ aha gị?', en: "What's your name?", fr: "Comment t'appelles-tu ?", run: () => talk(n, { ig: 'Kedụ aha gị?', en: "What's your name?", fr: "Comment t'appelles-tu ?" },
      { ig: `Aha m bụ ${name}.`, en: `My name is ${name}.`, fr: `Je m'appelle ${name}.` }, () => recordAnswer(lang, true, ['aha'], 0)) });
    if (n.who === 'obinna') A.push({ ig: 'Ka anyị gbaa egwu!', en: "Let's dance!", fr: 'Dansons !', run: () => talk(n, { ig: 'Ka anyị gbaa egwu!', en: "Let's dance!", fr: 'Dansons !' },
      { ig: 'Ọ dị mma! Bịa!', en: 'Great! Come on!', fr: 'Super ! Viens !' }, () => {
        const token = run.current; g.pose = 'dance'; recordAnswer(lang, true, ['egwu'], 0);
        window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; gain('fun', 22); redraw(); }, 2600);
      }) });
    A.push(learnAct(WHO[n.who].stage, meetAt(n), n.who));
    A.push({ ig: 'Ka ọ dị!', en: 'Goodbye!', fr: 'Au revoir !', run: () => talk(n, { ig: 'Ka ọ dị!', en: 'Goodbye!', fr: 'Au revoir !' }, { ig: 'Ka ọ dị!', en: 'Goodbye!', fr: 'Au revoir !' },
      () => { n.talkUntil = Date.now() + 2500; }) });
    return A;
  }

  // ── places ───────────────────────────────────────────────────────────────────
  function placeActs(k: string): Act[] {
    const p = J.places[k]; const A: Act[] = [];
    if (p.animal) {
      const right = p.animal;
      const pool = Object.keys(ANIMAL).filter(a => a !== right).sort(() => Math.random() - 0.5).slice(0, 2);
      [right, ...pool].sort(() => Math.random() - 0.5).forEach(a => A.push({ ig: `Ọ bụ ${ANIMAL[a].word}`, en: `It's ${ANIMAL[a].en}`, fr: `C'est ${ANIMAL[a].fr}`,
        run: () => goTo(p.at, () => {
          say({ ig: `Ọ bụ ${ANIMAL[a].word}!`, en: `It's ${ANIMAL[a].en}!`, fr: `C'est ${ANIMAL[a].fr} !` }, 2500);
          if (a === right) {
            sfxRight();
            const isNew = recordEncounter(lang, right, true, ANIMAL[right].word);
            floatUp(`✓ ${ANIMAL[right].word}${isNew ? ' · +5 XP' : ''}`);
            if (isNew) onBonusXp?.(5);
          } else {
            sfxWrong(); recordEncounter(lang, right, false, ANIMAL[right].word);
            later(1100, () => say({ ig: `Mba! Ọ bụ ${ANIMAL[right].word}.`, en: `No! It's ${ANIMAL[right].en}.`, fr: `Non ! C'est ${ANIMAL[right].fr}.` }, 3500));
          }
        }) }));
      return A;
    }
    if (k === 'home') A.push({ ig: "Banye n'ụlọ", en: 'Go inside', fr: 'Entre dans la maison', star: goingHome, run: () => goTo(p.at, () => leave('home')) });
    if (k === 'market') A.push({ ig: "Banye n'ahịa", en: 'Go into the market', fr: 'Entre dans le marché', star: shopping, run: () => goTo(p.at, () => leave('market')) });
    if (k === 'well') A.push({ ig: 'Ṅụọ mmiri', en: 'Drink water', fr: "Bois de l'eau", run: () => goTo(p.at, () => {
      const token = run.current; g.pose = 'busy'; recordAnswer(lang, true, ['mmiri'], 0);
      window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; gain('food', 6); gain('energy', 2); redraw(); }, 1300);
    }) });
    if (k === 'drums') A.push({ ig: 'Kụọ igba', en: 'Beat the drum', fr: 'Joue du tambour', run: () => goTo(p.at, () => {
      const token = run.current; g.pose = 'drum'; recordAnswer(lang, true, ['igba'], 0);
      window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; gain('fun', 15); redraw(); }, 2200);
    }) });
    if (k === 'bench' || k === 'square') A.push({ ig: 'Nọdụ ala', en: 'Sit down', fr: 'Assieds-toi', run: () => goTo(J.places.bench.at, () => { g.me.p = [...J.seats.bench] as V; g.pose = 'sit'; }) });
    if (p.stage !== undefined) A.push(learnAct(p.stage, p.at));
    const job = jobAt(k); if (job) { const a = jobAct(job); if (a) A.push(a); }
    return A;
  }

  // ── jobs (12/10): pass the timed test, then work shifts for money ───────────
  const money = moneyWord();
  function jobAct(job: Job): Act | null {
    const st = jobStatus(lang, job, stages[job.stage] !== 'locked');
    const at = J.places[job.place].at;
    if (st.kind === 'locked') return null;
    if (st.kind === 'retry' || st.kind === 'rest') return {
      ig: `${job.ig}: chere ${mmss(st.ms)}`, en: `${job.en}: wait ${mmss(st.ms)}`, fr: `${job.fr} : attends ${mmss(st.ms)}`,
      run: () => say({ ig: 'Chere ntakịrị.', en: st.kind === 'rest' ? 'I need a rest first.' : 'Let me practise first.', fr: st.kind === 'rest' ? "Je dois d'abord me reposer." : "Je dois d'abord réviser." }, 3000),
    };
    if (st.kind === 'test') return {
      ig: `Ule ọrụ: ${job.ig}`, en: `Job test: ${job.en}`, fr: `Test d'embauche : ${job.fr}`,
      run: () => goTo(at, () => openQuiz(job, 'test')),
    };
    return { ig: `Rụọ ọrụ: ${job.ig}`, en: `Work: ${job.en} (${money})`, fr: `Travailler : ${job.fr} (${money})`, star: true,
      run: () => goTo(at, () => openQuiz(job, 'shift')) };
  }
  const openQuiz = (job: Job, mode: 'test' | 'shift') => {
    const pool = questionsFor(job.stage);
    const qs = draw(pool, mode === 'test' ? TEST_N : SHIFT_N);
    if (qs.length < (mode === 'test' ? TEST_PASS : 3)) { say({ ig: 'Ọ dịghị ọrụ taa.', en: 'No work here today.', fr: "Pas de travail ici aujourd'hui." }, 3000); return; }
    g.pose = 'busy'; setQuiz({ job, mode, qs });
  };
  const quizDone = (right: number) => {
    if (!quiz) return;
    const { job, mode, qs } = quiz; const now0 = Date.now();
    if (mode === 'test') {
      const ok = right >= Math.min(TEST_PASS, qs.length);
      updateJobs(lang, s => { s.tried[job.id] = now0; if (ok) s.passed[job.id] = now0; });
      if (ok) { sfxRight(); onBonusXp?.(15); }
    } else {
      const pay = shiftPay(job, right);
      updateJobs(lang, s => { s.worked[job.id] = now0; s.shifts += 1; s.earned += pay; });
      if (pay) earnEgo(pay, 'job:' + job.id);
      g.needs.energy = clamp(g.needs.energy - 8); g.needs.food = clamp(g.needs.food - 5);
      later(400, () => floatUp(`+${pay} ${money}`));
    }
  };
  const closeQuiz = () => { setQuiz(null); g.pose = 'stand'; redraw(); };
  /** the job board: every job, where it is and whether you can work it now */
  const jobBoard = () => {
    g.menu = { item: 'jobs', title: { ig: 'Ọrụ', en: `Jobs: earn ${money}`, fr: `Métiers : gagne des ${money}` }, acts: JOBS.map(job => {
      const st = jobStatus(lang, job, stages[job.stage] !== 'locked');
      const where = PLACE_NAME[job.place];
      const tail = st.kind === 'locked' ? '🔒' : st.kind === 'test' ? 'Ule' : st.kind === 'work' ? '✓' : mmss(st.ms);
      return { ig: `${job.ig} · ${where.ig} ${tail}`, en: `${job.en}, ${where.en}: ${st.kind === 'locked' ? (en ? 'learn more first' : "apprends d'abord")
        : st.kind === 'test' ? (en ? 'take the test' : 'passe le test') : st.kind === 'work' ? (en ? `work now, up to ${Math.round(job.pay * 1.25)}` : `travaille, jusqu'à ${Math.round(job.pay * 1.25)}`)
        : (en ? 'wait' : 'attends')}`, fr: `${job.fr}, ${where.fr}`, star: st.kind === 'work' || st.kind === 'test',
        run: () => { if (st.kind === 'locked') { say({ ig: 'Ọ bụbeghị oge.', en: 'Not yet.', fr: 'Pas encore.' }, 2500); return; }
          goTo(J.places[job.place].at, () => tapPlace(job.place)); } };
    }) };
    redraw();
  };
  const tapPlace = (k: string) => { const acts = placeActs(k); g.menu = acts.length ? { item: k, title: PLACE_NAME[k], acts } : null; redraw(); };
  const tapNpc = (n: Npc) => { g.menu = { item: 'npc:' + n.who, title: { ig: WHO[n.who].name, en: WHO[n.who].name, fr: WHO[n.who].name }, acts: npcActs(n) }; redraw(); };
  const dance = () => {
    const token = ++run.current; g.menu = null; g.me.path = []; g.me.walking = false; g.pose = 'dance';
    window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; gain('fun', 18); g.needs.energy = clamp(g.needs.energy - 4); redraw(); }, 2400);
  };

  // ── input ────────────────────────────────────────────────────────────────────
  const tapFloor = (e: React.PointerEvent) => {
    if (g.menu) { g.menu = null; redraw(); return; }
    const r = world.current!.getBoundingClientRect();
    const target = nearestFree(floorAt(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100));
    ++run.current; if (g.pose !== 'stand') g.pose = 'stand';
    g.marker = target; walkTo(g.me, target, () => { g.marker = null; });
    redraw();
  };
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        keys.current.add(k); e.preventDefault();
        ++run.current; g.me.path = []; g.marker = null; g.menu = null; if (g.pose !== 'stand') g.pose = 'stand';
      }
      if (k === 'escape') { g.menu = null; redraw(); }
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── the clock: you, the villagers, the needs, the camera ─────────────────────
  useEffect(() => {
    let last = performance.now(), raf = 0, saveAt = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const speed = g.needs.energy < 20 ? 1.5 : 2.4;
      if (!keyMove(keys.current, g.me, speed, dt, blocked) && !g.me.path.length) g.me.walking = false;
      stepWalker(g.me, dt, speed);
      const t0 = Date.now();
      // villagers come to you (12/10, like Lagos Life): every so often one walks over and greets you; the one who
      // teaches your next lesson comes first. They wait a while so you can tap them, then go back.
      if (t0 > g.nextVisit && !g.menu && !g.me.walking && g.pose === 'stand' && t0 > g.blinkUntil) {
        const free = g.npcs.filter(n => n.talkUntil < t0 && !n.coming && n.who !== 'obinna' && t0 - n.visitedAt > 60000);
        const teach = free.find(n => WHO[n.who].stage === stages.indexOf('next'));
        const n = teach ?? free.sort((a, b) => Math.hypot(a.p[0] - g.me.p[0], a.p[1] - g.me.p[1]) - Math.hypot(b.p[0] - g.me.p[0], b.p[1] - g.me.p[1]))[0];
        g.nextVisit = t0 + 22000 + Math.random() * 12000;
        if (n && Math.hypot(n.p[0] - g.me.p[0], n.p[1] - g.me.p[1]) > 1.6) {
          n.coming = true; n.visitedAt = t0; n.talkUntil = 0;
          const side = n.p[0] < g.me.p[0] ? -1.1 : 1.1;
          walkTo(n, nearestFree([g.me.p[0] + side, g.me.p[1] - 0.2]), () => {
            n.coming = false; n.talkUntil = Date.now() + 12000;
            n.face = g.me.p[0] < n.p[0] ? -1 : 1; g.me.face = n.p[0] < g.me.p[0] ? -1 : 1;
            const gr = greetingNow(); npcSays(n.who, { ig: gr.line, en: gr.en, fr: gr.fr }, 4500);
          });
        }
      }
      for (const n of g.npcs) {                                    // villagers walk their rounds and stop to talk
        const route = J.npcs[n.who].route;
        if (n.coming) { stepWalker(n, dt, 1.6); continue; }
        if (!route.length && n.talkUntil < t0 && !n.path.length) {          // the elder goes back to his Obi after a visit
          const home = J.npcs[n.who].p;
          if (Math.hypot(n.p[0] - home[0], n.p[1] - home[1]) > 0.4) walkTo(n, [home[0], home[1]], () => { n.face = -1; });
        }
        if (!route.length && n.path.length) { stepWalker(n, dt, 1.15); continue; }
        if (!route.length || n.talkUntil > t0) { n.walking = false; continue; }
        if (n.path.length) { stepWalker(n, dt, 1.15); continue; }
        if (t0 > n.waitUntil) {
          n.leg = (n.leg + 1) % route.length;
          n.waitUntil = Number.MAX_SAFE_INTEGER;
          walkTo(n, route[n.leg], () => { n.waitUntil = Date.now() + 2500 + Math.random() * 4000; });
        }
      }
      (Object.keys(DECAY) as Need[]).forEach(n => { g.needs[n] = clamp(g.needs[n] - DECAY[n] * dt); });
      if (g.pose === 'sit') g.needs.energy = clamp(g.needs.energy + 1.2 * dt);
      (Object.keys(LOW) as Need[]).forEach(n => {
        if (g.needs[n] < 25 && t0 - g.lowAt[n] > 45000) { g.lowAt[n] = t0; const [ig, e1, f1] = LOW[n]; say({ ig, en: e1, fr: f1 }, 4000); }
      });
      g.floaters = g.floaters.filter(f => t0 - f.at < 1400);
      if (t0 - saveAt > 3000) { saveAt = t0; saveNeeds(lang, g.needs); }
      if (!camReady.current && stage.current) {                     // start centred on you, no glide in
        camReady.current = true; cam.current.x = -1e5; cam.current.y = -1e5;
        followCam(cam.current, stage.current, world.current, scr(g.me.p), J.h / J.w, 1, kOf(stage.current.clientWidth));
      }
      followCam(cam.current, stage.current, world.current, scr(g.me.p), J.h / J.w, dt, kOf(cam.current.w));
      redraw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); saveNeeds(lang, g.needs); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  // ── drawing ──────────────────────────────────────────────────────────────────
  const now = Date.now();
  const me = body(g.me.p, AV);
  const worldPx = Math.max(1, cam.current.w * zoomFor(cam.current.w) * kOf(cam.current.w));
  const half = (px: number) => (px / worldPx) * 100;               // bubble offsets are % of the (big) world
  const seatDrop = g.pose === 'sit' ? 0.28 * AV.tall * J.upPct : 0;
  const meLine = g.meSay && g.meSay.until > now ? g.meSay : null;
  const nLine = g.npcSay && g.npcSay.until > now ? g.npcSay : null;
  /** while talking, your bubble goes on the side away from the villager's */
  const talker = nLine ? g.npcs.find(x => x.who === nLine.who) : null;
  const talkRight = !!talker && talker.p[0] > g.me.p[0];
  const glowPlace = (k: string) => (k === 'market' && shopping) || (k === 'home' && goingHome) || (J.places[k].stage !== undefined && J.places[k].stage === nextStage);
  const npcSrc = (n: Npc) => {
    if (n.who === 'obinna') return `/world/igbo/backdrop/dancer_${n.dance && Math.floor(now / 380) % 2 ? 'b' : 'a'}.webp`;
    const happy = nLine?.who === n.who;
    return `${TALK}/${n.who}${happy ? '_cheer' : ''}.webp`;
  };

  return (
    <div className="lr vr">
      <header className="lr-top">
        <button type="button" className="lr-back" onClick={() => { saveNeeds(lang, g.needs); onExit(); }} aria-label={en ? 'Leave the village' : 'Quitter le village'}>←</button>
        <div className="lr-title"><b>Ama Obodo</b><span>{en ? 'The village: go anywhere' : 'Le village : va où tu veux'}</span></div>
        <NeedsBar needs={g.needs} en={en} />
      </header>

      {shopping && dish && trip ? (
        <div className="lr-goal lr-goal--shop">
          <b>🛒 {dish.ig}: Gaa Ahịa Nkwọ{hint && <span> {en ? '(go to the market)' : '(va au marché)'}</span>}</b>
          <span className="lr-money">₦{trip.money}</span>
          <span className="lr-list">{dish.buy.map(id => (
            <span key={id} className={`lr-chip${trip.bought.includes(id) ? ' is-got' : ''}`}><img src={iconOf(id)} alt="" />{INGREDIENTS[id].ig}</span>
          ))}</span>
        </div>
      ) : goingHome && dish ? (
        <div className="lr-goal"><b>🏠 Laa n'ụlọ! {hint && <span>{en ? `Nne is waiting to cook ${dish.en.toLowerCase()}.` : `Nne t'attend pour cuisiner : ${dish.fr.toLowerCase()}.`}</span>}</b></div>
      ) : nextStage >= 0 ? (
        <div className="lr-goal"><b>❗ {Object.entries(J.places).filter(([, p]) => p.stage === nextStage).map(([k]) => PLACE_NAME[k].ig)[0]}
          <span> {en ? '= your next lesson. Walk there, or explore and talk to people.' : '= ta prochaine leçon. Vas-y, ou explore et parle aux gens.'}</span></b></div>
      ) : null}

      <div ref={stage} className={`lr-stage vr-stage${leaving ? ' is-leaving' : ''}${g.blinkUntil > now ? ' is-blink' : ''}`}>
       <div ref={world} className="lr-world" style={{ width: `${zoomFor(cam.current.w) * kOf(cam.current.w) * 100}%`, aspectRatio: `${J.w} / ${J.h}` }}>
        <img className="lr-layer" src={`${BASE}/village.webp`} alt={en ? 'The village seen from above' : "Le village vu d'en haut"} draggable={false} />
        <div className="lr-floor" onPointerDown={tapFloor} />
        {Object.entries(J.occluders).map(([k, o]) => (
          <img key={k} className="vr-occ" src={`${BASE}/vl_${k}.webp`} alt="" draggable={false}
            style={{ left: `${o.box.x0}%`, top: `${o.box.y0}%`, width: `${o.box.x1 - o.box.x0}%`, height: `${o.box.y1 - o.box.y0}%`, zIndex: zV(o.y) }} />
        ))}
        {g.npcs.map(n => {
          const b = body(n.p, FIT[n.who]);
          return <img key={n.who} className={`lr-person${n.walking ? ' is-walking' : ''}`} src={npcSrc(n)} alt="" draggable={false}
            style={{ left: `${b.left}%`, top: `${b.top}%`, height: `${b.h}%`, zIndex: zV(n.p[1]), transform: n.face > 0 ? 'scaleX(-1)' : undefined }} />;
        })}

        {/* YOU */}
        <div className={`lr-me is-${g.pose}${g.me.walking ? ' is-walking' : ''}`}
          style={{ left: `${me.left}%`, top: `${me.top + seatDrop}%`, height: `${me.h}%`, width: `${me.wd}%`, zIndex: zV(g.me.p[1]),
            clipPath: g.pose === 'sit' ? `inset(0 0 ${((1 - AV.bottom) * 100 + 28 * AV.span)}% 0)` : undefined }}>
          <div className="lr-me-in" style={{ transform: g.me.face < 0 ? 'scaleX(-1)' : undefined }}>
            {meLayers.map(src => <img key={src} src={src} alt="" draggable={false} />)}
          </div>
          {(g.pose === 'dance' || g.pose === 'drum') && <span className="lr-notes" aria-hidden="true">🎶</span>}
        </div>

        {/* place names (Igbo) + the ❗ for your next lesson */}
        <div className={`vr-tint is-${dayPart()}`} aria-hidden="true" />
        {Object.entries(J.places).filter(([, p]) => p.tag).map(([k, p]) => (
          <span key={'t' + k} className={`vr-tag${glowPlace(k) ? ' is-next' : ''}`} style={{ left: `${p.tag![0]}%`, top: `${p.tag![1]}%` }} onClick={() => tapPlace(k)}>
            {glowPlace(k) && <i aria-hidden="true">❗</i>}{PLACE_NAME[k].ig}{hint && <small>{t(PLACE_NAME[k])}</small>}
          </span>
        ))}

        {nLine && (() => { const n = g.npcs.find(x => x.who === nLine.who); if (!n) return null; const b = body(n.p, FIT[n.who]);
          return <Bubble line={nLine} who="nne" hint={hint} en={en} b={b} x0={b.x > me.x ? half(16) : half(196)} />; })()}
        {meLine && <Bubble line={meLine} who="me" hint={hint} en={en} x0={talkRight ? half(196) : half(16)} b={{ x: me.x, y: me.y, top: me.top + seatDrop }} />}
        {g.floaters.map(f => {
          const [x, y] = scr(f.p);
          return <span key={f.id} className="lr-float" style={{ left: `${x}%`, top: `${y - AV.tall * J.upPct}%` }}>{f.text}</span>;
        })}
        {g.marker && (() => { const [x, y] = scr(g.marker); return <span className="lr-marker vr-marker" style={{ left: `${x}%`, top: `${y}%` }} />; })()}

        {Object.entries(J.places).map(([k, p]) => (
          <button key={k} type="button" className={`lr-spot${g.menu?.item === k ? ' is-open' : ''}${glowPlace(k) ? ' is-goal' : ''}`}
            onClick={() => tapPlace(k)} aria-label={PLACE_NAME[k] ? t(PLACE_NAME[k]) : p.animal ? (en ? 'An animal' : 'Un animal') : k}
            style={{ left: `${p.box.x0}%`, top: `${p.box.y0}%`, width: `${p.box.x1 - p.box.x0}%`, height: `${p.box.y1 - p.box.y0}%` }} />
        ))}
        {g.npcs.map(n => { const b = body(n.p, FIT[n.who]); return (
          <button key={'n' + n.who} type="button" className={`lr-spot${g.menu?.item === 'npc:' + n.who ? ' is-open' : ''}`} onClick={() => tapNpc(n)}
            aria-label={WHO[n.who].name} style={{ left: `${b.left + b.wd * 0.2}%`, top: `${b.top + b.h * 0.05}%`, width: `${b.wd * 0.6}%`, height: `${b.h * 0.9}%`, zIndex: 3100 }} />
        ); })}
       </div>

        {g.menu && (
          <div className="lr-menu" role="menu">
            {g.menu.title && <p className="lr-menu-title">{g.menu.title.ig}{hint && g.menu.title.en !== g.menu.title.ig && <span> · {t(g.menu.title)}</span>}</p>}
            {J.places[g.menu.item]?.animal && <p className="lr-menu-title">Gịnị bụ nke a?{hint && <span> · {en ? 'What is this?' : "Qu'est-ce que c'est ?"}</span>}</p>}
            {g.menu.acts.map(a => (
              <button key={a.ig} type="button" className={a.star ? 'is-want' : undefined} onClick={() => { a.run(); redraw(); }}>
                <b>{a.star && '❗ '}{a.ig}</b>{hint && <span>{t(a)}</span>}
              </button>
            ))}
          </div>
        )}

        {quiz && <JobQuiz key={quiz.job.id + quiz.mode} job={quiz.job} mode={quiz.mode} qs={quiz.qs} en={en} onDone={quizDone} onClose={closeQuiz} />}
        {card && (
          <div className="lr-card-wrap">
            <div className="lr-card">
              <h3>🌴 Ama Obodo</h3>
              <p><b>{en ? 'The whole village is yours.' : 'Tout le village est à toi.'}</b> {en ? 'Walk anywhere: tap the ground, or use the arrow keys.' : 'Va où tu veux : touche le sol, ou utilise les flèches.'}</p>
              <p>{en ? 'Tap people to talk in Igbo. Tap a place to go in or to learn there: every place is part of your course, and ❗ marks your next lesson. Name the goats and hens in Igbo!'
                : "Touche les gens pour parler igbo. Touche un lieu pour y entrer ou y apprendre : chaque lieu fait partie de ton cours, et ❗ montre ta prochaine leçon. Nomme les chèvres et les poules en igbo !"}</p>
              <p>{en ? "Ụlọ Nne is your home: go in to cook. Ahịa Nkwọ is the market." : "Ụlọ Nne est ta maison : entre pour cuisiner. Ahịa Nkwọ est le marché."}</p>
              <button type="button" className="lr-card-go" onClick={() => { setCard(false); sfxPop(); }}>Ka anyị gaa! <small>{en ? "(let's go)" : '(allons-y)'}</small></button>
            </div>
          </div>
        )}
      </div>

      <div className="lr-bar">
        <button type="button" onClick={dance}><b>Gbaa egwu</b>{hint && <span>{en ? 'Dance' : 'Danse'}</span>}</button>
        <button type="button" onClick={() => tapPlace('home')}><b>🏠 Ụlọ Nne</b>{hint && <span>{en ? 'Home' : 'Maison'}</span>}</button>
        <button type="button" onClick={jobBoard}><b>💼 Ọrụ</b>{hint && <span>{en ? 'Jobs' : 'Métiers'}</span>}</button>
        <button type="button" className={`lr-hint${hint ? ' is-on' : ''}`} aria-pressed={hint}
          onClick={() => { const v = !hint; setHint(v); localStorage.setItem('afroslang_live_hint', v ? '1' : '0'); sfxPop(); }}>
          💡 <span>{hint ? (en ? 'English on' : 'Français activé') : (en ? 'Show English' : 'Voir le français')}</span>
        </button>
      </div>
      <p className="lr-help">{en ? 'Tap the ground to walk (or arrow keys / WASD). Tap people to talk, places to go in or learn. ❗ = your next lesson.'
        : 'Touche le sol pour marcher (ou les flèches / WASD). Touche les gens pour parler, les lieux pour entrer ou apprendre. ❗ = ta prochaine leçon.'}</p>
    </div>
  );
}
