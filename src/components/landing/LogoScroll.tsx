// ── The logo scroll section under the map (12/16, user) ─────────────────────────────────────────────────────
// Scrolling plays it: "54" drops onto the carton (squash + bounce, 12/16), the glass carton pours its bissap up the straw into "ling" (frames 1-68), the empty carton
// spins round to its back (69-96), then the view zooms onto the INGREDIENTS label and the label's text appears as
// real page text, so it is sharp on every screen. Frames: art/blender/logo_carton_anim.py (pour + spin) ->
// public/logo_scroll/NN.webp; the label's box in the last frame: logoScroll.json. Frames load only when the section
// comes near, and people who turn motion off get the last frame + the text, no scroll play.
// LINES are PLACEHOLDERS (the user sends the real text later); keep them in step with art/blender/carton_label.py.
import { useEffect, useRef, useState } from 'react';
import info from './logoScroll.json';
import './LogoScroll.css';

const TITLE = 'INGREDIENTS';
const LINES = ['54 countries', '15 languages', '147 lessons each', 'real home cooking', 'no sign-in, free'];

const TOTAL = info.pour + info.spin;
const src = (n: number) => `/logo_scroll/${String(n).padStart(2, '0')}.webp`;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => t * t * (3 - 2 * t);
// share of the scroll for each part
const POUR_END = 0.56, SPIN_END = 0.76, ZOOM_END = 0.91;   // the pour part starts with "54" dropping in (frames 1-20)

export function LogoScroll() {
  const sec = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const zoomer = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const frames = useRef<HTMLImageElement[]>([]);
  const drawn = useRef(-1);
  const [still] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  useEffect(() => {
    const el = sec.current, c = cv.current;
    if (!el || !c) return;
    const ctx = c.getContext('2d');
    let raf = 0, started = false;

    const draw = (n: number) => {
      // the nearest frame that has loaded (they arrive in order, so early scrolling never shows a blank)
      let k = n;
      while (k > 0 && !frames.current[k - 1]?.complete) k--;
      const im = frames.current[k - 1];
      if (!ctx || !im || !im.complete || k === drawn.current) return;
      drawn.current = k;
      ctx.clearRect(0, 0, c.width, c.height);
      ctx.drawImage(im, 0, 0, c.width, c.height);
    };

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = still ? 1 : clamp(-r.top / Math.max(1, r.height - vh));
      const n = p < POUR_END ? 1 + Math.round((p / POUR_END) * (info.pour - 1))
        : p < SPIN_END ? info.pour + Math.round(((p - POUR_END) / (SPIN_END - POUR_END)) * info.spin)
        : TOTAL;
      draw(clamp(n, 1, TOTAL));
      // the zoom onto the label, then its text as real text
      const z = ease(clamp((p - SPIN_END) / (ZOOM_END - SPIN_END)));
      const box = zoomer.current, lb = info.label;
      if (box) {
        const w = box.offsetWidth, h = box.offsetHeight;
        const s = Math.min((window.innerWidth * 0.86) / (lb.w * w), (vh * 0.7) / (lb.h * h));
        const k = 1 + (s - 1) * z;
        const cx = (lb.x + lb.w / 2 - 0.5) * w, cy = (lb.y + lb.h / 2 - 0.5) * h;
        box.style.transform = `scale(${k}) translate(${-cx * z}px, ${-cy * z}px)`;
        // the text card is exactly the size of the zoomed label, so it lands right on it
        if (card.current) { card.current.style.width = `${lb.w * w * s}px`; card.current.style.height = `${lb.h * h * s}px`; }
      }
      if (card.current) {
        const t = clamp((p - (ZOOM_END - 0.05)) / 0.07);
        card.current.style.opacity = String(t);
        card.current.style.transform = `translate(-50%, -50%) scale(${0.96 + 0.04 * t})`;
      }
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    const start = () => {
      if (started) return;
      started = true;
      const first = still ? [TOTAL] : Array.from({ length: TOTAL }, (_, i) => i + 1);
      frames.current = [];
      first.forEach((n, i) => {
        const im = new Image();
        im.decoding = 'async';
        im.onload = () => { drawn.current = -1; onScroll(); };
        im.src = src(n);
        frames.current[(still ? TOTAL : n) - 1] = im;
        if (still && i === 0) for (let j = 0; j < TOTAL - 1; j++) frames.current[j] = im;
      });
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll);
      onScroll();
    };
    // load the frames only when the section is near (they are not part of the first page load)
    const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { start(); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [still]);

  return (
    <section ref={sec} className={`lsx${still ? ' lsx--still' : ''}`} aria-label="54ling: what's inside">
      <div className="lsx-stage">
        <div ref={zoomer} className="lsx-zoom">
          <canvas ref={cv} className="lsx-canvas" width={400} height={400} aria-hidden="true" />
        </div>
        <div ref={card} className="lsx-label">
          <h2 className="lsx-title">{TITLE}</h2>
          <ul className="lsx-lines">{LINES.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
