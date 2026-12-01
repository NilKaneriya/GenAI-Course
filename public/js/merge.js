// Merges two copies of learner progress (e.g. phone and desktop) without losing anything.
// Progress only ever grows (lessons completed, attempts made, XP earned), so the merge keeps the
// union of both copies and de-duplicates events that happened before the copies diverged.
//
// `epoch` marks a deliberate "Start fresh": a copy whose epoch is newer replaces the older lineage
// outright instead of being merged with it (otherwise old progress would come back from another device).

const minDate = (a, b) => (!a ? b : !b ? a : a < b ? a : b);
const maxDate = (a, b) => (!a ? b : !b ? a : a > b ? a : b);
const isBlank = (s) => !Object.values(s.missions || {}).some((m) => m.completedAt) && !(s.xpLog || []).length && !Object.keys(s.tests || {}).length;

function byKey(objA = {}, objB = {}, mergeOne) {
  const out = {};
  for (const k of new Set([...Object.keys(objA), ...Object.keys(objB)])) {
    out[k] = k in objA && k in objB ? mergeOne(objA[k], objB[k]) : structuredClone(objA[k] ?? objB[k]);
  }
  return out;
}

function unionBy(listA = [], listB = [], keyFn) {
  const seen = new Map();
  for (const x of [...listA, ...listB]) { const k = keyFn(x); if (!seen.has(k)) seen.set(k, structuredClone(x)); }
  return [...seen.values()].sort((a, b) => String(a.date).localeCompare(String(b.date)));
}

// XP awards that may only happen once per item; if both devices earned one independently, keep the first.
const ONCE = /^(Lesson: |Challenge: |Passed |Defeated |Capstone plan: |Comeback: )/;
function mergeXp(a = [], b = []) {
  const all = unionBy(a, b, (e) => `${e.date}|${e.reason}|${e.xp}`);
  const out = [], seen = new Set();
  let dropBonusUntil = '';
  for (const e of all) {
    const day = String(e.date).slice(0, 10);
    const onceKey = ONCE.test(e.reason) ? e.reason : e.kind === 'quest' ? `${day}|${e.reason}` : e.kind === 'game' ? e.reason : null;
    if (onceKey) {
      if (seen.has(onceKey)) { dropBonusUntil = new Date(new Date(e.date).getTime() + 3000).toISOString(); continue; }
      seen.add(onceKey);
    } else if (e.reason === 'Practice perfect on first try' && e.date <= dropBonusUntil) continue; // bonus of a duplicate lesson
    out.push(e);
  }
  return out;
}

export function mergeStates(local, remote) {
  if (!remote) return local;
  if (!local) return remote;
  // Sample/demo data never mixes with a real account.
  if (local.isSample && !remote.isSample) return structuredClone(remote);
  if (remote.isSample && !local.isSample) return structuredClone(local);
  // A deliberate restart on one device wins over the older lineage.
  const ea = local.epoch || '', eb = remote.epoch || '';
  if (ea !== eb) return structuredClone(ea > eb ? local : remote);
  if (isBlank(local)) return structuredClone(remote);
  if (isBlank(remote)) return structuredClone(local);

  const newer = (local.savedAt || '') >= (remote.savedAt || '') ? local : remote;
  const m = structuredClone(newer); // profile, settings, lastMission from the most recently edited copy

  m.createdAt = minDate(local.createdAt, remote.createdAt);
  m.savedAt = maxDate(local.savedAt, remote.savedAt);
  m.isSample = false;

  m.missions = byKey(local.missions, remote.missions, (x, y) => ({
    ...x, ...y,
    visits: Math.max(x.visits || 0, y.visits || 0),
    lastVisited: maxDate(x.lastVisited, y.lastVisited),
    completedAt: minDate(x.completedAt, y.completedAt),
    firstTryPerfect: Boolean(x.firstTryPerfect || y.firstTryPerfect),
  }));

  m.practice = byKey(local.practice, remote.practice, (x, y) => {
    const base = (x.attempts || 0) >= (y.attempts || 0) ? x : y;
    const tries = [x.triesToCorrect, y.triesToCorrect].filter(Boolean);
    const reviews = [...(x.reviews || []), ...(y.reviews || [])].filter((r, i, a) => a.findIndex((o) => o.at === r.at) === i).sort((a, b) => (a.at < b.at ? -1 : 1)).slice(-6);
    return { ...base, correct: Math.max(x.correct || 0, y.correct || 0), last: Boolean(x.last || y.last), ...(tries.length ? { triesToCorrect: Math.min(...tries) } : {}), ...(reviews.length ? { reviews } : {}) };
  });

  m.tests = byKey(local.tests, remote.tests, (x, y) => unionBy(x, y, (a) => a.id || a.date));

  m.bosses = byKey(local.bosses, remote.bosses, (x, y) => {
    const newerProject = (x.projectAt || '') >= (y.projectAt || '') ? x : y;
    return {
      ...x, ...y,
      attempts: unionBy(x.attempts, y.attempts, (a) => a.date),
      wonAt: minDate(x.wonAt, y.wonAt),
      project: newerProject.project ?? x.project ?? y.project,
      projectAt: maxDate(x.projectAt, y.projectAt),
      draft: newerProject.draft ?? x.draft ?? y.draft,
    };
  });

  m.challenges = byKey(local.challenges, remote.challenges, (x, y) => {
    const base = (x.attempts || 0) >= (y.attempts || 0) ? x : y;
    return {
      ...base,
      attempts: Math.max(x.attempts || 0, y.attempts || 0),
      hintsUsed: Math.max(x.hintsUsed || 0, y.hintsUsed || 0),
      failedRuns: Math.max(x.failedRuns || 0, y.failedRuns || 0),
      passedAt: minDate(x.passedAt, y.passedAt),
      revealed: Boolean(x.revealed || y.revealed),
    };
  });

  m.xpLog = mergeXp(local.xpLog, remote.xpLog);
  m.badges = byKey(local.badges, remote.badges, minDate);
  m.arcade = byKey(local.arcade, remote.arcade, minDate);
  m.labs = byKey(local.labs, remote.labs, (x, y) => {
    const ahead = (x.step || 0) >= (y.step || 0) ? x : y;
    const misses = { ...(x.misses || {}) };
    for (const [k, v] of Object.entries(y.misses || {})) misses[k] = Math.max(misses[k] || 0, v);
    return { ...ahead, step: Math.max(x.step || 0, y.step || 0), doneAt: minDate(x.doneAt, y.doneAt), misses, solutionShown: Boolean(x.solutionShown || y.solutionShown) };
  });
  m.activity = byKey(local.activity, remote.activity, (x, y) => {
    const out = { ...x };
    for (const [k, v] of Object.entries(y)) out[k] = Math.max(out[k] || 0, v);
    return out;
  });
  m.quests = byKey(local.quests, remote.quests, (x, y) => [...new Set([...x, ...y])]);
  m.questsCompleted = Math.max(Object.values(m.quests).reduce((t, ids) => t + ids.length, 0), local.questsCompleted || 0, remote.questsCompleted || 0);

  const la = local.mentor || {}, ra = remote.mentor || {};
  const lastTime = (msgs = []) => msgs.at(-1)?.time || '';
  m.mentor = {
    messages: structuredClone(lastTime(la.messages) >= lastTime(ra.messages) ? la.messages || [] : ra.messages || []),
    asked: Math.max(la.asked || 0, ra.asked || 0),
  };
  return m;
}

/** True when two copies hold the same learning progress (ignores timestamps of the save itself). */
export function sameProgress(a, b) {
  if (!a || !b) return false;
  const strip = ({ savedAt, ...rest }) => rest;
  return JSON.stringify(strip(a)) === JSON.stringify(strip(b));
}
