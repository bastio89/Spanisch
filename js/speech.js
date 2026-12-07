// Aussprache (Sprachausgabe), Spracherkennung und Soundeffekte.
import { state } from './store.js';

// ---- Sprachausgabe ------------------------------------------------------------

const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
let voices = [];
const loadVoices = () => { if (synth) voices = synth.getVoices(); };
if (synth) {
  loadVoices();
  if ('onvoiceschanged' in synth) synth.onvoiceschanged = loadVoices;
}

export const canSpeak = () => !!synth;

const tag = v => (v.lang || '').replace('_', '-').toLowerCase();
const GOOD = /(google|premium|enhanced|natural|neural|mónica|monica|paulina|jorge|juan|helena|lucia|lucía|elvira|dalia|alvaro|álvaro)/i;

export function spanishVoices() {
  return voices.filter(v => tag(v).startsWith('es'));
}

function pickVoice() {
  const want = (state.profile.variant || 'es-MX').toLowerCase();
  const es = spanishVoices();
  if (state.profile.voice) {
    const chosen = es.find(v => v.voiceURI === state.profile.voice);
    if (chosen) return chosen;
  }
  const region = es.filter(v => tag(v) === want);
  const latam = want === 'es-mx' ? es.filter(v => /es-(mx|us|419|co|ar)/.test(tag(v))) : [];
  return region.find(v => GOOD.test(v.name)) || region[0] || latam[0] || es.find(v => GOOD.test(v.name)) || es[0] || null;
}

export function cleanForSpeech(text) {
  return text.replace(/[«»"„“”]/g, '').replace(/…/g, ', ').replace(/\s\/\s/g, ', ').replace(/\(.*?\)/g, '');
}

export function say(text, { slow = false } = {}) {
  if (!synth || !text) return;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(cleanForSpeech(text));
    u.lang = state.profile.variant || 'es-MX';
    const v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang; }
    u.rate = slow ? 0.55 : (state.profile.rate || 0.9);
    synth.speak(u);
  } catch (e) { /* ignorieren */ }
}

export function stopSpeaking() { try { synth && synth.cancel(); } catch (e) { /* */ } }

// ---- Spracherkennung ----------------------------------------------------------

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const canListen = () => !!SR;

export function listen() {
  return new Promise((resolve, reject) => {
    if (!SR) return reject(new Error('unsupported'));
    let done = false;
    const r = new SR();
    r.lang = state.profile.variant || 'es-MX';
    r.interimResults = false;
    r.maxAlternatives = 5;
    r.onresult = e => {
      done = true;
      resolve(Array.from(e.results[0] || []).map(a => a.transcript));
    };
    r.onerror = e => { if (!done) { done = true; reject(new Error(e.error || 'error')); } };
    r.onend = () => { if (!done) { done = true; resolve([]); } };
    try { r.start(); } catch (e) { done = true; reject(e); }
    listen.stop = () => { try { r.stop(); } catch (e) { /* */ } };
  });
}

// ---- Soundeffekte ---------------------------------------------------------------

let ctx = null;
function ac() {
  if (!ctx) {
    const C = window.AudioContext || window.webkitAudioContext;
    if (!C) return null;
    ctx = new C();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', vol = 0.18) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t = c.currentTime + start;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(c.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export function sfx(kind) {
  if (!state.profile.sfx) return;
  try {
    if (kind === 'ok') { tone(660, 0, 0.12); tone(990, 0.09, 0.2); }
    else if (kind === 'bad') { tone(220, 0, 0.18, 'triangle', 0.2); tone(165, 0.12, 0.25, 'triangle', 0.2); }
    else if (kind === 'tap') tone(520, 0, 0.06, 'sine', 0.08);
    else if (kind === 'win') [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.3, 'sine', 0.16));
  } catch (e) { /* */ }
}

// Haptisches Feedback, wo verfügbar
export function buzz(ms = 30) { try { navigator.vibrate && navigator.vibrate(ms); } catch (e) { /* */ } }
