// Live rooms: Sims-style free play (user 12/09: "lets get it to feel more gaming, example create a meal for me, free
// world movement but not gta free world but sims similar"; research in notes/game-design.md: My 9ja Life LiveView +
// NeedsService). The room is Nne's kitchen seen from above (art/blender/igbo_kitchen_live.py). Tap the floor to walk
// (or use the arrow keys / WASD), tap a thing to get its Igbo actions (a Sims pie menu), the learner's own character
// walks there and does it. Nne asks for a meal step by step in Igbo ("Sie nri maka m"); the needs bar (Nri / Ike / Ọṅụ)
// drops while you play and Igbo actions fill it (drink, eat, sit, sleep, drum, dance). Everything earned, nothing bought.
// 12/09 market run + real dishes ("research igbo dishes ... egusi, jollof rice ... how to cook it too"): the recipe
// book (Akwụkwọ nri) picks a dish (dishes.ts); Nne sends you to Ahịa Nkwọ (MarketRoom.tsx) with money and a list,
// what you buy waits in the basket, and the dish is cooked in its real order, one Igbo command at a time.
import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import { moneyWord } from './oneWorld';
import ROOM from './art/kitchen_live.json';
import { layers } from '../avatar/avatarCatalog';
import { useAvatar, earnEgo } from '../avatar/avatarState';
import { recordAnswer } from '../game/gameState';
import { sfxPop, sfxRight, sfxWrong, sfxChest } from '../game/sfx';
import { DECAY, loadNeeds, saveNeeds, clamp, type Need, type Needs } from './needs';
import { makeNav, stepWalker, keyMove, followCam, zOf, zoomFor, AV, NPC, NeedsBar, Bubble, type V, type Box, type Walker, type Line, type Said, type RoomBase } from './liveEngine';
import { DISHES, INGREDIENTS, dishById, loadTrip, saveTrip, newTrip, tripDone, iconOf, type Dish, type PotLook, type Trip } from './dishes';
import { RecipeBook } from './RecipeBook';
import './LiveRoom.css';

interface RoomJson extends RoomBase {
  door: V; doorY: number; items: Record<string, { at: V; box: Box; y: number }>;
  seat: V; sleep: V; npc: V; npcSeat: V; drops: Record<string, [number, number, number]>;
  props: Record<string, { box: Box; y: number }>; occluders: Record<string, number>;
}
const J = ROOM as unknown as RoomJson;
const { scr, floorAt, nearestFree, blocked, body, walkTo } = makeNav(J);
// Always the sharp 3D render at 2x (user 12/09: "pixels might be a lil hard to see items, resolutions matter"):
// small things (salt, pepper, plates) must read on a phone, so this room never uses the pixel copies.
const BASE = '/world/igbo/live';
const NNE = '/world/igbo/talk/woman';
const NV = NPC.woman;

// ── things, actions, the meal ────────────────────────────────────────────────
type Prop = 'wood' | 'salt' | 'pepper' | 'yam' | 'plate' | 'dish';
type PropAt = 'home' | 'gone' | 'carried' | 'nne';
type Pose = 'stand' | 'sit' | 'sleep' | 'dance' | 'drum' | 'busy';
interface Act { ig: string; en: string; fr: string; run: () => void }
const PROP_IG: Record<Prop, [string, string, string]> = {      // Igbo, English, French
  wood: ['nkụ', 'the firewood', 'le bois'], salt: ['nnu', 'the salt', 'le sel'], pepper: ['ose', 'the pepper', 'le piment'],
  yam: ['ji', 'the yam', "l'igname"], plate: ['efere', 'a plate', 'une assiette'], dish: ['nri', 'the food', 'le repas'],
};
const isProp = (c: string): c is Prop => c in PROP_IG;
/** Igbo / English / French name of whatever you hold (a kitchen thing or food from the market) */
const nameOf = (c: string): [string, string, string] => isProp(c) ? PROP_IG[c] : [INGREDIENTS[c].ig, `the ${INGREDIENTS[c].en}`, INGREDIENTS[c].fr];
const COOK_MS = 12000, FIRE_MS = 240000;
const LOW: Record<Need, [string, string, string]> = {
  food: ['Agụụ na-agụ m!', "I'm hungry!", "J'ai faim !"],
  energy: ['Ike gwụrụ m.', "I'm tired.", 'Je suis fatigué(e).'],
  fun: ['Ka m gbaa egwu!', 'Let me dance!', 'Je vais danser !'],
};
const DAY_KEY = 'afroslang_live_meal_day';                 // + `_<dish>` for every dish but the first (ji)
const COOKED_KEY = (lang: string) => `afroslang_live_cooked_${lang}`;
const today = () => new Date().toISOString().slice(0, 10);
const loadCooked = (lang: string): string[] => { try { return JSON.parse(localStorage.getItem(COOKED_KEY(lang)) || '[]'); } catch { return []; } };
const SHOP_LINE: Line = { ig: 'Gaa ahịa, zụta ihe ndị a. Were ego a.', en: 'Go to the market and buy these things. Take this money.', fr: "Va au marché et achète ces choses. Prends cet argent." };
const FIRST_LINE: Line = { ig: 'Buru ụzọ gaa ahịa!', en: 'Go to the market first!', fr: "Va d'abord au marché !" };

interface Game {
  me: Walker; pose: Pose; nne: Walker; nneEating: boolean;
  carry: string | null; props: Record<Prop, PropAt>;
  fireUntil: number; pot: { in: string[]; look: PotLook | null; lid: boolean; yam: boolean; cookFrom: number | null; ready: boolean };
  dish: Dish; phase: 'shop' | 'cook'; trip: Trip | null;
  step: number; done: boolean;
  needs: Needs;
  busyUntil: number; busyLabel: string;
  menu: { item: string; acts: Act[] } | null;
  nneSay: Said; meSay: Said;
  marker: V | null; floaters: { id: number; text: string; p: V; at: number }[];
  lowAt: Record<Need, number>; fireNagAt: number;
  /** the front door: open while you come in / go out; goOut = Nne has told you to go outside (end of the intro) */
  doorOpen: boolean; goOut: boolean;
}
const emptyPot = () => ({ in: [] as string[], look: null, lid: false, yam: false, cookFrom: null, ready: false });

interface Props {
  lang: string; en: boolean; onExit: () => void; onBonusXp?: (xp: number) => void;
  /** out of the front door into the open-world village ("Gaa n'ezi") */
  onGoOut?: () => void;
}

export function LiveRoom({ lang, en, onExit, onBonusXp, onGoOut }: Props) {
  const look = useAvatar().look;
  const meLayers = useMemo(() => layers(look), [look]);
  const [hint, setHint] = useState(() => localStorage.getItem('afroslang_live_hint') === '1');
  const [book, setBook] = useState(false);
  const [out, setOut] = useState(false);
  const [, redraw] = useReducer((x: number) => x + 1, 0);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cam = useRef<{ w: number; h: number; x: number; y: number }>({ w: 0, h: 0, x: 0, y: 0 });   // viewport size + camera offset (px)
  const keys = useRef(new Set<string>());
  const run = useRef(0);                                   // bumps on every new order: cancels the old one
  const fid = useRef(0);
  const G = useRef<Game | null>(null);
  if (!G.current) {
    // coming back from the market: carry on with that dish (a pot left half-cooked is emptied: its food goes back in the basket)
    const trip = loadTrip(lang);
    if (trip && trip.used?.length) { trip.bought = [...trip.bought, ...trip.used]; trip.used = []; saveTrip(lang, trip); }
    const dish = trip ? dishById(trip.dish) : DISHES[0];
    const phase = trip && !tripDone(trip) ? 'shop' : 'cook';
    const hello: Line = !trip ? { ig: 'Nnọọ, nwa m! Sie nri maka m.', en: 'Welcome, my child! Cook a meal for me.', fr: 'Bienvenue, mon enfant ! Prépare-moi un repas.' }
      : phase === 'cook' ? { ig: `Daalụ! Ị zụtala ihe niile. Ka anyị sie ${dish.ig.toLowerCase()}!`, en: `Thank you! You bought everything. Let's cook ${dish.en.toLowerCase()}!`, fr: `Merci ! Tu as tout acheté. Préparons : ${dish.fr.toLowerCase()} !` }
      : { ig: 'Ị zụtabeghị ihe niile. Laghachi n\'ahịa!', en: "You haven't bought everything yet. Go back to the market!", fr: "Tu n'as pas encore tout acheté. Retourne au marché !" };
    G.current = {
      me: { p: [J.door[0], J.door[1] + 0.3], path: [], face: 1, walking: false }, pose: 'stand',
      nne: { p: J.npc, path: [], face: -1, walking: false }, nneEating: false,
      carry: null, props: { wood: 'home', salt: 'home', pepper: 'home', yam: 'home', plate: 'home', dish: 'gone' },
      fireUntil: 0, pot: emptyPot(), dish, phase, trip,
      step: 0, done: false, needs: loadNeeds(lang), busyUntil: 0, busyLabel: '', menu: null,
      nneSay: { ...hello, until: Date.now() + 6000 },
      meSay: null, marker: null, floaters: [], lowAt: { food: 0, energy: 0, fun: 0 }, fireNagAt: 0, doorOpen: true, goOut: false,
    };
  }
  const g = G.current;
  const t = (x: { en: string; fr: string }) => (en ? x.en : x.fr);
  const steps = () => g.dish.steps;

  // ── helpers ──────────────────────────────────────────────────────────────────
  const say = (who: 'nne' | 'me', line: Line, ms = 5000) => {
    const s = { ...line, until: Date.now() + ms };
    if (who === 'nne') g.nneSay = s; else g.meSay = s;
  };
  const stepLine = () => steps()[g.step];
  const floatUp = (text: string, p: V = g.me.p) => { g.floaters.push({ id: ++fid.current, text, p, at: Date.now() }); };
  const gain = (n: Need, v: number) => { g.needs[n] = clamp(g.needs[n] + v); if (v > 0) floatUp(`+${Math.round(v)} ${['🍲', '⚡', '🎵'][['food', 'energy', 'fun'].indexOf(n)]}`); };
  /** Do something at a spot: walk there, be busy for `ms`, then `fn` (cancelled by any newer order). */
  const doAt = (at: V, label: string, ms: number, fn: () => void) => {
    const token = ++run.current;
    if (g.pose === 'sit' || g.pose === 'sleep') g.pose = 'stand';
    g.menu = null;
    walkTo(g.me, at, () => {
      if (token !== run.current) return;
      g.busyUntil = Date.now() + ms; g.busyLabel = label; g.pose = 'busy';
      window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; g.busyUntil = 0; fn(); redraw(); }, ms);
    });
  };
  const wordsOf = (goal: string): string[] => {
    const [k, what] = goal.split(':');
    if (k === 'pot') return [isProp(what) ? PROP_IG[what][0] : '', ...(INGREDIENTS[what]?.words ?? []), 'ite'].filter(Boolean);
    return ({ fire: ['nkụ', 'ọkụ'], cover: ['kpuchie', 'ite'], kee: ['kee', 'efere'], give: ['nri'] } as Record<string, string[]>)[k] ?? [];
  };
  /** The meal: did this action move it on? Returns false (and Nne says "Mba!") when it's not the step she asked for. */
  const check = (goal: string): boolean => {
    if (g.done) return false;
    if (g.phase === 'shop') { sfxWrong(); say('nne', FIRST_LINE, 5000); return false; }
    const st = steps()[g.step];
    if (st.goal === goal) {
      sfxRight();
      if (st.look) g.pot.look = st.look;
      g.step++;
      recordAnswer(lang, true, wordsOf(goal), 0);
      if (g.step < steps().length) say('nne', stepLine(), 7000);
      return true;
    }
    if (goal === 'fire:wood' || goal === 'cooked') return true;   // feeding the fire again is never wrong
    sfxWrong();
    say('nne', { ig: `Mba! ${stepLine().ig}`, en: `No! ${stepLine().en}`, fr: `Non ! ${stepLine().fr}` }, 6000);
    return false;
  };

  const startDish = (dish: Dish) => {
    g.dish = dish; g.done = false; g.step = 0; g.pot = emptyPot(); g.props.yam = 'home';
    if (g.carry && g.carry !== 'dish') { if (isProp(g.carry)) g.props[g.carry] = 'home'; g.carry = null; }
    if (dish.buy.length) {
      const old = loadTrip(lang);
      g.trip = old && old.dish === dish.id ? old : newTrip(dish);
      saveTrip(lang, g.trip);
      g.phase = tripDone(g.trip) ? 'cook' : 'shop';
      say('nne', g.phase === 'shop' ? { ig: `Ka anyị sie ${dish.ig.toLowerCase()}! ${SHOP_LINE.ig}`, en: `Let's cook ${dish.en.toLowerCase()}! ${SHOP_LINE.en}`, fr: `Préparons : ${dish.fr.toLowerCase()} ! ${SHOP_LINE.fr}` }
        : stepLine(), 8000);
    } else {
      if (g.trip) { saveTrip(lang, null); g.trip = null; }
      g.phase = 'cook';
      say('nne', { ig: `Ka anyị sie ${dish.ig.toLowerCase()}! ${stepLine().ig}`, en: `Let's cook: ${dish.en.toLowerCase()}! ${stepLine().en}`, fr: `Préparons : ${dish.fr.toLowerCase()} ! ${stepLine().fr}` }, 8000);
    }
    redraw();
  };
  const finishMeal = () => {
    g.done = true;
    const key = g.dish.id === 'ji' ? DAY_KEY : `${DAY_KEY}_${g.dish.id}`;
    const first = localStorage.getItem(key) !== today();
    say('nne', { ig: 'Ọ dị ụtọ! Daalụ, nwa m!', en: "It's delicious! Thank you, my child!", fr: "C'est délicieux ! Merci, mon enfant !" }, 7000);
    sfxChest();
    const cooked = loadCooked(lang);
    if (!cooked.includes(g.dish.id)) localStorage.setItem(COOKED_KEY(lang), JSON.stringify([...cooked, g.dish.id]));
    if (g.trip) { saveTrip(lang, null); g.trip = null; }
    if (first) {
      const xp = g.dish.buy.length ? 30 : 20, ego = g.dish.buy.length ? 15 : 10;
      localStorage.setItem(key, today());
      onBonusXp?.(xp); earnEgo(ego, 'live-meal');
      floatUp(`+${xp} XP · +${ego} ${moneyWord()}`, g.nne.p);
    }
  };
  const newMeal = () => { g.menu = null; startDish(g.dish); };

  // ── the actions of each thing ────────────────────────────────────────────────
  const potName = () => (g.dish.id === 'ji' || g.dish.id === 'jollof' ? 'nri' : 'ofe');
  function actsFor(item: string): Act[] {
    const it = J.items[item];
    const c = g.carry;
    const A: Act[] = [];
    const take = (p: string) => { const [ig, e1, f1] = nameOf(p); A.push({ ig: `Were ${ig}`, en: `Take ${e1}`, fr: `Prends ${f1}`,
      run: () => doAt(it.at, '…', 450, () => { g.carry = p; if (isProp(p)) g.props[p] = 'carried'; sfxPop(); }) }); };
    const putBack = (p: string) => A.push({ ig: 'Dọba ya', en: 'Put it back', fr: 'Repose-le',
      run: () => doAt(it.at, '…', 400, () => { g.carry = null; if (isProp(p)) g.props[p] = 'home'; }) });

    if (['wood', 'salt', 'pepper', 'plate'].includes(item)) {
      const p = item as Prop;
      if (!c && g.props[p] === 'home') take(p);
      else if (c === p) putBack(p);
    }
    if (item === 'yam') {                                   // the basket: yams + whatever you bought at the market
      if (!c) {
        if (g.props.yam === 'home') take('yam');
        [...new Set(g.trip?.bought ?? [])].forEach(id => take(id));
      } else if (c === 'yam' || INGREDIENTS[c]) putBack(c);
    }
    if (item === 'door' && onGoOut) A.push({ ig: "Gaa n'ezi", en: 'Go outside', fr: 'Sors dehors', run: () => {
      const token = ++run.current; g.menu = null;
      if (g.carry && g.carry !== 'dish') { if (isProp(g.carry)) g.props[g.carry] = 'home'; g.carry = null; }
      walkTo(g.me, [J.door[0], J.door[1] + 0.1], () => {
        if (token !== run.current) return;
        g.doorOpen = true; sfxPop(); redraw();                        // the door swings open, you step out
        window.setTimeout(() => {
          if (token !== run.current) return;
          saveNeeds(lang, g.needs); setOut(true); window.setTimeout(() => onGoOut(), 450);
        }, 500);
      });
    } });
    if (item === 'fire' || item === 'pot') {
      if (c === 'wood') A.push({ ig: "Tinye nkụ n'ọkụ", en: 'Put firewood on the fire', fr: 'Mets du bois dans le feu',
        run: () => doAt(J.items.fire.at, '…', 900, () => {
          g.carry = null; g.props.wood = 'gone'; g.fireUntil = Date.now() + FIRE_MS; sfxPop(); check('fire:wood');
          window.setTimeout(() => { g.props.wood = 'home'; }, 20000);
        }) });
      if (item === 'pot') {
        if (c && c !== 'wood' && c !== 'plate' && c !== 'dish') {
          const [ig, e1, f1] = nameOf(c);
          A.push({ ig: `Tinye ${ig} n'ite`, en: `Put ${e1} in the pot`, fr: `Mets ${f1} dans la marmite`,
            run: () => doAt(J.items.pot.at, '…', 900, () => {
              if (!check(`pot:${c}`)) return;                      // not now: Nne says what she wants, you keep it
              g.carry = null; g.pot.in.push(c); g.pot.lid = false; sfxPop();
              if (c === 'yam') { g.pot.yam = true; g.props.yam = 'gone'; }
              else if (isProp(c)) g.props[c] = 'home';
              else if (g.trip) {                                   // used up: out of the basket
                const i = g.trip.bought.indexOf(c); if (i >= 0) g.trip.bought.splice(i, 1);
                g.trip.used = [...(g.trip.used ?? []), c]; saveTrip(lang, g.trip);
              }
            }) });
        }
        if (c === 'plate' && g.pot.ready) A.push({ ig: `Kee ${potName()}`, en: 'Dish up the food', fr: 'Sers le repas',
          run: () => doAt(J.items.pot.at, '…', 1100, () => {
            g.carry = 'dish'; g.props.dish = 'carried'; g.props.plate = 'gone';
            g.pot = emptyPot(); g.props.yam = 'home'; sfxPop(); check('kee');
          }) });
        if (!c && !g.pot.lid && g.pot.in.length && steps().some(s => s.goal === 'cover'))
          A.push({ ig: 'Kpuchie ite', en: 'Cover the pot', fr: 'Couvre la marmite', run: () => doAt(J.items.pot.at, '…', 700, () => {
            if (check('cover')) { g.pot.lid = true; sfxPop(); }
          }) });
        if (!c) A.push({ ig: 'Lee ite', en: 'Look in the pot', fr: 'Regarde la marmite', run: () => doAt(J.items.pot.at, '…', 600, () => {
          const p = g.pot, n = potName();
          say('me', p.ready ? { ig: `${n === 'ofe' ? 'Ofe' : 'Nri'} esiela!`, en: 'It is ready!', fr: "C'est prêt !" }
            : p.cookFrom ? { ig: `${n === 'ofe' ? 'Ofe' : 'Nri'} na-esi…`, en: 'It is cooking…', fr: 'Ça cuit…' }
            : p.in.length && g.fireUntil < Date.now() ? { ig: 'Ọkụ adịghị.', en: 'There is no fire.', fr: "Il n'y a pas de feu." }
            : p.in.length ? { ig: 'Ọ na-ekpo ọkụ.', en: 'It is getting hot.', fr: 'Ça chauffe.' }
            : { ig: 'Ọ dịghị ihe n\'ite.', en: 'There is nothing in the pot.', fr: "Il n'y a rien dans la marmite." });
        }) });
      }
    }
    if (item === 'cup' && !c) A.push({ ig: 'Ṅụọ mmiri', en: 'Drink water', fr: "Bois de l'eau", run: () => doAt(it.at, '💧', 1300, () => { gain('food', 6); gain('energy', 2); }) });
    if (item === 'stool' || item === 'table') {
      A.push({ ig: 'Nọdụ ala', en: 'Sit down', fr: "Assieds-toi", run: () => {
        const token = ++run.current; g.menu = null;
        walkTo(g.me, J.seat, () => { if (token === run.current) g.pose = 'sit'; });
      } });
      if (c === 'dish') A.push({ ig: 'Rie nri', en: 'Eat the food', fr: 'Mange le repas', run: () => eat() });
    }
    if (item === 'mat') A.push({ ig: 'Rahụ ụra', en: 'Go to sleep', fr: 'Dors', run: () => {
      const token = ++run.current; g.menu = null;
      walkTo(g.me, J.sleep, () => { if (token === run.current) { g.pose = 'sleep'; say('me', { ig: 'Zzz…', en: 'Zzz…', fr: 'Zzz…' }, 2500); } });
    } });
    if (item === 'drum') A.push({ ig: 'Kụọ igba', en: 'Beat the drum', fr: 'Joue du tambour', run: () => {
      const token = ++run.current; g.menu = null; g.pose = 'stand';
      walkTo(g.me, it.at, () => {
        if (token !== run.current) return;
        g.pose = 'drum'; drumBeats();
        window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; gain('fun', 25); gain('energy', -3); redraw(); }, 2600);
      });
    } });
    return A;
  }
  function nneActs(): Act[] {
    const A: Act[] = [];
    if (g.carry === 'dish' && !g.nneEating) A.push({ ig: 'Nye ya nri', en: 'Give her the food', fr: 'Donne-lui le repas', run: () => {
      doAt([g.nne.p[0] - 0.55, g.nne.p[1] - 0.2], '…', 500, () => {
        g.carry = null; g.props.dish = 'nne';
        if (!g.done && g.phase === 'cook' && steps()[g.step].goal === 'give') { check('give'); nneEats(true); }
        else { say('nne', { ig: 'Daalụ!', en: 'Thank you!', fr: 'Merci !' }, 4000); nneEats(false); }
      });
    } });
    A.push({ ig: 'Kedụ?', en: 'How are you?', fr: 'Comment ça va ?', run: () => {
      doAt([g.nne.p[0] - 0.6, g.nne.p[1] - 0.25], '…', 300, () => {
        say('me', { ig: 'Kedụ?', en: 'How are you?', fr: 'Comment ça va ?' }, 2500);
        window.setTimeout(() => {
          const next = g.done ? null : g.phase === 'shop' ? SHOP_LINE : stepLine();
          say('nne', !next ? { ig: 'A dị m mma. Daalụ maka nri!', en: "I'm fine. Thanks for the food!", fr: 'Je vais bien. Merci pour le repas !' }
            : { ig: `A dị m mma. ${next.ig}`, en: `I'm fine. ${next.en}`, fr: `Je vais bien. ${next.fr}` }, 6000);
          redraw();
        }, 1200);
      });
    } });
    A.push({ ig: 'Gịnị ka anyị ga-esi?', en: 'What shall we cook?', fr: 'Que va-t-on cuisiner ?', run: () => { g.menu = null; setBook(true); } });
    if (g.done) A.push({ ig: 'Sie nri ọzọ', en: 'Cook again', fr: 'Cuisiner encore', run: () => newMeal() });
    return A;
  }
  function eat() {
    if (g.carry !== 'dish') return;
    const token = ++run.current; g.menu = null;
    walkTo(g.me, J.seat, () => {
      if (token !== run.current) return;
      g.pose = 'sit'; g.busyUntil = Date.now() + 2500; g.busyLabel = '🍲';
      window.setTimeout(() => {
        if (token !== run.current) return;
        g.busyUntil = 0; g.carry = null; g.props.dish = 'gone'; g.props.plate = 'home';
        gain('food', 60); gain('fun', 5); recordAnswer(lang, true, ['nri'], 0);
        say('me', { ig: 'Ọ dị ụtọ!', en: "It's delicious!", fr: "C'est délicieux !" }, 3500);
        if (!g.done && g.phase === 'cook' && steps()[g.step].goal === 'give') {
          say('nne', { ig: 'Ewoo! Nke ahụ bụ nri m!', en: 'Oh no! That was my food!', fr: "Oh non ! C'était mon repas !" }, 5000);
          window.setTimeout(() => { startDish(g.dish); }, 5000);   // start again (a market dish needs a new trip)
        }
        redraw();
      }, 2500);
    });
  }
  function nneEats(meal: boolean) {
    g.nneEating = true;
    walkTo(g.nne, J.npcSeat, () => {
      window.setTimeout(() => {
        g.props.dish = 'gone'; g.props.plate = 'home'; g.nneEating = false;
        if (meal) finishMeal();
        walkTo(g.nne, J.npc, () => { g.nne.face = -1; });
        redraw();
      }, 5000);
    });
  }
  function drumBeats() { [0, 300, 600, 1050, 1350, 1650, 2100].forEach(ms => window.setTimeout(() => sfxPop(), ms)); }
  const dance = () => {
    const token = ++run.current; g.menu = null; g.me.path = []; g.me.walking = false; g.pose = 'dance';
    window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; gain('fun', 18); gain('energy', -4); redraw(); }, 2400);
  };
  const putDown = () => {                                  // drop what you carry: it goes back home (food: back in the basket)
    const c = g.carry; if (!c || c === 'dish') return;
    g.carry = null; if (isProp(c)) g.props[c] = 'home'; g.menu = null;
  };

  // ── input ────────────────────────────────────────────────────────────────────
  const pct = (e: { clientX: number; clientY: number }): V => {
    const r = world.current!.getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100];
  };
  const tapFloor = (e: React.PointerEvent) => {
    if (g.menu) { g.menu = null; redraw(); return; }
    const [sx, sy] = pct(e);
    const target = nearestFree(floorAt(sx, sy));
    ++run.current;
    if (g.pose !== 'stand') g.pose = 'stand';
    g.marker = target;
    walkTo(g.me, target, () => { g.marker = null; });
    redraw();
  };
  const tapItem = (item: string) => {
    const acts = item === 'nne' ? nneActs() : actsFor(item);
    if (!acts.length) {
      g.menu = null;
      if (g.carry) { const [ig, e1, f1] = nameOf(g.carry); say('me', { ig: `Ejiri m ${ig}.`, en: `I'm holding ${e1}.`, fr: `Je tiens ${f1}.` }, 2500); }
    } else g.menu = { item, acts };
    redraw();
  };
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', 'w', 'a', 's', 'd'].includes(k)) {
        keys.current.add(k); e.preventDefault();
        ++run.current; g.me.path = []; g.marker = null; g.menu = null; if (g.pose !== 'stand') g.pose = 'stand';
      }
      if (k === 'escape') { g.menu = null; setBook(false); redraw(); }
    };
    const up = (e: KeyboardEvent) => keys.current.delete(e.key.toLowerCase());
    window.addEventListener('keydown', down); window.addEventListener('keyup', up);
    return () => { window.removeEventListener('keydown', down); window.removeEventListener('keyup', up); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── the clock: movement, cooking, needs ─────────────────────────────────────
  useEffect(() => {
    let last = performance.now(), raf = 0, saveAt = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const speed = g.needs.energy < 20 ? 1.3 : 2.1;
      if (!keyMove(keys.current, g.me, speed, dt, blocked) && !g.me.path.length) g.me.walking = false;
      stepWalker(g.me, dt, speed);
      stepWalker(g.nne, dt, 1.5);
      // cooking: the "wait" step + a fire. If the fire goes out the pot stops (and Nne tells you)
      const t0 = Date.now();
      const fire = g.fireUntil > t0;
      const st = !g.done && g.phase === 'cook' ? steps()[g.step] : null;
      if (st?.goal === 'cooked' && fire && !g.pot.ready && g.pot.cookFrom === null) g.pot.cookFrom = t0;
      if (!fire && g.pot.cookFrom !== null && !g.pot.ready) g.pot.cookFrom = null;
      if (g.pot.cookFrom !== null && !g.pot.ready && t0 - g.pot.cookFrom >= COOK_MS) {
        g.pot.ready = true; g.pot.cookFrom = null; sfxPop();
        if (st?.goal === 'cooked') check('cooked');
      }
      if (st?.goal === 'cooked' && !fire && t0 - g.fireNagAt > 20000) {
        g.fireNagAt = t0; say('nne', { ig: "Ọkụ anyụọla! Tinye nkụ n'ọkụ.", en: 'The fire has gone out! Put firewood on the fire.', fr: 'Le feu est éteint ! Mets du bois dans le feu.' }, 6000);
      }
      // needs
      (Object.keys(DECAY) as Need[]).forEach(n => { g.needs[n] = clamp(g.needs[n] - DECAY[n] * dt); });
      if (g.pose === 'sit') g.needs.energy = clamp(g.needs.energy + 1.2 * dt);
      if (g.pose === 'sleep') {
        g.needs.energy = clamp(g.needs.energy + 6 * dt);
        if (g.needs.energy >= 100) { g.pose = 'stand'; say('me', { ig: 'Ụtụtụ ọma!', en: 'Good morning!', fr: 'Bonjour !' }, 3000); }
      }
      (Object.keys(LOW) as Need[]).forEach(n => {
        if (g.needs[n] < 25 && t0 - g.lowAt[n] > 45000 && g.pose !== 'sleep') {
          g.lowAt[n] = t0; const [ig, e1, f1] = LOW[n]; say('me', { ig, en: e1, fr: f1 }, 4000);
        }
      });
      g.floaters = g.floaters.filter(f => t0 - f.at < 1400);
      if (t0 - saveAt > 3000) { saveAt = t0; saveNeeds(lang, g.needs); }
      followCam(cam.current, stage.current, world.current, scr(g.me.p), J.h / J.w, dt);
      redraw();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); saveNeeds(lang, g.needs); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang]);

  useEffect(() => {                                        // coming in from the village: the door shuts behind you
    if (!g.doorOpen) return;
    const tm = window.setTimeout(() => { g.doorOpen = false; redraw(); }, 900);
    return () => window.clearTimeout(tm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {                                        // preload the layers so nothing pops in
    ['live', 'live_fire', 'live_potyam', 'live_potlid', 'live_doorshut', 'live_dooropen', ...Object.keys(J.props).map(p => `live_${p}`), ...Object.keys(J.occluders).map(o => `live_${o}`),
      ...['broth', 'oil', 'egusi', 'green', 'red', 'jollof', 'cocoyam', 'onugbu'].map(k => `live_pot_${k}`)]
      .forEach(n => { new Image().src = `${BASE}/${n}.webp`; });
  }, []);

  // ── drawing ──────────────────────────────────────────────────────────────────
  const now = Date.now();
  const me = body(g.me.p, AV), nne = body(g.nne.p, NV);
  const seatDrop = g.pose === 'sit' ? 0.28 * AV.tall * J.upPct : 0;
  const meZ = zOf(g.me.p[1]), nneZ = zOf(g.nne.p[1]);
  const hand: V = [me.x + me.wd * 0.22 * g.me.face, me.y - 0.62 * AV.tall * J.upPct + seatDrop];
  const nneHand: V = [nne.x - nne.wd * 0.22, nne.y - 0.6 * NV.tall * J.upPct];
  const iconDish = g.dish.id !== 'ji';                     // market dishes are drawn from their icon, not the kitchen's plate layer
  const propStyle = (p: Prop): React.CSSProperties | null => {
    const st = g.props[p];
    if (st === 'gone') return null;
    if (p === 'dish' && iconDish) return null;
    const home = J.props[p].box;
    const c: V = [(home.x0 + home.x1) / 2, (home.y0 + home.y1) / 2];
    if (st === 'home') return p === 'dish' ? null : { zIndex: zOf(J.props[p].y) };
    const at = st === 'carried' ? hand : nneHand;
    return { zIndex: (st === 'carried' ? meZ : nneZ) + 1, transform: `translate(${at[0] - c[0]}%, ${at[1] - c[1]}%)` };
  };
  const heldIcon = g.carry && INGREDIENTS[g.carry] ? iconOf(g.carry)
    : g.carry === 'dish' && iconDish ? iconOf(g.dish.icon) : null;
  const fireOn = g.fireUntil > now;
  const cooking = g.pot.cookFrom !== null;
  const cookPct = cooking ? Math.min(100, ((now - g.pot.cookFrom!) / COOK_MS) * 100) : 0;
  const potScr = J.drops.pot;
  const potZ = zOf(J.occluders.hearth);
  const bubble = (s: Said) => (s && s.until > now ? s : null);
  const nneLine = bubble(g.nneSay), meLine = bubble(g.meSay);
  const goalNow = !g.done && g.phase === 'cook' ? stepLine() ?? null : null;
  const list = g.phase === 'shop' && g.trip ? g.dish.buy : [];
  /** the thing to tap next for the current step (glows in the intro, or with 💡 on) */
  const nextTarget = (): { tap: string; pick: string } | null => {
    if (g.done) return g.goOut ? { tap: 'door', pick: "Gaa n'ezi" } : null;
    if (g.phase === 'shop') return { tap: 'door', pick: "Gaa n'ezi" };
    if (g.step >= steps().length) return null;               // served: Nne is eating
    const [k, what] = stepLine().goal.split(':'), c = g.carry;
    if (k === 'fire') return c === 'wood' ? { tap: 'fire', pick: "Tinye nkụ n'ọkụ" } : { tap: 'wood', pick: 'Were nkụ' };
    if (k === 'pot') return c === what ? { tap: 'pot', pick: `Tinye ${nameOf(what)[0]} n'ite` } : { tap: isProp(what) ? what : 'yam', pick: `Were ${nameOf(what)[0]}` };
    if (k === 'cover') return { tap: 'pot', pick: 'Kpuchie ite' };
    if (k === 'kee') return c === 'plate' ? { tap: 'pot', pick: `Kee ${potName()}` } : { tap: 'plate', pick: 'Were efere' };
    if (k === 'give') return c === 'dish' ? { tap: 'nne', pick: 'Nye ya nri' } : null;
    return null;
  };
  const next = hint ? nextTarget() : null;

  return (
    <div className="lr">
      <header className="lr-top">
        <button type="button" className="lr-back" onClick={onExit} aria-label={en ? 'Leave the kitchen' : 'Quitter la cuisine'}>←</button>
        <div className="lr-title"><b>Usekwu Nne</b><span>{en ? "Nne's kitchen" : 'La cuisine de Nne'}</span></div>
        <NeedsBar needs={g.needs} en={en} />
      </header>

      {goalNow && (
        <div className="lr-goal">
          <span className="lr-goal-n">{g.step + 1}/{steps().length}</span>
          <img className="lr-goal-dish" src={iconOf(g.dish.icon)} alt="" />
          <b>{goalNow.ig}</b>{hint && <span> {t(goalNow)}</span>}
        </div>
      )}
      {g.phase === 'shop' && !g.done && g.trip && (
        <div className="lr-goal lr-goal--shop">
          <b>🛒 {hint ? (en ? 'Gaa ahịa (go to the market):' : 'Gaa ahịa (va au marché) :') : 'Gaa ahịa:'}</b>
          <span className="lr-list">{list.map(id => (
            <span key={id} className={`lr-chip${g.trip!.bought.includes(id) || g.trip!.used?.includes(id) ? ' is-got' : ''}`}>
              <img src={iconOf(id)} alt="" />{INGREDIENTS[id].ig}
            </span>
          ))}</span>
          <span className="lr-money">₦{g.trip.money}</span>
        </div>
      )}
      {g.done && (
        <div className="lr-goal lr-goal--done">
          <b>{en ? `🍲 ${g.dish.en} served!` : `🍲 ${g.dish.fr} servi !`}</b>
          <button type="button" onClick={newMeal}>{hint ? (en ? 'Sie nri ọzọ (cook again)' : 'Sie nri ọzọ (encore)') : 'Sie nri ọzọ'}</button>
          <button type="button" onClick={() => setBook(true)}>📖 Akwụkwọ nri</button>
        </div>
      )}

      <div ref={stage} className={`lr-stage${g.pose === 'sleep' ? ' is-night' : ''}${out ? ' is-leaving' : ''}`}>
       <div ref={world} className="lr-world" style={{ width: `${zoomFor(cam.current.w) * 100}%`, aspectRatio: `${J.w} / ${J.h}` }}>
        <img className="lr-layer" src={`${BASE}/live.webp`} alt={en ? "Nne's kitchen seen from above" : "La cuisine de Nne vue d'en haut"} draggable={false} />
        <div className="lr-floor" onPointerDown={tapFloor} />
        {fireOn && <><img className="lr-layer lr-fire" src={`${BASE}/live_fire.webp`} alt="" draggable={false} style={{ zIndex: zOf(2.05) }} />
          <span className="lr-glow" style={{ left: `${J.drops.fire[0]}%`, top: `${J.drops.fire[1]}%`, zIndex: zOf(2.06) }} /></>}
        {g.pot.look && <img className="lr-layer" src={`${BASE}/live_pot_${g.pot.look}.webp`} alt="" draggable={false} style={{ zIndex: potZ + 1 }} />}
        {g.pot.yam && <img className="lr-layer" src={`${BASE}/live_potyam.webp`} alt="" draggable={false} style={{ zIndex: potZ + 2 }} />}
        {g.pot.lid && <img className="lr-layer" src={`${BASE}/live_potlid.webp`} alt="" draggable={false} style={{ zIndex: potZ + 3 }} />}
        {(cooking || g.pot.ready) && (
          <span className={`lr-steam${g.pot.ready ? ' is-ready' : ''}`} style={{ left: `${potScr[0]}%`, top: `${potScr[1]}%`, zIndex: potZ + 4 }}>
            <i /><i /><i />
          </span>
        )}
        {cooking && <span className="lr-cookbar" style={{ left: `${potScr[0]}%`, top: `${potScr[1] - 9}%` }}><i style={{ width: `${cookPct}%` }} /></span>}
        {Object.keys(J.occluders).map(o => (
          <img key={o} className="lr-layer" src={`${BASE}/live_${o}.webp`} alt="" draggable={false} style={{ zIndex: zOf(J.occluders[o]) }} />
        ))}
        <img className="lr-layer" src={`${BASE}/live_door${g.doorOpen ? 'open' : 'shut'}.webp`} alt="" draggable={false} style={{ zIndex: zOf(J.doorY) }} />
        {(Object.keys(J.props) as Prop[]).map(p => {
          const st = propStyle(p);
          return st && <img key={p} className="lr-layer lr-prop" src={`${BASE}/live_${p}.webp`} alt="" draggable={false} style={st} />;
        })}
        {heldIcon && <img className="lr-held" src={heldIcon} alt="" draggable={false}
          style={{ left: `${hand[0]}%`, top: `${hand[1]}%`, zIndex: meZ + 1, width: g.carry === 'dish' ? '7%' : '5.5%' }} />}
        {iconDish && g.props.dish === 'nne' && <img className="lr-held" src={iconOf(g.dish.icon)} alt="" draggable={false}
          style={{ left: `${nneHand[0]}%`, top: `${nneHand[1]}%`, zIndex: nneZ + 1, width: '7%' }} />}

        {/* Nne */}
        <img className={`lr-person${g.nne.walking ? ' is-walking' : ''}`} src={`${NNE}${g.done && !g.nneEating ? '_cheer' : ''}.webp`} alt="Nne" draggable={false}
          style={{ left: `${nne.left}%`, top: `${nne.top}%`, height: `${nne.h}%`, zIndex: nneZ, transform: g.nne.face < 0 ? 'scaleX(-1)' : undefined }} />

        {/* YOU */}
        <div className={`lr-me is-${g.pose}${g.me.walking ? ' is-walking' : ''}`}
          style={{ left: `${me.left}%`, top: `${me.top + seatDrop}%`, height: `${me.h}%`, width: `${me.wd}%`, zIndex: meZ,
            clipPath: g.pose === 'sit' ? `inset(0 0 ${((1 - AV.bottom) * 100 + 28 * AV.span)}% 0)` : undefined }}>
          <div className="lr-me-in" style={{ transform: g.me.face < 0 ? 'scaleX(-1)' : undefined }}>
            {meLayers.map(src => <img key={src} src={src} alt="" draggable={false} />)}
          </div>
          {g.pose === 'drum' && <span className="lr-notes" aria-hidden="true">🥁</span>}
          {g.pose === 'dance' && <span className="lr-notes" aria-hidden="true">🎶</span>}
        </div>
        {g.busyUntil > now && <span className="lr-busy" style={{ left: `${me.x}%`, top: `${me.top - 3}%` }}>{g.busyLabel}</span>}

        {/* bubbles */}
        {nneLine && <Bubble line={nneLine} who="nne" hint={hint} en={en} b={nne} />}
        {meLine && <Bubble line={meLine} who="me" hint={hint} en={en} x0={14}
          b={{ x: me.x, y: me.y, top: g.pose === 'sleep' ? me.y - me.h * 0.3 : me.top + seatDrop }} />}
        {g.floaters.map(f => {
          const [x, y] = scr(f.p);
          return <span key={f.id} className="lr-float" style={{ left: `${x}%`, top: `${y - AV.tall * J.upPct}%` }}>{f.text}</span>;
        })}
        {g.marker && (() => { const [x, y] = scr(g.marker); return <span className="lr-marker" style={{ left: `${x}%`, top: `${y}%` }} />; })()}

        {/* tap targets: things + Nne */}
        {Object.entries(J.items).map(([k, it]) => (
          <button key={k} type="button" className={`lr-spot${g.menu?.item === k ? ' is-open' : ''}${next?.tap === k || (k === 'door' && g.phase === 'shop' && !g.done) ? ' is-goal' : ''}`}
            onClick={() => tapItem(k)} aria-label={k === 'door' ? (en ? 'Door' : 'Porte') : k}
            style={{ left: `${it.box.x0}%`, top: `${it.box.y0}%`, width: `${it.box.x1 - it.box.x0}%`, height: `${it.box.y1 - it.box.y0}%` }} />
        ))}
        <button type="button" className={`lr-spot${g.menu?.item === 'nne' ? ' is-open' : ''}${next?.tap === 'nne' ? ' is-goal' : ''}`} onClick={() => tapItem('nne')} aria-label="Nne"
          style={{ left: `${nne.left + nne.wd * 0.2}%`, top: `${nne.top + nne.h * 0.05}%`, width: `${nne.wd * 0.6}%`, height: `${nne.h * 0.9}%` }} />

       </div>

        {/* the Sims-style action menu (bottom of the view, so it is never cut off) */}
        {g.menu && (
          <div className="lr-menu" role="menu">
            {g.menu.acts.map(a => (
              <button key={a.ig} type="button" onClick={() => { a.run(); redraw(); }}>
                <b>{a.ig}</b>{hint && <span>{t(a)}</span>}
              </button>
            ))}
          </div>
        )}
        {book && <RecipeBook en={en} lang={lang} current={g.dish.id} cooked={loadCooked(lang)}
          onCook={d => { setBook(false); startDish(d); }} onClose={() => setBook(false)} />}
      </div>

      <div className="lr-bar">
        <button type="button" onClick={() => setBook(true)}><b>📖 Akwụkwọ nri</b>{hint && <span>{en ? 'Recipe book' : 'Livre de recettes'}</span>}</button>
        <button type="button" onClick={dance}><b>Gbaa egwu</b>{hint && <span>{en ? 'Dance' : 'Danse'}</span>}</button>
        {g.carry === 'dish' && <button type="button" onClick={eat}><b>Rie nri</b>{hint && <span>{en ? 'Eat' : 'Mange'}</span>}</button>}
        {g.carry && g.carry !== 'dish' && <button type="button" onClick={() => { putDown(); redraw(); }}><b>Dọba ya</b>{hint && <span>{en ? 'Put it back' : 'Repose-le'}</span>}</button>}
        <button type="button" className={`lr-hint${hint ? ' is-on' : ''}`} aria-pressed={hint}
          onClick={() => { const v = !hint; setHint(v); localStorage.setItem('afroslang_live_hint', v ? '1' : '0'); }}>
          💡 <span>{hint ? (en ? 'English on' : 'Français activé') : (en ? 'Show English' : 'Voir le français')}</span>
        </button>
      </div>
      <p className="lr-help">{g.phase === 'shop' && !g.done
        ? (en ? "Go out of the door (tap it: Gaa n'ezi) and walk to Ahịa Nkwọ, the market. Tap Nne to ask what to cook." : "Sors par la porte (touche-la : Gaa n'ezi) et marche jusqu'à Ahịa Nkwọ, le marché. Touche Nne pour choisir le plat.")
        : (en ? 'Tap the floor to walk (or arrow keys / WASD). Tap things and Nne to see what you can do. 📖 = real recipes.'
          : 'Touche le sol pour marcher (ou les flèches / WASD). Touche les objets et Nne pour agir. 📖 = vraies recettes.')}</p>
    </div>
  );
}
