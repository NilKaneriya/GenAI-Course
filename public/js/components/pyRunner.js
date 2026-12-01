// Runs learner Python for real with Pyodide (CPython 3.12 compiled to WebAssembly) inside a Web Worker.
// The runtime (~10 MB) is downloaded from the jsDelivr CDN the first time Python is run, then cached by the
// browser. Each run gets a fresh namespace; a run that takes too long terminates the worker.
const PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.27.7/full/';
const RUN_TIMEOUT_MS = 5000;
const LOAD_TIMEOUT_MS = 90000;

const WORKER_SRC = `
importScripts(${JSON.stringify(PYODIDE_URL)} + 'pyodide.js');
let py = null;
const boot = loadPyodide({ indexURL: ${JSON.stringify(PYODIDE_URL)} }).then((p) => { py = p; self.postMessage({ type: 'ready' }); })
  .catch((err) => self.postMessage({ type: 'load-error', message: String(err && err.message || err) }));
const lastLine = (m) => String(m || '').trim().split('\\n').filter(Boolean).pop() || 'Error';
const lineOf = (m) => { const all = [...String(m || '').matchAll(/File "<exec>", line (\\d+)/g)]; return all.length ? Number(all.at(-1)[1]) : null; };
self.onmessage = async (e) => {
  const { id, code, tests } = e.data;
  await boot;
  if (!py) return;
  const logs = [];
  py.setStdout({ batched: (s) => { if (logs.length < 300) logs.push({ kind: 'log', text: s }); } });
  py.setStderr({ batched: (s) => { if (logs.length < 300) logs.push({ kind: 'error', text: s }); } });
  try { await py.loadPackagesFromImports(code); } catch { /* unknown or unavailable package: the import error explains it */ }
  const ns = py.globals.get('dict')();
  try {
    py.runPython(code, { globals: ns });
  } catch (err) {
    ns.destroy();
    self.postMessage({ type: 'result', id, logs, error: { name: (lastLine(err.message).split(':')[0] || 'Error'), message: lastLine(err.message), line: lineOf(err.message) } });
    return;
  }
  const results = (tests || []).map((t) => {
    try { return { ok: true, json: py.runPython('__import__("json").dumps(' + t.call + ')', { globals: ns }) }; }
    catch (err) { return { ok: false, err: lastLine(err.message) }; }
  });
  ns.destroy();
  self.postMessage({ type: 'result', id, logs, results });
};`;

let worker = null;
let state = 'idle';          // idle | loading | ready | failed
let readyPromise = null;
let seq = 0;
const waiting = new Map();

export const pythonState = () => state;

const deepEq = (a, b) => {
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) < 1e-6;
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => deepEq(x, b[i]));
  if (a && b && typeof a === 'object' && typeof b === 'object') { const ka = Object.keys(a), kb = Object.keys(b); return ka.length === kb.length && kb.every((k) => deepEq(a[k], b[k])); }
  return a === b;
};

function start() {
  const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
  worker = new Worker(url);
  state = 'loading';
  readyPromise = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('Python took too long to download. Check your connection and try again.')), LOAD_TIMEOUT_MS);
    worker.onmessage = (e) => {
      const d = e.data;
      if (d.type === 'ready') { clearTimeout(timer); state = 'ready'; resolve(); }
      else if (d.type === 'load-error') { clearTimeout(timer); reject(new Error(`Python could not be loaded (${d.message}).`)); }
      else if (d.type === 'result') { const w = waiting.get(d.id); if (w) { waiting.delete(d.id); w(d); } }
    };
    worker.onerror = (e) => { clearTimeout(timer); reject(new Error(`Python could not be loaded (${e.message || 'network or security policy blocked it'}).`)); };
  }).catch((err) => { state = 'failed'; worker?.terminate(); worker = null; throw err; });
  return readyPromise;
}

/** Download Python ahead of time (e.g. when a Python lab scrolls into view). */
export function warmPython() {
  if (!worker && state !== 'failed') start().catch(() => {});
}

/**
 * Run Python. Resolves to { logs, error?, tests, ms } — the same shape as runJavaScript().
 * onStatus('loading') is called when the runtime has to be downloaded first.
 */
export async function runPython(code, tests = [], { onStatus } = {}) {
  if (!worker || state === 'failed') { state = 'idle'; start(); }
  if (state === 'loading') onStatus?.('loading');
  try { await readyPromise; } catch (err) { return { logs: [], error: { name: 'PythonUnavailable', message: err.message }, tests: [], unavailable: true }; }
  onStatus?.('running');
  const id = ++seq;
  const started = performance.now();
  const reply = await new Promise((resolve) => {
    const timer = setTimeout(() => {
      waiting.delete(id);
      worker?.terminate(); worker = null; state = 'idle'; // next run starts a fresh interpreter
      resolve({ logs: [], error: { name: 'TimeoutError', message: `Stopped after ${RUN_TIMEOUT_MS / 1000}s — is there an infinite loop?` } });
    }, RUN_TIMEOUT_MS);
    waiting.set(id, (d) => { clearTimeout(timer); resolve(d); });
    worker.postMessage({ id, code, tests });
  });
  const fmt = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
  const out = (reply.results || []).map((r, i) => {
    const t = tests[i];
    if (!r.ok) return { call: t.call, expect: fmt(t.expect), pass: false, error: r.err };
    let v; try { v = JSON.parse(r.json); } catch { v = r.json; }
    return { call: t.call, expect: fmt(t.expect), got: r.json, pass: deepEq(v, t.expect), returnedUndefined: v === null && t.expect !== null };
  });
  return { logs: reply.logs || [], error: reply.error || null, tests: out, ms: Math.round(performance.now() - started) };
}

/** Beginner-friendly explanation for common Python errors. */
export function explainPyError(err) {
  if (!err) return '';
  const m = err.message || '';
  if (err.name === 'PythonUnavailable') return `${m} You can still read the code and the expected results; Python needs a one-time download of about 10 MB.`;
  if (err.name === 'TimeoutError') return 'Your code ran too long. Look for a while-loop whose condition never becomes False.';
  if (/^SyntaxError|^IndentationError/.test(m)) return `Python could not read the code near line ${err.line || '?'}. Check colons at the end of def/if/for lines, matching brackets and quotes, and consistent indentation. (${m})`;
  if (/^NameError/.test(m)) return `A name is used before it exists — check spelling and that it is defined above. (${m})`;
  if (/^TypeError/.test(m)) return `A value has the wrong type for this operation, e.g. adding a number to a string or calling something that is not a function. (${m})`;
  if (/^KeyError/.test(m)) return `That key is not in the dictionary. Use .get(key) or check the exact spelling. (${m})`;
  if (/^IndexError/.test(m)) return `The list is shorter than the position you asked for. Remember positions start at 0. (${m})`;
  if (/^ZeroDivisionError/.test(m)) return 'Division by zero — guard against an empty list or a zero count before dividing.';
  return m;
}
