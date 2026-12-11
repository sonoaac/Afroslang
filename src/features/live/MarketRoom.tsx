// The market run (user 12/09: "build another live room, the market run"). Ahịa Nkwọ seen from above, same camera and
// controls as the live kitchen (art/blender/igbo_market_live.py). Nne sent you with money and a list (dishes.ts Trip).
// Walk to a stall, ask for what you need in Igbo ("Achọrọ m egwusi. Ego ole?"), the seller says the price in Igbo
// ("Ọ bụ naịra iri anọ"), you pay the right amount in ₦10s, or first bargain ("Ọ dị oke ọnụ! Biko, belata ya").
// Then take the path home ("Laa n'ụlọ") and cook it with Nne. The needs bar keeps running here too.
import { useEffect, useMemo, useReducer, useRef, useState } from 'react';
import ROOM from './art/market_live.json';
import { layers } from '../avatar/avatarCatalog';
import { useAvatar } from '../avatar/avatarState';
import { recordAnswer } from '../game/gameState';
import { sfxPop, sfxRight, sfxWrong, sfxChest } from '../game/sfx';
import { DECAY, loadNeeds, saveNeeds, clamp, type Need, type Needs } from './needs';
import { makeNav, stepWalker, keyMove, followCam, zOf, zoomFor, AV, NPC, NeedsBar, Bubble, type V, type Box, type Walker, type Line, type Said, type RoomBase } from './liveEngine';
import { INGREDIENTS, dishById, loadTrip, saveTrip, tripDone, iconOf, nairaIg, type Trip } from './dishes';
import './LiveRoom.css';

interface MarketJson extends RoomBase {
  door: V; items: Record<string, { at: V; box: Box; y: number }>; seat: V;
  sellers: Record<string, { p: V; who: string }>; goods: Record<string, string[]>; goodAt: Record<string, V>;
  occluders: Record<string, number>;
}
const J = ROOM as unknown as MarketJson;
const { scr, floorAt, nearestFree, blocked, body, walkTo } = makeNav(J);
const BASE = '/world/igbo/market';
const TALK = '/world/igbo/talk';
const STALL_NAME: Record<string, { ig: string; en: string; fr: string }> = {
  veg: { ig: 'Ahịa akwụkwọ nri', en: 'vegetable stall', fr: 'étal de légumes' },
  grain: { ig: 'Ahịa osikapa na egwusi', en: 'rice and egusi stall', fr: "étal de riz et d'égousi" },
  oil: { ig: 'Ahịa mmanụ na anụ', en: 'oil, fish and meat stall', fr: 'étal huile, poisson et viande' },
};
const LOW: Record<Need, [string, string, string]> = {
  food: ['Agụụ na-agụ m!', "I'm hungry!", "J'ai faim !"],
  energy: ['Ike gwụrụ m.', "I'm tired.", 'Je suis fatigué(e).'],
  fun: ['Ka m gbaa egwu!', 'Let me dance!', 'Je vais danser !'],
};
type Pose = 'stand' | 'sit' | 'dance' | 'busy';
interface Act { ig: string; en: string; fr: string; run: () => void; star?: boolean }
interface Deal { stall: string; ing: string; price: number }
interface Game {
  me: Walker; pose: Pose; needs: Needs; trip: Trip | null;
  deal: Deal | null; menu: { item: string; acts: Act[] } | null;
  meSay: Said; sellerSay: (Said & { stall: string }) | null;
  marker: V | null; floaters: { id: number; text: string; p: V; at: number }[];
  lowAt: Record<Need, number>; busyUntil: number;
}

interface Props { lang: string; en: boolean; onHome: () => void; onExit: () => void }

export function MarketRoom({ lang, en, onHome, onExit }: Props) {
  const look = useAvatar().look;
  const meLayers = useMemo(() => layers(look), [look]);
  const [hint, setHint] = useState(() => localStorage.getItem('afroslang_live_hint') === '1');
  const [, redraw] = useReducer((x: number) => x + 1, 0);
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const cam = useRef({ w: 0, h: 0, x: 0, y: 0 });
  const keys = useRef(new Set<string>());
  const run = useRef(0);
  const fid = useRef(0);
  const G = useRef<Game | null>(null);
  if (!G.current) G.current = {
    me: { p: [J.door[0], J.door[1]], path: [], face: 1, walking: false }, pose: 'stand', needs: loadNeeds(lang), trip: loadTrip(lang),
    deal: null, menu: null, meSay: null,
    sellerSay: { stall: 'veg', ig: 'Nnọọ! Bịa zụta ihe!', en: 'Welcome! Come and buy!', fr: 'Bienvenue ! Viens acheter !', until: Date.now() + 5000 },
    marker: null, floaters: [], lowAt: { food: 0, energy: 0, fun: 0 }, busyUntil: 0,
  };
  const g = G.current;
  const t = (x: { en: string; fr: string }) => (en ? x.en : x.fr);
  const dish = g.trip ? dishById(g.trip.dish) : null;
  const list = dish?.buy ?? [];

  const say = (line: Line, ms = 4500) => { g.meSay = { ...line, until: Date.now() + ms }; };
  const sellerSays = (stall: string, line: Line, ms = 5500) => { g.sellerSay = { stall, ...line, until: Date.now() + ms }; };
  const floatUp = (text: string, p: V = g.me.p) => { g.floaters.push({ id: ++fid.current, text, p, at: Date.now() }); };
  const later = (ms: number, fn: () => void) => { const token = run.current; window.setTimeout(() => { if (token === run.current) { fn(); redraw(); } }, ms); };
  const goTo = (at: V, fn: () => void) => {
    const token = ++run.current; g.menu = null; if (g.pose !== 'stand') g.pose = 'stand';
    walkTo(g.me, at, () => { if (token === run.current) { fn(); redraw(); } });
  };
  const has = (id: string) => !!g.trip && (g.trip.bought.includes(id) || (g.trip.used ?? []).includes(id));

  // ── buying ───────────────────────────────────────────────────────────────────
  const ask = (stall: string, id: string) => goTo(J.items[stall].at, () => {
    const ing = INGREDIENTS[id];
    g.deal = null;
    say({ ig: `Achọrọ m ${ing.ig}. Ego ole?`, en: `I want ${ing.en}. How much?`, fr: `Je veux : ${ing.fr}. Combien ?` });
    later(1300, () => {
      g.deal = { stall, ing: id, price: ing.price };
      sellerSays(stall, { ig: `Ọ bụ ${nairaIg(ing.price)}.`, en: `It's ₦${ing.price}.`, fr: `C'est ${ing.price} ₦.` }, 9000);
      g.menu = { item: stall, acts: dealActs(stall) };
    });
  });
  const pay = (n: number) => {
    const d = g.deal; if (!d || !g.trip) return;
    g.menu = null;
    const ing = INGREDIENTS[d.ing];
    say({ ig: `Were ₦${n}.`, en: `Here's ₦${n}.`, fr: `Voilà ${n} ₦.` }, 2500);
    later(900, () => {
      if (n !== d.price) {
        sfxWrong();
        sellerSays(d.stall, { ig: `Mba! Ọ bụ ${nairaIg(d.price)}.`, en: `No! It's ₦${d.price}.`, fr: `Non ! C'est ${d.price} ₦.` }, 7000);
        recordAnswer(lang, false, ['naịra', 'iri'], 0);
        g.menu = { item: d.stall, acts: dealActs(d.stall) };
        return;
      }
      if (g.trip!.money < n) {
        sfxWrong(); g.deal = null;
        sellerSays(d.stall, { ig: 'Ego gị ezughị.', en: "You don't have enough money.", fr: "Tu n'as pas assez d'argent." });
        return;
      }
      sfxRight();
      g.trip!.money -= n; g.trip!.bought.push(d.ing); saveTrip(lang, g.trip);
      recordAnswer(lang, true, [...ing.words, 'ego', 'naịra'], 0);
      sellerSays(d.stall, { ig: 'Daalụ! Were ya.', en: 'Thank you! Take it.', fr: 'Merci ! Prends-le.' }, 3500);
      floatUp(`🛒 ${ing.ig}`);
      g.deal = null;
      if (tripDone(g.trip!)) {
        sfxChest();
        later(1500, () => say({ ig: "Azụtala m ihe niile! Ka m laa n'ụlọ.", en: "I've bought everything! Time to go home.", fr: "J'ai tout acheté ! Je rentre à la maison." }, 6000));
      }
    });
  };
  const bargain = () => {
    const d = g.deal; if (!d || !g.trip) return;
    g.menu = null;
    say({ ig: 'Ọ dị oke ọnụ! Biko, belata ya.', en: "It's too expensive! Please bring it down.", fr: "C'est trop cher ! Baisse le prix, s'il te plaît." });
    g.trip.bargained.push(d.ing); saveTrip(lang, g.trip);
    later(1400, () => {
      d.price -= 10;
      recordAnswer(lang, true, ['oke', 'ọnụ', 'belata'], 0);
      sellerSays(d.stall, { ig: `Ọ dị mma. N${nairaIg(d.price).slice(1)}.`, en: `All right. ₦${d.price}.`, fr: `D'accord. ${d.price} ₦.` }, 9000);
      g.menu = { item: d.stall, acts: dealActs(d.stall) };
    });
  };
  function dealActs(stall: string): Act[] {
    const d = g.deal; if (!d || d.stall !== stall) return [];
    const A: Act[] = [10, 0, -10].map(k => d.price - k).filter(n => n > 0).sort((a, b) => a - b)
      .map(n => ({ ig: `Were ₦${n}`, en: `Pay ₦${n}`, fr: `Payer ${n} ₦`, run: () => pay(n) }));
    if (d.price >= 20 && !g.trip?.bargained.includes(d.ing)) A.push({ ig: 'Ọ dị oke ọnụ!', en: "It's too expensive!", fr: "C'est trop cher !", run: bargain });
    A.push({ ig: 'Achọghị m ya', en: "I don't want it", fr: 'Je n\'en veux pas', run: () => {
      g.deal = null; g.menu = null; say({ ig: 'Achọghị m ya.', en: "I don't want it.", fr: "Je n'en veux pas." }, 2500);
      later(900, () => sellerSays(stall, { ig: 'Ọ dị mma.', en: 'All right.', fr: "D'accord." }, 2500));
    } });
    return A;
  }
  function stallActs(stall: string): Act[] {
    if (g.deal?.stall === stall) return dealActs(stall);
    const A: Act[] = [{ ig: 'Ndewo!', en: 'Hello!', fr: 'Bonjour !', run: () => goTo(J.items[stall].at, () => {
      say({ ig: 'Ndewo!', en: 'Hello!', fr: 'Bonjour !' }, 2500);
      later(1100, () => sellerSays(stall, { ig: 'Ndewo! Gịnị ka ị chọrọ?', en: 'Hello! What do you want?', fr: 'Bonjour ! Que veux-tu ?' }));
    }) }];
    const goods = [...J.goods[stall]].sort((a, b) => Number(list.includes(b) && !has(b)) - Number(list.includes(a) && !has(a)));
    goods.forEach(id => { const ing = INGREDIENTS[id]; if (!ing) return;
      A.push({ ig: `Achọrọ m ${ing.ig}`, en: `I want ${ing.en}`, fr: `Je veux : ${ing.fr}`, star: list.includes(id) && !has(id), run: () => ask(stall, id) }); });
    return A;
  }
  function itemActs(item: string): Act[] {
    if (J.sellers[item]) return stallActs(item);
    if (item === 'home') return [{ ig: "Laa n'ụlọ", en: 'Go home', fr: 'Rentre à la maison', run: () => goTo(J.door, () => { saveNeeds(lang, g.needs); onHome(); }) }];
    if (item === 'bench') return [{ ig: 'Nọdụ ala', en: 'Sit down', fr: 'Assieds-toi', run: () => goTo(J.seat, () => { g.pose = 'sit'; }) }];
    return [];
  }
  const dance = () => {
    const token = ++run.current; g.menu = null; g.me.path = []; g.me.walking = false; g.pose = 'dance';
    window.setTimeout(() => { if (token !== run.current) return; g.pose = 'stand'; g.needs.fun = clamp(g.needs.fun + 18); g.needs.energy = clamp(g.needs.energy - 4); floatUp('+18 🎵'); redraw(); }, 2400);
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
  const tapItem = (item: string) => { const acts = itemActs(item); g.menu = acts.length ? { item, acts } : null; redraw(); };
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

  // ── the clock ────────────────────────────────────────────────────────────────
  useEffect(() => {
    let last = performance.now(), raf = 0, saveAt = 0;
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const speed = g.needs.energy < 20 ? 1.3 : 2.1;
      if (!keyMove(keys.current, g.me, speed, dt, blocked) && !g.me.path.length) g.me.walking = false;
      stepWalker(g.me, dt, speed);
      const t0 = Date.now();
      (Object.keys(DECAY) as Need[]).forEach(n => { g.needs[n] = clamp(g.needs[n] - DECAY[n] * dt); });
      if (g.pose === 'sit') g.needs.energy = clamp(g.needs.energy + 1.2 * dt);
      (Object.keys(LOW) as Need[]).forEach(n => {
        if (g.needs[n] < 25 && t0 - g.lowAt[n] > 45000) { g.lowAt[n] = t0; const [ig, e1, f1] = LOW[n]; say({ ig, en: e1, fr: f1 }, 4000); }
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
  useEffect(() => {
    ['market', ...Object.keys(J.occluders).map(o => `market_${o}`)].forEach(n => { new Image().src = `${BASE}/${n}.webp`; });
    list.forEach(id => { new Image().src = iconOf(id); });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── drawing ──────────────────────────────────────────────────────────────────
  const now = Date.now();
  const me = body(g.me.p, AV);
  const seatDrop = g.pose === 'sit' ? 0.28 * AV.tall * J.upPct : 0;
  const meZ = zOf(g.me.p[1]);
  const meLine = g.meSay && g.meSay.until > now ? g.meSay : null;
  const sLine = g.sellerSay && g.sellerSay.until > now ? g.sellerSay : null;
  const done = g.trip ? tripDone(g.trip) : false;

  return (
    <div className="lr">
      <header className="lr-top">
        <button type="button" className="lr-back" onClick={onExit} aria-label={en ? 'Leave the market' : 'Quitter le marché'}>←</button>
        <div className="lr-title"><b>Ahịa Nkwọ</b><span>{en ? 'The Nkwọ market' : 'Le marché Nkwọ'}</span></div>
        <NeedsBar needs={g.needs} en={en} />
      </header>

      {g.trip && dish ? (
        <div className={`lr-goal lr-goal--shop${done ? ' is-done' : ''}`}>
          <b>{done ? "✅ Laa n'ụlọ!" : `🛒 ${dish.ig}:`}{hint && <span> {done ? (en ? 'Go home!' : 'Rentre !') : t(dish)}</span>}</b>
          <span className="lr-list">{list.map(id => (
            <span key={id} className={`lr-chip${has(id) ? ' is-got' : ''}`}><img src={iconOf(id)} alt="" />{INGREDIENTS[id].ig}</span>
          ))}</span>
          <span className="lr-money">₦{g.trip.money}</span>
        </div>
      ) : (
        <div className="lr-goal"><b>{en ? 'Nne has not sent you shopping yet: choose a dish in her recipe book.' : "Nne ne t'a pas encore envoyé(e) au marché : choisis un plat dans son livre de recettes."}</b></div>
      )}

      <div ref={stage} className="lr-stage">
       <div ref={world} className="lr-world" style={{ width: `${zoomFor(cam.current.w) * 100}%`, aspectRatio: `${J.w} / ${J.h}` }}>
        <img className="lr-layer" src={`${BASE}/market.webp`} alt={en ? 'The market seen from above' : "Le marché vu d'en haut"} draggable={false} />
        <div className="lr-floor" onPointerDown={tapFloor} />
        {Object.keys(J.occluders).map(o => (
          <img key={o} className="lr-layer" src={`${BASE}/market_${o}.webp`} alt="" draggable={false} style={{ zIndex: zOf(J.occluders[o]) }} />
        ))}
        {/* the sellers, behind their tables, turned towards you */}
        {Object.entries(J.sellers).map(([k, s]) => {
          const fit = NPC[s.who], b = body(s.p, fit);
          const happy = sLine?.stall === k && sLine.ig.startsWith('Daalụ');
          return <img key={k} className="lr-person" src={`${TALK}/${s.who}${happy ? '_cheer' : ''}.webp`} alt="" draggable={false}
            style={{ left: `${b.left}%`, top: `${b.top}%`, height: `${b.h}%`, zIndex: zOf(s.p[1]), transform: me.x < b.x ? 'scaleX(-1)' : undefined }} />;
        })}
        {/* the things on your list glow on the tables */}
        {list.filter(id => !has(id) && J.goodAt[id]).map(id => (
          <span key={id} className="lr-want" style={{ left: `${J.goodAt[id][0]}%`, top: `${J.goodAt[id][1]}%` }} aria-hidden="true">★</span>
        ))}

        {/* YOU */}
        <div className={`lr-me is-${g.pose}${g.me.walking ? ' is-walking' : ''}`}
          style={{ left: `${me.left}%`, top: `${me.top + seatDrop}%`, height: `${me.h}%`, width: `${me.wd}%`, zIndex: meZ,
            clipPath: g.pose === 'sit' ? `inset(0 0 ${((1 - AV.bottom) * 100 + 28 * AV.span)}% 0)` : undefined }}>
          <div className="lr-me-in" style={{ transform: g.me.face < 0 ? 'scaleX(-1)' : undefined }}>
            {meLayers.map(src => <img key={src} src={src} alt="" draggable={false} />)}
          </div>
          {g.pose === 'dance' && <span className="lr-notes" aria-hidden="true">🎶</span>}
        </div>

        {sLine && (() => { const s = J.sellers[sLine.stall]; const b = body(s.p, NPC[s.who]); return <Bubble line={sLine} who="nne" hint={hint} en={en} b={b} />; })()}
        {meLine && <Bubble line={meLine} who="me" hint={hint} en={en} x0={14} b={{ x: me.x, y: me.y, top: me.top + seatDrop }} />}
        {g.floaters.map(f => {
          const [x, y] = scr(f.p);
          return <span key={f.id} className="lr-float" style={{ left: `${x}%`, top: `${y - AV.tall * J.upPct}%` }}>{f.text}</span>;
        })}
        {g.marker && (() => { const [x, y] = scr(g.marker); return <span className="lr-marker" style={{ left: `${x}%`, top: `${y}%` }} />; })()}

        {Object.entries(J.items).map(([k, it]) => (
          <button key={k} type="button" className={`lr-spot${g.menu?.item === k ? ' is-open' : ''}${k === 'home' && done ? ' is-goal' : ''}`}
            onClick={() => tapItem(k)} aria-label={STALL_NAME[k] ? t(STALL_NAME[k]) : k === 'home' ? (en ? 'Path home' : 'Chemin du retour') : k}
            style={{ left: `${it.box.x0}%`, top: `${it.box.y0}%`, width: `${it.box.x1 - it.box.x0}%`, height: `${it.box.y1 - it.box.y0}%` }} />
        ))}
        {Object.entries(J.sellers).map(([k, s]) => { const b = body(s.p, NPC[s.who]); return (
          <button key={'s' + k} type="button" className={`lr-spot${g.menu?.item === k ? ' is-open' : ''}`} onClick={() => tapItem(k)}
            aria-label={t(STALL_NAME[k])} style={{ left: `${b.left + b.wd * 0.2}%`, top: `${b.top + b.h * 0.05}%`, width: `${b.wd * 0.6}%`, height: `${b.h * 0.45}%` }} />
        ); })}
       </div>

        {g.menu && (
          <div className="lr-menu" role="menu">
            {STALL_NAME[g.menu.item] && <p className="lr-menu-title">{STALL_NAME[g.menu.item].ig}{hint && <span> · {t(STALL_NAME[g.menu.item])}</span>}</p>}
            {g.menu.acts.map(a => (
              <button key={a.ig} type="button" className={a.star ? 'is-want' : undefined} onClick={() => { a.run(); redraw(); }}>
                <b>{a.star && '★ '}{a.ig}</b>{hint && <span>{t(a)}</span>}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="lr-bar">
        <button type="button" onClick={dance}><b>Gbaa egwu</b>{hint && <span>{en ? 'Dance' : 'Danse'}</span>}</button>
        <button type="button" onClick={() => tapItem('home')}><b>🏠 Laa n'ụlọ</b>{hint && <span>{en ? 'Go home' : 'Rentre'}</span>}</button>
        <button type="button" className={`lr-hint${hint ? ' is-on' : ''}`} aria-pressed={hint}
          onClick={() => { const v = !hint; setHint(v); localStorage.setItem('afroslang_live_hint', v ? '1' : '0'); sfxPop(); }}>
          💡 <span>{hint ? (en ? 'English on' : 'Français activé') : (en ? 'Show English' : 'Voir le français')}</span>
        </button>
      </div>
      <p className="lr-help">{en ? 'Walk to a stall and tap it (or the seller) to buy in Igbo. Listen to the price, pay the right amount, or bargain! The path at the bottom goes home.'
        : "Marche jusqu'à un étal et touche-le (ou le vendeur) pour acheter en igbo. Écoute le prix, paie le bon montant, ou marchande ! Le chemin en bas ramène à la maison."}</p>
    </div>
  );
}
