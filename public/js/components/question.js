// Question rendering + grading shared by practice checks, level tests and boss battles.
import { h, icon, md, shuffleWithSeed } from '../ui.js';

const norm = (t) => String(t || '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ');

/** Returns { correct, matched, needed } */
export function grade(q, response) {
  if (q.type === 'mc') return { correct: Number(response) === q.answer };
  if (q.type === 'order') {
    const arr = Array.isArray(response) ? response : [];
    const inPlace = arr.filter((x, i) => x === q.items[i]).length;
    return { correct: inPlace === q.items.length && arr.length === q.items.length, inPlace, total: q.items.length };
  }
  const text = norm(response);
  const words = text.split(' ').filter(Boolean).length;
  const matched = q.keywords.filter((group) => group.some((k) => text.includes(norm(k)))).length;
  return { correct: words >= 3 && matched >= q.min, matched, needed: q.min, tooShort: words < 3 };
}

/**
 * Render one question.
 * opts.mode: 'practice' (retry allowed) | 'test' (one answer, immediate feedback) | 'boss'
 * opts.onAnswer(result, response) — called after each submission
 * opts.seed — option shuffle seed (so the correct answer is not always in the same place)
 * opts.prior — { correct, response } to show an already-answered state
 */
export function questionCard(q, opts = {}) {
  const { mode = 'practice', onAnswer, seed = 1, number, total, prior } = opts;
  const name = `q-${q.id}-${seed}`;
  const order = q.type === 'mc' ? shuffleWithSeed(q.options, seed + q.id.length * 7) : [];
  let locked = false;
  // Order questions start shuffled (never already solved); the learner moves items with ↑/↓ buttons.
  let seqItems = [];
  if (q.type === 'order') {
    let k = 0;
    do { seqItems = shuffleWithSeed(q.items, seed + q.id.length * 13 + k++).map((x) => x.v); } while (k < 20 && seqItems.every((x, i) => x === q.items[i]));
  }
  const orderList = q.type === 'order' ? h('ol.order-list', { 'aria-label': 'Items to put in order' }) : null;
  const paintOrder = (marks) => {
    orderList.replaceChildren(...seqItems.map((text, i) => h(`li.order-item${marks ? (marks[i] ? '.is-correct' : '.is-wrong') : ''}`,
      h('span.order-n', i + 1), h('span.order-text', text),
      h('span.order-btns',
        h('button.icon-btn.order-btn', { type: 'button', disabled: locked || i === 0, 'aria-label': `Move "${text}" up`, onclick: () => move(i, -1) }, icon('arrow', 16, 'rot-up')),
        h('button.icon-btn.order-btn', { type: 'button', disabled: locked || i === seqItems.length - 1, 'aria-label': `Move "${text}" down`, onclick: () => move(i, 1) }, icon('arrow', 16, 'rot-down'))))));
  };
  const move = (i, dir) => {
    const j = i + dir;
    if (j < 0 || j >= seqItems.length || locked) return;
    [seqItems[i], seqItems[j]] = [seqItems[j], seqItems[i]];
    paintOrder();
    orderList.querySelectorAll('.order-item')[j]?.querySelectorAll('.order-btn')[dir < 0 ? 0 : 1]?.focus();
  };
  if (orderList) paintOrder();

  const feedback = h('div.feedback', { 'aria-live': 'polite' });
  const submitBtn = h('button.btn.btn-primary', { type: 'submit' }, mode === 'practice' ? 'Check answer' : 'Submit answer');
  let input;

  const body = q.type === 'order'
    ? h('div.order', h('p.muted.small', 'Use the arrows to put the items in the right order, top to bottom.'), orderList)
    : q.type === 'mc'
    ? h('fieldset.options', h('legend.sr-only', 'Choose one answer'),
      order.map(({ v, i }, idx) => h('label.option', { 'data-index': i },
        h('input', { type: 'radio', name, value: i }),
        h('span.option-key', String.fromCharCode(65 + idx)),
        h('span.option-text', v))))
    : h('div.short',
      h('label.sr-only', { for: name }, 'Your answer'),
      (input = h('textarea', { id: name, rows: 3, placeholder: 'Answer in your own words (one or two sentences)…', 'aria-describedby': `${name}-help` })),
      h('p.muted.small', { id: `${name}-help` }, 'Short answers are checked for the key ideas, not exact wording.'));

  const form = h('form.question-form', {
    onsubmit: (e) => {
      e.preventDefault();
      if (locked) return;
      const response = q.type === 'order' ? [...seqItems] : q.type === 'mc' ? form.querySelector(`input[name="${name}"]:checked`)?.value : input.value;
      if (response == null || (q.type === 'short' && !response.trim())) {
        feedback.replaceChildren(h('p.hint-text', icon('info', 16), q.type === 'mc' ? 'Choose an answer first.' : 'Write an answer first.'));
        return;
      }
      const result = grade(q, response);
      show(result, response);
      onAnswer?.(result, q.type === 'mc' ? Number(response) : response);
    },
  }, body, h('div.q-actions', submitBtn), feedback);

  function show(result, response) {
    const { correct } = result;
    if (q.type === 'mc') {
      form.querySelectorAll('.option').forEach((el) => {
        const i = Number(el.dataset.index);
        el.classList.toggle('is-correct', i === q.answer && (correct || mode !== 'practice'));
        el.classList.toggle('is-wrong', !correct && i === Number(response));
      });
    }
    const lockAll = mode !== 'practice' || correct;
    if (lockAll) {
      locked = true;
      form.querySelectorAll('input, textarea').forEach((el) => { el.disabled = true; });
      submitBtn.hidden = true;
    }
    if (q.type === 'order') { seqItems = Array.isArray(response) ? [...response] : seqItems; paintOrder(seqItems.map((x, i) => x === q.items[i])); }
    const head = correct
      ? h('p.fb-head.ok', icon('check', 18), mode === 'boss' ? 'Direct hit!' : 'Correct')
      : h('p.fb-head.bad', icon('x', 18), result.tooShort ? 'Too short to grade — add a full sentence.' : mode === 'practice' ? 'Not quite — rethink it and try again. The full explanation appears once you get it.' : 'Not correct');
    const parts = [head];
    if (!correct && q.type === 'short' && !result.tooShort) parts.push(h('p.small', `Your answer covered ${result.matched} of the ${q.min} key ideas needed.`));
    if (!correct && q.type === 'order') parts.push(h('p.small', `${result.inPlace} of ${result.total} items are in the right place (green). Move the red ones and check again.`));
    if (correct || mode !== 'practice') {
      parts.push(h('div.prose.small', { html: md(q.explain) }));
      if (q.type === 'short') parts.push(h('div.sample', h('strong', 'Model answer: '), q.sample));
      if (q.type === 'order' && !correct) parts.push(h('div.sample', h('strong', 'Correct order: '), q.items.join(' → ')));
    } else if (q.type !== 'order') {
      parts.push(h('div.prose.small', { html: md(q.type === 'mc' ? 'Hint: ask yourself *why* the option you picked fails, or re-read the section this question is about.' : 'Hint: name the core concepts explicitly, in a full sentence.') }));
    }
    feedback.replaceChildren(h(`div.fb.${correct ? 'fb-ok' : 'fb-bad'}`, parts));
  }

  if (prior) {
    if (q.type === 'order') seqItems = [...q.items];
    else if (q.type === 'mc') { const r = form.querySelector(`input[value="${prior.response}"]`); if (r) r.checked = true; }
    else if (input) input.value = prior.response || '';
    show(grade(q, prior.response), prior.response);
  }

  return h(`article.question.q-${mode}`, { 'data-qid': q.id },
    h('header.q-head',
      number ? h('span.q-num', total ? `Question ${number} of ${total}` : `Question ${number}`) : null,
      h('span.q-type', q.type === 'mc' ? 'Multiple choice' : q.type === 'order' ? 'Put in order' : 'Short answer'),
      mode === 'practice' ? h('span.tag.tag-practice', opts.bonus ? 'Bonus practice' : 'Practice — not graded') : mode === 'test' ? h('span.tag.tag-test', 'Required test') : h('span.tag.tag-boss', 'Boss battle')),
    h('h3.q-text', q.q),
    form);
}
