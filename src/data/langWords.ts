// One word list per language with a full course (12/11): the word cards, "you picked X", the album and
// `npm run check:language` ask here instead of importing igboWords / yorubaWords directly.
import { IGBO_WORDS, IGBO_PHRASES, IGBO_ALSO, breakdown as igboBreakdown, igboPhrase, igboFor, igboKey } from './igboWords';
import { YORUBA_WORDS, YORUBA_PHRASES, YORUBA_ALSO, yorubaBreakdown, yorubaPhrase, yorubaFor, yorubaKey } from './yorubaWords';

export interface Word { mean: string; meanFr: string; say: string }
export interface Phrase { mean: string; meanFr: string; lit?: string; litFr?: string }
export interface Also { main: string; also: string[]; note: string; noteFr: string }
export interface BrokenWord { word: string; mean: string; say: string }

export interface LangWords {
  id: string;
  name: string;
  words: Record<string, Word>;
  phrases: Record<string, Phrase>;
  also: Record<string, Also>;
  breakdown: (text: string, en: boolean) => BrokenWord[] | null;
  phrase: (text: string) => Phrase | undefined;
  forEnglish: (english: string) => string | undefined;
  key: (text: string) => string;
  /** letters only this language uses (to tell its text from English in the checker) */
  letters: RegExp;
}

const LISTS: Record<string, LangWords> = {
  igbo: { id: 'igbo', name: 'Igbo', words: IGBO_WORDS, phrases: IGBO_PHRASES, also: IGBO_ALSO, breakdown: igboBreakdown,
          phrase: igboPhrase, forEnglish: igboFor, key: igboKey, letters: /[ịọụṅ]/i },
  yoruba: { id: 'yoruba', name: 'Yoruba', words: YORUBA_WORDS, phrases: YORUBA_PHRASES, also: YORUBA_ALSO, breakdown: yorubaBreakdown,
            phrase: yorubaPhrase, forEnglish: yorubaFor, key: yorubaKey, letters: /[ẹọṣàáèéìíòóùúńǹ̀́]/i },
};

export const wordsOf = (lang?: string | null): LangWords | null => (lang ? LISTS[lang] ?? null : null);
export const WORD_LANGS = Object.keys(LISTS);
