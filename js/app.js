// Oberfläche: Ansichten, Navigation, Onboarding, Einstellungen.
import { PATHS, ITEMS, LESSONS, TOTAL_ITEMS } from './content.js';
import {
  state, save, onChange, replaceState, resetState, todayXP, currentStreak, levelInfo, dueKeys, nextDue,
  learnedKeys, strength, weakestKeys, lessonLevel, pathProgress, nextLesson, BADGES, checkBadges, dayKey, initRemote,
} from './store.js';
import { say, sfx, canSpeak, canListen, spanishVoices } from './speech.js';
import { startSession, buildLesson, buildReview, esc } from './lesson.js';
import { icon } from './icons.js';
import { startSync, syncAvailable, syncInfo, onSync, formatKey, enableSync, connectSync, disableSync, syncNow } from './sync.js';

const app = document.getElementById('app');
const VIEWS = ['lernen', 'wiederholen', 'sprachfuehrer', 'profil'];
const REVIEW_BATCH = 15;
let view = 'lernen';
let phraseFilter = { q: '', path: 'alle' };
let installEvent = null;

// ---- Navigation ---------------------------------------------------------------------

function route() {
  const h = (location.hash || '').slice(1);
  view = VIEWS.includes(h) ? h : 'lernen';
  render();
}

function go(v) {
  if (location.hash.slice(1) === v) route();
  else location.hash = v;
}

function render() {
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.v === view));
  ({ lernen: vHome, wiederholen: vReview, sprachfuehrer: vPhrases, profil: vProfile })[view]();
  updateBadge();
}

function updateBadge() {
  const n = dueKeys().length;
  const dot = document.querySelector('.nav [data-v="wiederholen"] .dot');
  if (dot) { dot.hidden = !n; dot.textContent = n > 99 ? '99+' : n; }
  try { if (navigator.setAppBadge) n ? navigator.setAppBadge(n) : navigator.clearAppBadge(); } catch (e) { /* */ }
}

function toast(html, ms = 3200) {
  const t = document.getElementById('toast');
  t.innerHTML = html;
  t.hidden = false;
  t.classList.remove('show'); void t.offsetWidth; t.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => { t.classList.remove('show'); setTimeout(() => (t.hidden = true), 300); }, ms);
}

// ---- Sitzungen starten ---------------------------------------------------------------

function startLesson(lesson) {
  closeSheet();
  startSession({
    kind: 'lesson', lesson, title: lesson.title, color: lesson.path.color,
    steps: buildLesson(lesson), onExit: render,
  });
}

function startDialog(lesson) {
  closeSheet();
  startSession({
    kind: 'dialog', lesson, title: lesson.dialog.title, color: lesson.path.color,
    steps: [{ type: 'dialog', dialog: lesson.dialog }], onExit: render,
  });
}

function startReview(practice = false) {
  const keys = practice ? weakestKeys(10) : dueKeys().slice(0, REVIEW_BATCH);
  if (!keys.length) return;
  startSession({ kind: practice ? 'practice' : 'review', steps: buildReview(keys), onExit: render, title: 'Wiederholen' });
}

// ---- Startseite ------------------------------------------------------------------------

function sunScene(pct) {
  const p = Math.max(0, Math.min(1, pct));
  const y = 128 - 80 * p;
  const done = p >= 1;
  const rays = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2;
    return `<line x1="${(110 + Math.cos(a) * 38).toFixed(1)}" y1="${(y + Math.sin(a) * 38).toFixed(1)}" x2="${(110 + Math.cos(a) * 48).toFixed(1)}" y2="${(y + Math.sin(a) * 48).toFixed(1)}"/>`;
  }).join('');
  return `<svg class="scene" viewBox="0 0 220 120" role="img" aria-label="Tagesziel-Sonne: ${todayXP()} von ${state.profile.goal} XP">
    <defs>
      <radialGradient id="glow"><stop offset="0" stop-color="#fff4c7" stop-opacity=".95"/><stop offset="1" stop-color="#ffc533" stop-opacity="0"/></radialGradient>
      <linearGradient id="sunfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe17a"/><stop offset="1" stop-color="#ffb21f"/></linearGradient>
    </defs>
    <circle cx="110" cy="${y}" r="64" fill="url(#glow)"/>
    <g class="rays ${done ? 'spin' : ''}" stroke="#ffd34d" stroke-width="5" stroke-linecap="round" opacity="${(0.35 + 0.65 * p).toFixed(2)}" style="transform-origin:110px ${y}px">${rays}</g>
    <circle cx="110" cy="${y}" r="30" fill="url(#sunfill)"/>
    <circle cx="101" cy="${y - 9}" r="8" fill="#fff" opacity=".35"/>
    ${done ? `<path d="M97 ${y} l9 9 l17 -18" fill="none" stroke="#7a4b00" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` : ''}
    <path d="M168 112 l14 0 l-7 -24 z" fill="#fff"/><path d="M163 114 h24 l-4 6 h-16z" fill="#ff6b4a"/>
  </svg>`;
}

// Meereswellen über die volle Breite (Horizont unter der Sonne)
const WAVES = `<svg class="waves" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 10 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V64 H0Z" fill="#3d6ff2"/>
  <path d="M0 28 q25 -9 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V64 H0Z" fill="#2453d4"/>
  <path d="M0 46 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 V64 H0Z" fill="#183c9e"/>
</svg>`;

function vHome() {
  const next = nextLesson();
  const xp = todayXP(), goal = state.profile.goal;
  const due = dueKeys().length;
  const streak = currentStreak();
  const name = (state.profile.name || '').trim();
  const lvl = lessonLevel(next.id);
  const greeting = (() => { const h = new Date().getHours(); return h < 13 ? 'Buenos días' : h < 20 ? 'Buenas tardes' : 'Buenas noches'; })();

  app.innerHTML = `
  <header class="top">
    <a class="brand" href="#lernen" aria-label="¡Vamos! Startseite"><span>¡Vamos!</span></a>
    <div class="chips">
      <span class="chip ${streak ? 'hot' : ''}" title="Tage in Folge">${icon('flame', 18)}<b>${streak}</b></span>
      <span class="chip" title="Heute gesammelt">${icon('bolt', 18)}<b>${xp}</b></span>
    </div>
  </header>

  <section class="hero">
    <div class="hero-text">
      <p class="hello">${greeting}${name ? ', ' + esc(name) : ''}!</p>
      <h1>${lvl ? 'Nochmal üben' : 'Weiter geht’s'}: ${esc(next.title)}</h1>
      <p class="sub">${esc(next.path.title)} · Lektion ${next.index + 1} von ${next.path.lessons.length}</p>
      <button class="btn sun big" data-start="${next.id}">${icon('play', 20)} Lektion starten</button>
    </div>
    <div class="hero-pic">${sunScene(xp / goal)}</div>
    <div class="hero-sea">${WAVES}
      <p class="goal-text">${icon('sun', 18)}<b>${Math.min(xp, goal)} / ${goal} XP</b> ${xp >= goal ? '· Tagesziel geschafft!' : '· Die Sonne geht mit deinem Tagesziel auf'}</p>
    </div>
  </section>

  <section class="band review-band">
    ${reviewTeaser(due)}
  </section>

  <section class="paths">
    <h2 class="section-title">Deine Reiseroute</h2>
    <p class="section-sub">Du kannst jeden Pfad jederzeit beginnen – starte mit dem, was du auf deiner Reise zuerst brauchst.</p>
    <div class="path-grid">${PATHS.map(pathCard).join('')}</div>
  </section>`;

  app.querySelectorAll('[data-start]').forEach(b => b.onclick = () => startLesson(LESSONS.get(b.dataset.start)));
  app.querySelectorAll('[data-lesson]').forEach(b => b.onclick = () => openLessonSheet(LESSONS.get(b.dataset.lesson)));
  app.querySelector('[data-review]')?.addEventListener('click', () => startReview(false));
  app.querySelector('[data-practice]')?.addEventListener('click', () => startReview(true));
  app.querySelector('[data-goto-review]')?.addEventListener('click', () => go('wiederholen'));
}

function relTime(t) {
  const m = Math.round((t - Date.now()) / 60000);
  if (m < 60) return `in ${Math.max(1, m)} Min.`;
  const h = Math.round(m / 60);
  if (h < 24) return `in ${h} Std.`;
  const d = Math.round(h / 24);
  return d === 1 ? 'morgen' : `in ${d} Tagen`;
}

function reviewTeaser(due) {
  const learned = learnedKeys().length;
  if (due) return `
    <div class="review-card due">
      <div class="rc-ic">${icon('repeat', 30)}</div>
      <div class="rc-text"><b>${due} ${due === 1 ? 'Vokabel wartet' : 'Vokabeln warten'} auf dich</b>
      <span>Kurz wiederholen, damit es hängen bleibt – genau jetzt ist der beste Moment.</span></div>
      <button class="btn primary" data-review>Wiederholen</button>
    </div>`;
  if (!learned) return `
    <div class="review-card">
      <div class="rc-ic">${icon('repeat', 30)}</div>
      <div class="rc-text"><b>Dein Vokabeltrainer</b>
      <span>Alles, was du lernst, fragt dich die App automatisch wieder ab – kurz bevor du es vergessen würdest.</span></div>
    </div>`;
  const nd = nextDue();
  return `
    <div class="review-card">
      <div class="rc-ic ok">${icon('check', 30)}</div>
      <div class="rc-text"><b>Alles wiederholt!</b>
      <span>${nd ? `Die nächste Wiederholung ist ${relTime(nd)} fällig.` : ''} ${learned} Wörter & Sätze in deinem Gedächtnis.</span></div>
      <button class="btn ghost" data-practice>Extra üben</button>
    </div>`;
}

function pathCard(p) {
  const pr = pathProgress(p);
  const nextId = nextLesson().id;
  const offsets = [0, 34, 56, 34, 0, -20];
  return `
  <article class="path card" style="--pc:${p.color}">
    <header class="path-head">
      <span class="path-ic">${icon(p.icon, 28)}</span>
      <div><h3>${esc(p.title)}</h3><p>${esc(p.sub)}</p></div>
      <span class="path-count ${pr.complete ? 'complete' : ''}">${pr.complete ? icon('check', 16) : ''}${pr.done}/${pr.total}</span>
    </header>
    <div class="path-meter"><i style="width:${(pr.done / pr.total) * 100}%"></i></div>
    <ol class="trail">
      ${p.lessons.map((l, i) => {
        const lv = lessonLevel(l.id);
        const isNext = l.id === nextId;
        return `<li style="--x:${offsets[i % offsets.length]}px">
          <button class="node lvl${lv} ${isNext ? 'next' : ''}" data-lesson="${l.id}" aria-label="${esc(l.title)}${lv ? ', Stufe ' + lv : ''}">
            ${lv ? icon(lv >= 3 ? 'crown' : 'check', 28) : `<span class="num">${i + 1}</span>`}
            ${isNext ? '<span class="start-flag">Start</span>' : ''}
          </button>
          <div class="node-label"><b>${esc(l.title)}</b><span>${lv ? ['', 'Bronze', 'Silber', 'Gold'][lv] : `${l.items.length} Sätze · Gespräch`}</span></div>
        </li>`;
      }).join('')}
    </ol>
  </article>`;
}

// ---- Lektions-Sheet ------------------------------------------------------------------------

function openLessonSheet(lesson) {
  const s = document.getElementById('sheet');
  const lv = lessonLevel(lesson.id);
  const medal = ['Noch nicht begonnen', 'Bronze', 'Silber', 'Gold'][lv];
  s.innerHTML = `
    <div class="sheet card" role="dialog" aria-modal="true" aria-label="${esc(lesson.title)}" style="--pc:${lesson.path.color}">
      <div class="grip"></div>
      <p class="kicker">${esc(lesson.path.title)} · Lektion ${lesson.index + 1}</p>
      <h2>${esc(lesson.title)}</h2>
      <p class="medal lvl${lv}">${icon(lv >= 3 ? 'crown' : lv ? 'check' : 'flag', 18)} ${medal}</p>
      <ul class="preview">
        ${lesson.items.slice(0, 5).map(it => `<li><button class="icon-btn small" data-say="${esc(it.es)}" aria-label="Anhören">${icon('speaker', 18)}</button><b lang="es">${esc(it.es)}</b><span>${esc(it.de)}</span></li>`).join('')}
        ${lesson.items.length > 5 ? `<li class="more">+ ${lesson.items.length - 5} weitere · Gespräch: ${esc(lesson.dialog.title)}</li>` : ''}
      </ul>
      <div class="sheet-actions">
        <button class="btn primary wide" data-go>${lv === 0 ? 'Lektion starten' : lv < 3 ? `Üben für ${['', 'Silber', 'Gold'][lv]}` : 'Nochmal üben'}</button>
        ${lv ? `<button class="btn ghost wide" data-dialog>${icon('chat', 18)} Nur das Gespräch üben</button>` : ''}
      </div>
    </div>`;
  s.hidden = false;
  requestAnimationFrame(() => s.classList.add('open'));
  s.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  s.querySelector('[data-go]').onclick = () => startLesson(lesson);
  s.querySelector('[data-dialog]')?.addEventListener('click', () => startDialog(lesson));
  s.onclick = e => { if (e.target === s) closeSheet(); };
}

function closeSheet() {
  const s = document.getElementById('sheet');
  s.classList.remove('open');
  setTimeout(() => { s.hidden = true; s.innerHTML = ''; }, 200);
}

// ---- Wiederholen ----------------------------------------------------------------------------

function vReview() {
  const due = dueKeys();
  const learned = learnedKeys();
  const counts = [0, 0, 0, 0, 0];
  learned.forEach(k => counts[strength(k)]++);
  const names = ['', 'Frisch gelernt', 'Im Aufbau', 'Gefestigt', 'Sitzt sicher'];
  const days = Array.from({ length: 7 }, (_, i) => {
    const start = new Date(); start.setHours(0, 0, 0, 0); start.setDate(start.getDate() + i);
    const end = start.getTime() + 86400000;
    const n = learned.filter(k => { const d = state.srs[k].d; return i === 0 ? d < end : d >= start.getTime() && d < end; }).length;
    return { label: i === 0 ? 'Heute' : i === 1 ? 'Morgen' : start.toLocaleDateString('de-DE', { weekday: 'short' }), n };
  });
  const maxN = Math.max(1, ...days.map(d => d.n));
  const nd = nextDue();

  app.innerHTML = `
  <header class="page-head"><h1>Wiederholen</h1><p>Dein persönlicher Vokabeltrainer: Er fragt dich jedes Wort genau dann ab, wenn du es sonst vergessen würdest.</p></header>
  <section class="stack">
    <div class="card big-review ${due.length ? 'due' : ''}">
      <div class="br-num"><b>${due.length}</b><span>fällig</span></div>
      <div class="br-text">
        ${due.length ? `<h2>Zeit zum Wiederholen!</h2><p>${Math.min(due.length, REVIEW_BATCH)} Wörter & Sätze in dieser Runde – dauert ca. ${Math.max(2, Math.round(Math.min(due.length, REVIEW_BATCH) * 0.25))} Minuten.</p>
          <button class="btn primary big" data-review>${icon('play', 20)} Jetzt wiederholen</button>`
        : learned.length ? `<h2>Alles erledigt</h2><p>${nd ? `Nächste Wiederholung ${relTime(nd)}.` : ''} Du kannst trotzdem deine schwierigsten Wörter üben.</p>
          <button class="btn ghost big" data-practice>${icon('bolt', 20)} Schwierige Wörter üben</button>`
        : `<h2>Noch leer</h2><p>Sobald du deine erste Lektion abgeschlossen hast, landen die Wörter hier.</p>
          <button class="btn primary big" data-first>${icon('play', 20)} Erste Lektion starten</button>`}
      </div>
    </div>

    ${learned.length ? `
    <div class="card">
      <h3>Gedächtnis-Stärke</h3>
      <p class="muted">${learned.length} von ${TOTAL_ITEMS} Wörtern & Sätzen gelernt</p>
      <div class="strength-bar">${[1, 2, 3, 4].map(s => counts[s] ? `<i class="s${s}" style="flex:${counts[s]}" title="${names[s]}: ${counts[s]}"></i>` : '').join('')}</div>
      <ul class="legend">${[1, 2, 3, 4].map(s => `<li><i class="s${s}"></i>${names[s]}<b>${counts[s]}</b></li>`).join('')}</ul>
    </div>
    <div class="card">
      <h3>Die nächsten 7 Tage</h3>
      <div class="forecast">${days.map(d => `<div class="fc"><span class="fc-n">${d.n || ''}</span><i style="height:${Math.round((d.n / maxN) * 100)}%"></i><span class="fc-l">${d.label}</span></div>`).join('')}</div>
    </div>` : ''}

    <div class="card how">
      <h3>${icon('info', 20)} So funktioniert’s</h3>
      <p>Neue Wörter fragt die App schon am nächsten Tag ab, dann nach 3 Tagen, nach einer Woche, nach einem Monat … Jede richtige Antwort verlängert den Abstand, jeder Fehler holt das Wort wieder nach vorn. So wandert dein Spanisch ins Langzeitgedächtnis – mit nur ein paar Minuten am Tag.</p>
    </div>

    ${reminderCard()}
  </section>`;

  app.querySelector('[data-review]')?.addEventListener('click', () => startReview(false));
  app.querySelector('[data-practice]')?.addEventListener('click', () => startReview(true));
  app.querySelector('[data-first]')?.addEventListener('click', () => startLesson(nextLesson()));
  wireReminder();
}

function reminderCard() {
  return `
    <div class="card reminder">
      <h3>${icon('bell', 20)} Tägliche Erinnerung</h3>
      <p class="muted">Leg dir einen wiederkehrenden Termin in deinen Kalender – dein Handy erinnert dich dann jeden Tag ans Üben.</p>
      <div class="row wrap">
        <label class="field inline"><span>Uhrzeit</span><input type="time" id="remTime" value="${esc(state.profile.reminder || '19:00')}"></label>
        <button class="btn ghost" data-ics>${icon('download', 18)} In Kalender eintragen</button>
      </div>
    </div>`;
}

function wireReminder() {
  const b = app.querySelector('[data-ics]');
  if (!b) return;
  b.onclick = () => {
    const t = app.querySelector('#remTime').value || '19:00';
    state.profile.reminder = t; save();
    download(`vamos-erinnerung.ics`, makeICS(t), 'text/calendar');
  };
}

function makeICS(time) {
  const [hh, mm] = time.split(':');
  const d = new Date(); d.setDate(d.getDate() + 1);
  const pad = n => String(n).padStart(2, '0');
  const ymd = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Vamos//Spanisch//DE', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT',
    `UID:vamos-${Date.now()}@vamos`, `DTSTAMP:${stamp}`, `DTSTART:${ymd}T${hh}${mm}00`, 'DURATION:PT15M', 'RRULE:FREQ=DAILY',
    'SUMMARY:¡Vamos! Spanisch üben', 'DESCRIPTION:Ein paar Minuten Wiederholung – deine Vokabeln warten. ¡Vamos!',
    'BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:¡Vamos! Zeit für Spanisch', 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}

function download(name, text, type) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    toast(`${icon('check', 18)} Datei erstellt: ${esc(name)}`);
  } catch (e) {
    toast('Download hier nicht möglich – öffne die App direkt im Browser.');
  }
}

// ---- Sprachführer -----------------------------------------------------------------------------

function vPhrases() {
  app.innerHTML = `
  <header class="page-head"><h1>Sprachführer</h1><p>Alle Sätze aus deinen Lernpfaden – zum Nachschlagen und Vorspielen, auch offline.</p></header>
  <div class="phrase-tools">
    <label class="search">${icon('search', 20)}<input type="search" id="pq" placeholder="Suchen – Deutsch oder Spanisch" value="${esc(phraseFilter.q)}" aria-label="Sätze suchen"></label>
    <div class="filter-chips scroll">
      <button class="fchip ${phraseFilter.path === 'alle' ? 'on' : ''}" data-f="alle">Alle</button>
      <button class="fchip ${phraseFilter.path === 'favs' ? 'on' : ''}" data-f="favs">${icon('star', 16)} Favoriten</button>
      ${PATHS.map(p => `<button class="fchip ${phraseFilter.path === p.id ? 'on' : ''}" data-f="${p.id}" style="--pc:${p.color}">${esc(p.title)}</button>`).join('')}
    </div>
  </div>
  <div id="plist" class="plist"></div>`;
  const input = app.querySelector('#pq');
  input.addEventListener('input', () => { phraseFilter.q = input.value; renderPhraseList(); });
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => {
    phraseFilter.path = b.dataset.f;
    app.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x === b));
    renderPhraseList();
  });
  renderPhraseList();
}

function renderPhraseList() {
  const list = app.querySelector('#plist');
  const q = phraseFilter.q.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const match = it => !q || (it.es + ' ' + it.de).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').includes(q);
  let html = '', total = 0;
  for (const p of PATHS) {
    if (phraseFilter.path !== 'alle' && phraseFilter.path !== 'favs' && phraseFilter.path !== p.id) continue;
    for (const l of p.lessons) {
      const items = l.items.filter(it => match(it) && (phraseFilter.path !== 'favs' || state.favs[it.key]));
      if (!items.length) continue;
      total += items.length;
      html += `<section class="pgroup" style="--pc:${p.color}"><h3><span class="pdot"></span>${esc(p.title)} · ${esc(l.title)}</h3><ul>${items.map(it => {
        const s = strength(it.key);
        return `<li>
          <button class="icon-btn round small" data-say="${esc(it.es)}" aria-label="Anhören">${icon('speaker', 20)}</button>
          <div class="ptext"><b lang="es">${esc(it.es)}</b><span>${esc(it.de)}</span>${it.note ? `<small>${esc(it.note)}</small>` : ''}</div>
          <span class="sdot s${s}" title="${s ? 'Gelernt' : 'Noch nicht gelernt'}"></span>
          <button class="icon-btn small fav ${state.favs[it.key] ? 'on' : ''}" data-fav="${esc(it.key)}" aria-label="Favorit" aria-pressed="${!!state.favs[it.key]}">${icon('star', 20)}</button>
        </li>`;
      }).join('')}</ul></section>`;
    }
  }
  list.innerHTML = html || `<div class="empty card">${phraseFilter.path === 'favs' ? 'Noch keine Favoriten. Tippe auf den Stern neben einem Satz, um ihn hier zu sammeln – praktisch für die Reise!' : 'Nichts gefunden. Versuch ein anderes Wort.'}</div>`;
  list.querySelectorAll('[data-say]').forEach(b => b.onclick = () => say(b.dataset.say));
  list.querySelectorAll('[data-fav]').forEach(b => b.onclick = () => {
    const k = b.dataset.fav;
    if (state.favs[k]) delete state.favs[k]; else state.favs[k] = 1;
    save();
    b.classList.toggle('on', !!state.favs[k]);
    b.setAttribute('aria-pressed', !!state.favs[k]);
    if (phraseFilter.path === 'favs') renderPhraseList();
  });
}

// ---- Profil ----------------------------------------------------------------------------------

function stampSVG(p, complete, partial) {
  const id = 'sp-' + p.id;
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
    <defs><path id="${id}" d="M60 60 m-43 0 a43 43 0 1 1 86 0 a43 43 0 1 1 -86 0"/></defs>
    <circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="3.5" stroke-dasharray="${complete ? '0' : '5 5'}"/>
    <circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" stroke-width="2"/>
    <text font-size="10.5" font-weight="900" letter-spacing="1.5" fill="currentColor"><textPath href="#${id}">${esc(p.title.toUpperCase())} · MÉXICO ·</textPath></text>
    <g transform="translate(42 42) scale(1.5)" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon(p.icon).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>
  </svg>`;
}

function vProfile() {
  const L = levelInfo();
  const learned = learnedKeys().length;
  const lessonsDone = Object.keys(state.lessons).length;
  const acc = state.stats.answers ? Math.round((state.stats.correct / state.stats.answers) * 100) : 0;
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() - (6 - i));
    return { l: d.toLocaleDateString('de-DE', { weekday: 'short' }).replace('.', ''), xp: state.days[dayKey(d.getTime())] || 0 };
  });
  const wmax = Math.max(state.profile.goal, ...week.map(w => w.xp));
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const voices = spanishVoices();

  app.innerHTML = `
  <header class="page-head"><h1>Profil</h1></header>
  <section class="stack">
    <div class="card me">
      <div class="avatar">${esc(((state.profile.name || '').trim().charAt(0) || '¡').toUpperCase())}</div>
      <div class="me-text">
        <h2>${esc(state.profile.name || 'Reisende*r')}</h2>
        <p>Nivel ${L.level} · <b>${L.title}</b></p>
        <div class="lvl-bar"><i style="width:${Math.round(L.pct * 100)}%"></i></div>
        <small>${state.xp} XP${L.to > L.from ? ` · noch ${L.to - state.xp} XP bis Nivel ${L.level + 1}` : ' · höchstes Nivel erreicht'}</small>
      </div>
    </div>

    <div class="statgrid">
      <div class="stat">${icon('flame', 22)}<b>${currentStreak()}</b><span>Tage-Serie</span></div>
      <div class="stat">${icon('crown', 22)}<b>${state.streak.best}</b><span>Beste Serie</span></div>
      <div class="stat">${icon('book', 22)}<b>${learned}</b><span>Wörter & Sätze</span></div>
      <div class="stat">${icon('flag', 22)}<b>${lessonsDone}/${LESSONS.size}</b><span>Lektionen</span></div>
      <div class="stat">${icon('chat', 22)}<b>${state.stats.dialogs}</b><span>Gespräche</span></div>
      <div class="stat">${icon('check', 22)}<b>${acc}%</b><span>Treffer</span></div>
    </div>

    <div class="card">
      <h3>Diese Woche</h3>
      <div class="week">${week.map(w => `<div class="wk ${w.xp >= state.profile.goal ? 'hit' : ''}"><div class="wk-area"><i style="height:${Math.round((w.xp / wmax) * 100)}%" title="${w.xp} XP"></i></div><span>${w.l}</span></div>`).join('')}
        <div class="goal-line" style="top:${Math.round(110 - (state.profile.goal / wmax) * 110)}px"><span>Ziel ${state.profile.goal} XP</span></div></div>
    </div>

    <div class="card">
      <h3>Reisepass</h3>
      <p class="muted">Schließe alle Lektionen eines Pfads ab, um seinen Stempel zu bekommen.</p>
      <div class="passport">${PATHS.map(p => {
        const pr = pathProgress(p);
        return `<div class="stampbox ${pr.complete ? 'got' : pr.done ? 'part' : ''}" style="--pc:${p.color}" title="${esc(p.title)}: ${pr.done}/${pr.total}">${stampSVG(p, pr.complete)}<span>${esc(p.title)}</span></div>`;
      }).join('')}</div>
    </div>

    <div class="card">
      <h3>Abzeichen</h3>
      <div class="badges">${BADGES.map(b => `<div class="bdg ${state.badges[b.id] ? 'got' : ''}">${icon(state.badges[b.id] ? b.icon : 'lock', 26)}<b>${esc(b.title)}</b><span>${esc(b.text)}</span></div>`).join('')}</div>
    </div>

    <div class="card settings">
      <h3>Einstellungen</h3>
      <label class="field"><span>Dein Name (für die Gespräche)</span><input id="sName" value="${esc(state.profile.name)}" maxlength="24" autocomplete="given-name"></label>
      <div class="field"><span>Tagesziel</span>
        <div class="seg" role="radiogroup">${[[20, 'Locker'], [50, 'Normal'], [100, 'Ehrgeizig'], [150, 'Intensiv']].map(([v, l]) => `<button role="radio" aria-checked="${state.profile.goal === v}" class="${state.profile.goal === v ? 'on' : ''}" data-goal="${v}"><b>${l}</b><small>${v} XP</small></button>`).join('')}</div></div>
      <div class="field"><span>Aussprache</span>
        <div class="seg" role="radiogroup">${[['es-MX', 'Mexiko'], ['es-ES', 'Spanien']].map(([v, l]) => `<button role="radio" aria-checked="${state.profile.variant === v}" class="${state.profile.variant === v ? 'on' : ''}" data-variant="${v}"><b>${l}</b></button>`).join('')}</div></div>
      ${canSpeak() ? `
      <label class="field"><span>Stimme</span><select id="sVoice"><option value="">Automatisch (beste verfügbare)</option>${voices.map(v => `<option value="${esc(v.voiceURI)}" ${state.profile.voice === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>
      <label class="field"><span>Sprechtempo <output id="rateOut">${Math.round(state.profile.rate * 100)}%</output></span><input type="range" id="sRate" min="0.5" max="1.2" step="0.05" value="${state.profile.rate}"></label>
      <button class="btn ghost" data-test>${icon('speaker', 18)} Stimme testen</button>`
      : `<p class="muted">Dein Browser kann leider keine Sprachausgabe. Tipp: Safari (iPhone/iPad) oder Chrome (Android) verwenden.</p>`}
      <label class="toggle"><input type="checkbox" id="sAuto" ${state.profile.autoplay ? 'checked' : ''}><span>Sätze automatisch vorlesen</span></label>
      <label class="toggle"><input type="checkbox" id="sSfx" ${state.profile.sfx ? 'checked' : ''}><span>Soundeffekte</span></label>
      <label class="toggle ${canListen() ? '' : 'off'}"><input type="checkbox" id="sSpeak" ${state.profile.speak && canListen() ? 'checked' : ''} ${canListen() ? '' : 'disabled'}><span>Sprechübungen (Mikrofon)${canListen() ? '' : ' – in diesem Browser nicht verfügbar'}</span></label>
    </div>

    ${standalone ? '' : `
    <div class="card install">
      <h3>${icon('phone', 20)} Als App installieren</h3>
      ${installEvent ? `<p class="muted">Installiere ¡Vamos! auf deinem Gerät – dann startet es wie eine normale App und funktioniert auch offline.</p><button class="btn primary" data-install>App installieren</button>`
      : ios ? `<p class="muted">In Safari unten auf <b>Teilen</b> tippen und <b>„Zum Home-Bildschirm“</b> wählen. Dann startet ¡Vamos! wie eine normale App – auch offline im Flugzeug.</p>`
      : `<p class="muted">Im Browser-Menü <b>„App installieren“</b> bzw. <b>„Zum Startbildschirm hinzufügen“</b> wählen. Danach funktioniert ¡Vamos! auch offline.</p>`}
    </div>`}

    ${reminderCard()}

    ${syncCard()}

    <div class="card">
      <h3>Daten</h3>
      <p class="muted">Dein Fortschritt wird automatisch auf diesem Gerät gespeichert${syncInfo().key ? ' und über den Geräte-Sync abgeglichen' : ''}. Zusätzlich kannst du eine Sicherung als Datei aufbewahren.</p>
      <div class="row wrap">
        <button class="btn ghost" data-export>${icon('download', 18)} Sicherung speichern</button>
        <label class="btn ghost">${icon('upload', 18)} Sicherung laden<input type="file" id="importFile" accept="application/json,.json" hidden></label>
        <button class="btn ghost" data-copy>Als Text kopieren</button>
      </div>
      <details class="paste"><summary>Sicherung als Text einfügen</summary>
        <textarea id="pasteBox" rows="3" placeholder="Hier den kopierten Sicherungstext einfügen"></textarea>
        <button class="btn ghost" data-paste>Übernehmen</button></details>
      <button class="btn link danger-text" data-reset>Fortschritt zurücksetzen</button>
    </div>
    <p class="foot-note">¡Vamos! · ${TOTAL_ITEMS} Wörter & Sätze · ${LESSONS.size} Lektionen · ${PATHS.length} Lernpfade</p>
  </section>`;

  wireReminder();
  wireSync();
  const p = state.profile;
  app.querySelector('#sName').addEventListener('change', e => { p.name = e.target.value.trim(); save(); });
  app.querySelectorAll('[data-goal]').forEach(b => b.onclick = () => { p.goal = +b.dataset.goal; save(); vProfile(); });
  app.querySelectorAll('[data-variant]').forEach(b => b.onclick = () => { p.variant = b.dataset.variant; p.voice = ''; save(); vProfile(); say('¡Hola! ¿Qué tal? Vamos a aprender español.'); });
  app.querySelector('#sVoice')?.addEventListener('change', e => { p.voice = e.target.value; save(); say('¡Hola! Así sueno yo.'); });
  const rate = app.querySelector('#sRate');
  rate?.addEventListener('input', () => { app.querySelector('#rateOut').textContent = Math.round(rate.value * 100) + '%'; });
  rate?.addEventListener('change', () => { p.rate = +rate.value; save(); say('Más despacio, por favor.'); });
  app.querySelector('[data-test]')?.addEventListener('click', () => say('¡Hola! Me llamo Lucía. ¿Cómo te llamas?'));
  app.querySelector('#sAuto').onchange = e => { p.autoplay = e.target.checked; save(); };
  app.querySelector('#sSfx').onchange = e => { p.sfx = e.target.checked; save(); if (p.sfx) sfx('ok'); };
  app.querySelector('#sSpeak').onchange = e => { p.speak = e.target.checked; save(); };
  app.querySelector('[data-install]')?.addEventListener('click', async () => {
    installEvent.prompt();
    await installEvent.userChoice.catch(() => {});
    installEvent = null; vProfile();
  });
  app.querySelector('[data-export]').onclick = () => download(`vamos-fortschritt-${dayKey()}.json`, JSON.stringify(state), 'application/json');
  app.querySelector('[data-copy]').onclick = async () => {
    try { await navigator.clipboard.writeText(JSON.stringify(state)); toast(`${icon('check', 18)} In die Zwischenablage kopiert`); }
    catch (e) { toast('Kopieren nicht möglich.'); }
  };
  app.querySelector('#importFile').onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    importData(await f.text());
  };
  app.querySelector('[data-paste]').onclick = () => importData(app.querySelector('#pasteBox').value);
  app.querySelector('[data-reset]').onclick = () => confirmBox('Fortschritt wirklich löschen?', `Alle gelernten Wörter, XP, Serien und Abzeichen werden zurückgesetzt${syncInfo().key ? ' – auch auf deinen verbundenen Geräten' : ''}. Das lässt sich nicht rückgängig machen.`, 'Löschen', () => { resetState(); toast('Fortschritt zurückgesetzt'); render(); });
}

// ---- Geräte-Sync ----------------------------------------------------------------------

function ago(t) {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'gerade eben';
  if (m < 60) return `vor ${m} Min.`;
  const h = Math.round(m / 60);
  if (h < 24) return `vor ${h} Std.`;
  return `am ${new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'numeric' })}`;
}

function syncStatusHTML(info = syncInfo()) {
  const map = {
    syncing: ['busy', 'Wird abgeglichen …'],
    ok: ['ok', `Abgeglichen · ${ago(info.at)}`],
    idle: ['ok', info.at ? `Zuletzt abgeglichen ${ago(info.at)}` : 'Noch nicht abgeglichen'],
    offline: ['warn', 'Offline – wird automatisch nachgeholt'],
    error: ['warn', 'Gerade keine Verbindung zum Server – neuer Versuch in Kürze'],
  };
  const [cls, text] = map[info.status] || map.idle;
  return `<span class="sync-dot ${cls}"></span>${text}`;
}

function syncCard() {
  if (!syncAvailable()) return '';
  const info = syncInfo();
  if (!info.key) return `
    <div class="card sync" id="syncCard">
      <h3>${icon('repeat', 20)} Geräte-Sync</h3>
      <p class="muted">Lerne auf Handy und Tablet mit demselben Stand. Dein Fortschritt wird automatisch abgeglichen – ganz ohne Konto, mit einem persönlichen Sync-Schlüssel.</p>
      <button class="btn primary" data-sync-on>Sync einschalten</button>
      <details class="paste" id="syncJoin"><summary>Ich habe schon einen Sync-Schlüssel</summary>
        <input id="syncKeyIn" class="sync-in" placeholder="XXXX-XXXX-XXXX-XXXX-XXXX-XXXX" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false">
        <button class="btn ghost" data-sync-join>Verbinden</button>
      </details>
    </div>`;
  return `
    <div class="card sync on" id="syncCard">
      <h3>${icon('repeat', 20)} Geräte-Sync</h3>
      <p class="sync-status" id="syncStatus">${syncStatusHTML(info)}</p>
      <div class="sync-key"><span>Dein Sync-Schlüssel</span><code>${(g => `<span>${g.slice(0, 3).join('-')}-</span><span>${g.slice(3).join('-')}</span>`)(formatKey(info.key).split('-'))}</code></div>
      <p class="muted">Auf deinem anderen Gerät: <b>Profil → Geräte-Sync → „Ich habe schon einen Sync-Schlüssel“</b>. Bewahre den Schlüssel gut auf, z. B. in deinen Notizen – wer ihn kennt, kann deinen Lernstand sehen.</p>
      <div class="row wrap">
        <button class="btn ghost" data-sync-share>${navigator.share ? 'Schlüssel teilen' : 'Schlüssel kopieren'}</button>
        <button class="btn ghost" data-sync-now>Jetzt abgleichen</button>
      </div>
      <button class="btn link danger-text" data-sync-off>Sync auf diesem Gerät ausschalten</button>
    </div>`;
}

async function joinWithKey(value, btn) {
  if (btn) { btn.disabled = true; btn.textContent = 'Verbinde …'; }
  const r = await connectSync(value);
  if (btn) { btn.disabled = false; btn.textContent = 'Verbinden'; }
  const msg = {
    invalid: 'Der Schlüssel ist unvollständig. Er hat 24 Zeichen, z. B. ABCD-EFGH-…',
    notfound: 'Diesen Schlüssel gibt es nicht. Bitte prüfe die Eingabe.',
    offline: 'Keine Verbindung. Bitte versuche es gleich noch einmal.',
  }[r];
  if (msg) { toast(msg, 4200); return false; }
  toast(`${icon('check', 18)} Verbunden – dein Fortschritt ist jetzt auf beiden Geräten`);
  return true;
}

function wireSync() {
  const card = app.querySelector('#syncCard');
  if (!card) return;
  card.querySelector('[data-sync-on]')?.addEventListener('click', async e => {
    e.target.disabled = true;
    await enableSync();
    vProfile();
    toast(`${icon('check', 18)} Sync ist an. Gib den Schlüssel auf deinem anderen Gerät ein.`, 4200);
  });
  const join = card.querySelector('[data-sync-join]');
  join?.addEventListener('click', async () => { if (await joinWithKey(card.querySelector('#syncKeyIn').value, join)) render(); });
  card.querySelector('#syncKeyIn')?.addEventListener('keydown', e => { if (e.key === 'Enter') join.click(); });
  card.querySelector('[data-sync-now]')?.addEventListener('click', () => syncNow());
  card.querySelector('[data-sync-share]')?.addEventListener('click', async () => {
    const key = formatKey(syncInfo().key);
    if (navigator.share) {
      try { await navigator.share({ title: '¡Vamos! Sync-Schlüssel', text: `Mein ¡Vamos!-Sync-Schlüssel: ${key}` }); } catch (e) { /* abgebrochen */ }
      return;
    }
    try { await navigator.clipboard.writeText(key); toast(`${icon('check', 18)} Schlüssel kopiert`); }
    catch (e) { toast('Kopieren nicht möglich – bitte abschreiben.'); }
  });
  card.querySelector('[data-sync-off]')?.addEventListener('click', () => confirmBox('Sync ausschalten?',
    'Dieses Gerät gleicht dann nicht mehr ab. Dein Fortschritt bleibt hier gespeichert. Mit deinem Schlüssel kannst du dich jederzeit wieder verbinden – notiere ihn dir vorher.',
    'Ausschalten', () => { disableSync(); vProfile(); }));
}

onSync(info => {
  const el = document.getElementById('syncStatus');
  if (el) el.innerHTML = syncStatusHTML(info);
});

// Neuer Stand von einem anderen Gerät → Ansicht aktualisieren (nicht mitten in einer Übung)
onChange((s, source) => {
  if (source !== 'sync') return;
  if (document.getElementById('runner').hidden && document.getElementById('onboard').hidden) {
    const y = window.scrollY;
    render();
    window.scrollTo({ top: y });
  }
});

function importData(text) {
  try {
    const data = JSON.parse(text);
    if (!data || typeof data !== 'object' || !data.srs || !data.profile) throw new Error('format');
    confirmBox('Sicherung laden?', `Dein aktueller Fortschritt wird durch die Sicherung ersetzt${syncInfo().key ? ' – auch auf deinen verbundenen Geräten' : ''}.`, 'Laden', () => {
      replaceState(data); toast(`${icon('check', 18)} Sicherung geladen`); render();
    });
  } catch (e) { toast('Das ist keine gültige ¡Vamos!-Sicherung.'); }
}

function confirmBox(title, text, okLabel, onOk) {
  const s = document.getElementById('sheet');
  s.innerHTML = `<div class="sheet card" role="alertdialog" aria-modal="true"><h2>${esc(title)}</h2><p>${esc(text)}</p>
    <div class="row"><button class="btn ghost" data-no>Abbrechen</button><button class="btn danger" data-yes>${esc(okLabel)}</button></div></div>`;
  s.hidden = false;
  requestAnimationFrame(() => s.classList.add('open'));
  s.querySelector('[data-no]').onclick = closeSheet;
  s.querySelector('[data-yes]').onclick = () => { closeSheet(); onOk(); };
  s.onclick = e => { if (e.target === s) closeSheet(); };
}

// ---- Onboarding ----------------------------------------------------------------------------------

function onboarding() {
  const o = document.getElementById('onboard');
  let stepN = 0;
  const draft = { name: state.profile.name || '', goal: state.profile.goal || 50, variant: state.profile.variant || 'es-MX' };
  const steps = [
    () => `
      <div class="ob-pic">${sunScene(1)}${WAVES}</div>
      <h1>¡Vamos!</h1>
      <p class="lead">Spanisch für deine Mexiko-Reise – in kurzen, spielerischen Lektionen.</p>
      <ul class="ob-list">
        <li>${icon('route', 22)}<span><b>Lernpfade für echte Situationen</b> – Café, Taquería, Restaurant, Hotel, Markt, Notfall …</span></li>
        <li>${icon('chat', 22)}<span><b>Gespräche üben</b> wie vor Ort – mit Aussprache zum Nachhören.</span></li>
        <li>${icon('repeat', 22)}<span><b>Vokabeltrainer</b>, der dich genau zum richtigen Zeitpunkt abfragt.</span></li>
      </ul>
      <button class="btn sun big wide" data-ob-next>Los geht’s</button>
      ${syncAvailable() ? '<button class="btn link wide" data-ob-sync>Schon auf einem anderen Gerät gelernt? Verbinden</button>' : ''}`,
    () => `
      <p class="kicker">1 / 3</p>
      <h2>Wie heißt du?</h2>
      <p class="lead">Dein Name taucht in den Gesprächen auf – z. B. bei „Me llamo …“.</p>
      <input class="big-input" id="obName" maxlength="24" placeholder="Dein Vorname" value="${esc(draft.name)}" autocomplete="given-name" autocapitalize="words" enterkeyhint="next">
      <div class="ob-hello" id="obHello" aria-live="polite" ${draft.name ? '' : 'hidden'}><span class="ob-hello-es">¡Hola! Me llamo <b>${esc(draft.name)}</b>.</span><span class="ob-hello-de">So stellst du dich gleich auf Spanisch vor.</span></div>
      <button class="btn primary big wide" data-ob-next>Weiter</button>`,
    () => `
      <p class="kicker">2 / 3</p>
      <h2>Wie viel Zeit hast du pro Tag?</h2>
      <p class="lead">Lieber jeden Tag ein bisschen als einmal pro Woche viel. Du kannst das jederzeit ändern.</p>
      <div class="ob-goals">${[[20, 'Locker', 'ca. 5 Min.'], [50, 'Normal', 'ca. 10 Min.'], [100, 'Ehrgeizig', 'ca. 20 Min.'], [150, 'Intensiv', 'ca. 30 Min.']].map(([v, l, t]) => `
        <button class="goal-opt ${draft.goal === v ? 'on' : ''}" data-g="${v}"><b>${l}</b><span>${t} · ${v} XP</span></button>`).join('')}</div>
      <button class="btn primary big wide" data-ob-next>Weiter</button>`,
    () => `
      <p class="kicker">3 / 3</p>
      <h2>Welche Aussprache möchtest du hören?</h2>
      <p class="lead">Wortschatz und Situationen sind auf Mexiko zugeschnitten. Die Stimme kannst du jederzeit im Profil ändern.</p>
      <div class="ob-goals two">
        <button class="goal-opt ${draft.variant === 'es-MX' ? 'on' : ''}" data-v="es-MX"><b>Mexiko</b><span>Fokus dieser App</span></button>
        <button class="goal-opt ${draft.variant === 'es-ES' ? 'on' : ''}" data-v="es-ES"><b>Spanien</b><span>Kastilisch</span></button>
      </div>
      ${canSpeak() ? `<button class="btn ghost wide" data-ob-test>${icon('speaker', 18)} Stimme anhören</button>` : ''}
      <button class="btn sun big wide" data-ob-done>Erste Lektion starten</button>
      <button class="btn link wide" data-ob-skip>Erst mal umschauen</button>`,
    () => `
      <h2>Mit deinem anderen Gerät verbinden</h2>
      <p class="lead">Öffne auf deinem anderen Gerät <b>Profil → Geräte-Sync</b> und gib hier den Sync-Schlüssel ein. Dein Fortschritt kommt dann mit.</p>
      <input class="big-input sync-big" id="obKey" maxlength="40" placeholder="XXXX-XXXX-XXXX-…" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false">
      <button class="btn sun big wide" data-ob-join>Verbinden</button>
      <button class="btn link wide" data-ob-back>Zurück</button>`,
  ];
  const draw = () => {
    o.innerHTML = `<div class="ob-inner">${steps[stepN]()}</div>`;
    o.querySelector('[data-ob-next]')?.addEventListener('click', () => {
      const n = o.querySelector('#obName'); if (n) draft.name = n.value.trim();
      stepN++; draw();
    });
    o.querySelector('#obName')?.addEventListener('keydown', e => { if (e.key === 'Enter') o.querySelector('[data-ob-next]').click(); });
    o.querySelector('#obName')?.addEventListener('input', e => {
      const v = e.target.value.trim(), hello = o.querySelector('#obHello');
      hello.querySelector('b').textContent = v;
      hello.hidden = !v;
    });
    o.querySelectorAll('[data-g]').forEach(b => b.onclick = () => { draft.goal = +b.dataset.g; draw(); });
    o.querySelectorAll('[data-v]').forEach(b => b.onclick = () => { draft.variant = b.dataset.v; state.profile.variant = draft.variant; state.profile.voice = ''; draw(); say('¡Hola! Bienvenido a tu viaje.'); });
    o.querySelector('[data-ob-test]')?.addEventListener('click', () => { state.profile.variant = draft.variant; say('¡Hola! Bienvenido a tu viaje.'); });
    const finishOb = start => {
      Object.assign(state.profile, draft, { onboarded: true });
      save();
      o.hidden = true; o.innerHTML = '';
      render();
      if (start) startLesson(LESSONS.get('hola-1'));
    };
    o.querySelector('[data-ob-done]')?.addEventListener('click', () => finishOb(true));
    o.querySelector('[data-ob-sync]')?.addEventListener('click', () => { stepN = steps.length - 1; draw(); o.querySelector('#obKey').focus(); });
    o.querySelector('[data-ob-back]')?.addEventListener('click', () => { stepN = 0; draw(); });
    const obJoin = o.querySelector('[data-ob-join]');
    obJoin?.addEventListener('click', async () => {
      if (!(await joinWithKey(o.querySelector('#obKey').value, obJoin))) return;
      obJoin.textContent = 'Verbinden';
      if (state.profile.onboarded) { o.hidden = true; o.innerHTML = ''; render(); }
      else { draft.name = state.profile.name || draft.name; stepN = 1; draw(); }
    });
    o.querySelector('#obKey')?.addEventListener('keydown', e => { if (e.key === 'Enter') obJoin.click(); });
    o.querySelector('[data-ob-skip]')?.addEventListener('click', () => finishOb(false));
  };
  o.hidden = false;
  draw();
}

// ---- Start ----------------------------------------------------------------------------------------

window.addEventListener('hashchange', route);
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvent = e; if (view === 'profil') vProfile(); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && document.getElementById('runner').hidden) render(); });

document.querySelector('.nav').innerHTML = [
  ['lernen', 'route', 'Lernen'], ['wiederholen', 'repeat', 'Wiederholen'],
  ['sprachfuehrer', 'book', 'Sprachführer'], ['profil', 'user', 'Profil'],
].map(([v, ic, label]) => `<a href="#${v}" data-v="${v}">${icon(ic, 24)}<span>${label}</span>${v === 'wiederholen' ? '<b class="dot" hidden></b>' : ''}</a>`).join('');

document.querySelector('.nav').addEventListener('click', e => {
  const a = e.target.closest('a[data-v]');
  if (!a) return;
  e.preventDefault();
  go(a.dataset.v);
  window.scrollTo({ top: 0 });
});

route();
if (!state.profile.onboarded) onboarding();

// Abzeichen direkt beim Öffnen prüfen (z. B. nach Import einer Sicherung)
if (checkBadges(false).length) save();

initRemote(() => { render(); });
startSync();

if ('serviceWorker' in navigator && /^https?:/.test(location.protocol)) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
