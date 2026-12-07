// Geräte-Sync: gleicht den Lernstand zwischen Handy und Tablet ab – ohne Konto,
// mit einem persönlichen Sync-Schlüssel, der nur auf deinen Geräten liegt.
// Speicherort: Supabase (Tabelle vamos_sync). Zugriff ausschließlich über die Datenbank-
// funktionen vamos_pull / vamos_push; die Datenbank kennt nur einen Hash des Schlüssels.
import { state, onChange, combine, applySynced } from './store.js';

const API = 'https://bmxxroitmsxdenlvhmea.supabase.co/rest/v1/rpc/';
const APIKEY = 'sb_publishable_E7AtnvlXSfNHC9PvVQAqFw_jFZ-u5SX'; // öffentlicher Schlüssel – darf im Code stehen
const LS = 'vamos-sync-v1';
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'; // ohne 0/O, 1/I/L – gut abzutippen
const KEY_LEN = 24;                                  // ≈ 119 Bit Zufall

let cfg = loadCfg();       // { key, rev, at }
let status = cfg.key ? 'idle' : 'off';
let running = null, again = false, timer = null, retry = null;
const subs = new Set();

function loadCfg() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
function saveCfg() { try { cfg.key ? localStorage.setItem(LS, JSON.stringify(cfg)) : localStorage.removeItem(LS); } catch (e) { /* */ } }
function setStatus(s) { status = s; subs.forEach(fn => fn(syncInfo())); }

// In der Claude-Vorschau übernimmt das Claude-Konto den Abgleich.
export const syncAvailable = () => typeof fetch === 'function' && !(window.claude && typeof window.claude.use === 'function');
export const syncInfo = () => ({ status, at: cfg.at || 0, key: cfg.key || '' });
export const onSync = fn => subs.add(fn);

export const formatKey = k => (k || '').match(/.{1,4}/g)?.join('-') || '';
export function normalizeKey(input) {
  const k = String(input || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return k.length === KEY_LEN && [...k].every(ch => ALPHABET.includes(ch)) ? k : null;
}
function newKey() {
  let k = '';
  while (k.length < KEY_LEN) {
    for (const x of crypto.getRandomValues(new Uint8Array(32))) {
      if (x < 248 && k.length < KEY_LEN) k += ALPHABET[x % 31]; // 248 = 8 × 31 → gleichverteilt
    }
  }
  return k;
}

async function rpc(fn, body, keepalive = false) {
  const res = await fetch(API + fn, {
    method: 'POST', keepalive, cache: 'no-store',
    headers: { apikey: APIKEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`sync ${fn}: HTTP ${res.status}`);
  return res.json();
}

// Vergleich unabhängig von der Reihenfolge der Felder (die Datenbank sortiert sie um).
const stable = v => Array.isArray(v) ? `[${v.map(stable).join(',')}]`
  : v && typeof v === 'object' ? `{${Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => `${JSON.stringify(k)}:${stable(v[k])}`).join(',')}}`
  : JSON.stringify(v);
const same = (x, y) => stable({ ...x, updatedAt: 0 }) === stable({ ...y, updatedAt: 0 });

// Holt den Stand aus der Cloud, führt zusammen und lädt das Ergebnis hoch.
export function syncNow({ join = false } = {}) {
  if (!cfg.key || !syncAvailable()) return Promise.resolve(false);
  if (running) { again = true; return running; }
  clearTimeout(retry); retry = null;
  running = (async () => {
    setStatus('syncing');
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        const remote = await rpc('vamos_pull', { p_key: cfg.key });
        const merged = remote ? combine(state, remote.data, { join }) : state;
        if (!same(merged, state)) applySynced(merged);
        if (remote && same(merged, remote.data)) { cfg.rev = remote.rev; break; }
        const res = await rpc('vamos_push', { p_key: cfg.key, p_data: merged, p_rev: remote ? remote.rev : 0 });
        if (res && res.ok) { cfg.rev = res.rev; break; }
        // Anderes Gerät war schneller → nochmal holen und zusammenführen
      }
      cfg.at = Date.now();
      saveCfg();
      setStatus('ok');
      return true;
    } catch (e) {
      setStatus(navigator.onLine === false ? 'offline' : 'error');
      retry = setTimeout(() => syncNow(), 60000);
      return false;
    } finally {
      running = null;
      if (again) { again = false; schedule(); }
    }
  })();
  return running;
}

function schedule(ms = 4000) {
  clearTimeout(timer);
  timer = setTimeout(() => { timer = null; syncNow(); }, ms);
}

// Beim Verlassen der App: noch ausstehende Änderungen sofort hochladen.
function flush() {
  const body = JSON.stringify({ p_key: cfg.key, p_data: state, p_rev: cfg.rev || 0 });
  if (body.length > 60000) { syncNow(); return; }
  fetch(API + 'vamos_push', { method: 'POST', keepalive: true, headers: { apikey: APIKEY, 'Content-Type': 'application/json' }, body })
    .then(r => r.ok ? r.json() : null)
    .then(res => { if (res && res.ok) { cfg.rev = res.rev; cfg.at = Date.now(); saveCfg(); } })
    .catch(() => {});
}

// Neuen Sync-Schlüssel erzeugen und den Stand dieses Geräts hochladen.
export async function enableSync() {
  cfg = { key: newKey(), rev: 0, at: 0 };
  saveCfg();
  return syncNow();
}

// Mit einem vorhandenen Schlüssel verbinden → 'ok' | 'invalid' | 'notfound' | 'offline'
export async function connectSync(input) {
  const key = normalizeKey(input);
  if (!key) return 'invalid';
  try {
    const remote = await rpc('vamos_pull', { p_key: key });
    if (!remote) return 'notfound';
  } catch (e) { return 'offline'; }
  cfg = { key, rev: 0, at: 0 };
  saveCfg();
  await syncNow({ join: true });
  return 'ok';
}

export function disableSync() {
  clearTimeout(timer); clearTimeout(retry);
  cfg = {};
  saveCfg();
  setStatus('off');
}

export function startSync() {
  if (!syncAvailable()) return;
  onChange((s, source) => { if (source !== 'sync' && cfg.key) schedule(); });
  window.addEventListener('online', () => syncNow());
  document.addEventListener('visibilitychange', () => {
    if (!cfg.key) return;
    if (document.visibilityState === 'visible') syncNow();
    else if (timer) { clearTimeout(timer); timer = null; flush(); }
  });
  if (cfg.key) syncNow();
}
