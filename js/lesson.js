// Übungs-Engine: baut Lektionen/Wiederholungen aus Übungsschritten und spielt sie ab.
import { ITEMS, LESSONS, PATHS } from './content.js';
import { state, save, addXP, schedule, checkBadges, strength, todayXP } from './store.js';
import { say, stopSpeaking, sfx, buzz, canSpeak, canListen, listen } from './speech.js';
import { icon } from './icons.js';

// ---- Hilfsfunktionen -----------------------------------------------------------

export const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
const words = s => s.split(/\s+/).filter(Boolean);
const strip = s => s.toLowerCase().replace(/[¿?¡!.,;:«»"„“”…()–-]/g, ' ').replace(/\s+/g, ' ').trim();
const deacc = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
const userName = () => (state.profile.name || '').trim() || 'Alex';
const fill = s => s.replace(/\{name\}/g, userName());

function lev(a, b) {
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[n];
}

// Zahlen in Wörter (für die Spracherkennung, die oft Ziffern liefert)
const U = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve', 'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve'];
const T = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
const H = { 1: 'ciento', 2: 'doscientos', 3: 'trescientos', 4: 'cuatrocientos', 5: 'quinientos', 6: 'seiscientos', 7: 'setecientos', 8: 'ochocientos', 9: 'novecientos' };
function numEs(n) {
  if (n < 30) return U[n];
  if (n < 100) return T[n - n % 10] + (n % 10 ? ' y ' + U[n % 10] : '');
  if (n === 100) return 'cien';
  if (n < 1000) return H[Math.floor(n / 100)] + (n % 100 ? ' ' + numEs(n % 100) : '');
  return String(n);
}
const digitsToWords = s => s.replace(/\d+/g, d => numEs(parseInt(d, 10)));

// Bewertung einer getippten/gebauten Antwort: 'good' | 'hard' | 'again'
export function grade(input, item) {
  const a = strip(input);
  if (!a) return { q: 'again' };
  for (const t of [item.es, ...item.alt]) {
    const b = strip(t);
    if (a === b) return { q: 'good' };
    if (deacc(a) === deacc(b)) return { q: 'hard', why: 'Achte auf die Akzente und das ñ.' };
    const allowed = b.length >= 16 ? 2 : b.length >= 6 ? 1 : 0;
    if (allowed && lev(deacc(a), deacc(b)) <= allowed) return { q: 'hard', why: 'Fast richtig – kleiner Tippfehler.' };
  }
  return { q: 'again' };
}

function similarity(heard, target) {
  const a = deacc(strip(digitsToWords(heard))), b = deacc(strip(target));
  if (!a) return 0;
  return 1 - lev(a, b) / Math.max(a.length, b.length);
}

// ---- Ablenker für Auswahlaufgaben --------------------------------------------------

function pool(item) {
  const lesson = LESSONS.get(item.lesson);
  const path = PATHS.find(p => p.id === item.path);
  const same = lesson.items;
  const near = path.lessons.flatMap(l => l.items);
  const all = [...ITEMS.values()];
  return [same, near, all];
}

function distractors(item, field, n = 3) {
  const out = [];
  const seen = new Set([strip(item[field])]);
  for (const group of pool(item)) {
    for (const c of shuffle(group)) {
      const k = strip(c[field]);
      if (c === item || seen.has(k)) continue;
      seen.add(k); out.push(c);
      if (out.length >= n) return out;
    }
  }
  return out;
}

function tileWords(item, extra = 3) {
  const target = words(item.es.replace(/[¿?¡!.,]/g, ''));
  const norm = target.map((w, i) => (i === 0 ? w.charAt(0).toLowerCase() + w.slice(1) : w));
  const have = new Set(norm.map(w => w.toLowerCase()));
  const extras = [];
  for (const group of pool(item)) {
    for (const c of shuffle(group)) {
      for (const w of words(c.es.replace(/[¿?¡!.,]/g, ''))) {
        const lw = w.toLowerCase();
        if (have.has(lw) || /\{/.test(w)) continue;
        have.add(lw); extras.push(lw);
        if (extras.length >= extra) break;
      }
      if (extras.length >= extra) break;
    }
    if (extras.length >= extra) break;
  }
  return { answer: norm, tiles: shuffle([...norm, ...extras]) };
}

// ---- Schrittauswahl ------------------------------------------------------------------

const speakAllowed = () => state.profile.speak && canListen();
const isLong = it => words(it.es).length >= 3;
const isTypeable = it => words(it.es).length <= 4 && it.es.length <= 30;

function hardStep(item, level, counters) {
  const opts = [];
  if (canSpeak()) opts.push('listen');
  if (isLong(item)) opts.push('build', 'build');
  if (isTypeable(item) && level >= 1) opts.push('type', 'type');
  if (isTypeable(item) && level === 0 && words(item.es).length <= 2) opts.push('type');
  if (speakAllowed() && words(item.es).length >= 2 && words(item.es).length <= 7 && counters.speak < 2) opts.push('speak');
  if (!opts.length) opts.push('choice');
  const type = pick(opts);
  if (type === 'speak') counters.speak++;
  if (type === 'choice') return { type: 'choice', dir: 'de-es', item };
  return { type, item };
}

function reviewStep(item) {
  const s = strength(item.key);
  const opts = [];
  if (s <= 1) { opts.push('es-de', 'de-es'); if (canSpeak()) opts.push('listen'); }
  else if (s === 2) { opts.push('de-es'); if (canSpeak()) opts.push('listen'); if (isLong(item)) opts.push('build'); if (isTypeable(item)) opts.push('type'); }
  else { if (isTypeable(item)) opts.push('type', 'type'); if (isLong(item)) opts.push('build'); if (canSpeak()) opts.push('listen'); if (!opts.length) opts.push('de-es'); }
  const t = pick(opts);
  if (t === 'es-de' || t === 'de-es') return { type: 'choice', dir: t, item, graded: true };
  return { type: t, item, graded: true };
}

export function buildLesson(lesson) {
  const level = state.lessons[lesson.id]?.level || 0;
  const items = lesson.items;
  const steps = [];
  if (level === 0 && lesson.tip) steps.push({ type: 'tip', text: lesson.tip });
  for (let c = 0; c < items.length; c += 3) {
    const chunk = items.slice(c, c + 3);
    chunk.forEach(it => { if (level === 0 || !state.srs[it.key]) steps.push({ type: 'learn', item: it }); });
    chunk.forEach((it, i) => steps.push({ type: 'choice', dir: (c + i) % 2 ? 'de-es' : 'es-de', item: it, graded: true }));
  }
  steps.push({ type: 'pairs', items: shuffle(items).slice(0, 5), graded: true });
  const counters = { speak: 0 };
  const hard = shuffle(items).slice(0, level === 0 ? Math.min(6, items.length) : items.length);
  hard.forEach(it => steps.push({ ...hardStep(it, level, counters), graded: true }));
  if (lesson.dialog) steps.push({ type: 'dialog', dialog: lesson.dialog });
  return steps;
}

export function buildReview(keys) {
  return keys.map(k => ITEMS.get(k)).filter(Boolean).map(reviewStep);
}

// ---- Ablauf -----------------------------------------------------------------------

const PRAISE = ['¡Muy bien!', '¡Genial!', '¡Perfecto!', '¡Excelente!', '¡Eso es!', '¡Qué padre!', '¡Bravo!'];
let S = null;
const $ = sel => S.root.querySelector(sel);

export function startSession(opts) {
  const root = document.getElementById('runner');
  S = {
    root, kind: opts.kind, lesson: opts.lesson || null, onExit: opts.onExit,
    steps: opts.steps, i: 0, xp: 0, graded: 0, right: 0, combo: 0, bestCombo: 0,
    first: new Map(), requeued: new Set(), started: Date.now(), speakOff: false, title: opts.title || '',
  };
  root.innerHTML = `
    <div class="run" style="--pc:${opts.color || 'var(--blue)'}">
      <header class="run-top">
        <button class="icon-btn" data-act="quit" aria-label="Beenden">${icon('close')}</button>
        <div class="bar" role="progressbar" aria-label="Fortschritt"><i></i></div>
        <span class="combo" hidden>${icon('flame', 18)}<b></b></span>
      </header>
      <main class="run-body"></main>
      <footer class="run-foot"></footer>
    </div>
    <div class="modal" hidden></div>`;
  root.hidden = false;
  document.body.classList.add('running');
  root.onclick = e => {
    const b = e.target.closest('[data-act]');
    if (!b) return;
    if (b.dataset.act === 'quit') confirmQuit();
  };
  render();
}

function confirmQuit() {
  if (S.i >= S.steps.length) return close();
  const m = $('.modal');
  m.hidden = false;
  m.innerHTML = `<div class="sheet card"><h3>Wirklich aufhören?</h3>
    <p>${S.kind === 'review' ? 'Bereits beantwortete Wiederholungen bleiben gespeichert.' : 'Der Fortschritt dieser Lektion geht verloren.'}</p>
    <div class="row"><button class="btn ghost" data-m="stay">Weiterlernen</button><button class="btn danger" data-m="quit">Beenden</button></div></div>`;
  m.onclick = e => {
    const b = e.target.closest('[data-m]');
    if (!b && e.target !== m) return;
    m.hidden = true;
    if (b && b.dataset.m === 'quit') { if (S.kind === 'review') save(); close(); }
  };
}

function close() {
  stopSpeaking();
  S.root.hidden = true;
  S.root.innerHTML = '';
  document.body.classList.remove('running');
  const cb = S.onExit;
  S = null;
  cb && cb();
}

function progress() {
  const pct = Math.min(100, (S.i / S.steps.length) * 100);
  $('.bar i').style.width = pct + '%';
  const c = $('.combo');
  c.hidden = S.combo < 3;
  c.querySelector('b').textContent = S.combo;
}

function render() {
  progress();
  if (S.i >= S.steps.length) return finish();
  const step = S.steps[S.i];
  S.keyHandler = null;
  const body = $('.run-body'), foot = $('.run-foot');
  body.className = 'run-body step-' + step.type;
  foot.className = 'run-foot';
  foot.innerHTML = '';
  body.scrollTop = 0;
  ({ tip: rTip, learn: rLearn, choice: rChoice, listen: rListen, build: rBuild, type: rType, pairs: rPairs, speak: rSpeak, dialog: rDialog })[step.type](step, body, foot);
  body.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'ease-out' });
}

function next() { S.i++; render(); }

const audioBtns = (text, big = false) => `
  <div class="audio ${big ? 'big' : ''}">
    <button class="icon-btn round" data-say="${esc(text)}" aria-label="Anhören">${icon('speaker', big ? 30 : 22)}</button>
    <button class="icon-btn round small" data-say="${esc(text)}" data-slow="1" aria-label="Langsam anhören">${icon('slow', 20)}</button>
  </div>`;

function bindSay(el) {
  el.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', ev => {
    ev.stopPropagation();
    say(b.dataset.say, { slow: !!b.dataset.slow });
    b.classList.remove('pulse'); void b.offsetWidth; b.classList.add('pulse');
  }));
}

function continueBtn(foot, label = 'Weiter') {
  foot.innerHTML = `<button class="btn primary wide" data-next>${label}</button>`;
  const b = foot.querySelector('[data-next]');
  b.onclick = next;
  setTimeout(() => b.focus({ preventScroll: true }), 50);
}

// Ergebnis einer bewerteten Aufgabe festhalten und Rückmeldung zeigen
function answer(step, q, { why = '', shown = null } = {}) {
  const ok = q !== 'again';
  const it = step.item;
  if (!step.retry) {
    S.graded++;
    if (ok) { S.right++; S.combo++; S.bestCombo = Math.max(S.bestCombo, S.combo); } else S.combo = 0;
    if (it) {
      const RANK = { again: 0, hard: 1, good: 2 };
      const prev = S.first.get(it.key);
      if (S.kind === 'lesson') {
        if (!prev || RANK[q] < RANK[prev]) S.first.set(it.key, q);
      } else if (!prev) {
        S.first.set(it.key, q);
        if (S.kind === 'review' || q === 'again') schedule(it.key, q);
        state.stats.reviews++;
      }
    }
    S.xp += q === 'good' ? 10 : q === 'hard' ? 6 : 0;
    state.stats.answers++;
    if (ok) state.stats.correct++;
  } else if (ok) { S.combo++; }
  if (!ok && !step.retry && !step.noRequeue && !S.requeued.has(S.i)) {
    S.requeued.add(S.i);
    S.steps.push({ ...step, retry: true });
  }
  sfx(ok ? 'ok' : 'bad');
  buzz(ok ? 15 : [40, 40, 40]);
  feedback(ok, it, why, shown);
}

function feedback(ok, it, why, shown) {
  const foot = $('.run-foot');
  foot.className = 'run-foot fb ' + (ok ? 'ok' : 'bad');
  const head = ok ? (why ? '¡Casi perfecto!' : pick(PRAISE)) : 'Nicht ganz …';
  foot.innerHTML = `
    <div class="fb-box">
      <div class="fb-head">${icon(ok ? 'check' : 'close', 26)}<strong>${head}</strong></div>
      ${why ? `<p class="fb-why">${esc(why)}</p>` : ''}
      ${shown ? `<p class="fb-why">Deine Antwort: <em>${esc(shown)}</em></p>` : ''}
      ${it ? `<div class="fb-sol"><button class="icon-btn round small" data-say="${esc(it.es)}" aria-label="Anhören">${icon('speaker', 20)}</button>
        <div><b lang="es">${esc(it.es)}</b><span>${esc(it.de)}</span></div></div>` : ''}
    </div>
    <button class="btn ${ok ? 'success' : 'danger'} wide" data-next>Weiter</button>`;
  bindSay(foot);
  foot.querySelector('[data-next]').onclick = next;
  setTimeout(() => foot.querySelector('[data-next]')?.focus({ preventScroll: true }), 50);
  progress();
  if (it && state.profile.autoplay) say(it.es);
}

// ---- Schritt-Renderer -------------------------------------------------------------

function rTip(step, body, foot) {
  body.innerHTML = `<div class="tipcard card">
    <div class="tip-ic">${icon('info', 30)}</div>
    <p class="kicker">Gut zu wissen</p>
    <h2>${esc(S.title)}</h2>
    <p>${esc(step.text)}</p></div>`;
  continueBtn(foot, 'Los geht’s');
}

function rLearn(step, body, foot) {
  const it = step.item;
  body.innerHTML = `
    <p class="kicker">Neu für dich</p>
    <div class="learn card">
      <span class="badge-new">neu</span>
      <h2 lang="es">${esc(it.es)}</h2>
      <p class="de">${esc(it.de)}</p>
      ${it.note ? `<p class="note">${icon('info', 16)} ${esc(it.note)}</p>` : ''}
      ${audioBtns(it.es, true)}
    </div>`;
  bindSay(body);
  continueBtn(foot);
  if (state.profile.autoplay) setTimeout(() => say(it.es), 250);
}

function optionList(options, onPick, lang) {
  return { html: `<div class="options">${options.map((o, i) => `<button class="opt" data-i="${i}" ${lang ? `lang="${lang}"` : ''}><span class="k">${i + 1}</span><span>${esc(o)}</span></button>`).join('')}</div>`, onPick };
}

function wireOptions(body, options, correctIndex, step, solutionText) {
  const btns = [...body.querySelectorAll('.opt')];
  let done = false;
  const choose = i => {
    if (done) return;
    done = true;
    btns.forEach(b => b.disabled = true);
    btns[correctIndex].classList.add('right');
    if (i !== correctIndex) { btns[i].classList.add('wrong'); btns[i].animate?.([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 240 }); }
    answer(step, i === correctIndex ? 'good' : 'again');
  };
  btns.forEach((b, i) => b.addEventListener('click', () => choose(i)));
  S.keyHandler = e => { const n = parseInt(e.key, 10); if (n >= 1 && n <= btns.length) choose(n - 1); };
}

function rChoice(step, body) {
  const it = step.item;
  const toDe = step.dir === 'es-de';
  const field = toDe ? 'de' : 'es';
  const others = distractors(it, field, 3);
  const opts = shuffle([it, ...others]);
  const ci = opts.indexOf(it);
  body.innerHTML = `
    <p class="kicker">${toDe ? 'Was bedeutet das?' : 'Wie sagt man das auf Spanisch?'}</p>
    <div class="prompt card">
      ${toDe ? `<h2 lang="es">${esc(it.es)}</h2>${audioBtns(it.es)}` : `<h2>${esc(it.de)}</h2>`}
    </div>
    ${optionList(opts.map(o => o[field]), null, toDe ? '' : 'es').html}`;
  bindSay(body);
  wireOptions(body, opts, ci, step);
  if (toDe && state.profile.autoplay) setTimeout(() => say(it.es), 200);
}

function rListen(step, body) {
  const it = step.item;
  const others = distractors(it, 'es', 3);
  const opts = shuffle([it, ...others]);
  body.innerHTML = `
    <p class="kicker">Hör genau hin – was wird gesagt?</p>
    <div class="prompt card listen-card">${audioBtns(it.es, true)}<p class="hint">Tippe auf den Lautsprecher, um es nochmal zu hören.</p></div>
    ${optionList(opts.map(o => o.es), null, 'es').html}`;
  bindSay(body);
  wireOptions(body, opts, opts.indexOf(it), step);
  setTimeout(() => say(it.es), 250);
}

function rBuild(step, body, foot) {
  const it = step.item;
  const { answer: target, tiles } = tileWords(it, Math.min(4, Math.max(2, Math.round(words(it.es).length / 2))));
  body.innerHTML = `
    <p class="kicker">Bilde den Satz auf Spanisch</p>
    <div class="prompt card"><h2>${esc(it.de)}</h2></div>
    <div class="answer-line" aria-label="Deine Antwort"></div>
    <div class="bank">${tiles.map((w, i) => `<button class="tile" data-t="${i}" lang="es">${esc(w)}</button>`).join('')}</div>`;
  foot.innerHTML = `<button class="btn primary wide" data-check disabled>Prüfen</button>`;
  const line = body.querySelector('.answer-line'), bank = body.querySelector('.bank'), check = foot.querySelector('[data-check]');
  const placed = [];
  const update = () => { check.disabled = !placed.length; };
  bank.addEventListener('click', e => {
    const t = e.target.closest('.tile'); if (!t || t.classList.contains('used')) return;
    sfx('tap');
    t.classList.add('used');
    const c = document.createElement('button');
    c.className = 'tile in'; c.textContent = t.textContent; c.lang = 'es'; c.dataset.src = t.dataset.t;
    line.appendChild(c); placed.push(c); update();
  });
  line.addEventListener('click', e => {
    const c = e.target.closest('.tile'); if (!c || check.dataset.done) return;
    bank.querySelector(`[data-t="${c.dataset.src}"]`).classList.remove('used');
    placed.splice(placed.indexOf(c), 1); c.remove(); update();
  });
  check.onclick = () => {
    check.dataset.done = 1;
    const said = placed.map(p => p.textContent).join(' ');
    const ok = strip(said) === strip(target.join(' '));
    line.classList.add(ok ? 'right' : 'wrong');
    answer(step, ok ? 'good' : 'again', { shown: ok ? null : said });
  };
}

const SPECIAL = ['á', 'é', 'í', 'ó', 'ú', 'ñ', 'ü', '¿', '¡'];

function rType(step, body, foot) {
  const it = step.item;
  body.innerHTML = `
    <p class="kicker">Schreib es auf Spanisch</p>
    <div class="prompt card"><h2>${esc(it.de)}</h2></div>
    <form class="typeform" autocomplete="off">
      <input class="typein" lang="es" inputmode="text" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Auf Spanisch …" aria-label="Antwort auf Spanisch">
      <div class="special">${SPECIAL.map(c => `<button type="button" class="key" data-c="${c}">${c}</button>`).join('')}</div>
    </form>`;
  foot.innerHTML = `<button class="btn primary wide" data-check disabled>Prüfen</button>`;
  const input = body.querySelector('.typein'), check = foot.querySelector('[data-check]');
  input.addEventListener('input', () => { check.disabled = !input.value.trim(); });
  body.querySelector('.special').addEventListener('click', e => {
    const k = e.target.closest('.key'); if (!k) return;
    const s = input.selectionStart ?? input.value.length, en = input.selectionEnd ?? s;
    input.value = input.value.slice(0, s) + k.dataset.c + input.value.slice(en);
    input.focus(); input.setSelectionRange(s + 1, s + 1);
    check.disabled = !input.value.trim();
  });
  const submit = () => {
    if (check.disabled || check.dataset.done) return;
    check.dataset.done = 1; input.disabled = true;
    const r = grade(input.value, it);
    input.classList.add(r.q === 'again' ? 'wrong' : 'right');
    answer(step, r.q, { why: r.why, shown: r.q === 'again' ? input.value : null });
  };
  body.querySelector('form').addEventListener('submit', e => { e.preventDefault(); submit(); });
  check.onclick = submit;
  setTimeout(() => input.focus({ preventScroll: true }), 150);
}

function rPairs(step, body, foot) {
  const items = step.items;
  const left = shuffle(items), right = shuffle(items);
  body.innerHTML = `
    <p class="kicker">Finde die Paare</p>
    <div class="pairs">
      <div class="col">${left.map(it => `<button class="pair" data-k="${esc(it.key)}" data-side="es" lang="es">${esc(it.es)}</button>`).join('')}</div>
      <div class="col">${right.map(it => `<button class="pair" data-k="${esc(it.key)}" data-side="de">${esc(it.de)}</button>`).join('')}</div>
    </div>`;
  let sel = null, matched = 0, mistakes = 0;
  body.querySelector('.pairs').addEventListener('click', e => {
    const b = e.target.closest('.pair'); if (!b || b.classList.contains('done')) return;
    if (b.dataset.side === 'es') say(b.textContent);
    if (!sel || sel.dataset.side === b.dataset.side) {
      sel && sel.classList.remove('sel');
      sel = b; b.classList.add('sel'); sfx('tap'); return;
    }
    if (sel.dataset.k === b.dataset.k) {
      [sel, b].forEach(x => { x.classList.remove('sel'); x.classList.add('done'); x.disabled = true; });
      sel = null;
      matched++; sfx('ok'); buzz(10);
      if (matched === items.length) {
        S.graded++; if (!mistakes) { S.right++; S.combo++; } else S.combo = 0;
        S.xp += mistakes ? 5 : 10;
        setTimeout(() => {
          foot.className = 'run-foot fb ok';
          foot.innerHTML = `<div class="fb-box"><div class="fb-head">${icon('check', 26)}<strong>${mistakes ? '¡Bien hecho!' : '¡Perfecto!'}</strong></div>
            <p class="fb-why">${mistakes ? `Alle Paare gefunden – mit ${mistakes} Fehlversuch${mistakes > 1 ? 'en' : ''}.` : 'Alle Paare auf Anhieb gefunden.'}</p></div>
            <button class="btn success wide" data-next>Weiter</button>`;
          foot.querySelector('[data-next]').onclick = next;
          progress();
        }, 300);
      }
    } else {
      mistakes++; sfx('bad'); buzz(30);
      const a = sel; sel = null;
      [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('miss'); setTimeout(() => x.classList.remove('miss'), 450); });
    }
  });
}

function rSpeak(step, body, foot) {
  const it = step.item;
  if (S.speakOff || !speakAllowed()) {
    // Ersatz: Hörübung
    step.type = canSpeak() ? 'listen' : 'choice';
    step.dir = 'de-es';
    body.className = 'run-body step-' + step.type;
    return (canSpeak() ? rListen : rChoice)(step, body, foot);
  }
  body.innerHTML = `
    <p class="kicker">Sprich den Satz nach</p>
    <div class="prompt card"><h2 lang="es">${esc(it.es)}</h2><p class="de">${esc(it.de)}</p>${audioBtns(it.es)}</div>
    <div class="mic-wrap"><button class="mic" aria-label="Aufnahme starten">${icon('mic', 40)}</button><p class="mic-status">Tippe aufs Mikrofon und sprich.</p></div>`;
  foot.innerHTML = `<button class="btn ghost wide" data-skip>Gerade kann ich nicht sprechen</button>`;
  bindSay(body);
  const mic = body.querySelector('.mic'), status = body.querySelector('.mic-status');
  let busy = false;
  mic.onclick = async () => {
    if (busy) { listen.stop && listen.stop(); return; }
    busy = true; stopSpeaking();
    mic.classList.add('rec'); status.textContent = 'Ich höre zu …';
    try {
      const alts = await listen();
      busy = false; mic.classList.remove('rec');
      if (!alts.length) { status.textContent = 'Ich habe nichts gehört. Versuch es nochmal.'; return; }
      const best = alts.map(a => [a, similarity(a, it.es)]).sort((x, y) => y[1] - x[1])[0];
      const ok = best[1] >= 0.6;
      S.graded++;
      if (ok) { S.right++; S.xp += 10; }
      answer({ ...step, retry: true, noRequeue: true }, ok ? 'good' : 'again', { why: ok ? `Erkannt: „${best[0]}“` : 'Hör dir den Satz nochmal an und sprich langsam und deutlich.', shown: ok ? null : best[0] });
    } catch (err) {
      busy = false; mic.classList.remove('rec');
      if (/not-allowed|service-not-allowed|unsupported/.test(err.message)) {
        S.speakOff = true;
        status.textContent = 'Kein Zugriff aufs Mikrofon – Sprechübungen werden übersprungen.';
        continueBtn(foot);
      } else status.textContent = 'Das hat nicht geklappt. Versuch es nochmal.';
    }
  };
  foot.querySelector('[data-skip]').onclick = () => { S.speakOff = true; next(); };
}

function rDialog(step, body, foot) {
  const d = step.dialog;
  const npcInitial = d.npc.charAt(0).toUpperCase();
  body.innerHTML = `
    <p class="kicker">Gespräch · ${esc(d.title)}</p>
    <div class="chat" aria-live="polite"></div>`;
  const chat = body.querySelector('.chat');
  let li = 0, mistakes = 0, lineMiss = false;

  const bubble = (who, es, de) => {
    const el = document.createElement('div');
    el.className = 'msg ' + who;
    el.innerHTML = `${who === 'npc' ? `<span class="av" title="${esc(d.npc)}">${esc(npcInitial)}</span>` : ''}
      <div class="bub"><p lang="es">${esc(es)}</p><p class="tr" hidden>${esc(de)}</p>
      <div class="bub-tools"><button class="mini" data-say="${esc(es)}" aria-label="Anhören">${icon('speaker', 16)}</button>
      <button class="mini" data-tr aria-label="Übersetzung zeigen">DE</button></div></div>`;
    chat.appendChild(el);
    bindSay(el);
    el.querySelector('[data-tr]').onclick = () => { const t = el.querySelector('.tr'); t.hidden = !t.hidden; };
    el.animate?.([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 250, easing: 'ease-out' });
    el.scrollIntoView({ behavior: 'smooth', block: 'end' });
    return el;
  };

  const step2 = () => {
    if (li >= d.lines.length) {
      state.stats.dialogs++;
      S.graded++; if (!mistakes) { S.right++; }
      foot.className = 'run-foot fb ok';
      foot.innerHTML = `<div class="fb-box"><div class="fb-head">${icon('chat', 26)}<strong>¡Conversación completada!</strong></div>
        <p class="fb-why">${mistakes ? `Gespräch gemeistert – ${mistakes} Mal danebengelegen.` : 'Ohne einen Fehler – wie ein Local!'}</p></div>
        <button class="btn success wide" data-next>Weiter</button>`;
      foot.querySelector('[data-next]').onclick = next;
      sfx('ok');
      return;
    }
    const line = d.lines[li];
    if (line[0] === 'npc') {
      const es = fill(line[1]), de = fill(line[2]);
      bubble('npc', es, de);
      say(es);
      li++;
      setTimeout(step2, 350);
      return;
    }
    // Eigener Zug: Optionen zeigen
    const opts = line.slice(1).map(([es, de], i) => ({ es: fill(es), de: fill(de), ok: i === 0 }));
    const shown = shuffle(opts);
    lineMiss = false;
    foot.className = 'run-foot choices';
    foot.innerHTML = `<p class="kicker">Deine Antwort:</p><div class="options">${shown.map((o, i) => `<button class="opt" data-i="${i}" lang="es"><span class="k">${i + 1}</span><span>${esc(o.es)}<small hidden>${esc(o.de)}</small></span></button>`).join('')}</div>`;
    const btns = [...foot.querySelectorAll('.opt')];
    const choose = i => {
      const o = shown[i], b = btns[i];
      if (b.disabled) return;
      if (o.ok) {
        btns.forEach(x => x.disabled = true);
        sfx('ok'); buzz(15);
        if (!lineMiss) S.xp += 5;
        S.keyHandler = null;
        foot.innerHTML = '';
        bubble('me', o.es, o.de);
        say(o.es);
        li++;
        setTimeout(step2, Math.min(3800, 700 + o.es.length * 55));
      } else {
        mistakes++; lineMiss = true;
        sfx('bad'); buzz([40, 40, 40]);
        b.disabled = true; b.classList.add('wrong');
        b.querySelector('small').hidden = false;
        b.animate?.([{ transform: 'translateX(-6px)' }, { transform: 'translateX(6px)' }, { transform: 'none' }], { duration: 240 });
      }
    };
    btns.forEach((b, i) => b.addEventListener('click', () => choose(i)));
    S.keyHandler = e => { const n = parseInt(e.key, 10); if (n >= 1 && n <= btns.length) choose(n - 1); };
    foot.scrollIntoView?.({ block: 'end' });
  };
  step2();
}

// ---- Abschluss -------------------------------------------------------------------------

function finish() {
  stopSpeaking();
  const acc = S.graded ? Math.round((S.right / S.graded) * 100) : 100;
  const perfect = S.graded > 0 && S.right === S.graded && S.requeued.size === 0;
  let title = '¡Repaso completado!', sub = 'Wiederholung geschafft';
  let levelUp = 0;
  if (S.kind === 'lesson') {
    const l = S.lesson;
    for (const it of l.items) schedule(it.key, S.first.get(it.key) || 'good');
    const prev = state.lessons[l.id] || { level: 0, best: 0 };
    levelUp = Math.min(3, prev.level + 1);
    state.lessons[l.id] = { level: levelUp, best: Math.max(prev.best || 0, acc), at: Date.now() };
    S.xp += 20 + (perfect ? 15 : 0);
    if (perfect) state.stats.perfect++;
    title = '¡Lección completada!';
    sub = l.title;
  } else if (S.kind === 'dialog') {
    S.xp += 10;
    title = '¡Conversación completada!';
    sub = S.title;
  } else {
    S.xp += 10;
  }
  const before = todayXP();
  addXP(S.xp);
  const goalHit = before < state.profile.goal && todayXP() >= state.profile.goal;
  const badges = checkBadges(true);
  save();
  sfx('win');
  const medal = ['', 'Bronze', 'Silber', 'Gold'][levelUp] || '';
  const mins = Math.max(1, Math.round((Date.now() - S.started) / 60000));
  $('.run-body').className = 'run-body step-done';
  $('.run-body').innerHTML = `
    <div class="done">
      <div class="stamp lvl${levelUp}" aria-hidden="true">
        <svg viewBox="0 0 120 120"><defs><path id="arc" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0"/></defs>
        <circle cx="60" cy="60" r="56" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="6 5"/>
        <circle cx="60" cy="60" r="36" fill="none" stroke="currentColor" stroke-width="2.5"/>
        <text font-size="11" font-weight="900" letter-spacing="2" fill="currentColor"><textPath href="#arc">¡VAMOS! · ¡VAMOS! · ¡VAMOS! ·</textPath></text></svg>
        <span>${icon(S.kind === 'lesson' ? 'crown' : 'repeat', 40)}</span>
      </div>
      <h1>${title}</h1>
      <p class="sub">${esc(sub)}${medal ? ` · Stufe ${medal}` : ''}</p>
      <div class="stats3">
        <div><b>+${S.xp}</b><span>XP</span></div>
        <div><b>${acc}%</b><span>Treffer</span></div>
        <div><b>${mins}</b><span>Min.</span></div>
      </div>
      ${goalHit ? `<p class="goal-hit">${icon('flame', 20)} Tagesziel erreicht! Deine Serie wächst.</p>` : ''}
      ${badges.map(b => `<div class="earned card">${icon(b.icon, 26)}<div><b>Neues Abzeichen: ${esc(b.title)}</b><span>${esc(b.text)}</span></div></div>`).join('')}
    </div>`;
  const foot = $('.run-foot');
  foot.className = 'run-foot';
  foot.innerHTML = `<button class="btn primary wide" data-done>Weiter</button>`;
  foot.querySelector('[data-done]').onclick = close;
  confetti(S.root);
}

function confetti(root) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = document.createElement('canvas');
  c.className = 'confetti';
  root.querySelector('.run').appendChild(c);
  const ctx = c.getContext('2d');
  const W = c.width = c.offsetWidth * devicePixelRatio, Hh = c.height = c.offsetHeight * devicePixelRatio;
  const colors = ['#ffc533', '#2453d4', '#e8542a', '#0e8a7f', '#c2307a', '#ffffff'];
  const parts = Array.from({ length: 110 }, () => ({
    x: W / 2 + (Math.random() - 0.5) * W * 0.3, y: Hh * 0.3, vx: (Math.random() - 0.5) * 14 * devicePixelRatio,
    vy: (-Math.random() * 14 - 4) * devicePixelRatio, r: (4 + Math.random() * 5) * devicePixelRatio,
    c: pick(colors), a: Math.random() * 6, va: (Math.random() - 0.5) * 0.3,
  }));
  let t = 0;
  const tick = () => {
    ctx.clearRect(0, 0, W, Hh);
    parts.forEach(p => {
      p.vy += 0.45 * devicePixelRatio; p.x += p.vx; p.y += p.vy; p.vx *= 0.99; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); ctx.restore();
    });
    if (++t < 160) requestAnimationFrame(tick); else c.remove();
  };
  tick();
}

// Tastatur: Enter = Weiter/Prüfen, Ziffern = Antwort wählen
document.addEventListener('keydown', e => {
  if (!S) return;
  if (e.key === 'Escape') { const m = S.root.querySelector('.modal'); if (m && !m.hidden) m.hidden = true; else confirmQuit(); return; }
  const inInput = e.target.matches('input');
  if (e.key === 'Enter' && !inInput) {
    const b = S.root.querySelector('[data-next], [data-check]:not([disabled]), [data-done]');
    if (b) { e.preventDefault(); b.click(); }
    return;
  }
  if (!inInput && S.keyHandler && !S.root.querySelector('.run-foot.fb')) S.keyHandler(e);
});
