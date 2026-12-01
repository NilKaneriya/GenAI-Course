// Data-driven interactive diagrams for lessons (see "Diagram" in docs/CONTENT_SCHEMA.md).
// Types: flow, cycle, layers, compare, tree, nested. Tap any part to read what it means; flows, cycles and
// layers also have a Play walkthrough that highlights one part at a time.
import { h, icon, reducedMotion } from '../ui.js';
import { visualUsed } from '../store.js';

const NS = 'http://www.w3.org/2000/svg';
const svgEl = (tag, attrs = {}) => { const el = document.createElementNS(NS, tag); for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v); return el; };
const TYPE_LABEL = { flow: 'Process', cycle: 'Loop', layers: 'Stack', compare: 'Comparison', tree: 'Hierarchy', nested: 'Inside each other' };

export function renderDiagram(d) {
  if (!d) return null;
  const detail = h('div.dg-detail', { 'aria-live': 'polite' });
  const parts = [];           // { el, item, index }
  let active = -1, timer = null;

  const describe = (item, i) => {
    const seq = d.type === 'flow' || d.type === 'cycle' ? d.steps : d.type === 'layers' ? d.layers : null;
    const arrow = d.arrows?.[i];
    detail.replaceChildren(
      h('div.dg-detail-head',
        seq ? h('span.dg-step-n', `${d.type === 'layers' ? 'Layer' : 'Step'} ${i + 1} of ${seq.length}`) : null,
        h(`span.dg-chip.tone-${item.tone || 'process'}`, item.label)),
      item.sub ? h('p.dg-detail-sub', item.sub) : null,
      h('p', item.detail),
      arrow && seq ? h('p.dg-detail-next', icon('arrow', 14), d.type === 'cycle' && i === seq.length - 1 ? `Then back to “${seq[0].label}”: ${arrow}` : i < seq.length - 1 ? `Next → ${seq[i + 1].label}: ${arrow}` : arrow) : null);
  };
  const select = (i, { fromPlay = false } = {}) => {
    active = i;
    parts.forEach((p) => { p.el.classList.toggle('is-active', p.index === i); p.el.setAttribute('aria-pressed', String(p.index === i)); });
    const p = parts.find((x) => x.index === i);
    if (p) describe(p.item, i);
    if (!fromPlay) stop();
    visualUsed('diagram');
  };
  const node = (item, i, cls = '') => {
    const el = h(`button.dg-node.tone-${item.tone || 'process'}${cls ? '.' + cls : ''}`, { type: 'button', 'aria-pressed': 'false', onclick: (e) => { e.stopPropagation(); select(i); } },
      h('span.dg-label', item.label), item.sub ? h('span.dg-sub', item.sub) : null);
    parts.push({ el, item, index: i });
    return el;
  };

  // ---- play walkthrough (flow / cycle / layers) ----
  const seq = d.type === 'flow' || d.type === 'cycle' ? d.steps : d.type === 'layers' ? d.layers : null;
  const playBtn = seq ? h('button.btn.btn-small', { type: 'button', onclick: () => (timer ? stop() : play()) }) : null;
  const paintPlay = () => playBtn?.replaceChildren(icon(timer ? 'x' : 'play', 16), timer ? 'Stop' : active >= 0 ? 'Play again' : 'Play walkthrough');
  function play() {
    let i = 0;
    select(0, { fromPlay: true });
    timer = setInterval(() => {
      i++;
      if (i >= seq.length) { stop(); return; }
      select(i, { fromPlay: true });
    }, reducedMotion() ? 3200 : 2600);
    paintPlay();
  }
  function stop() { clearInterval(timer); timer = null; paintPlay(); }
  paintPlay();

  // ---- body per type ----
  let body;
  if (d.type === 'flow') {
    const vertical = d.steps.length > 4 || window.matchMedia('(max-width: 640px)').matches;
    body = h(`div.dg-flow${vertical ? '.vertical' : ''}`, d.steps.flatMap((st, i) => [
      h('div.dg-flow-step', h('span.dg-num', i + 1), node(st, i)),
      i < d.steps.length - 1 ? h('div.dg-arrow', { 'aria-hidden': 'true' }, h('span.dg-arrow-line'), d.arrows?.[i] ? h('span.dg-arrow-label', d.arrows[i]) : null) : null,
    ]));
  } else if (d.type === 'cycle') {
    const n = d.steps.length;
    const ring = h('div.dg-ring');
    const svg = svgEl('svg', { viewBox: '0 0 100 100', class: 'dg-ring-svg', 'aria-hidden': 'true' });
    const defs = svgEl('defs');
    const mid = `dg-ah-${Math.random().toString(36).slice(2, 8)}`;
    const marker = svgEl('marker', { id: mid, viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto-start-reverse' });
    marker.append(svgEl('path', { d: 'M0,0 L10,5 L0,10 z', class: 'dg-arrowhead' }));
    defs.append(marker); svg.append(defs);
    const R = 38, pos = (k) => { const a = -Math.PI / 2 + (k / n) * Math.PI * 2; return [50 + Math.cos(a) * R, 50 + Math.sin(a) * R]; };
    for (let k = 0; k < n; k++) {
      const a1 = -Math.PI / 2 + ((k + 0.22) / n) * Math.PI * 2, a2 = -Math.PI / 2 + ((k + 0.78) / n) * Math.PI * 2;
      const p1 = [50 + Math.cos(a1) * R, 50 + Math.sin(a1) * R], p2 = [50 + Math.cos(a2) * R, 50 + Math.sin(a2) * R];
      svg.append(svgEl('path', { d: `M${p1[0]},${p1[1]} A${R},${R} 0 0 1 ${p2[0]},${p2[1]}`, class: 'dg-ring-arc', 'marker-end': `url(#${mid})` }));
    }
    ring.append(svg, h('div.dg-ring-center', icon('rotate', 20), h('span', d.center || 'Repeat')));
    d.steps.forEach((st, i) => { const [x, y] = pos(i); const el = node(st, i, 'dg-ring-node'); el.style.left = `${x}%`; el.style.top = `${y}%`; ring.append(el); });
    // Compact list for narrow screens (the ring is hidden there by CSS)
    const list = h('ol.dg-cycle-list', d.steps.map((st, i) => {
      const b = h('button.dg-node.dg-mini.tone-' + (st.tone || 'process'), { type: 'button', 'aria-pressed': 'false', onclick: () => select(i) }, h('span.dg-num', i + 1), h('span.dg-label', st.label));
      parts.push({ el: b, item: st, index: i });
      return h('li', b, d.arrows?.[i] ? h('span.dg-arrow-label', d.arrows[i]) : null);
    }), h('li.dg-loop-back', icon('rotate', 14), `back to ${d.steps[0].label}`));
    body = h('div.dg-cycle', ring, list);
  } else if (d.type === 'layers') {
    body = h('div.dg-layers', d.layers.map((ly, i) => node(ly, i, `dg-layer.w${Math.min(i, 5)}`)),
      h('div.dg-layer-axis', { 'aria-hidden': 'true' }, h('span', 'closest to the user'), h('span', 'closest to the machine')));
  } else if (d.type === 'compare') {
    const cols = d.columns.map((c, ci) => h(`button.dg-col.tone-${c.tone || ['input', 'output', 'model'][ci] || 'process'}`, { type: 'button', 'aria-pressed': 'false', onclick: (e) => {
      const on = !e.currentTarget.classList.contains('is-focus');
      body.querySelectorAll('.dg-col').forEach((x) => { x.classList.toggle('is-focus', on && x === e.currentTarget); x.classList.toggle('is-dim', on && x !== e.currentTarget); x.setAttribute('aria-pressed', String(on && x === e.currentTarget)); });
      visualUsed('diagram');
    } }, h('span.dg-col-title', c.title), h('ul', c.points.map((pt) => h('li', pt)))));
    body = h('div.dg-compare', { style: { '--cols': d.columns.length } }, h('div.dg-compare-cols', cols), d.verdict ? h('p.dg-verdict', icon('bulb', 16), d.verdict) : null);
    detail.hidden = true;
  } else if (d.type === 'tree') {
    let k = 0;
    const branch = (n) => { const i = k++; return h('li', node(n, i), n.children?.length ? h('ul', n.children.map(branch)) : null); };
    body = h('div.dg-tree', h('ul', branch(d.root)));
  } else if (d.type === 'nested') {
    let inner = null;
    for (let i = d.rings.length - 1; i >= 0; i--) {
      const r = d.rings[i];
      const el = h(`div.dg-ring-box.depth-${i}`, { role: 'button', tabindex: 0, 'aria-pressed': 'false', onclick: (e) => { e.stopPropagation(); select(i); }, onkeydown: (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); select(i); } } },
        h('span.dg-ring-label', h('strong', r.label), r.sub ? h('small', r.sub) : null), inner);
      parts.push({ el, item: r, index: i });
      inner = el;
    }
    body = h('div.dg-nested', inner);
  }

  if (!detail.hidden) detail.replaceChildren(h('p.muted.small', icon('eye', 14), seq ? ' Press Play for a guided walkthrough, or tap any part.' : ' Tap any part to see what it means.'));
  return h(`section.diagram.dg-${d.type}-wrap`, { 'aria-label': `Diagram: ${d.title}` },
    h('header.visual-head', h('span.visual-kicker', icon('map', 16), `Diagram · ${TYPE_LABEL[d.type] || d.type}`), h('h3', d.title)),
    d.caption ? h('p.visual-caption', d.caption) : null,
    body,
    detail,
    seq ? h('div.vis-actions', playBtn) : null);
}
