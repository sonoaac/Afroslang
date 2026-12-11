// One Africa world (user 12/10: "all world is one ... if i switch to learning moore now im in moore vicinity but its all
// same big world"; "africa as one"). Every language is an AREA of the same world; you appear in the area of the language
// you are learning, by default the one with your best streak. Each area has its own money (ego is the Igbo money,
// a Mooré learner sees ligdi). The online part (servers per country, other players, friends, jobs, tourneys) is a plan
// only: notes/online-plan.md. Money words need native review.
import { languages } from '../../data/languages';
import type { AfricanLanguage, UserProgress } from '../../types';
import { getStagesForLanguage } from '../../data/lessons';

export interface Area {
  lang: string;
  /** the area's name in the world (only languages with a village have a real one yet) */
  name: string;
  /** the money there: the word for money in that language */
  money: string;
  /** a village you can walk around in (Live) */
  playable: boolean;
}

const MONEY: Record<string, string> = {
  igbo: 'ego', moore: 'ligdi', hausa: 'kuɗi', yoruba: 'owó', twi: 'sika', wolof: 'xaalis',
  swahili: 'pesa', somali: 'lacag', amharic: 'genzeb', lingala: 'mbongo', arabic: 'fulus', berber: 'idrimen',
  zulu: 'imali', shona: 'mari', chichewa: 'ndalama',
};
const NAME: Record<string, string> = { igbo: 'Ama Obodo' };

export const AREAS: Area[] = languages.map(l => ({
  lang: l.id, name: NAME[l.id] ?? l.name, money: MONEY[l.id] ?? 'ego', playable: l.id === 'igbo',
}));
export const areaOf = (lang?: string | null): Area => AREAS.find(a => a.lang === lang) ?? AREAS.find(a => a.lang === 'igbo')!;
export const hasArea = (lang?: string | null) => !!lang && AREAS.some(a => a.lang === lang);

const KEY = 'afroslang_area';

/** you are now learning this language: you are in its area of the world */
export function enterArea(lang: string) { if (hasArea(lang)) localStorage.setItem(KEY, lang); }

/** where you appear: the language you are learning, else the one with your best streak, else Igbo */
export function homeArea(progress?: Record<string, UserProgress>): Area {
  const cur = localStorage.getItem(KEY);
  if (hasArea(cur)) return areaOf(cur);
  const best = Object.values(progress ?? {}).filter(p => hasArea(p.languageId))
    .sort((a, b) => (b.streak || 0) - (a.streak || 0) || (b.xp || 0) - (a.xp || 0))[0];
  return areaOf(best?.languageId);
}

/** the money word for the area you are in (one wallet for all of Africa, named in your language) */
export function moneyWord(): string {
  const cur = localStorage.getItem(KEY);
  return areaOf(hasArea(cur) ? cur : 'igbo').money;
}

// ── the unlock (user 12/10: "map intro, click learn, pass a section, after they're introduced they can access social
// interaction"): the open world opens once ANY one section of ANY language is fully done. Lessons are never gated.
export interface SectionProgress { lang: string; title: string; done: number; total: number }
/** the section closest to done, over every language you've started */
export function bestSection(progress: Record<string, UserProgress>): SectionProgress | null {
  let best: SectionProgress | null = null;
  for (const [lang, p] of Object.entries(progress)) {
    const done = new Set(p.completedLessons || []);
    for (const st of getStagesForLanguage(lang as AfricanLanguage)) for (const sec of st.sections ?? [{ title: st.title, lessons: st.lessons }]) {
      if (!sec.lessons.length) continue;
      const d = sec.lessons.filter(l => done.has(l.id)).length;
      const cand = { lang, title: sec.title, done: d, total: sec.lessons.length };
      if (!best || d / cand.total > best.done / best.total) best = cand;
    }
  }
  return best;
}
export const worldUnlocked = (progress: Record<string, UserProgress>) => { const b = bestSection(progress); return !!b && b.done >= b.total; };
