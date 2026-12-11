// Jobs in the open world (user 12/10: "get rich because a certain job only allows you passing tests, theres timer so
// cheating is not possible"). Each village place has a job. You unlock it by passing a TIMED test drawn from that
// place's stage of the course; then you work timed shifts there that pay in the area's money (one wallet,
// moneyWord()). The timer is the anti-cheat: 8 s a question, and leaving the tab counts as running out of time.
// Offline for now: the online version moves the questions + scoring to the server (notes/online-plan.md §5).
// Job names need native review.
import type { Exercise, Stage } from '../../types';

export interface Job {
  id: string;
  place: string;            // village place key (VillageRoom J.places)
  stage: number;            // the course stage its test comes from
  ig: string; en: string; fr: string;
  pay: number;              // money for a perfect shift
}

export const JOBS: Job[] = [
  { id: 'guide', place: 'square', stage: 0, ig: 'Onye nduzi', en: 'Village guide', fr: 'Guide du village', pay: 12 },
  { id: 'messenger', place: 'obi', stage: 1, ig: 'Onye ozi Ichie', en: "The elder's messenger", fr: "Messager de l'aîné", pay: 16 },
  { id: 'school', place: 'school', stage: 2, ig: 'Onye inyeaka n\'ụlọ akwụkwọ', en: 'School helper', fr: "Aide à l'école", pay: 20 },
  { id: 'shop', place: 'shop', stage: 3, ig: 'Onye ọrụ Emeka', en: "Emeka's shop hand", fr: "Vendeur chez Emeka", pay: 25 },
  { id: 'trader', place: 'market', stage: 4, ig: 'Onye ahịa', en: 'Market trader', fr: 'Marchand(e)', pay: 32 },
  { id: 'cook', place: 'home', stage: 5, ig: 'Osi nri', en: "Nne's cook", fr: 'Cuisinier(ère) de Nne', pay: 38 },
  { id: 'drummer', place: 'festival', stage: 6, ig: 'Onye ọkụ igba', en: 'Festival drummer', fr: 'Tambour de la fête', pay: 45 },
];
export const jobAt = (place: string) => JOBS.find(j => j.place === place);

export const TEST_N = 10, TEST_PASS = 8, SHIFT_N = 6, SECONDS = 8;
export const RETRY_MS = 2 * 60_000;          // after a failed test
export const SHIFT_MS = 10 * 60_000;         // between two shifts of the same job

export interface Q { q: string; options: string[]; right: string; secs: number }
/** 8 s for a short question, a little more for long ones (reading time, not lookup time), at most 14 s */
export const secsFor = (q: string, opts: string[]) => Math.min(14, SECONDS + Math.max(0, Math.ceil((q.length + opts.join('').length - 90) / 35)));

/** timed questions from a stage: plain multiple-choice steps of its lessons (no story / scene steps), no repeats */
export function poolFor(stage: Stage | undefined, en: boolean): Q[] {
  if (!stage) return [];
  const seen = new Set<string>(); const out: Q[] = [];
  for (const ex of stage.lessons.flatMap(l => l.exercises as Exercise[])) {
    if (ex.type !== 'multiple-choice' || ex.talk || ex.scene || ex.place || ex.act || ex.about || !ex.options || ex.options.length < 3) continue;
    const ix = ex.options.indexOf(ex.correctAnswer); if (ix < 0) continue;
    const frOk = !en && ex.optionsFr && ex.optionsFr.length === ex.options.length;
    const q = (en ? ex.question : ex.questionFr || ex.question).replace(/\s*\(Review\)\s*$/i, '');
    const key = q + '|' + ex.correctAnswer; if (seen.has(key)) continue; seen.add(key);
    const options = frOk ? ex.optionsFr! : ex.options;
    out.push({ q, options, right: frOk ? ex.optionsFr![ix] : ex.correctAnswer, secs: secsFor(q, options) });
  }
  return out;
}
export function draw(pool: Q[], n: number): Q[] {
  const a = [...pool].sort(() => Math.random() - 0.5).slice(0, n);
  return a.map(x => ({ ...x, options: [...x.options].sort(() => Math.random() - 0.5) }));
}

// ── saved: which tests you passed, when you last tried / worked ───────────────
export interface JobSave { passed: Record<string, number>; tried: Record<string, number>; worked: Record<string, number>; shifts: number; earned: number }
const KEY = (lang: string) => `afroslang_jobs_${lang}`;
export function loadJobs(lang: string): JobSave {
  try { return { passed: {}, tried: {}, worked: {}, shifts: 0, earned: 0, ...JSON.parse(localStorage.getItem(KEY(lang)) || '{}') }; }
  catch { return { passed: {}, tried: {}, worked: {}, shifts: 0, earned: 0 }; }
}
export function updateJobs(lang: string, fn: (s: JobSave) => void) { const s = loadJobs(lang); fn(s); localStorage.setItem(KEY(lang), JSON.stringify(s)); return s; }

export type JobStatus = { kind: 'locked' } | { kind: 'test' } | { kind: 'retry'; ms: number } | { kind: 'work' } | { kind: 'rest'; ms: number };
export function jobStatus(lang: string, job: Job, stageOpen: boolean, now = Date.now()): JobStatus {
  const s = loadJobs(lang);
  if (!stageOpen) return { kind: 'locked' };
  if (!s.passed[job.id]) {
    const left = (s.tried[job.id] ?? 0) + RETRY_MS - now;
    return left > 0 ? { kind: 'retry', ms: left } : { kind: 'test' };
  }
  const left = (s.worked[job.id] ?? 0) + SHIFT_MS - now;
  return left > 0 ? { kind: 'rest', ms: left } : { kind: 'work' };
}
export const mmss = (ms: number) => { const t = Math.ceil(ms / 1000); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
/** shift pay: share of right answers, +25% for a perfect shift */
export const shiftPay = (job: Job, right: number) => Math.round(job.pay * (right / SHIFT_N) * (right === SHIFT_N ? 1.25 : 1));
