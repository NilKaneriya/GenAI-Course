// Keeps this browser's progress and the account's cloud copy in step across devices.
//
// How it stays correct:
//  - The server's `updatedAt` is the version. This browser remembers which version it last synced
//    with (account.syncMeta), so "did another device save since?" never depends on device clocks.
//  - Uploads send that version; if another device saved in between, the server refuses (409) and we
//    merge both copies (merge.js: progress is only ever added, so nothing is lost) and upload the result.
//  - Opening the app, returning to the tab, coming back online, and a 30s timer all pull the latest copy.
import * as store from './store.js';
import * as acc from './account.js';
import { mergeStates, sameProgress } from './merge.js';

let onRemoteChange = () => {};
let chain = Promise.resolve();
let listening = false;
const serial = (fn) => (chain = chain.then(fn, fn));          // one sync operation at a time
const offlineOrError = () => acc.setSync(navigator.onLine === false ? 'offline' : 'error');
const hasUnsent = () => (store.getState().savedAt || null) !== acc.syncMeta().local;

/** Upload this browser's copy. Inside a serial() operation. */
async function upload(attempt = 0) {
  if (!acc.getAccount().signedIn) return;
  const st = store.getState();
  if (st.isSample) { acc.setSync('idle'); return; } // demo data never goes to an account
  acc.cancelScheduled();
  acc.setSync('saving');
  try {
    const r = await acc.putProgress(st, acc.syncMeta().base);
    acc.setSyncMeta(r.updatedAt, st.savedAt);
    acc.setSync('saved');
  } catch (e) {
    if (e.status === 409 && e.data?.state && attempt < 3) await integrate({ state: e.data.state, updatedAt: e.data.updatedAt }, attempt + 1);
    else if (e.status !== 401) offlineOrError();
  }
}

/** Combine the server copy with this browser's copy. Returns true if this browser's progress changed. */
async function integrate(remote, attempt = 0) {
  const local = store.getState();
  if (!remote.state) { if (!local.isSample) await upload(attempt); return false; } // empty account: start it from here
  const meta = acc.syncMeta();
  if (remote.updatedAt && remote.updatedAt === meta.base) {
    // No other device has saved since our last sync — only our own unsent changes may need uploading.
    if (hasUnsent()) await upload(attempt); else acc.setSync('saved');
    return false;
  }
  const merged = mergeStates(local, remote.state);
  const changed = !sameProgress(merged, local);
  if (changed) store.importState(merged, { fromSync: true });
  acc.setSyncMeta(remote.updatedAt, store.getState().savedAt);
  if (!sameProgress(merged, remote.state)) await upload(attempt); // this browser had progress the account lacked
  else acc.setSync('saved');
  if (changed) onRemoteChange();
  return changed;
}

/** Pull the latest account copy and merge it in. Returns true if this browser's progress changed. */
export function reconcile() {
  if (!acc.getAccount().signedIn) return Promise.resolve(false);
  return serial(async () => {
    try { return await integrate(await acc.pullProgress()); }
    catch (e) { if (e.status !== 401) offlineOrError(); return false; }
  });
}

function listen() {
  if (listening) return;
  listening = true;
  const pullIfVisible = () => { if (document.visibilityState === 'visible') reconcile(); };
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') reconcile();
    else if (acc.getAccount().signedIn && hasUnsent()) serial(() => upload()); // leaving: send the last changes now
  });
  window.addEventListener('focus', pullIfVisible);
  window.addEventListener('online', () => reconcile());
  setInterval(pullIfVisible, 30000);
}

/** Install auto-upload + listeners and do the first sync. onChange runs when another device's progress arrives. */
export async function startSync({ onChange } = {}) {
  if (onChange) onRemoteChange = onChange;
  store.setPersistHook(() => acc.schedule(() => serial(() => upload())));
  listen();
  return reconcile();
}

/** After sign-in / sign-up: merge this browser with the account (or start the account from here). */
export async function afterSignIn(user, { isNew = false } = {}) {
  acc.setSyncMeta(null, null);
  if (store.getState().isSample) store.resetProgress('fresh'); // never carry demo data into an account
  if (isNew && user?.name) store.setName(user.name);
  const remote = isNew ? { state: null, updatedAt: null } : await acc.pullProgress();
  await serial(() => integrate(remote));
  return remote.state ? 'loaded' : 'created';
}

/** "Sync now" button: send unsent changes and pull other devices' progress. Resolves to the sync status. */
export async function syncNow() {
  if (hasUnsent()) await serial(() => upload());
  await reconcile();
  return acc.getAccount().sync;
}

/** Sign out and clear this browser's copy (the account keeps its saved progress). */
export function signOutAndClear() {
  acc.signOut();
  store.resetProgress('fresh');
}
