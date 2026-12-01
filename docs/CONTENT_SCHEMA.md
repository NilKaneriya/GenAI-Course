# Curriculum content schema

All learning content lives in `public/js/data/levels/levelNN.js`. Each file is a plain ES module that
`export default`s one **Level** object. The app reads these files directly — edit the data, refresh the
browser, and the change appears. No build step.

Progression rules (pass threshold, whether bosses are required) live in `public/js/data/config.js`.
Rewards (XP values, ranks, badges, daily quests) live in `public/js/data/rewards.js`.

## Level

```js
export default {
  id: 'l1',                       // 'l1' … 'l10' — never change once learners have progress
  num: 1,
  title: 'Generative AI Foundations',
  region: 'Spark Plains',         // adventure-map name
  tagline: 'One sentence hook shown on the map.',
  overview: 'Two or three sentences: what this level covers and why it matters for a GenAI career.',
  objectives: ['By the end you can …', '…'],   // 3–5 items, start with a verb
  skills: ['foundations'],        // skill ids from the list below
  missions: [ /* Mission */ ],    // 3–5 lessons, in order
  challenges: [ /* Challenge */ ],// 0–2 coding challenges (see below)
  test: { /* LevelTest */ },      // REQUIRED end-of-level test
  boss: null | { /* Boss */ },    // larger end-of-section challenge
  review: [                       // extra reading suggested for missed topics
    { missionId: 'l1m2', tip: 'Re-read the context-window section and try the token visual again.' }
  ],
};
```

### Skill ids

`foundations, python, ml, deep-learning, llms, prompting, structured-output, apis, embeddings, rag,
tools, evaluation, safety, deployment, career`

## Mission (a lesson)

```js
{
  id: 'l1m1',                     // `${levelId}m${n}`
  title: 'What generative AI actually does',
  goal: 'Explain in one sentence how a language model produces text.',  // the mission goal
  minutes: 12,                    // estimated time
  skill: 'foundations',           // one skill id
  visual: 'promptFlow',           // optional interactive visual key (see list), or null
  visualCaption: 'Short instruction telling the learner what to try in the visual.',
  keyIdea: 'Optional. One-sentence "big idea" shown first in the lesson (markdown-lite). Falls back to `goal`.',
  analogy: 'Optional. Everyday analogy shown by the mentor coach and used by the simulated mentor.',
  sections: [                     // 2–4 short sections. Keep each body under ~120 words.
    { h: 'Heading', body: 'Markdown-lite text' }
  ],
  terms: [ { term: 'Token', def: 'One-sentence definition.' } ],   // 2–5 glossary terms
  example: {                      // optional worked example
    title: 'Example title',
    lang: 'python' | 'javascript' | 'text' | 'json',
    code: '...',
    note: 'One or two sentences explaining what to notice.'
  },
  check: [ /* Question */ ],      // 2–3 practice questions (must be answered to complete the lesson)
  drill: [ /* Question */ ],      // 3 optional "practice more" questions (mc / short / order), ids `${missionId}-d${n}`
  diagram: { /* Diagram */ },     // REQUIRED: the lesson's main diagram (see "Diagram")
  lab: { /* Lab */ },             // REQUIRED: the guided hands-on lab played inside the lesson (see "Lab")
  challengeId: null | 'c-l1-1',   // optional link to a coding challenge in this level
}
```

### Markdown-lite (used in `body`, `overview`, `explain`)

- Blank line = new paragraph
- `**bold**`, `` `code` ``
- Lines starting with `- ` become bullet lists; `1. ` numbered lists
- Fenced code blocks with ``` and a language

### Interactive visual keys

| key | what it shows |
|---|---|
| `promptFlow` | prompt → tokens → model → next-token probabilities, temperature slider |
| `tokens` | live tokenizer approximation + context-window fill bar |
| `trainInfer` | toggle training vs inference data flow |
| `gradient` | gradient descent on a loss curve with learning-rate slider |
| `nnLayers` | small neural network, sliders for inputs, forward pass |
| `attention` | click a word to see attention weights to other words |
| `embeddings` | 2-D map of word embeddings, cosine similarity to a chosen word |
| `vectorSearch` | query → top-k nearest documents with scores |
| `ragPipeline` | step-through of chunk → embed → store → retrieve → augment → generate |
| `toolCalling` | step-through sequence of a tool/function call round trip |
| `structuredOutput` | free text vs JSON-schema-validated output |
| `evalCheck` | answer vs source documents, supported/unsupported claim highlighting |
| `streaming` | token-by-token streaming vs waiting for full response, latency numbers |
| `aiFamily` | nested AI ⊃ ML ⊃ deep learning ⊃ GenAI rings + "sort the apps" mini-game |
| `aiCompare` | predictive vs generative vs agentic on one task, step-through agent loop, sorting mini-game |

### How a lesson is presented

Every mission is played as stages, built automatically from the data above (`components/learnKit.js`):
**Big picture** (`keyIdea` + `diagram` + `visual` + a concept map of `terms`) → **Flashcards** (`terms`) →
**Story** (`sections` as slides, with a "Read it all" docs mode, then `example`) → **Lab** (`lab`, a guided
playground run inside the lesson) → **Quiz** (`check`, required) + **Practice more** (`drill`, optional).
Keep `terms` to 2–6 short definitions: they become both the flashcards and the concept map. Lessons earn up
to 3 stars (flashcards mastered, practice right first time, lesson complete); mini-games award XP once.

## Question

Used in `check` (practice), `test.questions` (required) and `boss.questions`.

```js
// Multiple choice
{ id: 'l1t-q1', type: 'mc', q: 'Question text?', options: ['A', 'B', 'C', 'D'], answer: 2,
  explain: 'Why the right answer is right and the tempting wrong answer is wrong.',
  topic: 'l1m2' }                 // missionId to review if missed

// Short answer — graded by concept keyword groups (case-insensitive substring match)
{ id: 'l1t-q7', type: 'short', q: 'In one or two sentences, why …?',
  keywords: [ ['token', 'tokens'], ['limit', 'maximum', 'window'] ],  // each inner array = one concept
  min: 2,                          // how many concept groups must appear to count as correct
  sample: 'A model answer shown after submission.',
  explain: 'What a good answer must mention.',
  topic: 'l1m2' }
```

```js
// Order — put the steps in the right sequence (shown shuffled; learner moves items up/down)
{ id: 'l7m4-d2', type: 'order', q: 'Put the RAG steps in order.',
  items: ['Chunk the documents', 'Embed the chunks', 'Store vectors', 'Retrieve top-k', 'Generate the answer'], // CORRECT order, 3–6 items
  explain: 'Why this order.', topic: 'l7m4' }
```

Ids: practice `${missionId}-p${n}`, drill `${missionId}-d${n}`, test `${levelId}t-q${n}`, boss `${levelId}b-q${n}`.
Use `order` only in `drill` (tests and bosses stay mc/short).
Questions should test understanding (apply, compare, predict, diagnose), not trivia.

## LevelTest

```js
{
  title: 'Foundations Checkpoint',
  intro: 'One sentence.',
  questions: [ /* 8 questions: ~6 mc + ~2 short */ ]
}
```

## Boss

```js
{
  id: 'l2b',
  title: 'The Data Wrangler',
  story: 'Two-sentence scenario framing the boss fight.',
  minutes: 20,
  hp: 5,                       // number of questions; learner must land `toWin` hits
  toWin: 4,
  questions: [ /* 5 scenario questions (mc or short) about applying the level */ ],
  project: null | {            // optional practical project deliverable (used in capstone)
    brief: 'What to build.',
    fields: [ { id: 'problem', label: 'Problem statement', minWords: 15, hint: '…' } ]
  }
}
```

## Challenge (coding)

JavaScript challenges are **really executed** in a sandboxed Web Worker and checked against tests.
Python challenges cannot run in the browser, so they are **predict-the-output** challenges.

```js
// Executable JavaScript challenge
{
  id: 'c-l1-1', levelId: 'l1', missionId: 'l1m2', kind: 'code', lang: 'javascript',
  title: 'Estimate tokens', skill: 'foundations',
  prompt: 'Markdown-lite task description.',
  starter: 'function estimateTokens(text) {\n  // your code\n}',
  solution: '…',               // shown only after passing or on explicit "reveal" after 2 failed runs
  hints: ['Hint 1 (gentle)', 'Hint 2 (more direct)'],
  tests: [ { call: 'estimateTokens("abcd")', expect: 1 } ]   // `call` is a JS expression; deep-equal; numbers compared to 1e-6
}

// Python predict-the-output challenge
{
  id: 'c-l2-1', levelId: 'l2', missionId: 'l2m1', kind: 'predict', lang: 'python',
  title: 'Predict the list', skill: 'python',
  prompt: 'What does this code print?',
  code: 'nums = [1, 2, 3]\nprint([n * 2 for n in nums])',
  options: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '6', 'Error'],
  answer: 0,
  explain: 'Why.',
  hints: ['…']
}
```

## Diagram

Every mission has one `diagram`: the lesson's core idea drawn as an interactive diagram (tap any part to read
its `detail`; flows and cycles also have a **Play** walkthrough). Pick the type that fits the idea:

```js
// flow — a left-to-right process (3–7 steps). `arrows` (optional) labels the links between steps (length steps-1).
{ type: 'flow', title: 'From prompt to answer', caption: 'Press Play to walk through it, or tap a step.',
  steps: [ { label: 'Prompt', sub: 'your words', detail: '1–2 sentences explaining this step.', tone: 'input' }, … ],
  arrows: ['split into tokens', …] }

// cycle — a loop (3–6 steps); the last step links back to the first. `arrows` length = steps.
{ type: 'cycle', title, caption, steps: [ … ], arrows: [ … ] }

// layers — a stack, top = closest to the user (3–6 layers)
{ type: 'layers', title, caption, layers: [ { label, sub, detail, tone }, … ] }

// compare — 2–3 columns side by side (3–5 short points each), optional one-line verdict
{ type: 'compare', title, caption, columns: [ { title: 'Training', tone: 'process', points: ['…', '…'] }, … ], verdict: '…' }

// tree — a hierarchy, max depth 3 and max 12 nodes
{ type: 'tree', title, caption, root: { label, detail, children: [ { label, detail, tone, children: [ … ] } ] } }

// nested — rings inside rings, outermost first (3–5), e.g. AI ⊃ ML ⊃ deep learning ⊃ GenAI
{ type: 'nested', title, caption, rings: [ { label, sub, detail }, … ] }
```

`tone` (optional) colour-codes a part: `input`, `process`, `model`, `data`, `output`, `risk`, `human`.
Labels ≤ 4 words, `sub` ≤ 5 words, `detail` 1–2 sentences. The diagram must teach something the text alone
does not make obvious (a sequence, a structure, a contrast) — not just repeat the section headings.

## Lab

Every mission has one `lab`: a guided, hands-on exercise played inside the lesson. Code really runs:
JavaScript in a sandboxed worker, Python with Pyodide (CPython 3.12 compiled to WebAssembly) in a worker.

```js
lab: {
  title: 'Build a token budget checker',
  lang: 'javascript' | 'python',
  goal: 'One sentence: what you will build or discover.',
  minutes: 8,
  code: 'starter code — must run without errors and print something useful',
  steps: [                          // 3–5 steps, unlocked one at a time
    { do: 'Press **Run**. The output shows …', hint: 'A nudge, never the full answer.', check: { type: 'run' } },
    { do: 'Change `maxOutput` to `2000` and run again. What does the verdict say now?', hint: '…',
      check: { type: 'output', includes: 'too big' } },             // string or array of strings, all must appear (case-sensitive)
    { do: 'Finish `fitsInWindow` so the checks pass.', hint: '…',
      check: { type: 'tests', tests: [ { call: 'fitsInWindow(400, 100, 600)', expect: true } ] } },
    { do: 'Predict before you run: …', hint: '…',
      check: { type: 'choice', options: ['…', '…', '…'], answer: 1, explain: '…' } },
  ],
  solution: 'final code that satisfies EVERY run / output / tests check of every step',
  takeaway: 'One sentence the learner should remember.',
}
```

Rules (enforced by `npm run check`):
- `output` checks look at what the latest run printed. Design steps so they build on each other and the final
  `solution` satisfies all of them at once (e.g. step 2 adds a line, step 3 adds another — not "change it back").
- `tests`: `call` is an expression in the lab's language evaluated after the code; `expect` is a JSON value
  (Python dicts → objects, lists/tuples → arrays, True → true). Numbers compare with tolerance 1e-6.
- The starter must run cleanly. The starter should NOT already pass the `tests` steps (there must be work to do).
- Deterministic output only: no randomness without a fixed seed, no dates/times, no network, no files, no `input()`.
- Python: standard library only (no numpy/pandas — they are a large download), Python 3.12 syntax.
- Keep labs small: starter ≤ 40 lines, about 5–10 minutes, comments in the code guide the learner.
