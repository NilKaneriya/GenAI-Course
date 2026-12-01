// Validates every curriculum level against docs/CONTENT_SCHEMA.md and the app grading rules. Run: npm run check
// Options: --levels 1,2   only check those levels (useful while editing)
// Labs are really executed: JavaScript in-process, Python with a local `python3`/`python` if one is installed
// (Python checks are skipped with a note when no interpreter is available, e.g. on some build servers).
import { spawnSync } from 'node:child_process';

const root = new URL('../public/js/', import.meta.url).href;
const VIS = ['promptFlow', 'tokens', 'trainInfer', 'gradient', 'nnLayers', 'attention', 'embeddings', 'vectorSearch', 'ragPipeline', 'toolCalling', 'structuredOutput', 'evalCheck', 'streaming', 'aiFamily', 'aiCompare'];
const SK = ['foundations', 'python', 'ml', 'deep-learning', 'llms', 'prompting', 'structured-output', 'apis', 'embeddings', 'rag', 'tools', 'evaluation', 'safety', 'deployment', 'career'];
const TONES = ['input', 'process', 'model', 'data', 'output', 'risk', 'human'];
const DIAGRAMS = ['flow', 'cycle', 'layers', 'compare', 'tree', 'nested'];
const CHECKS = ['run', 'output', 'tests', 'choice'];

const argLevels = (() => { const i = process.argv.indexOf('--levels'); return i > 0 ? process.argv[i + 1].split(',').map(Number) : null; })();
const norm = (t) => String(t || '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ');
const gradeShort = (q, r) => { const text = norm(r); const w = text.split(' ').filter(Boolean).length; const m = q.keywords.filter((g) => g.some((k) => text.includes(norm(k)))).length; return w >= 3 && m >= q.min; };
const deepEq = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-6;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => deepEq(x, b[i]));
  if (a && b && typeof a === 'object' && typeof b === 'object') { const ka = Object.keys(a).filter((k) => a[k] !== undefined), kb = Object.keys(b).filter((k) => b[k] !== undefined); return ka.length === kb.length && kb.every((k) => deepEq(a[k], b[k])); }
  return a === b;
};

// ---------- code runners (mirror the browser runners' output formatting) ----------
const fmt = (v) => {
  if (typeof v === 'string') return v;
  if (v === undefined) return 'undefined';
  if (typeof v === 'function') return '[Function ' + (v.name || 'anonymous') + ']';
  try { return JSON.stringify(v, (k, x) => (x === undefined ? null : Number.isNaN(x) ? 'NaN' : x)); } catch { return String(v); }
};
function runJs(code, tests = []) {
  const lines = [];
  const con = { log: (...a) => lines.push(a.map(fmt).join(' ')), info: (...a) => lines.push(a.map(fmt).join(' ')), warn: (...a) => lines.push(a.map(fmt).join(' ')), error: (...a) => lines.push(a.map(fmt).join(' ')), table: (...a) => lines.push(a.map(fmt).join(' ')) };
  const wrap = (call) => `(() => { try { return { ok: true, v: (${call}) }; } catch (err) { return { ok: false, err: String(err && err.message || err) }; } })()`;
  try {
    const res = new Function('console', '"use strict";\n' + code + '\n;return [' + tests.map((t) => wrap(t.call)).join(',') + '];')(con);
    return { out: lines.join('\n'), tests: res.map((r, i) => ({ call: tests[i].call, pass: r.ok && deepEq(r.v, tests[i].expect), got: r.ok ? JSON.stringify(r.v) : `threw ${r.err}` })) };
  } catch (e) { return { out: lines.join('\n'), error: e.message, tests: [] }; }
}
const PY = (() => { for (const exe of ['python3', 'python']) { const r = spawnSync(exe, ['-c', 'import sys; print(sys.version_info[:2] >= (3, 10))'], { encoding: 'utf8' }); if (r.status === 0 && r.stdout.trim() === 'True') return exe; } return null; })();
function runPy(code, tests = []) {
  if (!PY) return null;
  const tail = tests.map((t, i) => `\ntry:\n    print("@@T${i}:" + __json.dumps(${t.call}))\nexcept Exception as __e:\n    print("@@T${i}!" + repr(__e))`).join('');
  const prog = code + (tests.length ? '\nimport json as __json' + tail : '') + '\n';
  const r = spawnSync(PY, ['-I', '-'], { input: prog, encoding: 'utf8', timeout: 10000 });
  const outLines = [], res = [];
  for (const line of (r.stdout || '').split(/\r?\n/)) {
    const m = line.match(/^@@T(\d+)([:!])(.*)$/);
    if (m) { const t = tests[+m[1]]; let got; try { got = m[2] === ':' ? JSON.parse(m[3]) : undefined; } catch { got = undefined; } res[+m[1]] = { call: t.call, pass: m[2] === ':' && deepEq(got, t.expect), got: m[2] === ':' ? m[3] : `threw ${m[3]}` }; }
    else outLines.push(line);
  }
  const error = r.status !== 0 ? ((r.stderr || '').trim().split(/\r?\n/).pop() || `exit ${r.status}`) : null;
  return { out: outLines.join('\n'), error, tests: res.filter(Boolean) };
}
const runLab = (lang, code, tests) => (lang === 'python' ? runPy(code, tests) : runJs(code, tests));

const problems = [];
const notes = [];
const ids = new Set();
const P = (lvl, msg) => problems.push(`${lvl}: ${msg}`);
const answerPos = {};
const stats = { diagrams: {}, labs: { javascript: 0, python: 0 }, drill: 0, order: 0 };

function checkDiagram(L, m) {
  const d = m.diagram;
  if (!d) return P(L, `${m.id} missing diagram`);
  if (!DIAGRAMS.includes(d.type)) return P(L, `${m.id} diagram type "${d.type}"`);
  stats.diagrams[d.type] = (stats.diagrams[d.type] || 0) + 1;
  if (!d.title) P(L, `${m.id} diagram missing title`);
  const part = (x, where) => {
    if (!x || !x.label) return P(L, `${m.id} diagram ${where} missing label`);
    if (x.label.split(/\s+/).length > 5) P(L, `${m.id} diagram label too long: "${x.label}"`);
    if (x.tone && !TONES.includes(x.tone)) P(L, `${m.id} diagram tone "${x.tone}"`);
    if (!x.detail) P(L, `${m.id} diagram ${where} "${x.label}" missing detail`);
  };
  if (d.type === 'flow' || d.type === 'cycle') {
    const n = d.steps?.length || 0;
    if (n < 3 || n > 7) P(L, `${m.id} ${d.type} needs 3–7 steps (has ${n})`);
    (d.steps || []).forEach((x, i) => part(x, `step ${i + 1}`));
    if (d.arrows && d.arrows.length !== (d.type === 'flow' ? n - 1 : n)) P(L, `${m.id} ${d.type} arrows length ${d.arrows.length} (want ${d.type === 'flow' ? n - 1 : n})`);
  } else if (d.type === 'layers') {
    const n = d.layers?.length || 0;
    if (n < 3 || n > 6) P(L, `${m.id} layers needs 3–6 (has ${n})`);
    (d.layers || []).forEach((x, i) => part(x, `layer ${i + 1}`));
  } else if (d.type === 'compare') {
    const n = d.columns?.length || 0;
    if (n < 2 || n > 3) P(L, `${m.id} compare needs 2–3 columns`);
    (d.columns || []).forEach((c) => { if (!c.title || !(c.points?.length >= 2)) P(L, `${m.id} compare column needs title + points`); if (c.tone && !TONES.includes(c.tone)) P(L, `${m.id} tone ${c.tone}`); });
  } else if (d.type === 'tree') {
    let count = 0, depth = 0;
    const walk = (node, dep) => { count++; depth = Math.max(depth, dep); part(node, `node`); (node.children || []).forEach((c) => walk(c, dep + 1)); };
    if (!d.root) P(L, `${m.id} tree missing root`); else walk(d.root, 1);
    if (count > 12 || depth > 3) P(L, `${m.id} tree too big (${count} nodes, depth ${depth})`);
  } else if (d.type === 'nested') {
    const n = d.rings?.length || 0;
    if (n < 3 || n > 5) P(L, `${m.id} nested needs 3–5 rings`);
    (d.rings || []).forEach((x, i) => part(x, `ring ${i + 1}`));
  }
}

function checkLab(L, m) {
  const lab = m.lab;
  if (!lab) return P(L, `${m.id} missing lab`);
  const id = `${m.id} lab`;
  for (const k of ['title', 'lang', 'goal', 'code', 'solution', 'takeaway']) if (!lab[k]) P(L, `${id} missing ${k}`);
  if (!['javascript', 'python'].includes(lab.lang)) return P(L, `${id} lang "${lab.lang}"`);
  stats.labs[lab.lang]++;
  const steps = lab.steps || [];
  if (steps.length < 3 || steps.length > 5) P(L, `${id} needs 3–5 steps (has ${steps.length})`);
  if ((lab.code || '').split('\n').length > 42) P(L, `${id} starter longer than 40 lines`);
  if (lab.lang === 'python' && /\bimport\s+(numpy|pandas|requests|sklearn|torch)\b/.test(lab.code + lab.solution)) P(L, `${id} uses a third-party Python package`);
  if (/Math\.random|random\.|Date\.now|new Date|datetime|time\.time/.test(lab.code + lab.solution) && !/random\.seed/.test(lab.code + lab.solution)) P(L, `${id} output may not be deterministic`);
  const allTests = [], outputs = [];
  steps.forEach((st, i) => {
    if (!st.do || !st.hint) P(L, `${id} step ${i + 1} missing do/hint`);
    const c = st.check;
    if (!c || !CHECKS.includes(c.type)) return P(L, `${id} step ${i + 1} check type "${c?.type}"`);
    if (c.type === 'output') { const inc = [].concat(c.includes || []); if (!inc.length) P(L, `${id} step ${i + 1} output check needs includes`); outputs.push(...inc.map((s) => [i + 1, s])); }
    if (c.type === 'tests') { if (!c.tests?.length) P(L, `${id} step ${i + 1} tests empty`); (c.tests || []).forEach((t) => allTests.push({ ...t, step: i + 1 })); }
    if (c.type === 'choice' && !(Array.isArray(c.options) && c.options.length >= 2 && c.answer >= 0 && c.answer < c.options.length && c.explain)) P(L, `${id} step ${i + 1} choice incomplete`);
  });
  if (!lab.code || !lab.solution) return;
  const starter = runLab(lab.lang, lab.code, allTests);
  if (!starter) { notes.push(`${id}: Python not available here — execution not verified`); return; }
  if (starter.error) P(L, `${id} starter fails to run: ${starter.error}`);
  else if (!starter.out.trim()) P(L, `${id} starter prints nothing`);
  const tSteps = [...new Set(allTests.map((t) => t.step))];
  for (const sn of tSteps) {
    const res = starter.tests.filter((r, i) => allTests[i]?.step === sn);
    if (res.length && res.every((r) => r.pass)) P(L, `${id} starter already passes the tests of step ${sn} (nothing to do)`);
  }
  const sol = runLab(lab.lang, lab.solution, allTests);
  if (sol.error) return P(L, `${id} solution fails to run: ${sol.error}`);
  for (const [sn, s] of outputs) if (!sol.out.includes(s)) P(L, `${id} solution output lacks "${s}" (step ${sn})`);
  sol.tests.forEach((r, i) => r.pass || P(L, `${id} solution fails test (step ${allTests[i].step}) ${r.call}: expected ${JSON.stringify(allTests[i].expect)} got ${r.got}`));
  if (sol.tests.length < allTests.length) P(L, `${id} solution: ${allTests.length - sol.tests.length} tests produced no result`);
}

for (let n = 1; n <= 10; n++) {
  if (argLevels && !argLevels.includes(n)) continue;
  const f = `level${String(n).padStart(2, '0')}.js`;
  const l = (await import(root + 'data/levels/' + f)).default;
  const L = l.id;
  if (l.id !== `l${n}` || l.num !== n) P(L, 'bad id/num');
  for (const k of ['title', 'region', 'tagline', 'overview']) if (!l[k]) P(L, `missing ${k}`);
  if (!l.objectives?.length) P(L, 'no objectives');
  (l.skills || []).forEach((s) => SK.includes(s) || P(L, `unknown skill ${s}`));
  const mids = l.missions.map((m) => m.id);
  const cids = (l.challenges || []).map((c) => c.id);
  const checkQ = (q, where, scope, { allowOrder = false } = {}) => {
    if (ids.has(q.id)) P(L, `duplicate id ${q.id}`); ids.add(q.id);
    if (!q.q || !q.explain) P(L, `${q.id} missing q/explain`);
    if (!mids.includes(q.topic)) P(L, `${q.id} topic ${q.topic} not a mission`);
    if (q.type === 'mc') {
      if (!Array.isArray(q.options) || q.options.length < 2) P(L, `${q.id} options`);
      if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) P(L, `${q.id} answer index`);
      if (scope) { answerPos[scope] = answerPos[scope] || [0, 0, 0, 0, 0, 0]; answerPos[scope][q.answer]++; }
    } else if (q.type === 'short') {
      if (!q.keywords?.length || !q.min || !q.sample) P(L, `${q.id} short fields`);
      else if (!gradeShort(q, q.sample)) P(L, `${q.id} sample fails own grading`);
      if (q.min > q.keywords?.length) P(L, `${q.id} min > groups`);
    } else if (q.type === 'order') {
      if (!allowOrder) P(L, `${q.id} order questions are only allowed in drill`);
      stats.order++;
      if (!Array.isArray(q.items) || q.items.length < 3 || q.items.length > 6) P(L, `${q.id} order needs 3–6 items`);
      else if (new Set(q.items).size !== q.items.length) P(L, `${q.id} order items must be unique`);
    } else P(L, `${q.id} bad type ${q.type}`);
  };
  for (const m of l.missions) {
    if (ids.has(m.id)) P(L, `dup mission ${m.id}`); ids.add(m.id);
    for (const k of ['title', 'goal', 'minutes', 'skill']) if (!m[k]) P(L, `${m.id} missing ${k}`);
    if (!SK.includes(m.skill)) P(L, `${m.id} unknown skill ${m.skill}`);
    if (m.visual && !VIS.includes(m.visual)) P(L, `${m.id} unknown visual ${m.visual}`);
    if (!m.sections?.length) P(L, `${m.id} no sections`);
    if (!m.check?.length) P(L, `${m.id} no check questions`);
    (m.check || []).forEach((q) => checkQ(q, m.id));
    if (!(m.drill?.length >= 2)) P(L, `${m.id} needs a drill of 2–4 questions`);
    (m.drill || []).forEach((q, i) => { if (q.id !== `${m.id}-d${i + 1}`) P(L, `${q.id} drill id should be ${m.id}-d${i + 1}`); checkQ(q, m.id, null, { allowOrder: true }); stats.drill++; });
    if (m.challengeId && !cids.includes(m.challengeId)) P(L, `${m.id} challengeId ${m.challengeId} missing`);
    if (m.example && (!m.example.code || !m.example.lang)) P(L, `${m.id} example incomplete`);
    checkDiagram(L, m);
    checkLab(L, m);
  }
  if (l.test.questions.length !== 8) P(L, `test has ${l.test.questions.length} questions`);
  l.test.questions.forEach((q) => checkQ(q, 'test', `${L}-test`));
  if (l.boss) {
    if (l.boss.questions.length !== l.boss.hp) P(L, 'boss hp != questions');
    if (!(l.boss.toWin <= l.boss.questions.length)) P(L, 'boss toWin');
    l.boss.questions.forEach((q) => checkQ(q, 'boss', `${L}-boss`));
    if (l.boss.project) l.boss.project.fields.forEach((f) => (f.id && f.label && f.minWords) || P(L, 'project field incomplete'));
  }
  for (const c of l.challenges || []) {
    if (!SK.includes(c.skill)) P(L, `${c.id} unknown skill ${c.skill}`);
    if (!mids.includes(c.missionId)) P(L, `${c.id} missionId ${c.missionId}`);
    if (c.levelId !== L) P(L, `${c.id} levelId`);
    if (c.kind === 'code') {
      const r = runJs(c.solution, c.tests);
      if (r.error) P(L, `${c.id} solution threw ${r.error}`);
      r.tests.forEach((t) => t.pass || P(L, `${c.id} test ${t.call} expected ${JSON.stringify(c.tests.find((x) => x.call === t.call)?.expect)} got ${t.got}`));
      const st = runJs(c.starter);
      if (st.error) P(L, `${c.id} starter throws: ${st.error}`);
      if (!c.hints?.length) P(L, `${c.id} no hints`);
    } else if (c.kind === 'predict') {
      if (!(c.answer >= 0 && c.answer < c.options.length)) P(L, `${c.id} answer`);
    } else P(L, `${c.id} bad kind`);
  }
  (l.review || []).forEach((r) => mids.includes(r.missionId) || P(L, `review ${r.missionId}`));
  const words = l.missions.flatMap((m) => m.sections.map((s) => s.body.split(/\s+/).length));
  console.log(`${L} ${l.region}: ${l.missions.length} missions, max section ${Math.max(...words)} words, diagrams: ${l.missions.map((m) => m.diagram?.type || '—').join(',')}, labs: ${l.missions.map((m) => m.lab?.lang?.slice(0, 2) || '—').join(',')}`);
}
console.log('answer positions:', JSON.stringify(answerPos));
console.log('totals:', JSON.stringify(stats), PY ? `(python: ${PY})` : '(python: not found — Python labs not executed)');
if (notes.length) console.log('notes:\n  ' + [...new Set(notes)].slice(0, 5).join('\n  ') + (notes.length > 5 ? `\n  …and ${notes.length - 5} more` : ''));
if (problems.length) { console.log('PROBLEMS:\n' + problems.join('\n')); process.exitCode = 1; }
else console.log('ALL CHECKS PASSED');
