# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**54ling** (renamed from Afroslang 12/09; package name `54ling`) — a gamified African language learning app. Users pick an interface language (English/French), select an African language to learn, then progress through 7-stage curricula with 7 lessons each. Think Duolingo for African languages.

**Supported languages:** Swahili, Hausa, Yoruba, Zulu, Amharic, Igbo, Arabic, Shona, Somali, Berber, Moore, Lingala, Twi, Chichewa, Wolof.

## Commands

```bash
npm run dev          # Start dev server (Vite, localhost:5173)
npm run build        # Production build → dist/
npm run preview      # Preview production build locally
npm run phone        # Dev server on the Wi-Fi: open http://<PC IP>:5173 on a phone on the same network
npm run phone:usb    # Phone on USB (adb): forwards port 5173, open http://localhost:5173 on the phone
npm run typecheck    # TypeScript check (no emit)
npm run lint         # ESLint (zero warnings threshold)
npm run validate:lessons  # Validate all lesson data integrity

# Capacitor (native mobile)
npm run build:android   # Build + sync + open Android Studio
npm run build:ios       # Build + sync + open Xcode
npm run cap:sync        # Build + sync without opening IDE

```

Node 22.x is required.

**No tests exist** — there is no testing infrastructure (no Vitest, Jest, or spec files).

## Architecture

### Screen Navigation (`src/App.tsx`, `src/main.tsx`)

The app uses **react-router-dom v7** with `BrowserRouter`. Route structure:

```
/                        → LandingPage (first view = drag-around Blender Africa map; onboarding intro off)
/:country/:lang          → LearnView (LearningPath → LessonScreen → LessonComplete sub-screens)
/profile                 → ProfileScreen (local stats + settings)
/news                    → LatestNews
/feedback                → FeedbackPage ("My Progress" stats)
/privacy                 → PrivacyPage
/learn/:lang, /:lang     → (legacy) redirect to /:country/:lang
*                        → redirects to / (also catches old /shop, /leaderboard, /subscription links)
```

Language URLs use a `/:country/:lang` pattern (e.g. `/nigeria/hausa`). `LANG_COUNTRY` in `App.tsx` maps each `AfricanLanguage` to its country slug; `langUrl(lang)` builds the URL.

**No accounts, no payments, no backend (removed 12/07/2026).** There is no sign-in, no hearts, no shop/currencies, no leaderboard, no subscription. Everything is local: `userProgressMap` (keyed by `AfricanLanguage`), the interface language and the current language persist to `localStorage` (`afroslang_progress`, `afroslang_interface`, …). XP, level and streak always count. Do not re-add Supabase, Stripe, RevenueCat or Firebase.

**Accounts plan (12/09, not built):** anyone can play without signing in, and that stays. Saving progress will require an account, but only after a security pass; until then guest progress stays in localStorage. Full plan: `notes/accounts-plan.md` (also: the **54ling** rename, visible text done 12/09, logo / storage keys / app id / emails kept, see the checklist there; and one central sign-in (CAS) shared by the .com and .app with a separate open-world game; not done yet). Don't add sign-in gates, and don't build accounts until the user says the security work starts.

### Lesson Data Pipeline (`src/data/lessons/index.ts`)

All languages share the same 7-stage structure via `createSevenStageCurriculum()`:
1. Raw lesson arrays live in `src/data/lessons/<language>.ts` (exported as `<language>Lessons`)
2. Swahili uses a structured format (`swahili-structured.ts`) with pre-defined stages
3. The curriculum builder distributes raw lessons across 7 stages × 7 lessons, padding with review lessons (`createReviewLesson()`) when raw content is insufficient
4. Each lesson is normalized to exactly 20 exercises by `normalizeToTwenty()` (repeats with "(Review)" suffix if needed)
5. `getStagesForLanguage(languageId)` is the main entry point
6. Stage titles: a language with a world (`getWorld`) takes each stage's title from its place's `name` / `nameFr` (Igbo: Village Square … New Yam Festival); others keep the generic `STAGE_TEMPLATES` titles
7. **Sections (12/09, user: "stage = Village Square, each stage has sections, each section has lessons, so they really learn"):** `Stage.sections: Section[]` (title / titleFr / lessons); `stage.lessons` stays the flat list (unlocking + progress). Section names come from the place's `sections` in `worlds.ts`; section 1 = the 7 untagged raw lessons of that stage (as before); raw lessons tagged `stage` + `section` (1-based, section ≥ 2) fill the later sections. Empty sections show as "Coming soon". The path and the village stage view show section tabs (`lp-sec-tab`, opens on the section you are up to) and one street per section; casts for later sections are `IGBO_SECTIONS['<stageIndex>-<sectionIndex>']` in `stageCast.ts` (`castFor(lang, stage, section)`, `hostOf(lang, stage, section, slot)`)

**Base exercise types** (defined in lesson data files): `multiple-choice | fill-blank | match | translate | type-answer`

**Enriched exercise types** (injected at runtime by `src/features/lessons/lessonUtils.ts`, never written into lesson data files):

| Type | Description |
|---|---|
| `flashcard` | Flip card showing native word → English meaning |
| `audio-match` | TTS audio plays; user picks the written match |
| `word-order` | Tap word tiles to assemble a sentence |
| `cultural-card` | Non-quiz cultural insight slide (no score impact) |
| `conversation` | Scripted dialogue with option choices (uses `ConversationTurn[]`) |
| `story` | Story paragraph with tappable vocabulary (uses `StoryWord[]`) |
| `tone-trainer` | Tone identification for tonal languages (uses `ToneEntry[]`) |

Enriched exercises carry `isEnriched: true` on the runtime `EnrichedExercise` type and **do not count toward quiz score or total**. They form the "teaching phase" of a lesson before quiz exercises begin.

### Conversation Scripts (`src/features/lessons/conversationScripts.ts`)

Topic-aware dialogue scripts exist for all 15 languages. `getConversationScript(languageId, topic)` returns a `ConversationTurn[]` array with native text, English gloss, French gloss, answer choices, and `wrongExplanation` fields. `detectTopic(lessonTitle)` infers topic from lesson title keywords. All conversation turns include bilingual fields (`textTranslation`, `textTranslationFr`, `wrongExplanation`, `wrongExplanationFr`).

### Tone Training (`src/features/lessons/lessonUtils.ts`)

Tonal languages get `tone-trainer` exercises automatically. `TONAL_LANGUAGES` set: `igbo, yoruba, hausa, twi, ewe, moore, lingala`. The `TONE_DATA` object maps each language to an array of `ToneEntry` objects with the diacritic mark, English/French name, a native example word, its meaning, and pitch direction (`high | low | mid | rising | falling`).

### Key Data Types (`src/types/index.ts`)

- `UserProgress` — per-language client state (xp, level, streak, completedLessons[]; a legacy `hearts` field may exist but is unused)
- `Stage` → `Lesson` → `Exercise` — the content hierarchy. `Exercise.acceptedAnswers?` lists extra correct typed answers
- `ConversationTurn` — one turn in a scripted dialogue
- `StoryWord` — a tappable word in a story exercise (word, meaning, meaningFr)
- `ToneEntry` — one tone in a tone-trainer slide (mark, name, example, pitch)

### Design System

**12/07 pink look:** the landing header, learning page (`HomeFeed.css` variables) and lesson screens (`LessonPremium.css`, `LessonScreen`, `LessonComplete`) were recoloured from black × red to the pink AfroSlang look (pink backgrounds, white cards, `#e0218a` buttons, plum `#4a1233` text, green/red answers). The learn route uses `LEARN_BG` in `App.tsx`; profile, news, feedback, privacy and the landing sections below the map are still dark. The rain overlays on the path and in lessons were removed.

Dark luxury theme defined in `src/styles/globals.css`:
- **Brand colors:** `--brand-black: #000000`, `--brand-red: #b00020`, `--brand-green: #35b729`
- **Background:** static `APP_BG` gradient in `App.tsx`
- **Font:** Comic Sans everywhere (`--app-font` + a `!important` rule at the top of `globals.css`). No web fonts are loaded; other `font-family` values are `inherit`
- **Component library:** none. The unused shadcn/ui kit (`src/components/ui/`) was deleted 12/09.

### Onboarding Flow (`src/components/onboarding/OnboardingFlow.tsx`)

**Switched off since 12/07 (not rendered anywhere); kept for later.** A 14-step wizard that used to be a fixed overlay (z-index 9999) on `LandingPage` for first-time visitors. Called with `onComplete(selectedLanguage, placementScore)`.

**Steps in order:**
0. Welcome screen — language toggle (EN/FR), mascot animation, CTA buttons
1. Mascot intro with typewriter greeting
2. Chat-style questions intro (Afroplus mascot)
3. Language selection carousel — arrow-navigated 2-column picker
4. Course building — auto-advances after 2.8 s, animated progress bar
5. Discovery source — how the user heard about Afroslang (TikTok, Instagram, Facebook, Twitter/X, Friend, App Store, YouTube, Google, Other)
6. Level check — self-assessed fluency with signal-bar visualization (5 options from "brand new" to "basically native")
7. Affirmation screen — auto-advances after 2.2 s
8. Learning goals — multi-select (roots, culture, fun, travel, career, family, other)
9. Routine setup intro — emoji animation
10. Daily goal — 5 / 15 / 30 / 60 min
11. (removed — was the AfroPlus plan step; step 10 goes straight to 12)
12. Placement test — 10 language-specific questions per language (defined for Swahili, Yoruba, Hausa, Igbo, Zulu, Amharic, Arabic) with immediate feedback
13. Results — score %, starting stage, visual answer grid, then START LEARNING (no account)

All 14 steps are fully bilingual (EN/FR). Keyframe animations are injected as a style string into the DOM; background images come from `/onboardingbg/onboarding*.png`.

### Placement Test

The placement test lives inside `OnboardingFlow` (step 12) and also integrates with `App.tsx`. `handleSetPlacementScore(languageId, scoreFrac)` pre-unlocks stages: 70%+ skips 1–4 stages (1 per 10% above 70%, max 4 at 100%). Unlocking marks all lessons in skipped stages as completed in `userProgressMap`.

### Path Aliases

TypeScript path alias `@/*` maps to `./src/*` (configured in `tsconfig.json`). Use `@/components/...`, `@/utils/...`, etc. for imports.

### TypeScript Strictness

`tsconfig.json` enables `strict`, `noUnusedLocals`, and `noUnusedParameters`. `npm run typecheck` will fail on unused variables — remove them rather than prefixing with `_`.

### UI Components & Screen Modules

- `src/features/language-select/` — only `FlagIcon` is left
- `src/features/lessons/` — `LearningPath`, `LessonScreen`, `LessonComplete`, `ExerciseTypes`, `AdvancedExercises`, `EnrichedExercises`, `IntroPhases`
- `src/components/landing/` — `LandingPage` (pink header + `AfricaDragMap`, nothing else; the old hero / D3 explorer / footer / animated canvases / StaticPage were deleted 12/07 and live in git history)
- `src/components/profile/` — `ProfileScreen` (local stats, language progress overview, settings)
- `src/components/onboarding/` — `OnboardingFlow` (see Onboarding Flow section above)
- `src/components/mascot/` — `AfroslangMascot` (animated mascot character used in onboarding and lesson flows)

### Cultural Facts

`src/data/culturalFacts.ts` exports `culturalFacts` (per-language `CulturalFact[]`) and `RAIN_LANGUAGES` (left over from the removed rain background).

### Duplicate / Legacy Files

- `src/data/` root contains legacy copies of some lesson files. Canonical source is `src/data/lessons/<language>.ts`. **Do not add content to files in `src/data/` root.**
- **Cleanup 12/09 (user: "remove the older things not in use"):** deleted every file the app and scripts never import (checked by following imports from `src/main.tsx` + `scripts/`): the shadcn kit, rain, streak popup, old language-select screens, aggregate `all-languages.ts` copies, `lessons/swahili.ts` (Swahili uses `swahili-structured.ts`), logger, igboTextUtils, the root `components/` + `project/` copies, empty folders, unused `public/` pictures, and the clsx / tailwind-merge / class-variance-authority packages. KEPT on purpose (user): the onboarding (`OnboardingFlow`, `AfroslangMascot`, `public/onboardingbg/`, `public/Afroplus.png`) and the logo `public/Afroslang.png` (also the tab icon now; the old `afroslang-logo.png` was missing). All of it is in git history.

### Adding a New Language

1. Create `src/data/lessons/<language>.ts` exporting `<language>Lessons`
2. Add the language ID to `AfricanLanguage` type in `src/types/index.ts`
3. Add it to `rawLessonsForLanguage()` switch in `src/data/lessons/index.ts`
4. Add metadata to `src/data/languages.ts`
5. Add cultural facts to `src/data/culturalFacts.ts`; decide whether it belongs in `RAIN_LANGUAGES`
6. If tonal, add it to `TONAL_LANGUAGES` and provide `TONE_DATA` entries in `src/features/lessons/lessonUtils.ts`
7. Add topic-aware conversation scripts to `src/features/lessons/conversationScripts.ts`
8. Add to `LANG_COUNTRY` in `App.tsx` (language ID → country slug for URL)
9. Give it a village on the landing map: add it to `VILLAGES` (lon, lat) and a `v_<lang>` builder in `art/blender/africa_map.py`, then re-render (writes `africa.json`)
10. (step removed — the D3 explorer is gone)
11. Add 10 placement test questions to the `PLACEMENT_QUESTIONS` map in `OnboardingFlow.tsx`
12. Run `npm run validate:lessons` to check data integrity

### Lesson Data Validation

`npm run validate:lessons` checks all languages for:
- Non-empty stage/lesson/exercise IDs (no duplicates within a language)
- Valid exercise types
- Multiple-choice exercises must include `correctAnswer` in `options[]`

### Bilingual Content Convention

Every user-facing string in lesson/exercise data must have English + French variants:
- `title` / `titleFr`, `question` / `questionFr`, `options` / `optionsFr`, `hint` / `hintFr`
- `ConversationTurn` fields: `textTranslation` / `textTranslationFr`, `wrongExplanation` / `wrongExplanationFr`
- Interface language (`'en'` | `'fr'`) is set at startup and persisted in `localStorage` as `afroslang_interface`

### World Scenes (`src/features/world/`)

The redesign direction (12/07/2026): an illustrated, grainy, warm 2D African neighbourhood per language, with destination-based movement on the village map (no free movement there; indoor live rooms do have free movement, see Live rooms). On `LearningPath`, a World / Path switch (`afroslang_view` in localStorage) shows either `WorldScene` or the classic path; languages without a world only get the path.
- `worlds.ts` — data only: `WorldDef` (road waypoints in a 1000×640 viewBox + places). One place = one curriculum stage (`stageIndex`), with local name, host and a greeting line. Only Igbo exists so far: Ama Obodo, Obi, Ụlọ akwụkwọ na Ahịa (school + food stall, was Ezi na ụlọ), Ụlọ ahịa, Ahịa Nkwọ, Usekwu, Iri Ji. Igbo names/lines need native review.
- `SceneArt.tsx` — PLACEHOLDER artwork drawn as SVG (buildings, palms, people, backdrop, grain overlay). Every piece stands on (0,0) so painted art can replace it one for one.
- **Blender village art (Igbo):** `art/blender/igbo_village.py` builds a low-poly village and renders it with a fixed orthographic camera, near top-down and square to the screen (38° from vertical, 12/07, after the user's top-down town reference: sandy earth, pale path with stepping stones, round blue-green trees; realism pass the same day after the house-type sheet: textured brick / adobe / thatch / corrugated-tin materials with bump, four house types mixed through the village (round thatch hut, brick + clay roof + chimney, flat adobe with beam ends, mud shack with a rock-weighted tin roof), stone-lined paths, pebbles, cool sky fill; place cut-outs use a flat shadow-catcher material so no boxes show) (Cycles, OptiX GPU, ~1 min): `public/world/igbo/ground.webp` (earth, road, palms, homes, yam farm) + `place_<id>.webp` per place (cut out with its shadow via shadow catcher), and writes `src/features/world/art/igbo.json` (projected road, stand indexes, image rects, tag tops, host spots). `worlds.ts` `withArt()` swaps in that road; `WorldScene` draws the pictures (`ArtScene`) and keeps SVG people. Re-run: `blender -b -P art/blender/igbo_village.py -- <repo>/public/world/igbo <repo>/src/features/world/art/igbo.json 100 all` (args: percent, then all | ground | <place id>). Road plan and place stand points are the `PLAN` / `PLACES` lists in the script.
- `WorldScene.tsx` — tap an unlocked place → the character walks the road (rAF, position set on a ref, static scene memoised) → a panel opens with that stage's 7 lessons. Locked place → toast naming the current place. Last place is remembered in `afroslang_world_place_<lang>`.
- Progress stays local for now; accounts/social/currency are planned for later, so keep world data serialisable.

### Live rooms: Sims-style free play (12/09, `src/features/live/`)

User: "lets get it to feel more gaming, example create a meal for me, free world movement but not gta free world but sims similar"; "build it with the needs bar too". Research (Lagos Life + the user's Roblox My 9ja Life `LiveView` / `NeedsService`) in `notes/game-design.md`.
- **Getting there:** the **Live** button (chef hat, was "Play") in the side / bottom nav, shown for languages with a world (Igbo); it opens the open-world village (below), the kitchen is `LearnView` sub-screen `'live'` in `App.tsx`.
- **First-visit intro REMOVED (12/10, user: "remove it"):** a language always opens on its lessons. There is no MakeCharPrompt and no guided first meal any more; the kitchen is reached from the village (Ụlọ Nne). The `afroslang_live_intro_<lang>` key is unused.
- **Open-world unlock (12/10, user: "map intro, click learn, pass a section, after they're introduced they can access social interaction"):** The gaming WORLD tab (`/world`, see "The gaming world") opens only after ANY one section of ANY language is fully done (`worldUnlocked` / `bestSection` in `oneWorld.ts`); Live (the Igbo village) is not gated. Before that `/world` shows `WorldLocked` (in `AreaSoon.tsx`): the Africa map plus the closest section's progress. Lessons are never gated. Test: `scratchpad/cdp_unlock.mjs`.
- **Main-world plan (12/10, agreed, being built in this order):** (1) unlock + intro removal DONE; (2) the main world = one big African city in Blender with a district per region (West / East / North / Central / South) and a shared plaza, in English/French, where Live drops you at a random spot; (3) zoom out to the Africa map and teleport by tapping a spot; (4) stand-in residents (computer-run learners) plus person-to-person interactions (greet, profile, add friend, teleport to them); (5) a server picker (country servers like Nigeria = Igbo / Yoruba / Hausa areas, numbered copies with a player cap, or your friends' server). Today's Igbo village = the Igbo area of the Nigeria server. **Correction (12/10, user):** servers and the main world are the SAME thing. A server is a copy of the whole main world. When one copy is full, players go into another, random one. Private servers exist. Later a player can switch to a server for a specific region or country instead of a random one. On entering, you are first placed in the area of the language you are learning; this replaces "a random spot". **And (12/10, user):** the world is NOT for learning. Learning stays exactly as it is (the landing map, then the lessons). The world/servers are for interaction and gaming, in a SEPARATE tab; this is why the .com / .app split is planned. Everyone is mixed in every area. Jobs stay in the servers until the user decides. Companies: wait for the user's explanation.
- **Open world (12/09, user: "an actual combination + free world, so free world like Lagos Life, actual interaction and movement like Sims, is the world it opens up after food: say walk out in the language, door opens, play becomes open world system"):** `VillageRoom.tsx` = Ama Obodo, App sub-screen `'village'`. **The Live button now opens the village** (outside Nne's door); the intro still starts in the kitchen.
  - The intro ends with Nne: "Ugbu a, gaa n'ezi! Gaa lee obodo anyị." -> the door glows -> "Gaa n'ezi" -> the door swings open (`live_doorshut` / `live_dooropen` layers, `doorY` in the kitchen JSON) -> the village, with a one-time welcome card (`afroslang_live_village_seen_<lang>`). The kitchen door is always "Gaa n'ezi" now (also when shopping); the market's "Laa n'ụlọ" path leads out to the market gate.
  - Art: `blender -b -P art/blender/igbo_village_live.py -- <repo>/public/world/igbo/village 100 <repo>/src/features/live/art/village_live.json` (~3 min). Same view angle and metres per pixel as the kitchen but 3.2x wider (`k`), built from `igbo_village.py` builders: `village.webp` + one CROPPED layer per thing you walk behind (`vl_<name>.webp`, box + depth in `occluders`), ~750 KB total. Draw order `zV(y)` (the village reaches further back than `zOf` allows). `followCam(..., k)` keeps the scale; the village shows ~7 m across on phones, ~13 m on wider screens (`kOf`).
  - Places (tap = menu, name tags in Igbo): Ụlọ Nne ("Banye n'ụlọ" -> kitchen), Ahịa Nkwọ ("Banye n'ahịa" -> market), Ama Obodo (bench), Obi, Ụlọ akwụkwọ, Ụlọ ahịa, Ebe Iri Ji (drums: "Kụọ igba"), Olulu mmiri ("Ṅụọ mmiri"). Goats and hens: "Gịnị bụ nke a?" -> pick "Ọ bụ ewu / ọkụkọ / nkịta" (`recordEncounter`, +5 XP for a new word).
  - **The combination:** every place = a curriculum stage (square 0, Obi 1, school 2, shop 3, market 4, home 5, Iri Ji 6). "Mụta ihe ebe a" (or a villager's "Kụziere m Igbo") starts that stage's next lesson (`learnFromVillage` in `App.tsx`, `prepLesson` in `lessons/lessonPrep.ts`); after the lesson (or leaving it) you are back in the village at that place. ❗ + a glowing tag = the place with your next lesson; locked stages answer "Ọ bụbeghị oge…". The goal bar shows the market list while shopping, then "Laa n'ụlọ".
  - Villagers: Ugo and Adaeze walk rounds (`npcs.route`), Ichie Nnamdi stands at the Obi, Obinna dances at Iri Ji. Menu: the time-of-day greeting (`greetingNow`), Kedụ? (-> "Adị m mma. Ị kwa?"), Kedụ aha gị?, "Ichie, ndewo!" (elder), "Ka anyị gbaa egwu!" (Obinna, dance together), Kụziere m Igbo, Ka ọ dị!
  - Tests: `scratchpad/cdp_village.mjs` (intro -> door -> village -> Ugo -> goat -> lesson from the square and back -> market and back -> home and out again), `cdp_market.mjs` / `cdp_live.mjs` now walk through the village.
  - **Native review:** Gaa n'ezi, Ugbu a, gaa n'ezi! Gaa lee obodo anyị, Banye n'ụlọ / n'ahịa, Mụta ihe ebe a, Kụziere m Igbo, Ọ bụbeghị oge. Buru ụzọ mụta ihe ndị ọzọ, Gịnị bụ nke a?, Ọ bụ ewu, Ichie ndewo / Ndewo nwa m, Adị m mma. Ị kwa?, Ọ dị mma! Bịa!, Olulu mmiri, Ụlọ Nne, Ebe Iri Ji, Ka anyị gaa!
- **Less walking + one Africa world (12/10, user: "feels like im walking too much"; "all world is one ... africa as one"):**
  - The Live button opens the village BESIDE your next lesson (`spawn='lesson'`). The intro still comes out of Nne's door.
  - Villagers come to you: about every 22-34 s one walks over and greets you by the time of day, and the one who teaches your next lesson comes first. They stay 12 s; the elder then goes back to his Obi.
  - Quick travel: any action further than 4.5 m is a short fade-jump (`goTo` FAR). The place name tags can be tapped. Tapping the floor still walks.
  - Tighter village: `igbo_village_live.py` lays the village out at full spread, then slides every thing inwards by SX 0.8 / SY 0.86 (market columns 0.92, right edge trees too), keeping sizes. K is now 2.75. The old full-size art is in `Downloads/Afroslang_backups/village_1209`.
  - `oneWorld.ts`: every language is an AREA of one world, each with its own money word (`moneyWord()`: ego for Igbo, ligdi for Mooré…; native review needed). `afroslang_area` = the area you're in, which is the language you're learning, else your best streak. Live shows for every language; one without a village opens `AreaSoon.tsx` (Africa map, "You" pin, built areas glow green, its money).
  - There is ONE wallet (`afroslang_avatar.ego`), shown under the current area's money name.
  - Servers per country, other players ("…" over a language you don't learn, green glow for a shared one), friends + streaks, timed-test jobs and tourneys are a PLAN ONLY (`notes/online-plan.md`), waiting for the user's approval.
  - Test: `scratchpad/cdp_oneworld.mjs`.
- **Jobs (12/10, user: "get rich because a certain job only allows you passing tests, theres timer so cheating is not possible"; "complete live version of open world first, auth after"):** `jobs.ts` + `JobQuiz.tsx`, offline.
  - One job per place, each tied to that place's stage: Onye nduzi (square, 0), Onye ozi Ichie (Obi, 1), school helper (2), Emeka's shop hand (3), Onye ahịa (market, 4), Osi nri (home, 5), Onye ọkụ igba (Iri Ji, 6). Pay per perfect shift rises 12 → 45.
  - A job shows once its stage is open. You unlock it with "Ule ọrụ", a TIMED test: 10 plain multiple-choice questions from all the stage's lessons (`poolFor`, about 160 per stage), 8 s each plus up to 14 s for long ones (`secsFor`). Leaving the tab = time's up. 8/10 to pass (+15 XP), else retry in 2 min.
  - Then "Rụọ ọrụ" works a shift: 6 timed questions. Pay = pay × right/6 (+25% for all right), in the area's money (`earnEgo`). It costs some Ike/Nri. Next shift of that job in 10 min.
  - Saved in `afroslang_jobs_<lang>` (passed / tried / worked / shifts / earned). 💼 Ọrụ in the bottom bar = the job board (status per job, tap = go there).
  - Online later: the server holds the questions and scores (online-plan §5).
  - Test: `scratchpad/cdp_jobs.mjs` (HOUR=22 → night tint shot).
- **Day and night (12/10):** a tint over the village follows the same clock as `greetingNow` (morning / afternoon / evening / night). Dev override: localStorage `afroslang_dev_hour`.
- **Native review (jobs):** Onye nduzi, Onye ozi Ichie, Onye inyeaka n'ụlọ akwụkwọ, Onye ọrụ Emeka, Onye ọkụ igba, Ule ọrụ, Rụọ ọrụ, Chere ntakịrị, Ọ dịghị ọrụ taa, Ka anyị malite!, Ọ bụghị ugbu a, Daalụ ọrụ!; money words in `oneWorld.ts`.
- **The room:** `LiveRoom.tsx` is Nne's kitchen seen from above. Art: `blender -b -P art/blender/igbo_kitchen_live.py -- <repo>/public/world/igbo/live 200 <repo>/src/features/live/art/kitchen_live.json` (~1 min, 18 layers).
  - The script reuses `igbo_kitchen.py` objects: no roof, cut-down side walls, a front doorway, plus a sleeping mat, a drum (igba) and a yam basket.
  - The camera is orthographic, so the JSON gives one floor-to-screen transform (`proj`, `upPct`), walk `bounds`, `blocks`, item stand points + tap boxes, drop points, occluder depths and prop homes.
  - **The room always uses the sharp 3D render at 2x, never the pixel copies.** User: "pixels might be a lil hard to see items, resolutions matter".
- **Moving:** tap the floor to walk (grid A* with string pulling) or use the arrow keys / WASD. Things you can walk behind (table, drum, basket…) are layers drawn by floor depth.
- **Camera on phones:** under 640 px the room is zoomed 1.8x and the camera follows you.
- **Actions:** tap a thing or Nne for a Sims-style menu of Igbo actions (English / French only with the 💡 switch, `afroslang_live_hint`). Your own avatar walks there and does it.
  - Were X (take), Tinye nkụ n'ọkụ / ji n'ite / nnu n'ofe / ose n'ofe, Kee nri (dish up), Nye ya nri (give her the food), Rie nri (eat)
  - Ṅụọ mmiri (drink), Nọdụ ala (sit), Rahụ ụra (sleep), Kụọ igba (drum), Gbaa egwu (dance), Kedụ?, Dọba ya (put it back), Lee ite (look in the pot)
- **The meal ("Sie nri maka m"):** 7 steps (`STEPS`). Fire + yam in the pot cooks in 12 s. A wrong put gets "Mba! …". Serving Nne = +20 XP + 10 ego, once a day (`afroslang_live_meal_day`). The words used count in the word album (`recordAnswer`).
- **Needs (`needs.ts`):** Nri / Ike / Ọṅụ, 0-100, in `afroslang_needs_<lang>`. They drop while you play (and slowly while away, capped); low needs make your character say a taught line.
- **Test:** browser test `scratchpad/cdp_live.mjs` (W/H env) plays the whole meal plus drum, cup, mat and a floor walk.
- **Engine (`liveEngine.tsx`, 12/09):** shared by every room: `makeNav(json)` (floor <-> screen, A*, `body` sprite boxes, `walkTo`), `stepWalker`, `keyMove`, `followCam`, `NeedsBar`, `Bubble`, sprite fits `AV` / `NPC`. A new room = a Blender script writing the same JSON shape (`proj`, `upPct`, `bounds`, `blocks`, `items`, `occluders`) with the SAME orthographic camera (so the character is the same size).
- **Real dishes + the market run (12/09, user: "the market run" + "research igbo dishes ... egusi, jollof rice ... how to cook it too"):** research + sources in `notes/igbo-dishes.md`.
  - `dishes.ts`: `INGREDIENTS` (Igbo name, stall, price in ₦10s), `DISHES` = Ji na ose, Ofe egwusi, Osikapa jollof, Ofe onugbu. Each has `buy` (market list), `steps` (real order, one Igbo command each: `fire:wood`, `pot:<thing>`, `cover`, `cooked`, `kee`, `give`; `look` = pot layer after the step, `tip` = the real cooking tip) and `method` (the real recipe). Trip (list, money, bought, used, bargained) in `afroslang_live_trip_<lang>`.
  - `RecipeBook.tsx` (📖 Akwụkwọ nri, also Nne's "Gịnị ka anyị ga-esi?"): pick a dish, read what it is, what to buy, the real method and Nne's lines; "Ka anyị sie ya!" starts it. Cooked dishes get a ✓ (`afroslang_live_cooked_<lang>`).
  - Kitchen: a market dish starts in the `shop` phase (Nne gives the list + money); tap the doorway ("Gaa ahịa") to go to the market. Back home, bought food is in the basket ("Were egwusi"), carried as its icon. The wrong ingredient gets "Mba!" and you keep holding it. "Kpuchie ite" puts the lid on. Pot fillings `live_pot_<look>.webp` + `live_potlid.webp` (re-render: `igbo_kitchen_live.py ... potlid,pot_broth,...`). Market dishes: +30 XP / +15 ego once a day each (`afroslang_live_meal_day_<dish>`).
  - `MarketRoom.tsx` (Ahịa Nkwọ, App sub-screen `'market'`): three stalls (veg: Adaeze, grain: Ugo, oil/fish/meat: Ichie Nnamdi). Tap a stall or seller: "Achọrọ m X. Ego ole?" -> the price in Igbo ("Ọ bụ naịra iri anọ") -> pay the right ₦ ("Mba!" if wrong), or bargain once ("Ọ dị oke ọnụ! Biko, belata ya" = -₦10). ★ marks what is on your list. The path at the bottom = "Laa n'ụlọ". Art: `blender -b -P art/blender/igbo_market_live.py -- <repo>/public/world/igbo/market 200 <repo>/src/features/live/art/market_live.json` (~1 min); icons for every ingredient + dish: `... -- <repo>/public/world/igbo/food 100 - icons`.
  - New words in `igboWords.ts`: egwusi, ụgụ, ede, ayịya, okporoko, yabasi, tomato, agwa, ọpapa, kpuchie, kee. Test bot: `scratchpad/cdp_market.mjs` (recipe book -> market -> buy all, one wrong pay, one bargain -> home -> cook all 11 egusi steps -> serve).
- **Native review needed (market + dishes):** Gaa ahịa, zụta ihe ndị a, Were ego a, Buru ụzọ gaa ahịa, Ị zụtala / zụtabeghị ihe niile, Ka anyị sie …, Achọrọ m …, Ego ole?, Ọ bụ naịra …, Were ₦…, Achọghị m ya, Ego gị ezughị, Daalụ! Were ya, Azụtala m ihe niile, Laa n'ụlọ, Kpuchie ite, Ofe esiela, Ọkụ anyụọla, Ọ na-ekpo ọkụ, Gịnị ka anyị ga-esi?, Nnọọ! Bịa zụta ihe!, Gịnị ka ị chọrọ?, the dish names.
- **Native review needed:** Dọba ya, Kee nri, Lee ite, Kụọ igba, Nye ya nri, Ka m gbaa egwu, Ejiri m …, Ọ dịghị ihe n'ite, Ọkụ adịghị, Nri na-esi, Ewoo! Nke ahụ bụ nri m!, Sie nri ọzọ.

### Live inside the lesson (12/10, reworked 12/11): `LiveStep.tsx` + `LiveDo.tsx` + `liveWords.ts`

User 12/11: "mix live with regular lessons at random ... I taught how to say yam, now I tell them walk to the yam, put it in the fire"; then "remove the Live tab, it's mixed with the lessons". **There is no Live tab any more** (nav = Learn | Quests | AAO | Profile). The village / kitchen / market screens are still in the code but have no button.
- `liveWords.ts` `LIVE_WORDS[lang]`: word -> live tasks. Igbo only (the only language with live art); another language joins by adding its table + rooms. Kitchen tasks (`DoTask`): take X + put it in / on Y (ji / nkụ -> fire, ji / nnu / ose -> pot, efere -> table) or one action (igba drum, mmiri drink, nọdụ sit, ụra sleep). Village tasks (`LiveTask`): places -> go there, ewu / ọkụkọ -> name it, kedụ / … ọma -> greet back.
- `LessonScreen`: `taughtLiveWords` scans the lesson's queue; 1-2 of the matched words (random) each become a bonus step at a RANDOM point after the word first shows up. No match -> one village task somewhere in the second half. Story lessons (talk / scene / place / act) keep their order, so there the step goes at the end. 130/147 Igbo lessons teach a live word (`Downloads/Afroslang_tests/live_coverage.ts`).
- `LiveDo.tsx` = Nne's kitchen in the lesson window: tap the thing to take (your character walks over and picks it up), then where it goes; a wrong tap = "Mba! Nke a bụ <name>." + the right thing glows. Right first time = +5 XP; Skip always there; never scored.
- `LiveStep.tsx` = the village window (greet / goto / name), as before.
- Dev: localStorage `afroslang_dev_live` = `do` (this lesson's first kitchen task, first) | `do:<word>` (that word's task) | `greet` / `goto` / `name`. Tests: `Downloads/Afroslang_tests/cdp_livedo.mjs` (KIND=do:ji, WRONG=1), `cdp_livestep.mjs`.
- **Native review:** every command in `liveWords.ts`, Mba! Nke a bụ …, oche, ute.

### The gaming world AAO (12/10; tab renamed AAO = Africa as One 12/11): `/world`, NOT learning (`src/features/play/`)

User: the world/servers are for interaction and gaming in a separate tab; learning stays as it is. The Igbo village (Live) stays with the Igbo lessons (user 12/10: "keep it with the lessons ... the new gaming world is built separately").
- **Tab:** the AAO button (cut-out Africa icon `public/icons/africa.png`, CSS `.icon-africa`) in the lesson nav (`LearningPath` NAV_ITEMS) → route `/world` (App). It is gated by `worldUnlocked` (any one section of any language done), else `WorldLocked`. Live (the Igbo village) is NOT gated.
- **WorldCity.tsx** = Africa City, one big map that every server copies (header says "Server Africa #1"; the picker comes later). A district per region around the Africa Plaza. You first appear in the district of the language you're learning (`districtOf` via `languages.ts` region; `afroslang_area`). Tap the floor to walk; far moves are a fade teleport. 🌍 Teleport = districts menu; tap a district name tag = teleport there; 🏠 = your language's district. Benches to sit on, the fountain, the day/night tint, the wallet under the area's money name. English / French only.
- **Art:** `blender -b -P art/blender/world_city.py -- <repo>/public/world/city 100 <repo>/src/features/play/city.json` (~5 min, 80 layers, ~1.4 MB). 5148×4427 at 78 px/m, the village's camera direction. North = white houses with blue doors + a domed hall + date palms; West = mud / zinc, adobe, a round hut, a market with umbrellas; East = coral-stone houses with carved doors + acacias; Central = tin-roof houses, banana plants; South = painted rondavels + aloes; four two-storey shops at the plaza corners, street lamps. JSON = village shape + `districts` (at / tag / area). `inDistrict` in the TSX decides the district by position (streets belong to the nearest one).
- **Test:** `Downloads/Afroslang_tests/cdp_world.mjs` (locked → pass a section → open in West Africa for Igbo → teleport menu → tag teleport → walk).
- **Zoom out (step 3, done 12/10):** 🗺 Map in the bar, a two-finger pinch in, or a mouse-wheel scroll down shrinks the city away and brings in the Africa map (`/world/africa/map.webp`). Region tags sit at the middle of each region's language villages (`REGION_AT`); "You" marks the district you're in, a green border marks your language's district. Tapping ANY spot teleports you to the district of the nearest language village (`districtAt`), then zooms back in. "⛲ Africa Plaza" and "＋ Back to …" buttons too. The bar has Map / Teleport / Home on one row on phones.
- **Residents (step 4, done 12/10):** `residents.ts` `residentsOf(server)` = 18 seeded stand-in players per server (name, language, level, streak, bio, a random look from the avatar catalogue, so they look like real players); the same server always holds the same people. Everyone is mixed: they spread over every district, 4 start near you, and each wanders around a home spot. Name tags show their flag; a GREEN glow = they learn a language you learn too (`myLangs` from App = languages with XP or a lesson done), ★ + yellow = your friend. Tap a person: Say hello (you say "Hi X!", they answer with `HELLO[lang]`; a shared language adds "… for hello · you both learn it!", otherwise their text ends in "…" plus the language name), See profile (avatar, language, level, streak, district, bio, Add friend, Teleport to them), Add / Remove friend. 👥 People in the bar = everyone on the server (friends first, then shared language) with ➜ teleport. Friends are saved in `afroslang_world_friends` (resident ids); real players replace residents one for one once accounts exist. `HELLO` words need native review. Test: `Downloads/Afroslang_tests/cdp_people.mjs`.
- **Servers (step 5, done 12/10):** `servers.ts`. Every server is a copy of Africa City (cap 30). `WorldGame` (App's `/world`) wraps `WorldCity`, keyed by server: it rejoins your last server (`afroslang_world_server`), or, if that one is full, a random public copy with room, with a toast ("Africa #2 is full, so you joined Africa #5."). Joining shows a short "Joining server…" loader first. Tap the server line under the district name (e.g. "🌍 Africa #1 · 27/30 ▾") for the full-screen picker: 🎲 Quick join (random with room), Random (Africa #1-8, some full), Regions (5, only that region's languages), Countries (23 from `languages.ts`, e.g. Nigeria = Hausa / Yoruba / Igbo), Friends (where each friend is: Join them = join + teleport next to them; friends are always on their server), Private (make one = a 6-letter code, or join by code; offline only codes made on this device, empty but for you). Player counts are seeded per hour (`fill`). You start in your language's district; on a region / country server that doesn't have your language you start in that server's district. Residents on region / country servers learn only those languages and mostly stand in their own district. Resident ids: Africa #1 keeps "s1-<n>", others "<serverId>:<n>". Test: `Downloads/Afroslang_tests/cdp_servers.mjs`.
- **Jobs (12/11, user: jobs in the world only):** the 7 jobs (`live/jobs.ts`, one per course stage of your area's language) are worked at Africa City workplaces (`JOB_SPOT` in `WorldCity.tsx`: fountain, post shop, domed library, corner shop, West market, café, music shop); 💼 tags on the map + a 💼 Jobs board in the bar; `JobQuiz` is English / French. The village has no jobs. Test: `Downloads/Afroslang_tests/cdp_jobs_world.mjs`.
- **All 5 agreed steps are built (offline).** Waiting for the user: companies, accounts/backend (then real players replace residents, the server list and counts come from the backend, private codes work across devices).

### Landing first view: the drag map (`src/components/landing/AfricaDragMap.tsx`)

The landing page opens on one big Blender-rendered Africa map, zoomed out so the whole continent fits on every screen (phones too since 12/08: "on mobile it should be zoomed out"). Drag / swipe to pan (glide, clamped), zoom with + / − buttons, the mouse wheel or a two-finger pinch, up to the render's own 4000 px width; tags shrink below 1500 px; country names scale with the map width (`labelK`) and small countries hide their names when zoomed far out (`labelMin`, 12/08 "names too big on my phone"). Two levels: below 1700 px wide it is a COUNTRIES map (labels, every country tappable, village tags hidden); tapping a country flies in to fit it and opens a card listing the languages spoken there (`LANGS_IN`, built from `languages.ts` country names via `NAME_TO_ISO`), each opening that village's card; "← All of Africa" flies back out. Country outlines: after a map render, run `python art/blender/africa_outlines.py public/world.geojson src/features/world/art/africa.json` (fits the picture's affine projection from the village positions, writes `countries[iso].path` + `box`). Each of the 15 languages has a little village; tapping its tag opens a card, "Start learning" calls `onSelectLanguage`. The onboarding intro is switched off for now. Colours follow the user's pink AfroSlang map reference (pink sea, bright country colours by region, white borders); houses follow their house-type sheet (thatch round hut, mud-brick + tile roof, flat adobe with beam ends, mud shack with rock-weighted tin roof).
- Render: `blender -b -P art/blender/africa_map.py -- public/world.geojson public/world/africa/map.webp src/features/world/art/africa.json 100` (~2 min, 4000x3412). The JSON holds each village's position (0..1) and country label anchors. `VILLAGES` (lon, lat), `COUNTRY_COL` and the `v_<lang>` builders are in the script.

### Region characters (lesson question guides)

`art/blender/region_characters.py` builds five Sims-style figures, one per map region, each on a pedestal in that region's map colour: North (striped hooded djellaba), West (ankara dress + gele), Central (kitenge shirt), East (habesha kemis + netela), South (Basotho blanket + mokorotlo). Run: `blender -b -P art/blender/region_characters.py -- <repo>/public/world/characters 100` (~1 min). It writes `lineup.webp`, a transparent `<region>.webp` for each and `region_characters.blend`. `guide_<region>.webp` (waist-up crops) stand beside every lesson question (`LessonScreen` `ls-question-box--guide`) and are the speaker in conversation exercises; the language's `region` in `languages.ts` picks the character ('southern' → south).

### Talking guide + Igbo lesson backdrops (12/07)

- **Feedback:** after every answer the region character speaks (`GuideFeedback.tsx`, lines in `praise.ts`): right = cheer pose + praise in the target language with its gloss + "That's correct! "X" means "Y"."; wrong = thinking pose + "try again" in the language + the answer and its meaning. Pictures `guide_<region>[_cheer|_oops].webp` (240 px, 7-17 KB) come from `region_characters.py -- <dir> 100 cheer|oops` then `python art/blender/crop_guides.py public/world/characters`. Phrases need native review.
- **Backdrops (Igbo only):** `LessonBackdrop.tsx` sits fixed behind the lesson (mounted in `App.tsx`): `far.webp` (hills, palms, yam farms, red road) + `stage_<n>.webp` (that stage's village place) + CSS-animated people (elder, woman, Atilogwu dancers 2 frames, Mmanwu 2 frames). Under 100 KB per lesson. Renders: `blender -b -P art/blender/igbo_backdrops.py -- public/world/igbo/backdrop` and `blender -b -P art/blender/igbo_people.py -- public/world/igbo/backdrop`. Test any stage with localStorage `afroslang_dev_backdrop` = 1..7. Research notes and sources: `art/IGBO_RESEARCH.md`.

### Language checks (12/07, Igbo first): run `npm run check:language` before shipping any lesson change

Five checks (skill `ClaudeShared/skills/afroslang-language-checks`): error (look-alike options such as Kedu/Kedụ, answer not in options, spelling), repeat (copied lessons, same question twice), interactive (the guide explains a wrong pick: "You picked "Biko": please, excuse me"), singularity (every Igbo word in `src/data/igboWords.ts` with meaning + say-it guide, shown as word cards after each answer), vocal (every word has a `say` guide; tapping a card reads it aloud). Exercises whose answer isn't a translation carry `explain` / `explainFr`. **Words with more than one meaning (12/09):** `IGBO_ALSO` in `igboWords.ts` lists them (ndewo = mainly hello, in some areas also thanks; daalụ = the main thank you, also "well done"; biko = please / excuse me (so French "Pardon" is never a wrong option); ọ dị mma = it's fine / you're welcome; ndo = sorry / sympathy). The error check fails when one of a word's other meanings is offered as a WRONG option, either way round ("What does Ndewo mean?" with "Thank you" as a distractor, or "Thank you" with Ndewo as a distractor). Add new double-meaning words there. Lesson 3 is now a real sounds lesson (vowels, gb/kp, tones).

Picture scenes (`RoomScene.tsx`, exercise `scene`): she says a command in her Blender bedroom (`art/blender/igbo_room.py -- public/world/igbo/room`, woman poses via `igbo_people.py -- public/world/igbo/room woman`), the learner taps the door or lantern, the room and she react, and an overview strip follows. Lesson 2 has four (mechie / meghee ọnụ ụzọ, gbanyụọ / mụnye ọkụ).

Talking characters (`TalkCard.tsx`, exercise `talk` + optional `acceptPrefix`): Igbo lesson 1 is a first meeting with Ugo and Adaeze (sprites `public/world/igbo/talk/`); the learner answers "Aha m bụ <own name>" and Ugo greets them by name. Lessons with `talk`/`scene` are never shuffled (both `normalizeToTwenty` and `LearningPath.ensureExerciseCount`) and get no inserted conversation / cultural / tone items; talk lessons keep every step's type.

Direction scenes (`PlaceScene.tsx`, exercise `place: { kind: 'road' | 'ball', line }`): Igbo lesson 4 "Ebee ka ahịa dị? Finding the way". Road = Blender crossroads (market ahead, home left, school right); Adaeze gives the direction, the learner taps a road and Ugo walks it. Ball = veranda with a chair and an open chest; Ugo says where to put the ball. Renders + projected tap boxes/paths: `blender -b -P art/blender/igbo_places.py -- public/world/igbo/place 100 road|ball src/features/lessons/art/place_<kind>.json`; walker sprites `igbo_people.py -- public/world/igbo/place walker`. Lessons with `place` keep their order like talk/scene lessons.

### Recorded Igbo voices (12/07: "AI vocals are bad")

`npm run record:igbo` starts a local recorder (127.0.0.1:4320, `scripts/record-igbo.ts` + `record-igbo.html`) listing every Igbo line the app says (character lines and answers in lesson order, praise, phrases, words: ~193). Takes are trimmed, levelled (ffmpeg) and saved as `public/audio/igbo/<slug>.mp3` + `manifest.json` (key = `igboKey(text)`); raw takes in `art/voice/raw`. `src/utils/igboVoice.ts` `speakIgbo()` plays the phrase recording, else its word recordings in a row, else the old en-US say-guide fallback; every 🔊 (TalkCard, RoomScene, PlaceScene, word cards, audio-match, tone trainer) goes through it. No free licensed Igbo word audio was found (Nkọwa okwu audio terms unclear, Igbo TTS models are non-commercial).

### No pixel art (12/11)

User 12/11: "remove pixel entirely from the site, we are sticking with clearest resolution". Every picture is the full Blender render: no Pixel / 3D switch, no `-px` folders, no `image-rendering: pixelated`. Avatar layers: `python art/avatar_hd.py` (art/avatar_raw -> public/world/avatar webp). Village path items: `blender -b -P art/blender/igbo_market_live.py -- <repo>/public/world/igbo/items 100 - items`. Don't bring pixel art back.

### Facts about a language are not quiz questions

A lesson question must test the language (a word, a phrase, a sentence). Facts ABOUT the language (dialects, which city says what, number of speakers) are marked in the lesson data with `about: true` + `fact` / `factFr` (a statement). They never enter the quiz (`normalizeToTwenty` filters them, `toLesson` collects them into `lesson.about`), and `buildEnrichedQueue` shows them first as one "About the language" card (no score). So far only Igbo lesson 1 has them.

### Answer Checking (`src/utils/answerCheck.ts`)

`checkAnswer(user, correct, accepted)` is the single checker: case, accents/tone marks, special letters (ɛ ɔ ƙ ɗ ɓ ŋ …), apostrophes, hyphens and punctuation are ignored, and spacing differences are forgiven. Multiple-choice answers must equal the option exactly. `withVariantAnswers()` in `data/lessons/index.ts` adds every answer a language teaches for the same English prompt to `acceptedAnswers`. 

Lessons have no hearts: a wrong answer is counted as a mistake and the question comes back later ("second try"). `LessonScreen` calls `onComplete(xpEarned, mistakes)`; no mistakes = +5 XP bonus.

### Deployment

- **Vercel** is the target host (`vercel.json` in root). Vite output in `dist/` is served directly. The CSP allows only `self` and Google ads.
- No backend, no env vars needed.

### Game layer + interactive village path (12/07: "addicting gaming language learning", research in `notes/game-design.md`)

Inspired by the mechanics of Lagos Life (daily loop, real places) and the user's Roblox game My 9ja Life (time-of-day greetings, NPCs who know you, titles). No money, shop, hearts or accounts.
- `src/features/game/gameState.ts` — localStorage `afroslang_game_<lang>`: word album (stars at 1/3/7 right answers), 3 daily quests (seeded by date), friendship hearts per villager, 3 daily encounters, titles (Ọbịa → Nwa Obodo), opened chests, the learner's name (from the lesson 1 "Aha m bụ …" answer). `useGame(lang)` re-renders on the `afro-game` event. `sfx.ts` = WebAudio sounds (`afroslang_sound`).
- `stageCast.ts` — `IGBO_STAGE1`: who hosts each of the 7 stage-1 slots (Ugo, Adaeze, Obinna, chest, Ichie Nnamdi), their Igbo line + gloss + help text; `ENCOUNTERS` (ewu, ọkụkọ, ji, ite, nkịta); `greetingNow()`.
- `VillageStreet.tsx` — replaces the plain path nodes for Igbo stage 1 (path view) and opens full screen when Ama Obodo is tapped on the world map (`WorldScene` `renderStage`). Tap a villager → talk sheet → "Help X" starts the lesson. "!" = next, cheer pose + ♥ = done, grey 🔒 = locked. The chest after the revision opens once (+20 XP). Things on the path are 3-option "name it in Igbo" quizzes (+5 XP).
- `GameSheets.tsx` — `QuestsSheet` (bottom nav Quests or the ⭐ chip; claim chests for XP) and `AlbumSheet` (Akwụkwọ Okwu word cards).
- `LessonScreen` tracks the combo (🔥, +3 XP every 5 in a row) and passes `{bestCombo, newWords}` to `onComplete`; `App` records the lesson (`recordLesson` with the host from `hostOf`) and gives `LessonComplete` a `recap` (villager thanks you, XP count-up, stats, new word cards, hearts, quests, title ceremony). `addBonusXp` in `App` takes chest / quest / encounter XP.
- Pixel item sprites: `python art/pixel_items.py` (16×16 hand-drawn → `public/world/igbo-px/items/*.png`).
- Stage 1 lessons 6-7 (a day in Ama Obodo, the village head's test) are generated by `python art/lessons/igbo_stage1_new.py` between the `// >>> stage-1 lessons 6-7` markers in `igbo.ts`.
- Review lessons leave out talk / scene / place / name exercises (they only make sense in their story). For Igbo, inserted listen/flash steps only use answers that really are Igbo, and the generic conversation intro is off.
- **Voices are OFF (12/08, "remove the vocal for now"):** `src/utils/voiceSwitch.ts` `VOICE_ON = false` turns off every spoken sound (`speakIgbo`, `playRecordedOr`), hides all 🔊 buttons, stops inserting audio-match and tone-trainer steps, and drops the "listen" daily quest. Set it to `true` once real recordings exist.
- **Igbo stage 2 "At the Obi" (12/08):** 7 lessons from `python art/lessons/igbo_stage2.py` (between the `// >>> stage-2 lessons` markers in `igbo.ts`, raw lessons 8-14): Nnọọ n'Obi (Adaeze), Biko na Daalụ (Ugo), Ndo! (Adaeze), Obinna's dance (commands), Revision 2 (chest, sampled from 1-4), Ọjị the kola nut (Ichie Nnamdi), Ọgbakọ the elders' council (test → title Ezigbo Nwa). Cast `IGBO_STAGE2` in `stageCast.ts`; titles + the elder's line in `TITLES` / `TITLE_LINE` (`gameState.ts`). Stages 3-7 have their own lessons too (see "Igbo stages 3-7" below).

### Act scenes: YOUR character acts it out (12/08)

User: "if school: point at the chalk board, erase it, stand up, sit, take your bag; animate the user's char walking to the bag". `ActScene.tsx` (exercise `act: { scene: 'school', line, start? }`, correctAnswer = an action label from `SCHOOL_ACTIONS`) puts the learner's OWN avatar (from `/character`) in a Blender classroom: tap the bench (sit), yourself (stand), the bag, the board (point), the duster (fetch it, wipe the board) or the chalk (write your name); the character walks, sits behind the desk (desk = front layer, legs clipped) and carries things. Art: `blender -b -P art/blender/igbo_school.py -- public/world/igbo/school 100 src/features/lessons/art/act_school.json` then `python art/pixelize.py school` (layers: room, your desk, back-row desks, bag, duster, chalk, book closed/open). Lesson: Igbo stage 3 lesson 1 "Ụlọ akwụkwọ: at school" from `python art/lessons/igbo_stage3.py` (between the `// >>> stage-3 lessons` markers). Every lesson should teach through scenes that fit its topic (home = door, school = board and bag), plain questions in between. Browser test: `scratchpad/cdp_school.mjs`.

**General engine `ActStage.tsx` (12/08, Stage 2):** every action is DATA (`OBI_ACTIONS`: label, tap spot, steps rise / walk / sit / pick / give / dance; `when` shows an action only while its prop is at home or in the host's hands). Scene `obi` = the yard in front of the elder's Obi: `blender -b -P art/blender/igbo_obi.py -- public/world/igbo/obi 100 src/features/lessons/art/act_obi.json` then `python art/pixelize.py igbo/obi/` (NOT `obi`: that also matches place_ig-obi). Layers: yard, low table (front of your stool), cup, kola bowl, yam, basket. Exercise `act: { scene: 'obi', line, npc: woman|ugo|elder|obinna, start?: { seated, at, held } }`. Draw order = feet depth (`depth` in the JSON). Lessons: 13 act steps in `art/lessons/igbo_stage2.py` (`ACTS`, each replaces the step with the same id): Nnọọ n'Obi (sit, come), Biko na Daalụ (bring water, bring the yam, take the yam from Ugo's hands), Ndo! (pick up Adaeze's basket), Obinna's dance (come, get up, go right / left, sit, dance), Ọjị (bring the kola). The revision / council lessons skip act steps. Browser test: `scratchpad/cdp_obi.mjs` (L=1..7).

**Food stall (12/08):** scene `food` (`FOOD_ACTIONS`: give the corn / pepper / plantain / ube / yam, take the money from the customer's hand). `blender -b -P art/blender/igbo_foodstall.py -- public/world/igbo/food 100 src/features/lessons/art/act_food.json` then `python art/pixelize.py igbo/food/`. You stand behind the stall table (front layer); food at home is drawn ON the table (`onFront`). Lesson: Igbo stage 3 lesson 2 "Ahịa nri: at the food stall" (`L2` in `art/lessons/igbo_stage3.py`, 11 stall steps; customers Adaeze, Ugo, Ichie Nnamdi). New words: ọka, ose, ọgede, ube, ego. Browser test: `scratchpad/cdp_food.mjs`.

**Kitchen (12/08):** scene `kitchen` (`KITCHEN_ACTIONS`: bring the firewood / salt / pepper / water / plates / food, take the food and sit, sit, stand). Nne's usekwu: three-stone hearth with the soup pot, wall shelf (salt, pepper), udu + cup, plate rack, food tray on a stool, your stool behind a low table with a mortar (front layer). `blender -b -P art/blender/igbo_kitchen.py -- public/world/igbo/kitchen 100 src/features/lessons/art/act_kitchen.json` then `python art/pixelize.py igbo/kitchen/`. Lesson: Igbo stage 3 lesson 3 "Usekwu: in the kitchen" (`L3` in `art/lessons/igbo_stage3.py`, 11 kitchen steps; Adaeze cooks, Ugo and Ichie Nnamdi come by). New words: nkụ, nnu, efere, nri, ofe, usekwu. Browser test: `scratchpad/cdp_kitchen.mjs`.

### Profile "My progress" (12/08)

User: "update my progress profile ui, mobile friendly". `/profile` = `ProfileScreen.tsx` (header: back, "Profile", ego chip; other languages; settings) + `ProfileProgress.tsx` (player card with the learner's own avatar, name, title, level bar = xp % 100; 2x2 stat tiles, 4 across from 520 px; journey dots per stage, tap one to see it; word album; friends; titles). Same warm pink look as the character creator (maroon #4a1233 outlines, 0 4px 0 shadows), pink LEARN_BG. Checked at 320 / 390 / 768 px: no sideways scroll, every button 44 px. Test: `scratchpad/cdp_profile.mjs`.
The old analytics page (`FeedbackPage`, "Your Learning Analytics") was MERGED into the profile and deleted (12/08): its accuracy guessed 10 questions per lesson and its tips were generic. Now: an accuracy tile from real answers (sum right / seen in `afroslang_game_<lang>.words`) and "Words to practise" (`PractiseWords.tsx`: the 4 weakest words below 3 stars, each with a 4-choice check that records through `recordAnswer`). `/feedback` redirects to `/profile`; the bottom bar and side panel have one "Profile" button (Learn | Quests | Profile).

### Igbo stage 1 sections (12/09)

Village Square has 3 sections (user 12/09: "lets keep it at 3 sections"), all generated by `art/lessons/igbo_stage1_sections.py` (written after stage 7 between `// >>> stage-1 sections`; research notes in its header): 1 Greetings & Introductions (the original 7), 2 Greetings through the day (the morning with Ị bọọla chi?, the afternoon with Daalụ ọrụ / Ị lọtala?, evening + night with Ka chi foo / Ka ọ dị echi, today / tomorrow / yesterday, chest, a day of greetings, Ichie's greetings test; room + Obi scenes), 3 Formal and everyday (Kedụ vs Ndewo, greeting elders: Nna anyị / Nne anyị, stand up when an elder comes, Ndewo nụ / unu for a group, asking after the family + Ndo + Kelee nne gị, chest, a visit to Ichie's compound, Ichie's respect test). Casts `IGBO_SECTIONS['0-1']`, `['0-2']`. Talk steps can now use Obinna (`who: 'obinna'`, his two dance frames).

### Igbo stages 2-7 sections (12/09, "ok now sections for the other stages")

Every stage now has 3 sections × 7 lessons (147 Igbo lessons). Section 1 = the stage's original 7; sections 2-3 come from `art/lessons/igbo_stage<N>_sections.py` (N = 2..7), each written after the previous one's END marker (`// >>> stage-N sections`), so run them in order 2 → 7 after changing the kit. Section titles live in each place's `sections` in `worlds.ts`.
| Stage | Section 2 | Section 3 |
|---|---|---|
| The Elder's Obi | Questions and answers (onye / gịnị, ebee + road scene, olee mgbe / ole + yam counting, maka gịnị / n'ihi na) | Wise words (Ilu bụ mmanụ…, Egbe bere ugo bere, Onye ajụjụ anaghị efu ụzọ, Onye aghala nwanne ya, Nwata kwọọ aka…, Onye wetara ọjị…) |
| School and Market | In the classroom (read / write, listen, "I don't understand", school things) | Numbers 11-20 and age (counting up to 10 at the stall, afọ ole ka ị dị?, prices) |
| Corner Shop | I want, I have (achọrọ / enwere, buy / sell, nke m / nke gị) | Describing things (nnukwu / obere, ọhụrụ / ochie at the cloth stall, ọkụ / oyi in the kitchen, dear / cheap, heavy / light) |
| Nkwọ Market | Health (ahụ adịghị m, where it hurts = body scene, clinic, get well) | Getting around (ụgbọ ala / okada / keke, nso / anya, kwụsị / chere, njem ọma) |
| Nne's Kitchen | Daily routine (morning room, chores, ị riela nri?, bedtime) | Around the house (inside / outside, furniture, animals, where things are) |
| New Yam Festival | Igbo names (Chi names, family, blessing, market-day names, naming day) | Folk tales (akụkọ ifo, Mbe and the feast in the sky, why his shell is cracked, tell your own) |

**Shared kit `art/lessons/igbo_section_kit.py`:** `topic(prefix, words, story)` builds a 20-step topic lesson (auto mean / say / type questions per word + story steps at fixed positions), `day()`, `revision()`, `boss()`, `write()`, and `casts(stage, section, stops)` writes `src/features/game/sectionCasts.json` (merged into `IGBO_SECTIONS` by `stageCast.ts`). Scene helpers: `talk, obi, room, road, school, sell, cook, count, shop, put, pay, cloth, body, kput, plates`. Pitfalls: English options must not contain ọ ụ ị (write "the 3rd market day", not "Afọ day"); no colons inside Igbo lines (the word check doesn't strip them); "A na m", not "Ana m". New double-meaning words in `IGBO_ALSO`: chi, ọnwa, ilu (proverb / bitter), egbe (kite / gun), ahụ (that / body), anya (eye / far). All lines need native review.

### Igbo stages 3-7: the whole course (12/09, "complete igbo lessons, its the blueprint")

All 49 Igbo lessons are real now (7 stages × 7: four topic lessons, a revision chest sampled from them, a "day in…" lesson that mixes everything, a boss test that gives a title). Each stage has its own generator; each one imports the one before it and writes between its own markers in `igbo.ts` (run them in order after changing a helper):
- `art/lessons/igbo_stage3.py` (school, food stall, kitchen, counting 1-10, revision, family, test day → **Nwa Akwụkwọ**), `igbo_stage4.py` (Emeka's shop, colours, prices in ₦10 notes, on / in / under, revision, saying no, shop test → **Onye Ahịa**), `igbo_stage5.py` (cloth stall, market days Eke / Orie / Afọ / Nkwọ, bargaining, the body, revision, a day at Nkwọ, market test → **Ọkachamara Ahịa**), `igbo_stage6.py` (cooking with put mode, hungry / thirsty / tired / full, Igbo food, meals, revision, family dinner, cook's test → **Osi Nri**), `igbo_stage7.py` (Iri Ji, music and dance, masquerades, festival wishes, revision, festival day across every scene, final test → **Ọkà Okwu**).
- Casts `IGBO_STAGE3`…`IGBO_STAGE7` in `stageCast.ts` (`castFor` covers all 7), titles + lines in `gameState.ts` (`TITLE_ORDER` highest first).
- New words go in `igboWords.ts` (`check:language` singularity fails otherwise); English answer options must not contain Igbo letters (ọ ụ ị ṅ), or the checker treats them as Igbo sentences.

**Engine modes (`ActStage.tsx`):**
- `act.count` (+ `act.unit`): hand things over one by one, then "Give N" (unit 10 = ₦10 notes, "Give ₦N"); works on any scene prop (plates in the kitchen, yams at the Obi).
- `act.put`: tap a thing, then where it goes; answer = `put:<thing>:<place>` label. Needs `places` (drop point) + `spots` + `stand` for each place in the scene JSON. `putActions(items, places)` builds the actions: shop (`SHOP_PLACES` on the table / in the basket / under the bench) and kitchen (`KITCHEN_PLACES` in the soup / in the fire / on the table). A thing put on the scene's front layer is drawn above it.
- Scene `cloth` (`CLOTH_ACTIONS`, Ahịa Nkwọ cloth stall): `blender -b -P art/blender/igbo_clothstall.py -- public/world/igbo/cloth 100 src/features/lessons/art/act_cloth.json` then `python art/pixelize.py igbo/cloth/`.
- Scene `shop`: `art/blender/igbo_shop.py -- public/world/igbo/shop 100 src/features/lessons/art/act_shop.json`, then `pixelize.py igbo/shop/`.
- Scene `body` (`BodyScene.tsx`, mounted by `ActStage` when `act.scene === 'body'`): the learner's OWN avatar as a face close-up + whole body; tap the named part (`BODY_PARTS`: head, eyes, nose, mouth, ear, hand, belly, leg and foot); a wrong tap shows the right part in green. The global `img { max-width: 100% }` must stay overridden in `.bs-panel img`.
- Kitchen JSON now also has the drop places (re-render `igbo_kitchen.py` after moving the hearth or the table).

Browser test bot: `scratchpad/cdp_count.mjs` (env `MORE` = extra finished lesson ids so the next lesson opens, `WALK` = ms to wait for the map walk, 9000+ for stages 6-7; answers from `acts.json`, regenerate with `npx tsx dump_acts.ts`). Checked 12/09: shop put, pay, cloth stall, body, kitchen put + plate counting, Obi yam counting, dance.
