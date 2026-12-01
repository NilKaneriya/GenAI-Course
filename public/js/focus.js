// What the learner is looking at right now, so the mentor can answer "what does this mean?".
// Tracks the last thing they interacted with (question, diagram part, flashcard, story part, lab)
// and reads what is on screen when the mentor is asked. Read-only: it never changes the page.
import { getMission, getQuestion } from './data/curriculum.js';

let last = null; // { kind, at, ...details }
const FRESH_MS = 15 * 60 * 1000;

function track(target) {
  if (!target?.closest || target.closest('.mentor-panel')) return;
  const at = Date.now();
  const q = target.closest('article.question[data-qid]');
  if (q) { last = { kind: 'question', qid: q.dataset.qid, at }; return; }
  const dg = target.closest('.dg-node, .dg-ring-box');
  if (dg) { last = { kind: 'diagram', label: (dg.querySelector('.dg-label') || dg.querySelector('strong') || dg).textContent.trim().slice(0, 120), at }; return; }
  const card = target.closest('.flash-card');
  if (card) { last = { kind: 'flashcard', term: card.querySelector('.flash-term')?.textContent.trim(), at }; return; }
  if (target.closest('section.story')) { last = { kind: 'story', at }; return; }
  if (target.closest('section.lab')) { last = { kind: 'lab', at }; return; }
  const vis = target.closest('.visual, .visual-card, [data-visual]');
  if (vis) last = { kind: 'visual', at };
}

let started = false;
export function startFocusTracking() {
  if (started) return;
  started = true;
  document.addEventListener('click', (e) => track(e.target), true);
  document.addEventListener('focusin', (e) => track(e.target), true);
}

const inView = (el) => {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight || 800;
  return r.bottom > vh * 0.12 && r.top < vh * 0.8 && r.height > 0;
};

/** All labelled parts of a lesson diagram (any type), for looking up a tapped part's detail. */
function diagramParts(d) {
  const out = [];
  const walk = (x) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) { x.forEach(walk); return; }
    if (typeof x.label === 'string') out.push(x);
    for (const v of Object.values(x)) if (v && typeof v === 'object') walk(v);
  };
  walk(d);
  return out;
}

function questionState(article) {
  if (!article) return {};
  return {
    answered: Boolean(article.querySelector('.fb')),
    correctNow: Boolean(article.querySelector('.fb-ok')),
    picked: article.querySelector('input[type=radio]:checked')?.closest('.option')?.querySelector('.option-text')?.textContent || null,
  };
}

/**
 * Snapshot of the page for the mentor. `missionId` comes from the route.
 * Returns { stage, question?, diagram?, flashcard?, story?, lab?, lastKind }.
 */
export function readFocus({ missionId, route } = {}) {
  const f = { route };
  const m = missionId ? getMission(missionId) : null;
  const fresh = last && Date.now() - last.at < FRESH_MS ? last : null;

  // Lesson stage on screen.
  const stages = [...document.querySelectorAll('section.stage')];
  const st = stages.find(inView);
  if (st) f.stage = st.id.split('-').pop(); // see | cards | learn | lab | quiz

  // Question: the one last touched, else the first one on screen (test pages show one at a time).
  let qEl = fresh?.kind === 'question' ? document.querySelector(`article.question[data-qid="${CSS.escape(fresh.qid)}"]`) : null;
  if (!qEl || !inView(qEl)) qEl = [...document.querySelectorAll('article.question[data-qid]')].find(inView) || qEl;
  if (qEl) {
    const q = getQuestion(qEl.dataset.qid);
    if (q) f.question = { id: q.id, mode: qEl.classList.contains('q-test') ? 'test' : qEl.classList.contains('q-boss') ? 'boss' : 'practice', number: qEl.querySelector('.q-num')?.textContent || '', ...questionState(qEl) };
  }

  if (fresh?.kind === 'diagram' && m?.diagram) {
    const part = diagramParts(m.diagram).find((p) => p.label === fresh.label);
    f.diagram = { title: m.diagram.title, caption: m.diagram.caption, part: part ? { label: part.label, sub: part.sub || null, detail: part.detail || null } : { label: fresh.label } };
  } else if (m?.diagram && f.stage === 'see') f.diagram = { title: m.diagram.title, caption: m.diagram.caption };

  const cardTerm = document.querySelector('.flash-card .flash-term')?.textContent.trim();
  if (m && (fresh?.kind === 'flashcard' || f.stage === 'cards') && cardTerm) f.flashcard = (m.terms || []).find((t) => t.term === cardTerm) || { term: cardTerm };

  const slideH = document.querySelector('article.story-slide h3')?.textContent.trim();
  if (m && slideH && (fresh?.kind === 'story' || f.stage === 'learn')) f.story = m.sections.find((x) => x.h === slideH) || { h: slideH };

  if (m?.lab && (fresh?.kind === 'lab' || f.stage === 'lab')) f.lab = true;
  f.lastKind = fresh?.kind || null;
  return f;
}
