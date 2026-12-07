// Zustand, Speicherung, Wiederholungsplan (Spaced Repetition), XP, Serie, Abzeichen.
import { PATHS, ITEMS, LESSONS } from './content.js';

const KEY = 'vamos-state-v1';
const DAY = 86400000;

const fresh = () => ({
  v: 1,
  updatedAt: 0,
  epoch: 0,                       // Zeitpunkt des letzten Zurücksetzens/Imports (für den Geräte-Sync)
  profileAt: 0,                   // letzte Änderung der Einstellungen (für den Geräte-Sync)
  profile: { name: '', goal: 50, variant: 'es-MX', rate: 0.9, sfx: true, autoplay: true, speak: true, onboarded: false },
  xp: 0,
  days: {},                       // 'YYYY-MM-DD' → XP an diesem Tag
  streak: { count: 0, last: '', best: 0 },
  lessons: {},                    // lessonId → { level, best, at }
  srs: {},                        // itemKey → { i: Intervall (Tage), e: Leichtigkeit, d: fällig (ms), r: Wdh., l: Fehler, t: zuletzt geübt (ms) }
  stats: { answers: 0, correct: 0, reviews: 0, dialogs: 0, perfect: 0 },
  badges: {},                     // badgeId → Zeitstempel
  favs: {},
});

export let state = load();
let profileSeen = JSON.stringify(state.profile);
const listeners = new Set();
export const onChange = fn => listeners.add(fn);

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return merge(fresh(), JSON.parse(raw));
  } catch (e) { /* kein Speicher verfügbar */ }
  return fresh();
}

function merge(base, data) {
  for (const k of Object.keys(data || {})) {
    if (base[k] && typeof base[k] === 'object' && !Array.isArray(base[k]) && typeof data[k] === 'object') {
      base[k] = { ...base[k], ...data[k] };
    } else base[k] = data[k];
  }
  return base;
}

export function save() {
  state.updatedAt = Date.now();
  const p = JSON.stringify(state.profile);
  if (p !== profileSeen) { state.profileAt = state.updatedAt; profileSeen = p; }
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignorieren */ }
  listeners.forEach(fn => fn(state, 'local'));
}

// Ersetzt den Stand komplett (Sicherung laden). Gilt beim Geräte-Sync als neuer Ausgangspunkt.
export function replaceState(data) {
  state = merge(fresh(), data);
  state.epoch = Date.now();
  save();
}

export function resetState() {
  const profile = state.profile;
  state = fresh();
  state.profile = { ...profile };
  state.epoch = Date.now();
  save();
}

// Übernimmt einen abgeglichenen Stand vom Geräte-Sync (ohne ihn erneut als lokale Änderung zu melden).
export function applySynced(data) {
  state = merge(fresh(), data);
  profileSeen = JSON.stringify(state.profile);
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignorieren */ }
  listeners.forEach(fn => fn(state, 'sync'));
}

// Zwei Lernstände zusammenführen (Handy + Tablet). Es geht nichts verloren:
// pro Wort gilt die zuletzt geübte Version, sonst jeweils das Beste aus beiden.
// Wurde auf einem Gerät zurückgesetzt oder eine Sicherung geladen (epoch), gilt dieser Stand komplett –
// außer beim ersten Verbinden eines Geräts (join), dann wird immer zusammengeführt.
export function combine(x, y, { join = false } = {}) {
  const a = merge(fresh(), JSON.parse(JSON.stringify(x)));
  const b = merge(fresh(), JSON.parse(JSON.stringify(y)));
  if (!join && a.epoch !== b.epoch) return a.epoch > b.epoch ? a : b;
  const newer = b.profileAt > a.profileAt ? b : a;
  const out = fresh();
  out.profileAt = Math.max(a.profileAt, b.profileAt);
  const keys = (p, q) => new Set([...Object.keys(p || {}), ...Object.keys(q || {})]);
  out.epoch = Math.max(a.epoch, b.epoch);
  out.updatedAt = Math.max(a.updatedAt, b.updatedAt);
  out.profile = { ...newer.profile, onboarded: !!(a.profile.onboarded || b.profile.onboarded), name: newer.profile.name || a.profile.name || b.profile.name };
  const rank = c => [c.t || 0, (c.r || 0) + (c.l || 0), c.d || 0];
  const later = (p, q) => { const rp = rank(p), rq = rank(q); for (let i = 0; i < 3; i++) if (rp[i] !== rq[i]) return rq[i] > rp[i] ? q : p; return p; };
  for (const k of keys(a.srs, b.srs)) {
    const p = a.srs[k], q = b.srs[k];
    out.srs[k] = !p ? q : !q ? p : later(p, q);
  }
  for (const k of keys(a.lessons, b.lessons)) {
    const p = a.lessons[k] || {}, q = b.lessons[k] || {};
    out.lessons[k] = { ...p, ...q, level: Math.max(p.level || 0, q.level || 0), best: Math.max(p.best || 0, q.best || 0), at: Math.max(p.at || 0, q.at || 0) };
  }
  for (const k of keys(a.days, b.days)) out.days[k] = Math.max(a.days[k] || 0, b.days[k] || 0);
  for (const k of keys(a.stats, b.stats)) out.stats[k] = Math.max(a.stats[k] || 0, b.stats[k] || 0);
  for (const k of keys(a.badges, b.badges)) out.badges[k] = Math.min(a.badges[k] || Infinity, b.badges[k] || Infinity);
  for (const k of keys(a.favs, b.favs)) if (a.favs[k] || b.favs[k]) out.favs[k] = 1;
  const sum = Object.values(out.days).reduce((n, v) => n + v, 0);
  out.xp = Math.max(a.xp, b.xp, sum);
  const learnedDays = Object.keys(out.days).filter(k => out.days[k] > 0).sort();
  const last = learnedDays[learnedDays.length - 1] || '';
  let count = 0;
  for (let t = last ? Date.parse(last + 'T12:00:00') : 0; last && out.days[dayKey(t)] > 0; t -= DAY) count++;
  out.streak = { count, last, best: Math.max(a.streak.best || 0, b.streak.best || 0, count) };
  return out;
}

// ---- Datum ------------------------------------------------------------------

export function dayKey(t = Date.now()) {
  const d = new Date(t);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
const yesterdayKey = () => dayKey(Date.now() - DAY);

export function todayXP() { return state.days[dayKey()] || 0; }

export function currentStreak() {
  const { count, last } = state.streak;
  return (last === dayKey() || last === yesterdayKey()) ? count : 0;
}

// ---- XP & Serie --------------------------------------------------------------

export function addXP(n) {
  if (!n) return;
  const today = dayKey();
  state.xp += n;
  state.days[today] = (state.days[today] || 0) + n;
  if (state.streak.last !== today) {
    state.streak.count = state.streak.last === yesterdayKey() ? state.streak.count + 1 : 1;
    state.streak.last = today;
    state.streak.best = Math.max(state.streak.best, state.streak.count);
  }
}

export const LEVELS = [
  [0, 'Turista'], [100, 'Viajero'], [250, 'Mochilero'], [500, 'Explorador'], [900, 'Aventurero'],
  [1400, 'Trotamundos'], [2000, 'Conversador'], [2800, 'Casi local'], [3800, 'Local'], [5000, 'Maestro'], [7000, 'Leyenda'],
];

export function levelInfo(xp = state.xp) {
  let i = 0;
  while (i + 1 < LEVELS.length && xp >= LEVELS[i + 1][0]) i++;
  const [from, title] = LEVELS[i];
  const to = LEVELS[i + 1] ? LEVELS[i + 1][0] : from;
  return { level: i + 1, title, from, to, pct: to > from ? (xp - from) / (to - from) : 1 };
}

// ---- Wiederholungsplan --------------------------------------------------------

const jitter = days => days * (0.9 + Math.random() * 0.2);

// quality: 'good' (sofort richtig), 'hard' (richtig mit Tippfehler/Akzent), 'again' (falsch)
export function schedule(key, quality, now = Date.now()) {
  const c = state.srs[key] || { i: 0, e: 2.5, d: now, r: 0, l: 0 };
  if (quality === 'again') {
    c.l += 1;
    c.e = Math.max(1.3, c.e - 0.2);
    c.i = 0.2;                                 // ca. 5 Stunden
  } else if (quality === 'hard') {
    c.e = Math.max(1.3, c.e - 0.1);
    c.i = c.i < 1 ? 1 : Math.max(1, c.i * 1.3);
    c.r += 1;
  } else {
    c.i = c.i < 1 ? 1 : c.i < 3 ? 3 : c.i * c.e;
    c.e = Math.min(3, c.e + 0.05);
    c.r += 1;
  }
  c.i = Math.min(c.i, 180);
  c.d = now + jitter(c.i) * DAY;
  c.t = now;
  state.srs[key] = c;
}

export function learnedKeys() { return Object.keys(state.srs).filter(k => ITEMS.has(k)); }

export function dueKeys(now = Date.now()) {
  return learnedKeys().filter(k => state.srs[k].d <= now).sort((a, b) => state.srs[a].d - state.srs[b].d);
}

export function nextDue() {
  const ds = learnedKeys().map(k => state.srs[k].d).filter(d => d > Date.now());
  return ds.length ? Math.min(...ds) : null;
}

// Stärke 0–4: neu, lernend, im Aufbau, gefestigt, sitzt
export function strength(key) {
  const c = state.srs[key];
  if (!c) return 0;
  if (c.i < 1) return 1;
  if (c.i < 4) return 2;
  if (c.i < 21) return 3;
  return 4;
}

export function weakestKeys(n) {
  return learnedKeys()
    .sort((a, b) => (state.srs[a].i - state.srs[a].l) - (state.srs[b].i - state.srs[b].l))
    .slice(0, n);
}

// ---- Lektionen ----------------------------------------------------------------

export function lessonLevel(id) { return state.lessons[id]?.level || 0; }

export function pathProgress(path) {
  const done = path.lessons.filter(l => lessonLevel(l.id) > 0).length;
  return { done, total: path.lessons.length, complete: done === path.lessons.length };
}

export function nextLesson() {
  for (const p of PATHS) for (const l of p.lessons) if (!lessonLevel(l.id)) return l;
  // alles einmal gemacht → Lektion mit niedrigster Stufe
  let best = null;
  for (const l of LESSONS.values()) if (!best || lessonLevel(l.id) < lessonLevel(best.id)) best = l;
  return best;
}

// ---- Abzeichen ----------------------------------------------------------------

export const BADGES = [
  { id: 'primer-paso', title: 'Erster Schritt', text: 'Erste Lektion geschafft', icon: 'flag', test: s => Object.keys(s.lessons).length >= 1 },
  { id: 'racha-3', title: 'Dranbleiber', text: '3 Tage in Folge gelernt', icon: 'flame', test: s => s.streak.best >= 3 },
  { id: 'racha-7', title: 'Eine Woche!', text: '7 Tage in Folge gelernt', icon: 'flame', test: s => s.streak.best >= 7 },
  { id: 'racha-30', title: 'Unaufhaltsam', text: '30 Tage in Folge gelernt', icon: 'flame', test: s => s.streak.best >= 30 },
  { id: 'palabras-50', title: 'Wortsammler', text: '50 Wörter & Sätze gelernt', icon: 'book', test: () => learnedKeys().length >= 50 },
  { id: 'palabras-150', title: 'Wortschatz', text: '150 Wörter & Sätze gelernt', icon: 'book', test: () => learnedKeys().length >= 150 },
  { id: 'palabras-all', title: 'Sprachführer im Kopf', text: 'Alle Wörter & Sätze gelernt', icon: 'book', test: () => learnedKeys().length >= ITEMS.size },
  { id: 'perfecto', title: '¡Perfecto!', text: 'Lektion ohne Fehler', icon: 'star', test: s => s.stats.perfect >= 1 },
  { id: 'charlas-10', title: 'Plaudertasche', text: '10 Gespräche geführt', icon: 'chat', test: s => s.stats.dialogs >= 10 },
  { id: 'repaso-100', title: 'Gedächtniskünstler', text: '100 Wiederholungen', icon: 'repeat', test: s => s.stats.reviews >= 100 },
  { id: 'oro', title: 'Goldstandard', text: 'Eine Lektion auf Gold', icon: 'crown', test: s => Object.values(s.lessons).some(l => l.level >= 3) },
  { id: 'madrugador', title: 'Frühaufsteher', text: 'Vor 8 Uhr gelernt', icon: 'sun', test: () => false },
  { id: 'noctambulo', title: 'Nachteule', text: 'Nach 22 Uhr gelernt', icon: 'moon', test: () => false },
];

export function checkBadges(afterSession = false) {
  const earned = [];
  const h = new Date().getHours();
  const extra = { madrugador: afterSession && h >= 4 && h < 8, noctambulo: afterSession && (h >= 22 || h < 4) };
  for (const b of BADGES) {
    if (state.badges[b.id]) continue;
    if (b.test(state) || extra[b.id]) { state.badges[b.id] = Date.now(); earned.push(b); }
  }
  return earned;
}

// ---- Synchronisation in der Claude-Vorschau (optional) -------------------------
// Läuft die App als Claude-Artefakt, wird der Fortschritt zusätzlich im Konto gespeichert,
// damit er zwischen Handy und Tablet mitkommt. Überall sonst: nur lokal.

let remote = null;
let writing = Promise.resolve();
let timer = null;

export async function initRemote(onLoaded) {
  try {
    if (!window.claude || typeof window.claude.use !== 'function') return;
    const [db, user] = await Promise.all([window.claude.use('db'), window.claude.use('user')]);
    if (!db || !user) return;
    const id = await user.id();
    if (!id) return;
    const ref = db.doc(`data/users/${id}/progress`);
    const snap = await ref.get();
    const data = snap.exists ? snap.data() : null;
    if (data && data.state) {
      const theirs = JSON.parse(data.state);
      if ((theirs.updatedAt || 0) > (state.updatedAt || 0)) {
        state = merge(fresh(), theirs);
        try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* */ }
        onLoaded && onLoaded();
      }
    }
    remote = ref;
    const push = () => {
      const body = { state: JSON.stringify(state), at: state.updatedAt };
      writing = writing.then(() => remote.set(body)).catch(() => {});
    };
    if (!data || (state.updatedAt || 0) > (JSON.parse(data.state || '{}').updatedAt || 0)) push();
    onChange(() => { clearTimeout(timer); timer = setTimeout(push, 1500); });
  } catch (e) { remote = null; }
}
