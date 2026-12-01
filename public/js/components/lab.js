// Guided lesson lab: a step-by-step checklist next to a real code editor. Each Run checks the current step
// (it ran / it printed X / the tests pass) and unlocks the next one. Progress and code are saved per lesson.
import { h, icon, md, highlight, toast, confetti } from '../ui.js';
import { getState, labSave, arcadeWin, playgroundRun } from '../store.js';
import { createEditor } from './editor.js';
import { runCode, explainAnyError } from './runner.js';
import { openMentor } from '../views/mentorPanel.js';

const inlineMd = (t) => md(t).replace(/^<p>|<\/p>$/g, '');
const outputText = (res) => (res.logs || []).filter((l) => l.kind !== 'error').map((l) => l.text).join('\n');

export function labStage(m) {
  const lab = m.lab;
  if (!lab) return null;
  const isPy = lab.lang === 'python';
  const saved = () => getState().labs?.[m.id] || { step: 0 };
  const total = lab.steps.length;
  const fails = { ...(saved().misses || {}) }; // failed checks per step → unlocks "show solution"; saved so the mentor can see where the learner struggled
  const miss = (i) => { miss(i); labSave(m.id, { misses: { ...fails } }, { silent: true }); };
  const hintsShown = new Set();
  let running = false;

  const editor = createEditor({ value: saved().code || lab.code, lang: lab.lang, label: `${lab.title} code`, onChange: (v) => labSave(m.id, { code: v }, { silent: true }) });
  if (isPy) editor.textarea.addEventListener('focus', () => import('./pyRunner.js').then((p) => p.warmPython()), { once: true });

  const stepsEl = h('ol.lab-steps');
  const out = h('div.output.lab-output', { role: 'log', 'aria-live': 'polite', 'aria-label': 'Lab output' }, h('p.muted.small', isPy ? 'Press Run. Python runs right here in your browser — the first run downloads it once (about 10 MB).' : 'Press Run to execute your code. Output appears here.'));
  const banner = h('div.lab-banner');
  const meter = h('div.lab-meter');
  const solBox = h('div');
  const runBtn = h('button.btn.btn-primary', { type: 'button', onclick: () => run() }, icon('play', 16), 'Run');

  const current = () => Math.min(saved().step || 0, total);
  const isDone = () => current() >= total;

  function advance(fromStep) {
    if (current() !== fromStep) return;
    const next = fromStep + 1;
    labSave(m.id, { step: next, code: editor.getValue() });
    if (next >= total) {
      labSave(m.id, { doneAt: new Date().toISOString() });
      const fresh = arcadeWin(m.id, 'lab', `Lab finished: ${lab.title}`);
      if (fresh) confetti();
    } else toast(`Step ${fromStep + 1} done — on to step ${next + 1}`, { iconName: 'check', timeout: 2200 });
    paint();
  }

  function renderChoice(st, i) {
    const c = st.check;
    const fb = h('div.lab-choice-fb', { 'aria-live': 'polite' });
    return h('div.lab-choice', h('div.lab-choice-opts', c.options.map((opt, k) => h('button.btn.btn-small.btn-ghost.lab-opt', { type: 'button', onclick: (e) => {
      if (k === c.answer) {
        e.currentTarget.classList.add('ok');
        fb.replaceChildren(h('p.ok', icon('check', 14), ' ', h('span', { html: inlineMd(c.explain) })));
        setTimeout(() => advance(i), 900);
      } else {
        e.currentTarget.classList.add('bad');
        miss(i);
        fb.replaceChildren(h('p.bad', icon('x', 14), ' Not quite — think it through (or run the code) and try another option.'));
      }
    } }, opt))), fb);
  }

  function paint() {
    const cur = current();
    meter.replaceChildren(h('span.lab-meter-fill', { style: { width: `${(cur / total) * 100}%` } }), h('span.lab-meter-text', isDone() ? 'All steps done' : `Step ${cur + 1} of ${total}`));
    stepsEl.replaceChildren(...lab.steps.map((st, i) => {
      const state = i < cur ? 'done' : i === cur ? 'current' : 'locked';
      const kind = st.check.type;
      const tag = { run: 'Run it', output: 'Check output', tests: 'Make tests pass', choice: 'Predict' }[kind];
      const hintBtn = state === 'current' ? h('button.link-btn', { type: 'button', onclick: (e) => { hintsShown.add(i); e.currentTarget.replaceWith(h('p.lab-hint', icon('bulb', 14), ' ', h('span', { html: inlineMd(st.hint) }))); } }, icon('bulb', 14), 'Show a hint') : null;
      return h(`li.lab-step.${state}`,
        h('span.lab-step-n', state === 'done' ? icon('check', 14) : state === 'locked' ? icon('lock', 12) : i + 1),
        h('div.lab-step-body',
          h('div.lab-step-top', h('span.lab-step-tag', tag), state === 'done' ? h('span.small.ok', 'Done') : null),
          h('div.lab-step-do', { html: inlineMd(st.do) }),
          state === 'current' && kind === 'choice' ? renderChoice(st, i) : null,
          state === 'current' && kind === 'tests' ? h('p.small.muted', icon('target', 13), ` Run checks: ${st.check.tests.map((t) => t.call).join(' · ')}`) : null,
          state === 'current' && kind === 'output' ? h('p.small.muted', icon('target', 13), ` The output must include: ${[].concat(st.check.includes).map((x) => `“${x}”`).join(', ')}`) : null,
          hintsShown.has(i) && state === 'current' ? h('p.lab-hint', icon('bulb', 14), ' ', h('span', { html: inlineMd(st.hint) })) : hintBtn,
          state === 'current' ? h('button.link-btn', { type: 'button', onclick: () => openMentor(`Give me a hint for step ${i + 1} of the lab "${lab.title}"`) }, icon('chat', 14), 'Ask the mentor') : null));
    }));
    if (isDone()) {
      banner.replaceChildren(h('div.lab-done', h('span.lab-done-ic', icon('trophy', 22)), h('div', h('strong', 'Lab complete!'), h('p', lab.takeaway))));
    } else banner.replaceChildren();
    const canSolve = isDone() || (fails[cur] || 0) >= 2;
    solBox.replaceChildren(canSolve ? h('details.lab-solution', { ontoggle: (e) => { if (e.currentTarget.open && !isDone() && !saved().solutionShown) labSave(m.id, { solutionShown: true }, { silent: true }); } }, h('summary', icon('eye', 16), isDone() ? 'Compare with the reference solution' : 'Stuck? Show the reference solution'),
      h('pre.code-block', { 'data-lang': lab.lang }, h('code', { html: highlight(lab.solution, lab.lang) })),
      h('button.btn.btn-small.btn-ghost', { type: 'button', onclick: () => { editor.setValue(lab.solution); toast('Solution loaded into the editor — press Run'); } }, icon('copy', 16), 'Load it into the editor')) : null);
  }

  async function run() {
    if (running) return;
    running = true; runBtn.disabled = true;
    const cur = current();
    const st = lab.steps[cur];
    const tests = st && st.check.type === 'tests' ? st.check.tests : [];
    out.replaceChildren(h('p.muted', h('span.spinner'), isPy ? ' Running Python…' : ' Running…'));
    const res = await runCode(lab.lang, editor.getValue(), tests, { onStatus: (s) => { if (s === 'loading') out.replaceChildren(h('p.muted', h('span.spinner'), ' Downloading Python for your browser (one time, about 10 MB)…')); } });
    running = false; runBtn.disabled = false;
    labSave(m.id, { code: editor.getValue() }, { silent: true });
    playgroundRun();

    const kids = [];
    if (res.unavailable) {
      kids.push(h('div.fb.fb-bad', h('p.fb-head.bad', icon('alert', 16), 'Python is unavailable right now'), h('p.small', res.error.message), h('p.small', 'Check your internet connection and press Run again. You can still read the steps and the reference solution.')));
      fails[cur] = Math.max(fails[cur] || 0, 2);
      out.replaceChildren(...kids); paint(); return;
    }
    kids.push(h('p.out-meta', res.error ? h('span.bad', icon('x', 14), 'Error') : h('span.ok', icon('check', 14), 'Ran successfully'), h('span.muted', ` · ${isPy ? 'Python' : 'JavaScript'} · ${res.ms ?? '?'} ms`)));
    if (res.logs?.length) kids.push(h('pre.console', res.logs.map((l) => h(`span.log-${l.kind}`, l.text + '\n'))));
    else if (!res.error) kids.push(h('p.muted.small', isPy ? 'No output. Use print(...) to show values.' : 'No output. Use console.log(...) to show values.'));
    if (res.error) kids.push(h('div.fb.fb-bad', h('p.fb-head.bad', `${res.error.name}${res.error.line ? ` (line ${res.error.line})` : ''}`), h('p.small', await explainAnyError(lab.lang, res.error))));

    // ---- check the current step ----
    if (st && !res.error) {
      const c = st.check;
      let pass = false, why = '';
      if (c.type === 'run') pass = true;
      else if (c.type === 'output') {
        const text = outputText(res);
        const missing = [].concat(c.includes).filter((x) => !text.includes(x));
        pass = !missing.length;
        why = missing.length ? `The output does not include ${missing.map((x) => `“${x}”`).join(', ')} yet.` : '';
      } else if (c.type === 'tests') {
        pass = res.tests.length > 0 && res.tests.every((t) => t.pass);
        kids.push(h('ul.test-results', res.tests.map((t) => h(`li.${t.pass ? 'ok' : 'bad'}`, icon(t.pass ? 'check' : 'x', 14), h('code', t.call),
          t.pass ? h('span.muted', ` → ${t.got}`) : h('span', t.error ? ` raised: ${t.error}` : ` expected ${t.expect}, got ${t.got}`)))));
      }
      if (c.type !== 'choice') {
        if (pass) { kids.unshift(h('div.fb.fb-ok.lab-pass', h('p.fb-head.ok', icon('check', 16), `Step ${cur + 1} complete!`))); advance(cur); }
        else { miss(cur); kids.unshift(h('div.fb.fb-bad.lab-nopass', h('p.small', icon('target', 14), ` Step ${cur + 1} not done yet. ${why}`, fails[cur] >= 2 ? ' Try the hint, or open the reference solution below.' : ''))); paint(); }
      }
    } else if (st && res.error) { miss(cur); paint(); }
    out.replaceChildren(...kids);
  }

  paint();
  return h('section.lab', { 'aria-label': `Lab: ${lab.title}` },
    h('div.lab-head',
      h('div', h('span.visual-kicker', icon('code', 16), `Lab · ${isPy ? 'Python' : 'JavaScript'} · runs for real`), h('h3', lab.title), h('p.small', lab.goal)),
      h('span.tag', icon('clock', 12), `${lab.minutes || 8} min · +30 XP`)),
    meter,
    h('div.lab-grid',
      h('div.lab-col-steps', h('h4', 'Your steps'), stepsEl),
      h('div.lab-col-code',
        editor.el,
        h('div.pg-actions', runBtn,
          h('button.btn.btn-ghost', { type: 'button', onclick: () => { if (confirm('Reset the lab code to the starter? Your current code will be replaced.')) { editor.setValue(lab.code); out.replaceChildren(h('p.muted.small', 'Code reset.')); } } }, icon('reset', 16), 'Reset code'),
          h('button.btn.btn-ghost', { type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(editor.getValue()); toast('Code copied'); } catch { toast('Copy failed — select the code and press Ctrl+C', { kind: 'warn' }); } } }, icon('copy', 16), 'Copy')),
        out)),
    banner, solBox);
}

/** Number of finished labs and the per-lesson status, for the Playground page. */
export const labStatus = (s, mid, lab) => {
  const step = Math.min(s.labs?.[mid]?.step || 0, lab.steps.length);
  return { step, total: lab.steps.length, done: step >= lab.steps.length };
};
