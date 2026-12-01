// Learner model: what a teacher would notice from saved activity. Pure functions, derived on demand.
// Used by the mentor (simulated and live), the report's "Focus areas" card, and nothing is stored.
import { LEVELS, getLevel, getMission, getQuestion, allChallenges, SKILLS } from './data/curriculum.js';
import * as P from './progression.js';

/** Tries the first correct answer took. Older saves lack `triesToCorrect`, so estimate it. */
export function triesOf(rec) {
  if (!rec || !rec.attempts) return null;
  if (rec.triesToCorrect) return rec.triesToCorrect;
  if (rec.firstCorrect) return 1;
  return rec.correct > 0 ? Math.max(2, rec.attempts - rec.correct + 1) : null;
}

/** 1 = right first time … 0 = never right. Four or more tries counts as barely known. */
export function triesScore(rec) {
  const t = triesOf(rec);
  if (!rec?.attempts) return null;
  let sc = !t ? 0 : t === 1 ? 1 : t === 2 ? 0.6 : t === 3 ? 0.35 : 0.15;
  // Mentor quiz reviews: each right answer pulls the score up, a wrong one pulls it down.
  for (const r of rec.reviews || []) sc = r.ok ? Math.min(1, sc + 0.35) : Math.max(0, sc - 0.15);
  return sc;
}
export const reviewedOk = (rec) => Boolean(rec?.reviews?.length && rec.reviews.at(-1).ok);

const ordinal = (n) => `${n}${n === 1 ? 'st' : n === 2 ? 'nd' : n === 3 ? 'rd' : 'th'}`;
export const triesLabel = (t) => (t == null ? 'not solved yet' : t === 1 ? 'right first time' : `right on the ${ordinal(t)} try`);
const short = (text, n = 70) => { const x = String(text || '').replace(/\s+/g, ' ').trim(); return x.length > n ? `${x.slice(0, n - 1)}…` : x; };

/** Every practice/drill question the learner answered, with how hard it was for them. */
export function practiceItems(s) {
  const out = [];
  for (const [qid, rec] of Object.entries(s.practice || {})) {
    const q = getQuestion(qid);
    if (!q || !rec.attempts) continue;
    out.push({ q, rec, missionId: q.missionId || q.topic, tries: triesOf(rec), score: triesScore(rec), solved: rec.correct > 0, wrong: rec.attempts - rec.correct, fixed: reviewedOk(rec) });
  }
  return out;
}

/** Test questions across ALL attempts: how often each was missed, and whether the miss was fixed. */
export function testItems(s) {
  const map = new Map();
  for (const lid of Object.keys(s.tests || {})) {
    const attempts = P.testAttempts(s, lid);
    attempts.forEach((a, n) => {
      for (const ans of a.answers || []) {
        const q = getQuestion(ans.qid);
        if (!q) continue;
        const it = map.get(q.id) || { q, missionId: q.topic, seen: 0, missed: 0, lastCorrect: null, attempts: [] };
        it.seen++; if (!ans.correct) it.missed++;
        it.lastCorrect = ans.correct; it.attempts.push({ n: n + 1, correct: ans.correct, response: ans.response });
        map.set(q.id, it);
      }
    });
  }
  return [...map.values()];
}

/** Per-lesson mastery (0–100) from practice tries, test answers, lab misses and challenges, with evidence lines. */
export function lessonInsights(s) {
  const by = {};
  const get = (mid) => (by[mid] = by[mid] || { mission: getMission(mid), parts: {}, evidence: [], points: 0 });
  const add = (mid, part, score, weight = 1) => { const L = get(mid); const p = L.parts[part] || (L.parts[part] = { sum: 0, w: 0 }); p.sum += score * weight; p.w += weight; L.points++; };

  for (const it of practiceItems(s)) {
    if (!getMission(it.missionId)) continue;
    add(it.missionId, 'practice', it.score, it.q.source === 'drill' ? 0.7 : 1);
    if (it.fixed && it.tries >= 2) get(it.missionId).evidence.push({ w: 0, text: `Fixed in a mentor review: “${short(it.q.q)}” ✓`, qid: it.q.id });
    else if (!it.solved && it.wrong >= 1) get(it.missionId).evidence.push({ w: 3, text: `Still not solved: “${short(it.q.q)}” (${it.wrong} wrong ${it.wrong === 1 ? 'try' : 'tries'})`, qid: it.q.id });
    else if (it.tries >= 3) get(it.missionId).evidence.push({ w: it.tries, text: `Needed ${it.tries} tries on “${short(it.q.q)}”`, qid: it.q.id });
    else if (it.tries === 2) get(it.missionId).evidence.push({ w: 1, text: `Second try on “${short(it.q.q)}”`, qid: it.q.id });
  }
  for (const it of testItems(s)) {
    if (!getMission(it.missionId)) continue;
    // Latest result matters most; repeated misses across attempts are a strong signal.
    add(it.missionId, 'test', it.lastCorrect ? (it.missed ? 0.6 : 1) : 0, 2);
    if (it.missed >= 2) get(it.missionId).evidence.push({ w: 5, text: `Missed the same test question ${it.missed}×: “${short(it.q.q)}”`, qid: it.q.id });
    else if (it.missed && !it.lastCorrect) get(it.missionId).evidence.push({ w: 4, text: `Missed on your latest test: “${short(it.q.q)}”`, qid: it.q.id });
    else if (it.missed) get(it.missionId).evidence.push({ w: 1, text: `Missed once in a test, then fixed: “${short(it.q.q)}”`, qid: it.q.id });
  }
  for (const [mid, lab] of Object.entries(s.labs || {})) {
    const m = getMission(mid);
    if (!m?.lab) continue;
    const misses = Object.entries(lab.misses || {}).filter(([, n]) => n > 0);
    const total = misses.reduce((t, [, n]) => t + n, 0);
    if (!total && !lab.solutionShown && !lab.doneAt) continue;
    add(mid, 'lab', Math.max(0.1, 1 - total * 0.12 - (lab.solutionShown ? 0.3 : 0)), 1);
    const worst = misses.sort((a, b) => b[1] - a[1])[0];
    if (worst && worst[1] >= 3) get(mid).evidence.push({ w: 2, text: `Lab step ${Number(worst[0]) + 1} took ${worst[1] + 1} runs to pass` });
    if (lab.solutionShown) get(mid).evidence.push({ w: 2, text: 'Opened the lab’s reference solution' });
  }
  for (const c of allChallenges()) {
    const rec = s.challenges?.[c.id];
    if (!rec?.attempts || !getMission(c.missionId)) continue;
    add(c.missionId, 'challenge', rec.passedAt ? Math.max(0.2, 1 - (rec.failedRuns || 0) * 0.1 - (rec.hintsUsed || 0) * 0.1 - (rec.revealed ? 0.4 : 0)) : 0.1, 1);
    if ((rec.failedRuns || 0) >= 3 || rec.revealed) get(c.missionId).evidence.push({ w: 2, text: `Challenge “${c.title}”: ${rec.failedRuns || 0} failed runs${rec.revealed ? ', solution revealed' : ''}` });
  }

  const W = { practice: 0.35, test: 0.45, lab: 0.12, challenge: 0.08 };
  return Object.values(by).filter((L) => L.mission).map((L) => {
    let sum = 0, w = 0;
    for (const [k, p] of Object.entries(L.parts)) { sum += (p.sum / p.w) * W[k]; w += W[k]; }
    const mastery = Math.round((sum / w) * 100);
    const level = getLevel(L.mission.levelId);
    return { mission: L.mission, level, mastery, points: L.points, parts: Object.fromEntries(Object.entries(L.parts).map(([k, p]) => [k, Math.round((p.sum / p.w) * 100)])), evidence: L.evidence.sort((a, b) => b.w - a.w).map((e) => e.text) };
  });
}

/** Accuracy by question format (multiple choice / short answer / put in order). */
function formatStats(s) {
  const f = {};
  for (const it of practiceItems(s)) { const k = it.q.type; f[k] = f[k] || { n: 0, sum: 0 }; f[k].n++; f[k].sum += it.score; }
  for (const it of testItems(s)) { const k = it.q.type; f[k] = f[k] || { n: 0, sum: 0 }; f[k].n++; f[k].sum += it.lastCorrect ? 1 : 0; }
  const label = { mc: 'multiple choice', short: 'short answer (own words)', order: 'put-in-order' };
  return Object.entries(f).filter(([, v]) => v.n >= 3).map(([k, v]) => ({ type: k, label: label[k] || k, n: v.n, pct: Math.round((v.sum / v.n) * 100) }));
}

/** The whole picture: weakest lessons/levels/skills, retry history and the hardest questions. */
export function learnerProfile(s) {
  const lessons = lessonInsights(s);
  const weak = lessons.filter((x) => x.mastery < 75).sort((a, b) => a.mastery - b.mastery || b.points - a.points);
  const strong = lessons.filter((x) => x.mastery >= 88 && x.points >= 2).sort((a, b) => b.mastery - a.mastery);

  const levels = LEVELS.map((l) => {
    const ls = lessons.filter((x) => x.level.id === l.id);
    const attempts = P.testAttempts(s, l.id);
    const failsBeforePass = attempts.findIndex((a) => a.passed);
    if (!ls.length && !attempts.length) return null;
    const mastery = ls.length ? Math.round(ls.reduce((t, x) => t + x.mastery, 0) / ls.length) : null;
    return { level: l, mastery, lessonsSeen: ls.length, testAttempts: attempts.length, retriesToPass: failsBeforePass > 0 ? failsBeforePass : failsBeforePass === -1 && attempts.length ? attempts.length : 0, passed: P.testPassed(s, l.id), best: P.bestScore(s, l.id), weakLessons: ls.filter((x) => x.mastery < 75).length };
  }).filter(Boolean);
  const weakestLevel = levels.filter((x) => x.mastery != null).sort((a, b) => (a.mastery - b.mastery) || (b.retriesToPass - a.retriesToPass))[0] || null;

  const practice = practiceItems(s);
  const hardest = practice.filter((x) => (!x.solved || x.tries >= 3) && !x.fixed).sort((a, b) => (b.solved ? b.tries : 9) - (a.solved ? a.tries : 9)).slice(0, 6);
  const repeatTestMisses = testItems(s).filter((x) => x.missed >= 2 || (x.missed && !x.lastCorrect)).sort((a, b) => b.missed - a.missed);
  const firstTry = practice.length ? Math.round((practice.filter((x) => x.tries === 1).length / practice.length) * 100) : null;

  // Recent trend: first-try rate of questions first answered in the last 7 days vs before (needs timestamps).
  const cut = Date.now() - 7 * 86400000;
  const recent = practice.filter((x) => x.rec.firstAt && Date.parse(x.rec.firstAt) >= cut);
  const older = practice.filter((x) => !x.rec.firstAt || Date.parse(x.rec.firstAt) < cut);
  const rate = (arr) => (arr.length ? Math.round((arr.filter((x) => x.tries === 1).length / arr.length) * 100) : null);
  const trend = recent.length >= 4 && older.length >= 4 ? { recent: rate(recent), before: rate(older) } : null;

  const skills = P.skillStats(s).filter((x) => x.attempts >= 3).map((x) => ({ id: x.id, label: x.label, accuracy: x.accuracy })).sort((a, b) => a.accuracy - b.accuracy);
  return { lessons, weak, strong, levels, weakestLevel, hardest, repeatTestMisses, firstTry, answered: practice.length, trend, skills, formats: formatStats(s).sort((a, b) => a.pct - b.pct) };
}

/** Compact version for the live AI backend's system prompt. */
export function profileForAI(s) {
  const p = learnerProfile(s);
  return {
    firstTryRatePct: p.firstTry, practiceAnswered: p.answered,
    weakLessons: p.weak.slice(0, 6).map((x) => ({ id: x.mission.id, title: x.mission.title, level: x.level.num, masteryPct: x.mastery, evidence: x.evidence.slice(0, 3) })),
    strongLessons: p.strong.slice(0, 4).map((x) => `${x.mission.title} (${x.mastery}%)`),
    levels: p.levels.map((x) => ({ level: x.level.num, title: x.level.title, masteryPct: x.mastery, testAttempts: x.testAttempts, failedAttemptsBeforePass: x.retriesToPass, passed: x.passed })),
    hardestQuestions: p.hardest.map((x) => ({ q: short(x.q.q, 120), lesson: getMission(x.missionId)?.title, tries: x.tries, solved: x.solved })),
    repeatedTestMisses: p.repeatTestMisses.slice(0, 5).map((x) => ({ q: short(x.q.q, 120), lesson: getMission(x.missionId)?.title, missed: x.missed, fixedLatest: x.lastCorrect })),
    questionFormats: p.formats.map((f) => `${f.label}: ${f.pct}%`),
    trend: p.trend,
    skillAccuracy: p.skills.map((x) => `${x.label} ${x.accuracy}%`),
  };
}

export { SKILLS };
