// Sims-style needs for the live rooms (user 12/09: "build it with the needs bar too"), like NeedsService in the user's
// Roblox game My 9ja Life: they drop slowly while you play and Igbo actions in the room fill them.
// Saved per language in localStorage (`afroslang_needs_<lang>`); time away drops them a little (capped).

export type Need = 'food' | 'energy' | 'fun';
export type Needs = Record<Need, number>;

/** Igbo label, icon, English, French. */
export const NEED_INFO: Record<Need, { ig: string; icon: string; en: string; fr: string }> = {
  food: { ig: 'Nri', icon: '🍲', en: 'Food', fr: 'Faim' },
  energy: { ig: 'Ike', icon: '⚡', en: 'Energy', fr: 'Énergie' },
  fun: { ig: 'Ọṅụ', icon: '🎵', en: 'Fun', fr: 'Joie' },
};

/** Points lost per second while you are in the room. */
export const DECAY: Needs = { food: 0.11, energy: 0.06, fun: 0.14 };
const AWAY_RATE = 0.25;        // time away counts at a quarter of the speed
const AWAY_CAP = 35;           // and never takes more than this

const KEY = (lang: string) => `afroslang_needs_${lang}`;

export function loadNeeds(lang: string): Needs {
  const start: Needs = { food: 70, energy: 80, fun: 60 };
  try {
    const raw = JSON.parse(localStorage.getItem(KEY(lang)) || 'null') as (Needs & { t: number }) | null;
    if (!raw) return start;
    const away = Math.max(0, (Date.now() - raw.t) / 1000);
    const out = { ...start };
    (Object.keys(DECAY) as Need[]).forEach(n => {
      out[n] = clamp((raw[n] ?? start[n]) - Math.min(AWAY_CAP, away * DECAY[n] * AWAY_RATE));
    });
    return out;
  } catch {
    return start;
  }
}

export function saveNeeds(lang: string, n: Needs) {
  localStorage.setItem(KEY(lang), JSON.stringify({ ...n, t: Date.now() }));
}

export const clamp = (v: number) => Math.max(0, Math.min(100, v));
