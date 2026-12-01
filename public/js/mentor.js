// Mentor chatbot. Uses a real AI backend if /api/mentor is configured (see server.js);
// otherwise a rule-based SIMULATED mentor answers from the curriculum, the learner model
// (insights.js) and what is on screen (focus.js). Both paths get the same context.
import { CONFIG } from './data/config.js';
import { LEVELS, getLevel, getMission, getChallenge, getQuestion, allMissions, SKILLS } from './data/curriculum.js';
import * as P from './progression.js';
import { learnerProfile, profileForAI, triesOf, triesLabel } from './insights.js';
import { recordReview } from './store.js';

// ---------- learner context (also sent to a real backend) ----------
export function progressContext(s) {
  const c = P.courseCompletion(s);
  const r = P.rankInfo(P.totalXP(s));
  const lvl = P.currentLevel(s);
  const next = P.nextAction(s);
  const { strengths, gaps } = P.strengthsAndGaps(s);
  return {
    learner: s.profile.name,
    passThreshold: P.threshold(s),
    xp: P.totalXP(s), rank: r.rank.name, nextRank: r.next?.name || null, xpToNextRank: r.toNext,
    completionPct: c.pct, lessonsDone: c.lessons, lessonsTotal: c.totalLessons, levelsCleared: c.levelsCleared,
    currentLevel: { num: lvl.num, title: lvl.title, region: lvl.region, status: P.levelStatus(s, lvl) },
    nextStep: next.label,
    levels: LEVELS.map((l) => ({ num: l.num, title: l.title, status: P.levelStatus(s, l), lessonsDone: P.missionsDone(s, l), lessons: l.missions.length, bestTest: P.bestScore(s, l.id) < 0 ? null : P.bestScore(s, l.id), attempts: P.testAttempts(s, l.id).length })),
    tests: P.allTestAttempts(s).map((a) => ({ level: a.levelNum, date: a.date.slice(0, 10), score: a.score, passed: a.passed, missed: a.missedTopics.map((m) => getMission(m)?.title) })),
    strengths: strengths.map((x) => `${x.label} (${x.accuracy}%)`),
    needsWork: gaps.map((x) => `${x.label} (${x.accuracy}%)`),
    weakTopics: P.weakTopics(s).map((w) => w.mission.title),
    streakDays: P.streak(s).count,
    insights: profileForAI(s),
  };
}

/** Page context for the live backend: the lesson, stage and exact item on screen. */
function pageContext(s, ctx = {}) {
  const out = { route: ctx.route || null };
  const m = ctx.missionId ? getMission(ctx.missionId) : null;
  if (m) out.lesson = { id: m.id, title: m.title, goal: m.goal, keyIdea: m.keyIdea || null, analogy: m.analogy || null, terms: (m.terms || []).map((t) => `${t.term}: ${t.def}`), sections: m.sections.map((x) => x.h) };
  const f = ctx.focus || {};
  if (f.stage) out.stage = { see: 'Big picture', cards: 'Flashcards', learn: 'Story', lab: 'Lab', quiz: 'Quiz' }[f.stage] || f.stage;
  if (f.question) {
    const q = getQuestion(f.question.id);
    const rec = s.practice[q.id];
    const testLive = f.question.mode !== 'practice' && !f.question.answered;
    out.questionOnScreen = {
      text: q.q, type: q.type, options: q.options, items: q.type === 'order' ? '(put in order)' : undefined, mode: f.question.mode,
      learnerTries: rec?.attempts || 0, solved: Boolean(rec?.correct) || f.question.correctNow, triesToCorrect: triesOf(rec),
      wrongPicks: (rec?.wrongPicks || []).map((p) => (q.type === 'mc' ? q.options[Number(p)] : p)),
      ...(testLive ? { DO_NOT_REVEAL: 'This is a live graded test question. Do not reveal or hint at which option is correct.' } : { correctAnswer: q.type === 'mc' ? q.options[q.answer] : q.type === 'order' ? q.items.join(' > ') : q.sample, explanation: q.explain }),
    };
  }
  if (f.diagram) out.diagram = f.diagram;
  if (f.flashcard) out.flashcard = f.flashcard;
  if (f.story) out.storyPart = { heading: f.story.h, text: String(f.story.body || '').slice(0, 900) };
  if (f.lab && m?.lab) { const step = Math.min(s.labs?.[m.id]?.step || 0, m.lab.steps.length - 1); out.lab = { title: m.lab.title, currentStep: step + 1, task: m.lab.steps[step].do, failedChecksOnStep: s.labs?.[m.id]?.misses?.[step] || 0 }; }
  if (ctx.challengeId) { const c = getChallenge(ctx.challengeId); out.challenge = { title: c.title, prompt: c.prompt }; }
  return out;
}

// ---------- backend detection ----------
let backend = null; // null = unknown, false = simulated, { provider } = live
export async function detectBackend() {
  if (backend !== null) return backend;
  try {
    const res = await fetch(`${CONFIG.mentorEndpoint}/status`, { headers: { Accept: 'application/json' } });
    const data = res.ok ? await res.json() : null;
    backend = data?.configured ? { provider: data.provider || 'AI provider' } : false;
  } catch { backend = false; }
  return backend;
}

export async function askMentor(s, text, history, context = {}) {
  const b = await detectBackend();
  if (b) {
    try {
      const res = await fetch(CONFIG.mentorEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, history: history.slice(-12).map((m) => ({ role: m.role, text: m.text })), progress: progressContext(s), page: pageContext(s, context) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return { text: data.reply, simulated: false };
    } catch (e) {
      return { text: `${simulate(s, text, context)}\n\n*(The live AI backend did not respond — ${e.message}. This reply is simulated.)*`, simulated: true };
    }
  }
  await new Promise((r) => setTimeout(r, 350 + Math.random() * 400)); // natural typing delay
  return { text: simulate(s, text, context), simulated: true };
}

// ---------- language helpers ----------
const link = (href, label) => `[${label}](${href})`;
const lessonLink = (m) => link(`#/lesson/${m.id}`, m.title);
const plain = (x) => String(x || '').replace(/\*\*/g, '');
const clip = (x, n = 420) => { const t = String(x || '').trim(); if (t.length <= n) return t; const cut = t.slice(0, n); return `${cut.slice(0, Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('\n'), n * 0.6) + 1).trim()}…`; };
const LETTERS = ['a', 'b', 'c', 'd', 'e'];

// Common typos and Hinglish words → the words the intents look for.
const FIXES = [
  [/\bwe+ke?r\b/g, 'weaker'], [/\bwe+kest\b/g, 'weakest'], [/\bwe+k?ness?\b/g, 'weakness'], [/\bkam[zj]or\b/g, 'weak'],
  [/\bwat\b|\bwht\b|\bwhta\b/g, 'what'], [/\bwhats\b|\bwhat's\b/g, 'what is'], [/\bu\b/g, 'you'], [/\bur\b/g, 'your'], [/\bim\b|\bi'm\b/g, 'i am'],
  [/\bplz\b|\bpls\b/g, 'please'], [/\bexpl[ae]ne?\b|\bexplian\b|\bexplin\b/g, 'explain'], [/\bmee+n\b|\bmatlab\b|\bmtlb\b/g, 'mean'],
  [/\bsamajh\w*|\bsamjh\w*/g, 'understand'], [/\bnahi\b|\bnhi\b/g, 'not'], [/\bdont\b/g, "don't"], [/\bdidnt\b/g, "didn't"], [/\bcant\b/g, "can't"],
  [/\bmcqs?\b|\bques\b|\bqstn\b/g, 'question'], [/\bans\b/g, 'answer'], [/\bteh\b/g, 'the'], [/\bstrugg?l\w*/g, 'struggle'], [/\bimprov\w*/g, 'improve'],
];
function normalize(raw) {
  let t = ` ${String(raw).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'?\s-]/g, ' ')} `;
  for (const [re, rep] of FIXES) t = t.replace(re, rep);
  return t.replace(/\s+/g, ' ').trim();
}
function lev(a, b) {
  if (Math.abs(a.length - b.length) > 2) return 9;
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const tmp = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = tmp; }
  }
  return d[b.length];
}
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const RX = new Map();
/** Phrase match at a word start (so "xp" never matches "explain"), or a single long word within one typo. */
function kw(t, ...keys) {
  const words = t.split(' ');
  return keys.some((k) => {
    let re = RX.get(k);
    if (!re) RX.set(k, (re = new RegExp(k.startsWith(' ') ? esc(k) : `\\b${esc(k)}`)));
    return re.test(t) || (!k.includes(' ') && k.length >= 5 && words.some((w) => w.length >= 4 && lev(w, k) <= (k.length >= 8 ? 2 : 1)));
  });
}
/** A course term written out in full (e.g. "context window"), so "what is RAG and how does it work" is about RAG, not the screen. */
function explicitTerm(t) {
  TERMS = TERMS || termIndex();
  return TERMS.find((e) => !e.isTitle && e.key.length >= 3 && new RegExp(`\\b${esc(e.key.replace(/\s*\(.*\)$/, ''))}\\b`).test(t)) || null;
}
const word = (t, ...ws) => ws.some((w) => new RegExp(`\\b${w}\\b`).test(t));

// ---------- conversation memory (this tab only) ----------
const convo = { mid: null, offer: null, offerLabel: null, hint: {}, quiz: null, depth: {} };
const offer = (label, fn) => { convo.offer = fn; convo.offerLabel = label; return `\n\nSay **yes** and I’ll ${label}.`; };

// ---------- concept index ----------
function termIndex() {
  const idx = [];
  for (const m of allMissions()) {
    for (const t of m.terms || []) idx.push({ key: t.term.toLowerCase(), term: t.term, def: t.def, mission: m });
    idx.push({ key: m.title.toLowerCase(), term: m.title, def: m.goal, mission: m, isTitle: true });
  }
  return idx;
}
let TERMS;
function findConcept(t) {
  TERMS = TERMS || termIndex();
  const words = t.replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w));
  let best = null, bestScore = 0;
  for (const e of TERMS) {
    let score = 0;
    if (t.includes(e.key)) score += 10 + e.key.length / 4;
    const kws = e.key.split(/[\s/()-]+/).filter((w) => w.length > 2);
    score += kws.filter((w) => words.some((x) => x === w || (x.length > 3 && (x.startsWith(w) || w.startsWith(x))))).length * 2;
    if (e.isTitle) score -= 1;
    if (score > bestScore) { bestScore = score; best = e; }
  }
  return bestScore >= 4 ? best : null;
}

// Tiny search engine over the course text, for questions no rule covers.
const STOP = new Set('the a an and or of to in on for is are was were be it this that what how why when which who with as by at from can do does did i you me my your we our about into than then there their them they so if not no yes please tell explain mean meaning give show help am also just more some any'.split(' '));
let PASSAGES, DF;
function buildPassages() {
  PASSAGES = [];
  for (const m of allMissions()) {
    for (const sec of m.sections) for (const para of sec.body.split('\n\n')) PASSAGES.push({ m, where: sec.h, text: para });
    for (const t of m.terms || []) PASSAGES.push({ m, where: 'Key term', text: `**${t.term}**: ${t.def}` });
    for (const q of [...(m.check || []), ...(m.drill || [])]) if (q.explain) PASSAGES.push({ m, where: 'Quiz explanation', text: q.explain });
  }
  DF = new Map();
  for (const p of PASSAGES) { p.toks = new Set(toks(p.text)); for (const w of p.toks) DF.set(w, (DF.get(w) || 0) + 1); }
}
const toks = (x) => plain(x).toLowerCase().replace(/[^a-z0-9\s-]/g, ' ').split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)).map((w) => w.replace(/(ies|es|s)$/, ''));
function searchCourse(t, preferMid) {
  if (!PASSAGES) buildPassages();
  const q = [...new Set(toks(t))];
  if (!q.length) return null;
  let best = null, bestScore = 0;
  for (const p of PASSAGES) {
    let sc = 0;
    for (const w of q) if (p.toks.has(w)) sc += Math.log(PASSAGES.length / DF.get(w));
    if (p.m.id === preferMid) sc *= 1.25;
    if (sc > bestScore) { bestScore = sc; best = p; }
  }
  return bestScore >= 5.5 ? best : null;
}

// ---------- the simulated mentor ----------
export function simulate(s, raw, ctx = {}) {
  const t = normalize(raw);
  const f = ctx.focus || {};
  const lesson = ctx.missionId ? getMission(ctx.missionId) : null;
  if (lesson) convo.mid = lesson.id;
  let profile;
  const prof = () => (profile = profile || learnerProfile(s));

  // 1. Answer to the mentor's own quiz question (A/B/C…).
  if (convo.quiz && /^(option |answer |it is |i think |maybe )?\(?[a-e]\)?[.)]?( is (the )?(answer|correct))?$/.test(t)) return gradeQuiz(s, t);

  // 2. "yes" to something the mentor offered.
  if (convo.offer && /^(yes|yeah|yep|yup|ok|okay|sure|go|go ahead|do it|please|y|haan|ha|han|ji|ok do it|yes please)\b/.test(t)) {
    const fn = convo.offer; convo.offer = null; return fn();
  }
  convo.offer = null;

  // 3. Hints for a coding challenge / lab step (never the full answer).
  if (ctx.challengeId && kw(t, 'hint', 'stuck', 'help me with this', 'challenge', 'not working', 'error')) return challengeHint(s, ctx.challengeId);
  if (lesson?.lab && (kw(t, 'hint', 'stuck') && (f.lab || f.stage === 'lab' || kw(t, 'lab', 'step')) || /step \d+ of the lab/.test(t))) return labHint(s, lesson, t);

  // 4. Quiz me.
  if (kw(t, 'quiz me', 'test me', 'question me', 'ask me', 'another question', 'practice question', 'quiz')) return quizMe(s, t, lesson, prof);

  // 5. "What does this mean?" / "why is my answer wrong?" → whatever is on screen.
  const deictic = /\b(this|it|that|these|here|above|my answer|this question|the question|wrong|right answer|correct answer)\b/.test(t) && kw(t, 'mean', 'explain', 'understand', 'what is', 'why', 'how', 'confus', 'wrong', 'answer', 'clear', 'help', 'simpl', 'question', 'lesson', 'about');
  const bare = /^(explain|what|why|how|meaning|help|huh|\?+|i am confused|confused|i don't understand|i didn't understand|not clear|don't get it|i don't get it)\??$/.test(t);
  const aboutScreen = /\b(this|that) (question|part|diagram|box|card|step|slide|answer)\b|\bmy answer\b/.test(t);
  if ((deictic && (aboutScreen || !explicitTerm(t))) || bare || kw(t, "don't understand", "didn't understand", 'not understand', "don't get", 'confus', 'not clear', 'why wrong', 'why is it wrong', 'why was i wrong')) {
    const r = explainFocus(s, f, lesson, t, ctx, prof);
    if (r) return r;
  }

  // 6. Weak spots / where to focus.
  if (kw(t, 'weak', 'weaker', 'weakest', 'weakness', 'struggle', 'bad at', 'worst', 'improve', 'need work', 'gaps', 'focus on', 'work on', 'work most', 'poor', 'lacking', 'where am i')) return weaknessReport(s, t, prof());

  // 7. Retries / mistakes history.
  if (kw(t, 'retry', 'retried', 'retrying', 'attempt', 'tries', 'mistake', 'repeat', 'again and again', 'many times', 'wrong answers', 'got wrong')) return mistakesReport(s, prof());

  // 8. Latest test.
  if (kw(t, 'test result', 'last test', 'my test', 'explain my test', 'failed', 'fail', 'missed', 'incorrect', 'score')) return testReport(s);

  // 9. Strengths.
  if (kw(t, 'good at', 'strength', 'strong', 'doing well', 'best at')) return strengthsReport(s, prof());

  // 10. Plan / next step.
  if (kw(t, 'next', 'what should i', 'study plan', 'plan', 'recommend', 'today', 'where do i start', 'continue', 'roadmap', 'schedule')) return planReply(s, t, prof());

  // 11. Progress summary.
  if (kw(t, 'progress', 'summary', 'summarize', 'how am i doing', 'status', 'xp', 'rank', 'level am i', 'overview')) return progressReply(s, prof());

  if (kw(t, 'chart', 'graph', 'report')) return chartsReply(s);
  if (kw(t, 'unlock', 'locked', 'next level', 'pass mark', 'threshold')) return unlockReply(s);
  if (kw(t, 'motivat', 'tired', 'give up', 'frustrat', 'difficult', 'can i do', 'overwhelm', 'bored', 'demotivat')) return encourage(s, prof());
  if (/^(hello|hi|hey|hii+|yo|namaste|good (morning|evening|afternoon))\b/.test(t)) return greetingFor(s, ctx);

  // 12. Lesson coaching on the current (or last discussed) lesson.
  const lm = lesson || (convo.mid && getMission(convo.mid));
  if (lm) { const r = lessonReply(s, lm, t); if (r) return r; }

  // 13. "X vs Y".
  if (kw(t, ' vs', 'versus', 'difference', 'differ', 'compare', 'compared')) { const r = compareConcepts(t); if (r) return r; }

  // 14. A course concept by name.
  const hit = findConcept(t);
  if (hit) return conceptReply(s, hit, prof());

  // 15. Search the course text.
  const p = searchCourse(t, lm?.id);
  if (p) {
    convo.mid = p.m.id;
    return `Here’s what the course says about that — from ${lessonLink(p.m)} › *${p.where}*:\n\n${clip(p.text, 600)}${offer(`explain “${p.m.title}” in simpler words`, () => simpleLesson(s, p.m))}`;
  }

  return fallback(s, ctx, lm, prof());
}

// ---------- explaining what is on screen ----------
function explainFocus(s, f, lesson, t, ctx, prof) {
  if (ctx.challengeId) return challengeHint(s, ctx.challengeId);
  const wantsLesson = /\b(lesson|topic|chapter|mission)\b/.test(t) && !/\bquestion\b/.test(t);
  if (lesson && wantsLesson) return simpleLesson(s, lesson);
  const pick = () => {
    if (/\b(diagram|picture|chart|graph|part)\b/.test(t) && f.diagram) return 'diagram';
    if (/\b(card|term|word)\b/.test(t) && f.flashcard) return 'flashcard';
    if (/\b(question|answer|option|wrong|correct|right)\b/.test(t) && f.question) return 'question';
    if (/\b(step|lab|code|run)\b/.test(t) && f.lab) return 'lab';
    if (f.lastKind && f[f.lastKind === 'story' ? 'story' : f.lastKind]) return f.lastKind;
    return { quiz: 'question', see: 'diagram', cards: 'flashcard', learn: 'story', lab: 'lab' }[f.stage] || (f.question ? 'question' : null);
  };
  const kind = pick();
  if (kind === 'question' && f.question) return explainQuestion(s, f.question, t);
  if (kind === 'diagram' && f.diagram && lesson) return explainDiagram(s, lesson, f.diagram);
  if (kind === 'flashcard' && f.flashcard && lesson) return explainTerm(s, lesson, f.flashcard);
  if (kind === 'story' && f.story && lesson) return explainSection(s, lesson, f.story);
  if (kind === 'lab' && lesson?.lab) return labHint(s, lesson, t);
  if (f.question) return explainQuestion(s, f.question, t);
  if (lesson) return simpleLesson(s, lesson);
  if (/^#\/test\//.test(ctx.route || '') || /^#\/report/.test(ctx.route || '')) return testReport(s);
  return null;
}

function relevantTerms(m, text) {
  const low = plain(text).toLowerCase();
  const hits = (m?.terms || []).filter((x) => low.includes(x.term.toLowerCase().replace(/\s*\(.*\)$/, '')));
  return (hits.length ? hits : (m?.terms || []).slice(0, 1)).slice(0, 3);
}

function explainQuestion(s, fq, t) {
  const q = getQuestion(fq.id);
  if (!q) return null;
  const m = getMission(q.missionId || q.topic);
  const rec = s.practice[q.id];
  const tries = triesOf(rec);
  const solved = Boolean(rec?.correct) || fq.correctNow;
  const topic = m ? ` It checks **${m.title}**.` : '';
  const terms = relevantTerms(m, `${q.q} ${(q.options || []).join(' ')} ${(q.items || []).join(' ')}`).map((x) => `- **${x.term}** — ${x.def}`).join('\n');
  const pickText = (p) => (q.type === 'mc' ? q.options[Number(p)] : p);
  const answerText = q.type === 'mc' ? `**${q.options[q.answer]}**` : q.type === 'order' ? q.items.map((x, i) => `${i + 1}. ${x}`).join('\n') : `a sentence that covers the key ideas, e.g. *${q.sample}*`;
  if (m) convo.mid = m.id;

  // Graded test or boss question that is still open: teach the idea, never the answer.
  if (fq.mode !== 'practice' && !fq.answered) {
    return `This is a **graded ${fq.mode === 'boss' ? 'boss' : 'test'} question**, so I won’t point at the answer — the score should show what *you* know.${topic}\n\nHere’s the idea it rests on:\n\n${m?.keyIdea ? `${plain(m.keyIdea)}\n\n` : ''}${terms}\n\nHow to attack it: read every option, cross out the ones that contradict the idea above, then pick the one that matches it *exactly*. After you answer, ask me again and I’ll explain it fully.`;
  }

  // Answered (or practice solved): full teaching explanation.
  if (solved || fq.mode !== 'practice') {
    const wrongBefore = [...new Set((rec?.wrongPicks || []).map(pickText))];
    const right = fq.mode !== 'practice' ? fq.correctNow : true;
    let msg = `**${q.q}**\n\n${q.type === 'mc' ? 'Correct answer: ' : q.type === 'order' ? 'Correct order:\n' : 'A strong answer: '}${answerText}\n\n**Why:** ${q.explain}`;
    if (q.type === 'mc' && wrongBefore.length) msg += `\n\n**Your earlier ${wrongBefore.length > 1 ? 'picks' : 'pick'}:** ${wrongBefore.map((x) => `“${x}”`).join(', ')}. Compare ${wrongBefore.length > 1 ? 'them' : 'it'} with the reason above — what makes ${wrongBefore.length > 1 ? 'each one' : 'it'} not fit? Spotting the trap is how this sticks.`;
    if (fq.mode === 'practice' && tries) msg += `\n\nYou got this ${triesLabel(tries)}.${tries >= 3 ? ` That’s a sign the idea isn’t solid yet, so I’ve counted it against **${m?.title || 'this topic'}** in your weak spots — I’ll keep bringing it back until it’s easy.` : tries === 2 ? ' Close — one more look at the reason above and it’s yours.' : ' Nice.'}`;
    else if (fq.mode !== 'practice') msg += `\n\n${right ? 'You got it right.' : 'You missed this one, so it’s now in your review list.'}`;
    if (terms) msg += `\n\n**Words to know:**\n${terms}`;
    if (m) msg += offer(`give you a similar question on “${m.title}” to check it stuck`, () => quizOn(s, m, { exclude: q.id }));
    return msg;
  }

  // Practice, not solved yet: a hint ladder. Each "explain" gives a bigger hint.
  const lvl = convo.hint[q.id] = (convo.hint[q.id] ?? -1) + 1;
  const tried = q.type === 'mc' ? [...new Set((rec?.wrongPicks || []).map(pickText))] : [];
  const head = `**Hint ${Math.min(lvl + 1, 3)} of 3** for: *${q.q}*${topic}\n\n`;
  if (lvl === 0) {
    return `${head}${m?.keyIdea ? `**The core idea:** ${plain(m.keyIdea)}\n\n` : ''}${terms ? `${terms}\n\n` : ''}${tried.length ? `You’ve already ruled out ${tried.map((x) => `“${x}”`).join(', ')} — good, ${tried.length > 1 ? 'those are' : 'that one is'} gone.\n\n` : ''}Ask yourself: *which option says exactly this, with no extra claim?* Still stuck? Ask me again for a bigger hint.`;
  }
  if (lvl === 1) {
    let extra = '';
    if (q.type === 'mc') {
      const wrong = q.options.map((o, i) => ({ o, i })).filter((x) => x.i !== q.answer && !tried.includes(x.o));
      extra = wrong.length ? `Cross out **“${wrong[0].o}”** too — it doesn’t match the core idea.${wrong.length > 1 ? ` That leaves ${q.options.length - tried.length - 1} options.` : ' Only one option is left!'}` : 'You’ve ruled out every wrong option — the one left is the answer.';
    } else if (q.type === 'order') extra = `The **first** item is “${q.items[0]}” and the **last** is “${q.items.at(-1)}”. Fit the rest between them.`;
    else extra = `A full answer names these ideas: ${q.keywords.slice(0, q.min).map((g) => `**${g[0]}**`).join(', ')}. Write one clear sentence that uses them.`;
    return `${head}${extra}\n\nAsk again if you want the full reasoning.`;
  }
  return `${head}Here’s the full reasoning — read it, then answer in the quiz yourself (that’s what makes it stick):\n\n${q.explain}\n\nI’ll still note that this one needed help, so it shows up in your review plan.`;
}

function explainDiagram(s, m, d) {
  const part = d.part;
  if (part?.detail) {
    return `🧩 **${part.label}**${part.sub ? ` — *${part.sub}*` : ''}\n\n${part.detail}\n\nWhere it fits: this is one part of **${d.title}** in ${lessonLink(m)}. ${d.caption ? plain(d.caption) : ''}\n\n${m.analogy ? `**Picture it:** ${m.analogy}` : m.keyIdea ? `**Big idea:** ${plain(m.keyIdea)}` : ''}${offer(`quiz you on “${m.title}”`, () => quizOn(s, m))}`;
  }
  return `🧩 **${d.title}**\n\n${d.caption ? `${plain(d.caption)}\n\n` : ''}**What it shows:** ${plain(m.keyIdea || m.goal)}\n\n${m.analogy ? `**Picture it:** ${m.analogy}\n\n` : ''}Tap any box in the diagram, then ask me “what does this mean?” and I’ll explain that exact part.`;
}

function explainTerm(s, m, term) {
  const sentence = m.sections.map((x) => x.body).join(' ').split(/(?<=[.!?])\s+/).find((x) => x.toLowerCase().includes(String(term.term).toLowerCase().replace(/\s*\(.*\)$/, '')) && !x.startsWith('-'));
  return `📇 **${term.term}** — ${term.def || ''}\n\n${sentence ? `**In the lesson:** ${plain(sentence)}\n\n` : ''}${m.analogy ? `**Everyday picture:** ${m.analogy}\n\n` : ''}**Memory trick:** say the definition out loud in your own words, then flip the card. If you can’t, mark it “still learning” — the deck brings it back.${offer(`quiz you on “${m.title}”`, () => quizOn(s, m))}`;
}

function explainSection(s, m, sec) {
  const paras = String(sec.body || '').split('\n\n');
  const depth = convo.depth[`${m.id}:${sec.h}`] = (convo.depth[`${m.id}:${sec.h}`] || 0) + 1;
  const terms = relevantTerms(m, sec.body).map((x) => `- **${x.term}** — ${x.def}`).join('\n');
  if (depth === 1) {
    return `💡 **“${sec.h}” in plain words**\n\n${clip(plain(paras[0]), 380)}\n\n${terms ? `**The words that matter here:**\n${terms}\n\n` : ''}${m.analogy ? `**Analogy:** ${m.analogy}` : ''}${offer('go one level deeper on this part', () => explainSection(s, m, sec))}`;
  }
  return `🔍 **“${sec.h}” — the rest of it**\n\n${clip(paras.slice(1).join('\n\n') || paras[0], 700)}\n\n**Check yourself:** can you explain “${sec.h}” to a friend in two sentences? If not, ask me about the exact word that blocks you.`;
}

function simpleLesson(s, m) {
  convo.mid = m.id;
  const L = learnerProfile(s).lessons.find((x) => x.mission.id === m.id);
  return `💡 **${m.title} — the simple version**\n\n${plain(m.keyIdea || m.goal)}\n\n${m.analogy ? `**Picture it like this:** ${m.analogy}\n\n` : ''}**3 words to know:**\n${(m.terms || []).slice(0, 3).map((x) => `- **${x.term}** — ${x.def}`).join('\n')}${L && L.mastery < 75 ? `\n\n**Heads-up from your history:** this lesson is at **${L.mastery}%** for you${L.evidence[0] ? ` (${L.evidence[0].toLowerCase()})` : ''}. Take it slowly.` : ''}${offer(`quiz you on “${m.title}”`, () => quizOn(s, m))}`;
}

// ---------- hints ----------
function challengeHint(s, cid) {
  const c = getChallenge(cid);
  const rec = s.challenges[c.id] || {};
  const used = rec.hintsUsed || 0;
  const hint = c.hints[Math.min(used, c.hints.length - 1)];
  return `Here’s a nudge for **${c.title}** (I won’t give the full solution):\n\n- ${hint}\n- Re-read the task and list the inputs and the exact value each function must return.\n- Run your code and compare *got* vs *expected* for the first failing test — the difference usually tells you what to change.${rec.failedRuns >= 3 ? `\n\nYou’ve had ${rec.failedRuns} failed runs here. Step back: write the logic in plain words as comments first, then turn each line into code.` : ''}\n\nBackground: ${lessonLink(getMission(c.missionId))}.`;
}

function labHint(s, m, t) {
  const lab = m.lab;
  const saved = s.labs?.[m.id] || {};
  const stepNo = Number((t.match(/step (\d+)/) || [])[1]) || Math.min((saved.step || 0) + 1, lab.steps.length);
  const st = lab.steps[stepNo - 1];
  if (!st) return null;
  const misses = saved.misses?.[stepNo - 1] || 0;
  const how = { run: 'Just press **Run** and read every line it prints.', output: `Your output must contain ${[].concat(st.check.includes).map((x) => `“${x}”`).join(', ')} — print exactly that text (spelling and capitals matter).`, tests: 'After **Run**, compare *expected* and *got* for the first failing check: the difference tells you what to change.', choice: 'Work it out on paper first — or run the code and read the numbers — then pick an option.' }[st.check.type];
  return `🧪 **Lab “${lab.title}” — step ${stepNo} of ${lab.steps.length}**\n\n**Your task:** ${plain(st.do)}\n\n- ${st.hint}\n- ${how}${misses >= 2 ? `\n- You’ve had ${misses} checks fail on this step. Read the error line number, change one thing at a time, and run after each change. The reference solution is under the lab if you need to compare.` : ''}\n\n**Why this lab matters:** ${lab.takeaway}`;
}

// ---------- quizzes ----------
function quizPool(m) { return [...(m.check || []), ...(m.drill || [])].filter((q) => q.type === 'mc'); }
function quizOn(s, m, { exclude } = {}) {
  convo.mid = m.id;
  const pool = quizPool(m).filter((q) => q.id !== exclude);
  if (!pool.length) return `I don’t have a multiple-choice question for **${m.title}** yet — try its Quiz stage: ${lessonLink(m)}.`;
  // Prefer questions this learner found hard, then ones they haven't seen.
  const rank = (q) => { const r = s.practice[q.id]; if (!r) return 1; const tr = triesOf(r); return tr == null ? 3 : tr >= 2 ? 2 + tr / 10 : 0; };
  pool.sort((a, b) => rank(b) - rank(a) || Math.random() - 0.5);
  const q = pool[0];
  convo.quiz = { qid: q.id, missionId: m.id, hard: rank(q) >= 2 };
  return `🎯 **Quick quiz — ${m.title}**${convo.quiz.hard ? ' *(one you found tricky before)*' : ''}\n\n${q.q}\n\n${q.options.map((o, i) => `- **${LETTERS[i].toUpperCase()}.** ${o}`).join('\n')}\n\nReply with just the letter (A–${LETTERS[q.options.length - 1].toUpperCase()}).`;
}
function quizMe(s, t, lesson, prof) {
  const rest = t.replace(/\b(quiz|test|question|ask|me|on|about|this|the|lesson|topic|please|another|practice|a|an)\b/g, ' ').trim();
  const named = rest.length > 2 ? findConcept(rest) : null;
  if (named) return quizOn(s, named.mission);
  if (lesson) return quizOn(s, lesson);
  const weak = prof().weak[0];
  if (weak) return `Let’s work on your weakest lesson, **${weak.mission.title}** (${weak.mastery}%).\n\n${quizOn(s, weak.mission)}`;
  const next = P.nextAction(s);
  const m = next.mission || (convo.mid && getMission(convo.mid)) || P.currentLevel(s).missions[0];
  return quizOn(s, m);
}
function gradeQuiz(s, t) {
  const { qid, missionId, hard } = convo.quiz;
  convo.quiz = null;
  const q = getQuestion(qid);
  const m = getMission(missionId);
  const pick = LETTERS.indexOf(t.replace(/^(option |answer |it is |i think |maybe )/, '').replace(/[^a-e]/g, '').slice(0, 1));
  const ok = pick === q.answer;
  try { recordReview(qid, ok); } catch { /* not in the app (e.g. a test script) */ }
  const head = ok ? `✅ **Correct!**${hard ? ' That’s one you struggled with before — now it’s yours. 💪 I’ve raised your mastery for this lesson.' : ''}` : `❌ **Not quite** — the answer is **${LETTERS[q.answer].toUpperCase()}. ${q.options[q.answer]}**.${pick >= 0 && q.options[pick] ? ` You picked “${q.options[pick]}”.` : ''}`;
  return `${head}\n\n${q.explain}${ok ? offer(`ask you another on “${m.title}”`, () => quizOn(s, m, { exclude: qid })) : `\n\nRe-read the reason, then ${link(`#/lesson/${m.id}/learn`, `review the story for “${m.title}”`)}.${offer('try a different question on the same idea', () => quizOn(s, m, { exclude: qid }))}`}`;
}

// ---------- reports built from the learner model ----------
function weaknessReport(s, t, p) {
  if (!p.answered && !P.allTestAttempts(s).length) {
    return `I don’t have enough answers to judge yet — I learn your weak spots from **how many tries each quiz question takes**, your test answers, and your lab runs.\n\nDo the Quiz stage of ${link(P.nextAction(s).href, P.nextAction(s).label)} and ask me again: I’ll be able to point at exact topics.`;
  }
  if (!p.weak.length) {
    return `Honestly? No real weak spot right now. You got **${p.firstTry ?? '—'}%** of ${p.answered} practice questions right on the first try${p.strong.length ? `, and you’re strongest in ${p.strong.slice(0, 3).map((x) => `**${x.mission.title}**`).join(', ')}` : ''}.\n\nTo keep it that way: ${link(P.nextAction(s).href, P.nextAction(s).label)}.`;
  }
  const askedLevel = /\b(session|section|level|region|chapter|part|module|unit)\b/.test(t);
  const lv = p.levels.filter((x) => x.mastery != null).sort((a, b) => a.mastery - b.mastery);
  const lines = [];
  if (p.weakestLevel) {
    const L = p.weakestLevel;
    lines.push(`**Weakest level: Level ${L.level.num} — ${L.level.title}** (average mastery **${L.mastery}%**${L.weakLessons ? `, ${L.weakLessons} shaky lesson${L.weakLessons > 1 ? 's' : ''}` : ''}${L.testAttempts > 1 || (L.testAttempts && !L.passed) ? `, ${L.testAttempts} test attempt${L.testAttempts > 1 ? 's' : ''}${L.passed ? ' before passing' : ', not passed yet'}` : ''}).`);
  }
  if (askedLevel && lv.length > 1) lines.push(`All levels, weakest first:\n${lv.map((x) => `- Level ${x.level.num} ${x.level.title}: **${x.mastery}%**${x.testAttempts ? ` · test attempts ${x.testAttempts}${x.passed ? ' (passed)' : ''}` : ''}`).join('\n')}`);
  lines.push(`**Lessons to fix, in order:**\n${p.weak.slice(0, 3).map((x, i) => `${i + 1}. ${lessonLink(x.mission)} — **${x.mastery}%** (Level ${x.level.num})\n${x.evidence.slice(0, 2).map((e) => `   - ${e}`).join('\n')}`).join('\n')}`);
  const gaps = p.skills.filter((x) => x.accuracy < 75);
  if (gaps.length) lines.push(`**Skills below 75%:** ${gaps.map((x) => `${x.label} (${x.accuracy}%)`).join(', ')}.`);
  const fmt = p.formats.find((x) => x.pct < 65);
  if (fmt) lines.push(`**Pattern:** you do worse on **${fmt.label}** questions (${fmt.pct}%). ${fmt.type === 'short' ? 'Practise writing one full sentence that names the key terms.' : fmt.type === 'order' ? 'Say the process out loud as a story — first, then, finally.' : 'Before picking, cross out options that add an extra claim.'}`);
  if (p.trend) lines.push(`**Trend:** first-try accuracy this week **${p.trend.recent}%** vs **${p.trend.before}%** before — ${p.trend.recent >= p.trend.before ? 'improving 📈' : 'dipping, so slow down and review 📉'}.`);
  const w = p.weak[0].mission;
  lines.push(`**My plan for you (≈20 min):**\n1. Open ${link(`#/lesson/${w.id}/learn`, `“${w.title}” → Story`)} and read only the parts linked to your mistakes.\n2. Flip its flashcards until every card is “known”.\n3. Let me quiz you on the questions you found hard — right first time means it’s fixed.`);
  return `Here’s where you’re weaker, based on **${p.answered} practice answers${P.allTestAttempts(s).length ? `, ${P.allTestAttempts(s).length} test attempt${P.allTestAttempts(s).length > 1 ? 's' : ''}` : ''}** and your lab runs. A question that takes 3+ tries counts as *not known yet*, even if you got it in the end.\n\n${lines.join('\n\n')}${offer(`quiz you on “${w.title}” now`, () => quizOn(s, w))}`;
}

function mistakesReport(s, p) {
  const out = [];
  if (p.hardest.length) out.push(`**Quiz questions that took the most tries:**\n${p.hardest.slice(0, 5).map((x) => `- “${clip(x.q.q, 90)}” — ${x.solved ? `${x.tries} tries` : `not solved yet (${x.rec.attempts} tries)`} · ${lessonLink(getMission(x.missionId))}`).join('\n')}`);
  const retried = p.levels.filter((x) => x.testAttempts > 1 || (x.testAttempts && !x.passed));
  if (retried.length) out.push(`**Level tests you retried:**\n${retried.map((x) => `- Level ${x.level.num} ${x.level.title}: ${x.testAttempts} attempt${x.testAttempts > 1 ? 's' : ''}, best ${x.best}%${x.passed ? ' — passed ✅' : ' — not passed yet'}`).join('\n')}`);
  if (p.repeatTestMisses.length) out.push(`**Test questions you keep missing:**\n${p.repeatTestMisses.slice(0, 4).map((x) => `- “${clip(x.q.q, 90)}” — missed ${x.missed}×${x.lastCorrect ? ' (fixed on your latest try)' : ''} · ${lessonLink(getMission(x.missionId))}`).join('\n')}`);
  const labs = Object.entries(s.labs || {}).map(([mid, l]) => ({ m: getMission(mid), n: Object.values(l.misses || {}).reduce((a, b) => a + b, 0), sol: l.solutionShown })).filter((x) => x.m && (x.n >= 3 || x.sol)).sort((a, b) => b.n - a.n);
  if (labs.length) out.push(`**Labs that fought back:**\n${labs.slice(0, 3).map((x) => `- ${lessonLink(x.m)}: ${x.n} failed checks${x.sol ? ', opened the solution' : ''}`).join('\n')}`);
  if (!out.length) return `No retry pattern yet — ${p.answered ? `you answered ${p.firstTry}% of ${p.answered} practice questions right first time.` : 'answer some quiz questions and I’ll track how many tries each one takes.'}`;
  const top = p.hardest[0] ? getMission(p.hardest[0].missionId) : p.weak[0]?.mission;
  return `Here’s where you had to retry:\n\n${out.join('\n\n')}\n\nRetrying is fine — it’s how you learn. But anything that took **3+ tries** isn’t solid yet, so it’s in your weak spots until you get it right first time in a review.${top ? offer(`quiz you on “${top.title}”`, () => quizOn(s, top)) : ''}`;
}

function testReport(s) {
  const last = P.allTestAttempts(s).at(-1);
  const pc = progressContext(s);
  if (!last) return `You haven’t taken an end-of-level test yet. Finish the lessons in **${pc.currentLevel.title}**, then the test unlocks. Practice questions inside lessons don’t affect unlocking, so they’re a safe place to make mistakes.`;
  const level = getLevel(last.levelId);
  const wrong = last.answers.filter((a) => !a.correct).map((a) => ({ a, q: getQuestion(a.qid) })).filter((x) => x.q);
  const attempts = P.testAttempts(s, last.levelId).length;
  if (!wrong.length) return `Your latest test — **${level.test.title}** — was a perfect ${last.score}%. Nothing to fix there.`;
  const lines = wrong.slice(0, 4).map(({ a, q }) => `- **${q.q}**\n  You answered: ${q.type === 'mc' ? `“${q.options[Number(a.response)] ?? '—'}”` : `“${clip(String(a.response || '—'), 80)}”`}. Right answer: ${q.type === 'mc' ? `“${q.options[q.answer]}”` : `*${q.sample || '—'}*`}\n  ${q.explain}\n  Review: ${link(`#/lesson/${q.topic}`, getMission(q.topic)?.title || q.topic)}`);
  return `Your latest attempt at **${level.test.title}** (attempt ${attempts}, ${new Date(last.date).toLocaleDateString()}): **${last.score}%** — ${last.passed ? 'a pass ✅' : `below the ${last.threshold}% pass mark`}.\n\nWhat went wrong and why:\n\n${lines.join('\n')}${wrong.length > 4 ? `\n\n…and ${wrong.length - 4} more.` : ''}\n\n${last.passed ? 'You passed, but these topics are now in your weak spots.' : 'Review those lessons, let me quiz you on them, then retry — only passing unlocks the next level.'}`;
}

function strengthsReport(s, p) {
  if (!p.strong.length) return `I need a few more answers before calling anything a strength. I count a lesson as strong when you get its questions right on the first try.`;
  return `You’re strong in:\n\n${p.strong.slice(0, 5).map((x) => `- ${lessonLink(x.mission)} — **${x.mastery}%**`).join('\n')}\n\n${p.firstTry != null ? `Overall you answer **${p.firstTry}%** of practice questions right first time. ` : ''}Those topics feed directly into the later levels.`;
}

function planReply(s, t, p) {
  const next = P.nextAction(s);
  const review = p.weak.slice(0, 2);
  if (kw(t, 'plan', 'week', 'schedule', 'roadmap')) {
    const lvl = P.currentLevel(s);
    const remaining = lvl.missions.filter((m) => !P.isMissionComplete(s, m.id));
    const items = [
      ...review.map((x) => `🔁 Review ${lessonLink(x.mission)} (${x.mastery}% — ${x.evidence[0]?.toLowerCase() || 'shaky'}) — 10 min`),
      ...remaining.map((m) => `📘 ${lessonLink(m)} — about ${m.minutes} min`),
      `📝 ${lvl.test.title} — the required test (pass mark ${P.threshold(s)}%)`,
      ...(lvl.boss ? [`🐉 Boss: ${lvl.boss.title}`] : []),
    ];
    return `Your plan for **Level ${lvl.num}: ${lvl.title}** — weak spots first, because new lessons build on them:\n\n${items.map((x, i) => `${i + 1}. ${x}`).join('\n')}\n\nTwo or three short sessions beat one long one.`;
  }
  return `Your best next step: **${link(next.href, next.label)}**${next.level ? ` in Level ${next.level.num} (${next.level.region})` : ''}.${review[0] ? `\n\nBefore that, 10 minutes on ${lessonLink(review[0].mission)} would pay off — it’s your weakest lesson (${review[0].mastery}%).` : ''}`;
}

function progressReply(s, p) {
  const pc = progressContext(s);
  const lastTest = pc.tests.at(-1);
  const next = P.nextAction(s);
  return `Here’s your progress summary:\n\n- **${pc.completionPct}%** of the course complete (${pc.lessonsDone}/${pc.lessonsTotal} lessons, ${pc.levelsCleared} level${pc.levelsCleared === 1 ? '' : 's'} cleared)\n- Current region: **Level ${pc.currentLevel.num}, ${pc.currentLevel.region}** — ${P.STATUS_LABEL[pc.currentLevel.status].toLowerCase()}\n- **${pc.xp} XP**, rank **${pc.rank}**${pc.nextRank ? ` (${pc.xpToNextRank} XP to ${pc.nextRank})` : ''}\n- Streak: ${pc.streakDays} day${pc.streakDays === 1 ? '' : 's'}${p.firstTry != null ? `\n- Right on the first try: **${p.firstTry}%** of ${p.answered} practice questions` : ''}${lastTest ? `\n- Latest test: Level ${lastTest.level}, ${lastTest.score}% (${lastTest.passed ? 'passed' : 'not passed yet'})` : ''}${p.weak[0] ? `\n- Weakest lesson: ${lessonLink(p.weak[0].mission)} (${p.weak[0].mastery}%)` : ''}${p.strong[0] ? `\n- Strongest: ${lessonLink(p.strong[0].mission)} (${p.strong[0].mastery}%)` : ''}\n\nNext: ${link(next.href, next.label)}. Full details are in your ${link('#/report', 'progress report')}.`;
}

function chartsReply(s) {
  const n = P.allTestAttempts(s).length;
  return `Your ${link('#/report', 'progress report')} is built from your saved activity:\n\n- **Focus areas** — lessons where you needed many tries, missed test questions or struggled in a lab.\n- **Course completion** — lessons count 60%, level tests 30%, boss challenges 10%.\n- **Progress by level** — lessons + test + boss for each level.\n- **Test scores over time** — each dot is one attempt; the dashed line is your ${P.threshold(s)}% pass mark.\n- **Accuracy by skill** — practice plus your latest test answers (tests count double). Below 75% means “review”.\n- **XP per day** — the last 14 days.\n\n${n ? `You have ${n} test attempt${n > 1 ? 's' : ''} on record.` : 'Take your first test and the score chart will start filling in.'}`;
}

function unlockReply(s) {
  const lvl = P.currentLevel(s);
  const reqs = P.requirements(s, lvl).map((r) => `- ${r.status === 'done' ? 'Done' : r.status === 'failed' ? 'Not passed yet' : 'To do'}: ${r.label} — ${r.detail}`).join('\n');
  return `To unlock the next region you must clear **Level ${lvl.num}: ${lvl.title}**:\n\n${reqs}\n\nClicking through lessons isn’t enough — the required test (${P.threshold(s)}%+) controls unlocking.`;
}

function encourage(s, p) {
  const pc = progressContext(s);
  const next = P.nextAction(s);
  return `That’s completely normal — GenAI stacks a lot of new ideas on top of each other. You’ve already finished **${pc.lessonsDone} lessons** and earned **${pc.xp} XP**${p.strong[0] ? `, and you’ve nailed **${p.strong[0].mission.title}**` : ''}, so the method is working.\n\nTry this: pick one small thing (about ${next.mission?.minutes || 12} minutes), do it, and stop. Missing days never resets your XP or progress here.\n\nWhen you’re ready: ${link(next.href, next.label)}.`;
}

function conceptReply(s, hit, p) {
  const m = hit.mission;
  convo.mid = m.id;
  const lvl = getLevel(m.levelId);
  const status = P.missionStatus(s, m.id);
  const L = p.lessons.find((x) => x.mission.id === m.id);
  const extra = (m.terms || []).filter((x) => x.term !== hit.term).slice(0, 2).map((x) => `- **${x.term}**: ${x.def}`).join('\n');
  return `**${hit.term}** — ${hit.def}${m.analogy && hit.isTitle ? `\n\n**Picture it:** ${m.analogy}` : ''}\n\nThis is covered in ${lessonLink(m)} (Level ${lvl.num}, ${lvl.region})${status === 'locked' ? ', which unlocks later in your journey' : status === 'completed' ? ', which you’ve completed' : ''}.${L && L.mastery < 75 ? ` Your mastery there is **${L.mastery}%**, so this is worth a careful re-read.` : ''}${extra ? `\n\nRelated ideas:\n${extra}` : ''}${offer(`quiz you on “${m.title}”`, () => quizOn(s, m))}`;
}

// ---------- comparisons ----------
const ALIASES = [
  [/\bgen ?ai\b|\bgenerative\b(?! ai)/g, 'generative ai'],
  [/\bagentic\b(?! ai)|\bagents?\b(?! ai)/g, 'agentic ai'],
  [/\bml\b/g, 'machine learning'],
  [/\bdl\b/g, 'deep learning'],
  [/\bllms?\b/g, 'llm'],
  [/\bpredictive\b(?! ai)|\btraditional ai\b/g, 'predictive ai'],
];
const KIND_NOTES = {
  'artificial intelligence': 'the big umbrella', 'machine learning': 'learns patterns to predict or sort', 'deep learning': 'many-layered neural networks',
  'generative ai': 'creates new content, then stops', 'agentic ai': 'plans and acts with tools until the goal is done', 'predictive ai': 'outputs a score, label or ranking',
};
function compareConcepts(raw) {
  TERMS = TERMS || termIndex();
  let t = ` ${raw} `;
  for (const [re, rep] of ALIASES) t = t.replace(re, rep);
  t = t.replace(/\bai\b(?![a-z])/g, (m, i) => (/(generative|agentic|predictive) $/.test(t.slice(0, i)) ? m : 'artificial intelligence'));
  const found = [];
  for (const e of TERMS) {
    if (e.isTitle) continue;
    const key = e.key.replace(/\s*\(.*\)$/, '');
    const at = t.indexOf(key);
    if (at >= 0 && !found.some((f) => f.key === key || f.key.includes(key) || key.includes(f.key))) found.push({ ...e, key, at });
  }
  if (found.length < 2) return null;
  const [a, b] = found.sort((x, y) => x.at - y.at).slice(0, 2);
  const row = (e) => `- **${e.term}**${KIND_NOTES[e.key] ? ` — *${KIND_NOTES[e.key]}*` : ''}\n  ${e.def}\n  Lesson: ${lessonLink(e.mission)}`;
  const tip = a.mission.analogy && a.mission.id === b.mission.id ? `\n\n**Picture it:** ${a.mission.analogy}` : '';
  return `⚖️ **${a.term} vs ${b.term}**\n\n${row(a)}\n${row(b)}${tip}\n\n**Quick test:** ask *"does it just produce an answer, or does it go and do things?"* — that question separates most AI types.`;
}

// ---------- lesson coach ----------
function lessonReply(s, m, t) {
  if (kw(t, 'analogy', 'compare it to', 'like what', 'metaphor', 'real life')) {
    return m.analogy
      ? `🪆 **Analogy for “${m.title}”**\n\n${m.analogy}\n\nThen check yourself: ${plain(m.keyIdea || m.goal)}${offer(`quiz you on “${m.title}”`, () => quizOn(s, m))}`
      : `Here’s a way to picture **${m.title}**: think of the key terms as parts of one machine —\n\n${(m.terms || []).slice(0, 3).map((x) => `- **${x.term}** — ${x.def}`).join('\n')}\n\nEach part does one job; the lesson shows how they fit together.`;
  }
  if (kw(t, 'example', 'real world', 'real-world', 'in practice', 'use case')) {
    const ex = m.example;
    return ex
      ? `🌍 **Real-world example: ${ex.title}**\n\n${ex.note || ''}\n\nOpen **“${ex.title}”** in the Story stage of ${lessonLink(m)} to see it step by step.`
      : `🌍 **Where you meet this:** ${plain(m.sections[0]?.body.split('\n')[0])}\n\nThe interactive visual at the top of the lesson lets you try it yourself.`;
  }
  if (kw(t, 'simpl', 'eli5', 'explain the lesson', 'easy words', 'plain', 'what does this lesson', 'summary of this', 'summarise this', 'summarize this')) {
    const part = m.sections.find((x) => t.includes(x.h.toLowerCase()));
    if (part) return explainSection(s, m, part);
    return simpleLesson(s, m);
  }
  const part = m.sections.find((x) => t.includes(x.h.toLowerCase()));
  if (part) return explainSection(s, m, part);
  return null;
}

// ---------- greeting, fallback and suggestion chips ----------
const STAGE_NAME = { see: 'Big picture', cards: 'Flashcards', learn: 'Story', lab: 'Lab', quiz: 'Quiz' };

/** One line describing what the mentor can see right now (shown in the panel header). */
export function contextLine(s, ctx = {}) {
  const f = ctx.focus || {};
  const m = ctx.missionId ? getMission(ctx.missionId) : null;
  if (ctx.challengeId) return `Challenge: ${getChallenge(ctx.challengeId)?.title}`;
  if (f.question && (f.question.mode !== 'practice' || f.stage === 'quiz' || !m)) return `${f.question.mode === 'test' ? 'Test' : f.question.mode === 'boss' ? 'Boss' : m ? `${m.title} · Quiz` : 'Practice'} · ${f.question.number || 'question'}`;
  if (m) return `${m.title}${f.stage ? ` · ${STAGE_NAME[f.stage]}` : ''}${f.diagram?.part ? ` · “${f.diagram.part.label}”` : f.flashcard ? ` · card “${f.flashcard.term}”` : f.story ? ` · “${f.story.h}”` : ''}`;
  const route = (ctx.route || '').split('/')[1] || 'dashboard';
  return { dashboard: 'Dashboard', map: 'Course map', report: 'Progress report', playground: 'Playground', level: 'Level overview', test: 'Level test', boss: 'Boss battle', settings: 'Settings' }[route] || 'Dashboard';
}

export function greetingFor(s, ctx = {}) {
  const f = ctx.focus || {};
  const m = ctx.missionId ? getMission(ctx.missionId) : null;
  const p = learnerProfile(s);
  const name = s.profile.name;
  if (f.question && f.question.mode === 'practice') {
    const rec = s.practice[f.question.id];
    const tries = triesOf(rec);
    if (rec && !rec.correct && rec.attempts >= 1) return `Hi ${name}! I see **${f.question.number || 'this question'}** hasn’t clicked yet (${rec.attempts} ${rec.attempts === 1 ? 'try' : 'tries'}). Ask me **“explain this”** and I’ll give you a hint — not the answer, a step at a time.`;
    if (tries >= 3) return `Hi ${name}! **${f.question.number || 'That question'}** took you ${tries} tries, so I’ve marked it for review. Want me to explain *why* the answer is right? Just say **“explain this”**.`;
  }
  if (m) {
    const L = p.lessons.find((x) => x.mission.id === m.id);
    return `Hi ${name}! You’re on **${m.title}**${f.stage ? ` (${STAGE_NAME[f.stage]})` : ''}.${L && L.mastery < 75 ? ` This lesson has been tricky for you (**${L.mastery}%** — ${L.evidence[0]?.toLowerCase() || 'a few misses'}).` : ''}\n\nTap anything on the page — a diagram box, a flashcard, a question — then ask me **“what does this mean?”** and I’ll explain exactly that.`;
  }
  const w = p.weak[0];
  return `Hi ${name}! I’m your mentor. I watch how you learn — how many tries each question takes, your test answers, your lab runs — so I can tell you exactly what to work on.${w ? `\n\nRight now your weakest lesson is ${lessonLink(w.mission)} (**${w.mastery}%**). Ask **“where am I weak?”** for the full picture.` : '\n\nAsk me anything about the course, or “what should I study next?”.'}`;
}

function fallback(s, ctx, lm, p) {
  const where = contextLine(s, ctx);
  const ideas = [];
  if (ctx.focus?.question) ideas.push('“explain this question”');
  else if (lm) ideas.push(`“explain ${lm.title} simply”`, '“give me an analogy”');
  ideas.push('“where am I weak?”', '“quiz me”');
  if (lm?.terms?.[0]) ideas.push(`“what is ${lm.terms[0].term.toLowerCase()}?”`);
  return `I didn’t quite catch that. I can see you’re on **${where}**${p.weak[0] ? `, and your weakest lesson is **${p.weak[0].mission.title}**` : ''}.\n\nTry asking: ${ideas.slice(0, 4).join(', ')} — or name any term from the course and I’ll explain it.`;
}

export function suggestionsFor(s, ctx = {}) {
  const f = ctx.focus || {};
  const out = [];
  if (ctx.challengeId) out.push('Give me a hint for this challenge');
  if (f.question) {
    const rec = s?.practice?.[f.question.id];
    if (f.question.mode !== 'practice' && !f.question.answered) out.push('What idea does this question test?');
    else if (rec && !rec.correct) out.push('Explain this question (hint)');
    else if (rec || f.question.answered) out.push('Why is this the right answer?');
  }
  if (f.diagram?.part) out.push('What does this part of the diagram mean?');
  if (f.flashcard) out.push(`What does “${f.flashcard.term}” mean?`);
  if (f.lab && ctx.missionId) out.push('Hint for my lab step');
  if (ctx.missionId) out.push('Explain this lesson simply', 'Quiz me on this lesson', 'Give me an analogy');
  out.push('Where am I weakest?', 'Where did I retry the most?', 'What should I study next?');
  if (!ctx.missionId) out.push('Explain my last test', 'Make me a study plan', 'Summarize my progress');
  return [...new Set(out)].slice(0, 7);
}
