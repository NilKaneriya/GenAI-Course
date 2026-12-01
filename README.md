# GenAI Quest

A game-based learning platform that takes one learner from **beginner to job-ready in Generative AI**:
ten levels, each a region on an adventure map, with lessons, interactive visuals, practice checks,
coding challenges, **required tests that control unlocking**, boss challenges, a capstone project,
XP / ranks / badges, a progress report with charts, and a mentor chatbot that reads your saved progress.

## Run it

Requires **Node.js 18+**. There are no dependencies to install.

```bash
npm start
```

Open http://localhost:5173. Progress is saved in your browser, so a refresh or restart keeps it.

- On first launch you see **sample progress** (Level 1 cleared, Level 2 in progress) so the dashboard and charts are populated. Go to **Settings → Start fresh** to begin your own journey at Level 1.
- `npm run dev` restarts the server when `server.js` changes. Front-end files are served fresh on every reload.
- `npm run check` validates all curriculum content (schema, answer keys, short-answer grading, and that every coding-challenge solution passes its own tests).

## Deploy (phone access)

The app is a static site in `public/`, so it deploys to Vercel as-is (`vercel.json` serves `public/` and runs
`npm run check` as the build, so broken content fails the deploy). Either import the GitHub repo at
vercel.com/new, or run `npx vercel --prod` after `npx vercel login`. On Vercel the mentor runs in
simulated mode (the `/api/mentor` proxy lives in `server.js`, which Vercel does not run). On a phone, use
**Add to Home Screen** to install it like an app.

## Accounts (email + password, progress synced across devices)

Learners can sign in on the login page (`#/login`) or continue as a guest (progress stays in that browser).
Signed-in progress is saved to the account a moment after every change and loaded on any device.
Devices stay in step: the app pulls the latest copy on open, when you return to the tab, when you come
back online, and every 30 seconds. If two devices both made progress (say, the phone was offline), the
copies are **merged**, so lessons, tests, challenges and XP from both are kept and nothing is overwritten.
Settings → Start fresh resets the account on every device.

- **Locally** accounts work with no setup: `npm start` stores them in `./.data` (git-ignored).
- **On Vercel** the same handlers run as functions in `api/` (shared code in `lib/accounts.js`). Turn them on once:
  1. Vercel project → **Storage** → add **Upstash for Redis** (free tier) and connect it to the project
     (this sets `KV_REST_API_URL` / `KV_REST_API_TOKEN`).
  2. Project → **Settings → Environment Variables** → add `AUTH_SECRET` = a long random string
     (`node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`).
  3. Redeploy. Until both are set, the site runs in guest mode and the login page says accounts are off.

Passwords are hashed with scrypt and a per-user salt; sessions are HMAC-signed tokens; repeated wrong
passwords lock that email for 15 minutes.

## What's live and what's simulated

| Feature | Status |
|---|---|
| Curriculum, lessons, practice checks, level tests, boss battles | **Live.** Graded in the browser. |
| Level unlocking | **Live.** Computed from saved results only. There is no "mark complete" shortcut. |
| XP, ranks, badges, daily quests, streak | **Live.** Derived from real activity. |
| Progress report and charts | **Live.** Built from saved activity. Export as JSON or CSV. |
| JavaScript coding challenges | **Really executed** in a sandboxed Web Worker (no DOM, no network, 2-second limit) and checked against tests. |
| Lesson labs (every lesson) | **Really executed.** Guided steps inside each lesson; every Run checks the current step (it ran / printed X / tests pass). JavaScript runs in a sandboxed worker; Python runs with Pyodide (CPython 3.12 compiled to WebAssembly) in a worker, downloaded once from the jsDelivr CDN (~10 MB) the first time you run Python. |
| Python snippets and labs | **Really executed** with Pyodide (see above). If Python cannot load (offline, blocked CDN), labs say so and free-play snippets fall back to outputs recorded from real Python. The few *predict-the-output* challenges stay reasoning exercises. |
| Diagrams | Every lesson has an interactive diagram (flow, cycle, layers, compare, tree or nested) with tap-to-explain and a Play walkthrough, drawn from data in the level files. |
| Interactive visuals | Teaching models with small hand-picked numbers. They're labelled as such. |
| Mentor chatbot | **Simulated by default.** A rule-based mentor answers from the course content and your saved progress, and every reply is tagged "Simulated reply". It knows what is on screen (lesson stage, the question you touched, a tapped diagram box, the flashcard, the lab step), so "what does this mean?" works. It also tracks how many tries each question took, repeated test misses and lab struggles, so it can say where you are weak and quiz you on it. It becomes **live AI** when you configure a provider (below). |
| Example API calls in lessons | Provider-neutral pseudo-code (`client.generate(...)`). Nothing calls a real API. |

## Connecting a real AI mentor (optional)

The browser never sees an API key. `server.js` exposes `POST /api/mentor`, which adds a system prompt
and a summary of your saved progress, then forwards the request to your provider. Steps:

1. Copy `.env.example` to `.env`. The `.env` file is git-ignored.
2. Set `AI_PROVIDER` (`anthropic` or `openai-compatible`), `AI_API_KEY`, `AI_MODEL`, and, for openai-compatible providers, `AI_BASE_URL`.
3. Restart with `npm start`.

The mentor badge switches from **Simulated** to **Live AI**. Replies are tagged "AI-generated". If the
provider fails, the app falls back to a simulated reply and says so. The proxy limits each IP to
20 requests per minute and never logs keys or prompts.

## How progression works

Rules live in `public/js/progression.js`. Defaults live in `public/js/data/config.js`.

- **Lessons** complete only after every practice question in the lesson has been answered correctly. Practice retries are unlimited and ungraded.
- **Missions** in a level unlock in order.
- **The level test** opens once all lessons in the level are complete. The pass mark is **80% by default** and can be changed in Settings. Each attempt is stored with its date, score, the pass mark used at that time, the answer for every question, and the topics missed. Changing the pass mark affects future attempts only.
- **Boss challenges** (Levels 2, 4, 6, 7, 8, 9 and 10) unlock after the test is passed and are required to clear the level by default. You can toggle this in Settings. The Level 10 boss also requires a written capstone project plan.
- **The next level** unlocks only when lessons, test and boss (if any) are all done. Unlocking updates the map, dashboard, report and mentor, with a short celebration.
- **XP** is awarded once per item: 50 per lesson, +10 for practice answered right on the first try, 75 per challenge, 150 per test pass, +50 for a comeback pass, 250 per boss and 400 for the project. Retrying and guessing earn nothing extra.
- **Daily quests** are optional, and missing a day costs nothing. The streak forgives one gap day.

## Architecture

```
server.js                    Static server + optional secure AI proxy (/api/mentor)
public/index.html            App shell
public/css/styles.css        Design tokens (light and dark), layout, components, responsive rules
public/js/
  main.js                    Hash router, navigation, top bar, reward celebrations
  store.js                   State, localStorage persistence, actions, reward events
  progression.js             Pure rules: unlocking, status, XP and ranks, skills, streaks, badges
  seed.js                    Sample learner data (generated with the same rules)
  mentor.js                  Progress context, simulated mentor, real-backend client
  insights.js                Learner model: per-lesson mastery from tries, test misses, labs, reviews
  focus.js                   What is on screen right now (for "what does this mean?")
  ui.js                      DOM helper, markdown-lite, syntax highlighter, icons, toasts, modal
  components/                question (grading), charts, visuals (15 interactive explainers), learnKit (lesson stages),
                             editor, runner (sandboxed JS worker)
  views/                     dashboard, map, level, lesson, test, boss, playground, report,
                             settings, mentorPanel
  data/
    config.js                Pass mark and other rules
    rewards.js               XP values, ranks, badges, quest pool
    curriculum.js            Loads the levels and builds lookup indexes
    levels/level01-10.js     All teaching content (see docs/CONTENT_SCHEMA.md)
    snippets.js              Playground examples
scripts/check-content.mjs    Content validator (npm run check)
```

**Why this stack:** the project folder was empty, so I chose plain ES modules with no build step and
no dependencies. It runs with a single `npm start`, works offline (apart from web fonts), and keeps
the content as editable data files. The UI is built from small reusable components.

**Extending it:**
- **Content:** edit or add files in `public/js/data/levels/`, following `docs/CONTENT_SCHEMA.md`, then run `npm run check`.
- **Backend and database:** `store.js` loads and saves the whole learner state in one place (`loadRaw`/`persist`). Replace those with API calls to move progress to a server. The state is a single JSON document that maps cleanly onto a database row or document.
- **Real AI:** add an adapter in `callProvider()` in `server.js`. The client contract (`{ message, history, progress, page }` → `{ reply }`) stays the same.

## Limitations

- Single learner, single browser. Progress lives in `localStorage`. Use the report's JSON export and the Settings import to move it between browsers.
- Short answers are graded by checking that the key concepts appear. That's fair for concise answers but less nuanced than a human or LLM grader.
- Python needs a one-time ~10 MB download (Pyodide from jsDelivr) and an internet connection the first time; long-running Python is stopped after 5 seconds and the interpreter restarts.
- The simulated mentor understands common intents (with typos and some Hinglish), every glossary term, and searches the lesson text for anything else. Open-ended conversation needs the live AI backend.
- The Content Security Policy allows `unsafe-eval` because the playground compiles learner code inside a sandboxed worker. App code itself never uses eval.
