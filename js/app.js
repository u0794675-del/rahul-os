// Rahul OS — portfolio as an operating system.
import { profile, projects, journey, toolkit, siteStats } from './data.js';
import { SPRITE, icon } from './icons.js';

document.body.insertAdjacentHTML('afterbegin', SPRITE);

/* ------------------------------------------------------------------ helpers */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hexA = (hex, a) => { const n = parseInt(hex.slice(1), 16); return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`; };
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad2 = (n) => String(n).padStart(2, '0');

const TONE = { 'Production': '#30d158', 'Internal Tool': '#38c6ff', 'In Progress': '#ffb020', 'Prototype': '#b48bff' };
const TONE_SOFT = (t) => `--tone:${t};--tone-soft:${hexA(t, .13)};--tone-line:${hexA(t, .34)}`;

const projectBySlug = Object.fromEntries(projects.map((p) => [p.slug, p]));
const projectIndex = Object.fromEntries(projects.map((p, i) => [p.slug, i]));

const APPS = {
  career: { name: 'Career', label: 'Career', icon: 'career', accent: ['#cfe0f5', '#8fa6c2'], ac: '#16c79a' },
  resume: { name: 'Résumé', label: 'Résumé', icon: 'resume', accent: ['#ffffff', '#cfd8e3'], ac: '#16c79a' },
  toolkit: { name: 'Toolkit', label: 'Toolkit', icon: 'toolkit', accent: ['#9db0c6', '#3e5068'], ac: '#3b9dff' },
  lab: { name: 'Process Lab', label: 'Process Lab', icon: 'lab', accent: ['#ffcf5c', '#e07a0c'], ac: '#ffb020' },
};

const SVG = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M4 7l8 6 8-6"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  chevD: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 9l7 7 7-7"/></svg>',
  arrowUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V6M5.5 12.5 12 6l6.5 6.5"/></svg>',
  doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3h7l5 5v12a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 20V4.5A1.5 1.5 0 0 1 7.5 3z"/><path d="M14 3v5h5M9.5 13h5M9.5 16.5h5"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 8.5A2 2 0 0 0 6.7 21h10.6a2 2 0 0 0 1.7-3.5L14 9V3"/><path d="M7.5 15h9"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.6 3.5c1.2-.6 2.6-.2 3.3 1l1.2 2.2c.5 1 .3 2.1-.6 2.8l-1.2 1c.9 1.9 2.4 3.4 4.3 4.3l1-1.2c.7-.8 1.8-1 2.7-.5l2.3 1.2c1.2.6 1.6 2.1 1 3.3-1 1.7-2.8 2.4-4.7 2.1C10.4 19 5 13.6 4.4 7.7c-.2-1.8.5-3.4 2.2-4.2z"/></svg>',
  ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 16 16 8M9 8h7v7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.8 7-11.5A7 7 0 0 0 5 9.5C5 15.2 12 21 12 21z"/><circle cx="12" cy="9.6" r="2.5"/></svg>',
  cap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5zM6.5 11.6V16c1.4 1.4 3.3 2.2 5.5 2.2s4.1-.8 5.5-2.2v-4.4M21 10v4.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.2"/></svg>',
  print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8V3.5h10V8M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="7" y="14" width="10" height="6.5" rx="1.2"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l1.9 5.7 5.6 1.9-5.6 1.9L12 17.7l-1.9-5.7L4.5 10l5.6-1.9L12 2.5zM19 15l.9 2.6 2.6.9-2.6.9L19 22l-.9-2.6-2.6-.9 2.6-.9L19 15z"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
};

/* ------------------------------------------------------------------ elements + state */
const screenEl = $('#screen');
const lockEl = $('#lock');
const homeEl = $('#home');
const appEl = $('#app');
const islandEl = $('#island');
const scrimEl = $('#island-scrim');
const toastEl = $('#toast');
const railIndexEl = $('#rail-index');

const state = {
  unlocked: false,
  page: 0,
  app: null,
  islandOpen: false,
  lightboxOpen: false,
  lab: [false, false, false, false, false],
  labQuiz: [null, null, null],
  labPrev: null,
};

/* ------------------------------------------------------------------ notifications */
const NOTIFS = [
  {
    app: 'Rahul OS', time: 'now', ic: icon('career'), round: true, target: 'career',
    title: 'Welcome — 13 projects, 4 in daily use',
    body: 'One is the live warehouse system of record, three run inside the business, three are in active build and six are prototypes. Every page says where it really stands.',
    open: 'Open Career',
  },
  {
    app: 'Process Lab', time: '4m ago', ic: icon('lab'), target: 'lab',
    title: 'New: Shift Simulator',
    body: 'Five levers — barcode scan, cycle count, root-cause follow-up, 5S and an SOP checklist. Watch dispatch accuracy, productivity, cycle time and rework respond.',
    open: 'Open simulator',
  },
  {
    app: 'Résumé', time: '12m ago', ic: icon('resume'), target: 'resume',
    title: 'One-page CV is ready to print',
    body: 'Production Manager · Operations & Process Control. Open the app, or jump straight to the printable A4 version from inside.',
    open: 'Open résumé',
  },
  {
    app: 'NearLoom', time: '1h ago', ic: icon('nearloom'), target: 'nearloom',
    title: 'Newest build: four role workspaces',
    body: 'Customer, shop, supplier and founder cockpits on one seedable SQLite database — 57 route handlers, still in progress.',
    open: 'Open NearLoom',
  },
];

function renderLock() {
  lockEl.innerHTML = `
    <div class="lock-wall" aria-hidden="true"></div>
    <div class="lock-inner">
      <div class="lock-top">
        <div class="lock-lockicon" aria-hidden="true">${SVG.lock}</div>
        <div class="lock-date" id="lock-date">—</div>
        <div class="lock-time" id="lock-time">--:--</div>
        <div class="lock-sub"><i></i> ${esc(profile.name)} · ${esc(profile.role)}, ${esc(profile.location.split(',')[0])}</div>
      </div>
      <div class="notifs" aria-label="Notifications">
        ${NOTIFS.map((n, i) => `
          <button class="notif" type="button" data-notif="${i}" aria-expanded="false">
            <span class="n-ic ${n.round ? 'round' : ''}">${n.ic}</span>
            <span class="n-main">
              <span class="n-head"><span class="n-app">${esc(n.app)}</span><span class="n-time">${esc(n.time)}</span></span>
              <span class="n-title">${esc(n.title)}</span>
              <span class="n-body">${esc(n.body)}</span>
              <span class="n-open">${esc(n.open)} →</span>
            </span>
            <span class="n-chev" aria-hidden="true">${SVG.chevD}</span>
          </button>`).join('')}
      </div>
      <div class="quick">
        <button class="qbtn" type="button" data-quick="resume" aria-label="Open résumé"><span class="qi">${SVG.doc}</span><span>Résumé</span></button>
        <button class="qbtn" type="button" data-quick="lab" aria-label="Open Process Lab"><span class="qi">${SVG.flask}</span><span>Process Lab</span></button>
      </div>
      <div class="unlock-hint" aria-hidden="true"><span class="chev">${SVG.arrowUp}</span><span>Swipe up or tap to unlock</span></div>
      <div class="home-ind" aria-hidden="true"></div>
    </div>`;
}

/* ------------------------------------------------------------------ home screen */
function appMeta(id) {
  if (APPS[id]) return APPS[id];
  const p = projectBySlug[id];
  return { name: p.short || p.name, label: p.short || p.name, icon: p.icon, accent: p.accent, status: p.status };
}

function appIcon(id, badge) {
  const m = appMeta(id);
  const full = APPS[id] ? m.name : projectBySlug[id].name;
  return `<button class="app-icon" type="button" data-open="${id}" style="--glow:${hexA(m.accent[0], .5)}" aria-label="Open ${esc(full)}${projectBySlug[id] ? ' — ' + esc(projectBySlug[id].status) : ''}">
    ${badge ? `<span class="app-badge" aria-hidden="true">${badge}</span>` : ''}
    ${icon(m.icon, 'ic')}
    <span class="app-label" aria-hidden="true">${esc(m.label)}</span>
  </button>`;
}

const PAGE1 = ['aaradhya-smart-wms', 'storeos', 'k2-clinic-platform', 'lakera-company-os', 'socialos', 'aaradhya-hrms', 'nearloom', 'career'];
const PAGE2 = ['kar-spa', 'agentic-company-platform', 'agencyos', 'b2c-wms', 'employee-checklist-attendance', 'workforce-suite', 'lab', 'toolkit'];

function renderHome() {
  const sc = siteStats.statusCounts;
  const total = siteStats.projects;
  const segs = Object.entries(sc).map(([k, v]) => `<span class="seg" style="flex:${v};--c:${TONE[k] || '#888'}"></span>`).join('');
  const legend = Object.entries(sc).map(([k, v]) => `<span style="--c:${TONE[k] || '#888'}"><i></i>${esc(k)} ${v}</span>`).join('');
  const loop = [
    ['MEASURE', 'target vs actual', '#3b9dff'],
    ['ANALYZE', 'spot bottlenecks', '#ffb020'],
    ['IMPROVE', 'fix the cause', '#16c79a'],
    ['CONTROL', 'hold the gain', '#b48bff'],
  ].map(([t, s, c]) => `<span class="loop-step" style="--c:${c}"><i class="ls-bar"></i><span class="ls-t">${t}</span><span class="ls-s">${s}</span></span>`).join('');
  const logNodes = [
    ['MAY', 'First script', '#16c79a'],
    ['OCT', 'WMS begins', '#3b9dff'],
    ['NOV', 'StoreOS 1.0', '#ffb020'],
    ['DEC', 'NearLoom + OS', '#ff5fa2'],
  ].map(([m, t, c]) => `<span class="bl-node"><i class="bl-dot" style="--c:${c}"></i><span class="bl-m">${m}</span><span class="bl-t">${t}</span></span>`).join('');

  homeEl.innerHTML = `
    <div class="home-wall" aria-hidden="true"></div>
    <div class="home-inner">
      <div class="pages" id="pages">
        <section class="page" aria-label="Home — page 1 of 2">
          <div class="wgrid">
            <button class="widget w-loop" type="button" data-open="lab" aria-label="How I work — open Process Lab">
              <span class="wk">The loop <span class="w-arrow">→</span></span>
              ${loop}
              <span class="w-foot">Try the Shift Simulator →</span>
            </button>
            <button class="widget w-about" type="button" data-open="career" aria-label="About Rahul — open Career">
              <span class="about-top">
                <span class="about-ava">R</span>
                <span><span class="about-name">${esc(profile.name)}</span><span class="about-role">Prod. Manager · Gurugram</span></span>
              </span>
              <span class="about-line">I turn operations that run on paper and spreadsheets into systems the people doing the work actually use.</span>
              <span class="w-foot">Career app →</span>
            </button>
          </div>

          <button class="widget w-wide w-watch" type="button" data-open="career" aria-label="Operations watch — ${total} projects, open Career">
            <span class="wk">Operations watch <span class="w-arrow">→</span></span>
            <span class="watch-title"><span>${total} projects</span> in the field. Status labels tell the truth.</span>
            <span class="stats4">
              <span class="stat4"><b>${total}</b><span>Projects</span></span>
              <span class="stat4"><b>${siteStats.inDailyUse}</b><span>In daily use</span></span>
              <span class="stat4"><b>${siteStats.domains}</b><span>Domains</span></span>
              <span class="stat4"><b>3+</b><span>Yrs in ops</span></span>
            </span>
            <span class="segbar" aria-hidden="true">${segs}</span>
            <span class="legend">${legend}</span>
          </button>

          <div class="icon-grid">${PAGE1.map((id) => appIcon(id, id === 'nearloom' ? 'NEW' : '')).join('')}</div>
        </section>

        <section class="page" aria-label="Home — page 2 of 2">
          <button class="widget w-wide w-log" type="button" data-open="career" aria-label="Build log — open Career journey">
            <span class="wk">Build log · 2026 <span class="w-arrow">→</span></span>
            <span class="log-title">From a vendor-return sheet to ${total} projects.<span>May → December 2026 · the honest version, gaps included.</span></span>
            <span class="bl-row">${logNodes}</span>
          </button>
          <div class="icon-grid">${PAGE2.map((id) => appIcon(id, id === 'lab' ? 'TRY' : '')).join('')}</div>
        </section>
      </div>

      <div class="dots" role="tablist" aria-label="Home pages">
        <button class="dot" type="button" role="tab" data-dot="0" aria-label="Page 1" aria-current="true"></button>
        <button class="dot" type="button" role="tab" data-dot="1" aria-label="Page 2" aria-current="false"></button>
      </div>

      <nav class="dock" aria-label="Dock">
        <a class="app-icon" href="tel:${profile.phoneRaw}" aria-label="Call Rahul at ${esc(profile.phone)}" style="text-decoration:none">${icon('phone', 'ic')}</a>
        <a class="app-icon" href="mailto:${profile.email}" aria-label="Email Rahul at ${esc(profile.email)}" style="text-decoration:none">${icon('mail', 'ic')}</a>
        <a class="app-icon" href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="Rahul on LinkedIn (opens in a new tab)" style="text-decoration:none">${icon('linkedin', 'ic')}</a>
        ${appIcon('resume')}
      </nav>
    </div>`;
}

function setPage(n, silent = false) {
  state.page = n === 1 ? 1 : 0;
  const pages = $('#pages');
  if (pages) pages.classList.toggle('p1', state.page === 1);
  $$('.dot', homeEl).forEach((d) => d.setAttribute('aria-current', String(+d.dataset.dot === state.page)));
}

/* ------------------------------------------------------------------ island + rail */
function renderIsland() {
  $('#island-full').innerHTML = `
    <div class="island-head">
      <div class="island-ava">R</div>
      <div>
        <div class="island-name">${esc(profile.name)}</div>
        <div class="island-role">${esc(profile.role)} · ${esc(profile.roleSub)}</div>
      </div>
    </div>
    <div class="island-status"><i></i> ${esc(profile.openTo)}</div>
    <div class="island-stats">
      <div class="island-stat"><b>${siteStats.projects}</b><span>Projects</span></div>
      <div class="island-stat"><b>${siteStats.inDailyUse}</b><span>Daily use</span></div>
      <div class="island-stat"><b>${siteStats.domains}</b><span>Domains</span></div>
      <div class="island-stat"><b>3+</b><span>Yrs ops</span></div>
    </div>
    <div class="island-actions">
      <button class="is-btn pri" type="button" data-open="resume">${SVG.doc} Résumé</button>
      <button class="is-btn gho" type="button" data-open="lab">${SVG.flask} Process Lab</button>
      <button class="is-btn lk" type="button" data-lock aria-label="Lock screen">${SVG.lock}</button>
    </div>`;
}

function renderRail() {
  const items = projects.map((p) => `
    <button class="rail-item" type="button" data-open="${p.slug}" style="--tone:${TONE[p.status]}">
      <i class="ri-dot"></i><span class="ri-name">${esc(p.name)}</span><span class="ri-tag">${esc(p.status)}</span>
    </button>`).join('');
  const aux = [['career', 'Career & journey'], ['lab', 'Process Lab'], ['toolkit', 'Toolkit'], ['resume', 'Résumé']].map(([id, label]) => `
    <button class="rail-item aux" type="button" data-open="${id}">
      ${icon(APPS[id].icon, 'ri-ic')}<span class="ri-name">${esc(label)}</span>
    </button>`).join('');
  railIndexEl.innerHTML = items + '<div class="rail-sep"></div>' + aux;
}

function toggleIsland(open = !state.islandOpen) {
  state.islandOpen = open;
  islandEl.classList.toggle('open', open);
  islandEl.setAttribute('aria-expanded', String(open));
  scrimEl.hidden = !open;
}
function closeIsland() { if (state.islandOpen) toggleIsland(false); }

/* ------------------------------------------------------------------ toast + clipboard */
let toastTimer;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch (_) { /* fall through */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  } catch (_) { return false; }
}

/* ------------------------------------------------------------------ project sheet */
function appBar(title, withCopy = true) {
  return `<header class="app-bar">
    <button class="abar-btn" type="button" data-close aria-label="Back to home">${SVG.back}<span>Home</span></button>
    <span class="abar-title">${esc(title)}</span>
    ${withCopy ? `<button class="iconbtn" type="button" data-copy aria-label="Copy link to this page" title="Copy link">${SVG.copy}</button>` : '<span style="width:34px" aria-hidden="true"></span>'}
  </header>`;
}

function footBar() {
  return `<div class="app-foot"><span>RAHUL OS · ${new Date().getFullYear()}</span><a href="mailto:${profile.email}">${profile.email}</a></div>`;
}

function projectHTML(p) {
  const tone = TONE[p.status] || '#16c79a';
  const msg = `Hi Rahul,%0D%0A%0D%0AI was looking at ${encodeURIComponent(p.name)} on your portfolio and wanted to ask about it.%0D%0A%0D%0A`;
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Question about ' + p.name + ' — from your portfolio')}&body=${msg}`;
  const idx = projectIndex[p.slug];
  const next = projects[(idx + 1) % projects.length];
  const cap = 'Interface preview — an illustration of the product screens, not real customer or business data.';

  return `
  ${appBar(p.name)}
  <div class="sheet-inner">
    <section class="hero">
      <div class="hero-top">
        <div class="hero-ic">${icon(p.icon)}</div>
        <div>
          <h1>${esc(p.name)}</h1>
          <div class="pills" style="margin-top:8px">
            <span class="pill status" style="${TONE_SOFT(tone)}"><i></i>${esc(p.status)}</span>
          </div>
        </div>
      </div>
      <p class="hero-tag">${esc(p.tagline)}</p>
      <div class="pills">
        <span class="pill ghost">${esc(p.domain)}</span>
        <span class="pill ghost">${esc(p.year)}</span>
      </div>
      <div class="cta-row">
        <a class="btn primary" href="${mailto}">${SVG.mail}<span>Ask about this project</span></a>
        <button class="iconbtn" type="button" data-copy aria-label="Copy link to this project" title="Copy link">${SVG.copy}</button>
      </div>
      <p class="hero-note">Opens your mail app with a ready subject line. No forms, no tracking.</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">Interface previews <span class="sk-r">${p.shots.length} screens</span></h2>
      <div class="shots" id="shots" tabindex="0" aria-label="Interface previews — scroll sideways">
        ${p.shots.map((s, i) => `
          <button class="shot" type="button" data-zoom="${s}" data-cap="${esc(cap)}" aria-label="Enlarge interface preview ${i + 1}">
            <img src="${s}" alt="${esc(p.name)} — interface preview ${i + 1}" loading="lazy">
            <span class="shot-tag">PREVIEW</span>
          </button>`).join('')}
      </div>
      <div class="shots-nav">
        <button class="snav" type="button" data-snav="-1" aria-label="Previous preview">${SVG.back} Prev</button>
        <button class="snav" type="button" data-snav="1" aria-label="Next preview">Next ${SVG.next}</button>
        <span class="shot-note">Tap a screen to enlarge</span>
      </div>
      <p class="shot-cap">${SVG.info}<span>Previews are illustrations of the product screens — built to show the interface, not real business or customer data.</span></p>
    </section>

    <section class="sec">
      <h2 class="sec-k">The problem</h2>
      <p class="lead">${esc(p.problem)}</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">What changed</h2>
      <div class="ba">
        <div class="ba-card before"><div class="ba-k">Before</div><div class="ba-x">${esc(p.process)}</div></div>
        <div class="ba-card after"><div class="ba-k">What I built</div><div class="ba-x">${esc(p.solution)}</div></div>
      </div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Inside the build</h2>
      <div class="feats">
        ${p.features.map((f, i) => `<div class="feat"><b>${pad2(i + 1)}</b><span>${esc(f)}</span></div>`).join('')}
      </div>
    </section>

    <section class="sec">
      <h2 class="sec-k">By the numbers</h2>
      <div class="metrics">
        ${p.metrics.map((m) => `<div class="metric"><b>${esc(m.value)}</b><span>${esc(m.label)}</span><small>${esc(m.basis)}</small></div>`).join('')}
      </div>
      <p class="metric-note">Counted from the code, migrations and tests — not estimates.</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">Stack</h2>
      <div class="chips">${p.stack.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <h2 class="sec-k" style="margin-top:16px">Built with AI tools</h2>
      <div class="chips">${p.tools.map((t) => `<span class="chip tool">${esc(t)}</span>`).join('')}</div>
      <p class="metric-note">Built with AI-assisted tools and reviewed at the code level. The problem, the rules and the judgement of what ships are mine.</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">Where it stands</h2>
      <div class="stand">
        <div class="stand-k">Status</div>
        <p class="p">${esc(p.statusNote)}</p>
        <div class="stand-k">Result</div>
        <p class="p">${esc(p.results)}</p>
        ${p.evidence ? `<div class="stand-k">Evidence</div><div class="evidence">${esc(p.evidence)}</div>` : ''}
        <div class="stand-k">Still to do</div>
        <ul class="future">${p.future.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
      </div>
      <div class="vis">${SVG.lock}<span>${esc(p.visibility)}</span></div>
    </section>

    <section class="sec">
      <button class="next" type="button" data-open="${next.slug}" aria-label="Next project: ${esc(next.name)}">
        <span class="nx-ic">${icon(next.icon)}</span>
        <span class="nx-txt">
          <span class="nx-k">Next project · ${idx + 2 > projects.length ? 1 : idx + 2} / ${projects.length}</span>
          <span class="nx-n">${esc(next.name)}</span>
          <span class="nx-s">${esc(next.short || '')} · ${esc(next.status)}</span>
        </span>
        <span class="nx-a">${SVG.next}</span>
      </button>
    </section>
    ${footBar()}
  </div>`;
}

/* ------------------------------------------------------------------ career app */
const PHASES = {
  before: { label: 'Before the build', c: '#8ea0b6', cs: 'rgba(142,160,182,.14)' },
  systems: { label: 'Systems', c: '#16c79a', cs: 'rgba(22,199,154,.13)' },
  agents: { label: 'Agents & ops', c: '#b48bff', cs: 'rgba(180,139,255,.14)' },
};
const FW = [
  ['MEASURE', '#3b9dff'],
  ['ANALYZE', '#ffb020'],
  ['IMPROVE', '#16c79a'],
  ['CONTROL', '#b48bff'],
];

function careerHTML() {
  const p = profile;
  return `
  ${appBar('Career')}
  <div class="sheet-inner">
    <section class="hero">
      <div class="hero-top" style="align-items:center">
        <div class="hero-ic">${icon('career')}</div>
        <div><h1>${esc(p.name)}</h1></div>
      </div>
      <p class="hero-tag">${esc(p.headline)} — ${esc(p.builderLine)}.</p>
      <div class="pills">
        <span class="pill status" style="${TONE_SOFT('#30d158')}"><i></i>${esc(p.openTo)}</span>
        <span class="pill ghost">${esc(p.location)}</span>
        <span class="pill ghost">${esc(p.languages.join(' · '))}</span>
      </div>
      <div class="cta-row">
        <a class="btn primary" href="mailto:${p.email}">${SVG.mail}<span>Email Rahul</span></a>
        <button class="btn ghost" type="button" data-open="resume">${SVG.doc}<span>Résumé</span></button>
      </div>
      <div class="contact-row">
        <a class="contact" href="tel:${p.phoneRaw}">${SVG.phone}${esc(p.phone)}</a>
        <a class="contact" href="${p.linkedin}" target="_blank" rel="noopener">${SVG.ext}${esc(p.linkedinLabel)}</a>
      </div>
    </section>

    <section class="sec">
      <h2 class="sec-k">In one breath</h2>
      <p class="lead">${esc(p.oneLiner)}</p>
      <p class="p" style="margin-top:12px">${esc(p.summary)}</p>
      <p class="p">${esc(p.aboutNote)}</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">The operating loop <span class="sk-r">4 steps</span></h2>
      <div class="fw-grid">
        ${p.framework.map((f, i) => `
          <div class="fw-card" style="--c:${FW[i][1]}">
            <div class="fw-k">${pad2(i + 1)} · ${esc(f.k)}</div>
            <div class="fw-t">${esc(f.title)}</div>
            <div class="fw-x">${esc(f.text)}</div>
          </div>`).join('')}
      </div>
      <button class="btn ghost sm" type="button" data-open="lab" style="margin-top:11px;width:100%">${SVG.flask}<span>Try the loop in Process Lab</span></button>
    </section>

    <section class="sec">
      <h2 class="sec-k">Experience</h2>
      ${p.experience.map((e) => `
        <div class="exp">
          <div class="exp-role">${esc(e.role)}</div>
          <div class="exp-meta">
            <span class="pill ghost">${esc(e.period)}</span>
            <span class="pill ghost">${esc(e.place)}</span>
          </div>
          <ul class="bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>`).join('')}
    </section>

    <section class="sec">
      <h2 class="sec-k">Core skills</h2>
      <div class="chips">${p.coreSkills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <h2 class="sec-k" style="margin-top:18px">KPIs I track</h2>
      <div class="chips">${p.kpis.map((k) => `<span class="chip mono">${esc(k)}</span>`).join('')}</div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Marketplace exposure</h2>
      <div class="chips">${p.marketplaces.map((m) => `<span class="chip acc">${esc(m)}</span>`).join('')}</div>
      <div class="chips" style="margin-top:8px">${p.exposure.map((m) => `<span class="chip">${esc(m)}</span>`).join('')}</div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Strengths</h2>
      <div class="strengths">
        ${p.strengths.map((s) => `<div class="strength"><b>${esc(s.title)}</b><span>${esc(s.text)}</span></div>`).join('')}
      </div>
    </section>

    <section class="sec">
      <h2 class="sec-k">What I can point to</h2>
      <div class="card"><ul class="bullets" style="margin-top:0">${p.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Education</h2>
      <div class="card edu">
        <div class="edu-ic">${SVG.cap}</div>
        <div><b>${esc(p.education.degree)}</b><span>${esc(p.education.board)} · ${esc(p.education.year)} · ${esc(p.education.detail)}</span></div>
      </div>
      <h2 class="sec-k" style="margin-top:18px">Everyday tools</h2>
      <div class="chips">${p.techSkills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <h2 class="sec-k" style="margin-top:16px">AI build tools</h2>
      <div class="chips">${p.toolsAI.map((s) => `<span class="chip tool">${esc(s)}</span>`).join('')}</div>
      <p class="metric-note">I build with AI-assisted tools and review at the code level — the honest version of “how do you build all this?”</p>
    </section>

    <section class="sec" id="journey">
      <h2 class="sec-k">How I got here <span class="sk-r">${journey.length} entries</span></h2>
      <div class="timeline">
        ${journey.map((j) => {
          const ph = PHASES[j.phase] || PHASES.systems;
          return `<div class="tl-item" style="--c:${ph.c}">
            <i class="tl-dot"></i>
            <div class="tl-head"><span class="tl-date">${esc(j.date)}</span><span class="ph" style="--c:${ph.c};--cs:${ph.cs}">${esc(ph.label)}</span></div>
            <div class="tl-title">${esc(j.title)}</div>
            <div class="tl-text">${esc(j.text)}</div>
            ${j.evidence ? `<div class="tl-ev">${esc(j.evidence)}</div>` : ''}
          </div>`;
        }).join('')}
      </div>
    </section>

    <section class="sec">
      <h2 class="sec-k">What the status labels mean</h2>
      <div class="card legend-list">
        ${p.statusLegend.map((l) => {
          const t = TONE[l.status] || '#16c79a';
          return `<div class="legend-row"><span class="pill status" style="${TONE_SOFT(t)}"><i></i>${esc(l.status)}</span><span>${esc(l.text)}</span></div>`;
        }).join('')}
      </div>
    </section>

    <section class="sec">
      <button class="next" type="button" data-open="resume" aria-label="Open Résumé">
        <span class="nx-ic">${icon('resume')}</span>
        <span class="nx-txt">
          <span class="nx-k">Next</span>
          <span class="nx-n">Résumé</span>
          <span class="nx-s">One page · printable A4 · ready to send</span>
        </span>
        <span class="nx-a">${SVG.next}</span>
      </button>
    </section>
    ${footBar()}
  </div>`;
}

/* ------------------------------------------------------------------ résumé app */
function resumeHTML() {
  const p = profile;
  return `
  ${appBar('Résumé')}
  <div class="sheet-inner">
    <section class="hero">
      <div class="hero-top" style="align-items:center">
        <div class="hero-ic">${icon('resume')}</div>
        <div><h1>${esc(p.name)}</h1></div>
      </div>
      <p class="hero-tag">${esc(p.headline)}</p>
      <div class="pills">
        <span class="pill status" style="${TONE_SOFT('#30d158')}"><i></i>${esc(p.openTo)}</span>
        <span class="pill ghost">${esc(p.location)}</span>
        <span class="pill ghost">3+ yrs experience</span>
      </div>
      <div class="cta-row">
        <a class="btn primary" href="resume.html" target="_blank" rel="noopener">${SVG.print}<span>Open printable résumé</span></a>
        <button class="iconbtn" type="button" data-copy-email aria-label="Copy email address" title="Copy email">${SVG.copy}</button>
      </div>
      <p class="hero-note">Printable version is a clean one-page A4 — open it and press Print / Save as PDF.</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">At a glance</h2>
      <div class="glance">
        <div><span>Current role</span><b>Auditor &amp; E-Commerce Ops Executive</b></div>
        <div><span>Experience</span><b>3+ years · 2023 — present</b></div>
        <div><span>Also building</span><b>${siteStats.projects} systems · ${siteStats.inDailyUse} in daily use</b></div>
        <div><span>Education</span><b>${esc(p.education.degree)}, ${esc(p.education.year)}</b></div>
      </div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Summary</h2>
      <p class="lead">${esc(p.oneLiner)}</p>
      <p class="p" style="margin-top:12px">${esc(p.summary)}</p>
    </section>

    <section class="sec">
      <h2 class="sec-k">Experience</h2>
      ${p.experience.map((e) => `
        <div class="exp">
          <div class="exp-role">${esc(e.role)}</div>
          <div class="exp-meta"><span class="pill ghost">${esc(e.period)}</span><span class="pill ghost">${esc(e.place)}</span></div>
          <ul class="bullets">${e.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>`).join('')}
    </section>

    <section class="sec">
      <h2 class="sec-k">Core skills</h2>
      <div class="chips">${p.coreSkills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <h2 class="sec-k" style="margin-top:18px">KPIs tracked</h2>
      <div class="chips">${p.kpis.map((k) => `<span class="chip mono">${esc(k)}</span>`).join('')}</div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Achievements</h2>
      <div class="card"><ul class="bullets" style="margin-top:0">${p.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul></div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Education &amp; tools</h2>
      <div class="card edu">
        <div class="edu-ic">${SVG.cap}</div>
        <div><b>${esc(p.education.degree)}</b><span>${esc(p.education.board)} · ${esc(p.education.year)} · ${esc(p.education.detail)}</span></div>
      </div>
      <div class="chips" style="margin-top:10px">${p.techSkills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <div class="chips" style="margin-top:8px">${p.languages.map((s) => `<span class="chip mono">${esc(s)}</span>`).join('')}</div>
    </section>

    <section class="sec">
      <div class="card" style="display:flex;align-items:center;gap:12px">
        <div class="edu-ic">${SVG.print}</div>
        <div style="flex:1;min-width:0"><b style="display:block;font-size:13.5px">One-page A4 résumé</b><span style="display:block;font-size:11.5px;color:var(--mut);margin-top:2px;line-height:1.4">Clean, ATS-friendly text. Print it or save as PDF.</span></div>
        <a class="btn ghost sm" href="resume.html" target="_blank" rel="noopener">Open ${SVG.ext}</a>
      </div>
    </section>
    ${footBar()}
  </div>`;
}

/* ------------------------------------------------------------------ toolkit app */
function toolkitHTML() {
  const p = profile;
  const groups = toolkit.map((g) => {
    const isAI = /ai/i.test(g.group);
    return `<h2 class="sec-k" style="margin-top:16px">${esc(g.group)}</h2>
      <div class="chips">${g.items.map((it) => `<span class="chip ${isAI ? 'tool' : ''}">${esc(it.name)}</span>`).join('')}</div>`;
  }).join('');
  return `
  ${appBar('Toolkit')}
  <div class="sheet-inner">
    <section class="hero">
      <div class="hero-top">
        <div class="hero-ic">${icon('toolkit')}</div>
        <div>
          <h1>Toolkit</h1>
          <div class="pills" style="margin-top:8px">
            <span class="pill status" style="${TONE_SOFT('#38c6ff')}"><i></i>Honest version</span>
          </div>
        </div>
      </div>
      <p class="hero-tag">What shows up in ${siteStats.projects} real builds — and how I actually use it.</p>
      <div class="cta-row">
        <button class="btn primary" type="button" data-open="lab">${SVG.flask}<span>See it in Process Lab</span></button>
        <button class="btn ghost" type="button" data-open="career">${SVG.doc}<span>Career</span></button>
      </div>
    </section>

    <section class="sec">
      <div class="note">${SVG.info}<span><b>Read this first.</b> I build with AI-assisted tools and review at the code level. This list is what appears in my repositories — it is not a claim of expert-level mastery in every item. The operations knowledge and the judgement of what to ship are mine.</span></div>
    </section>

    <section class="sec">
      <h2 class="sec-k">In the builds</h2>
      ${groups}
    </section>

    <section class="sec">
      <h2 class="sec-k">Everyday operations toolkit</h2>
      <div class="chips">${p.techSkills.map((s) => `<span class="chip">${esc(s)}</span>`).join('')}</div>
      <h2 class="sec-k" style="margin-top:16px">AI tools I build with</h2>
      <div class="chips">${p.toolsAI.map((s) => `<span class="chip tool">${esc(s)}</span>`).join('')}</div>
    </section>

    <section class="sec">
      <h2 class="sec-k">How a build usually goes</h2>
      <div class="steps3">
        <div class="step3"><b>01</b><p><strong>Describe the operation.</strong> Write down the actual process, the exceptions and who touches it — before any code.</p></div>
        <div class="step3"><b>02</b><p><strong>Build in small, testable pieces.</strong> One flow at a time with the AI agent; run it on real or seeded data as soon as it exists.</p></div>
        <div class="step3"><b>03</b><p><strong>Review, break, fix.</strong> Read the code, check the numbers against reality, and label honestly what is production, internal, in progress or a prototype.</p></div>
      </div>
    </section>

    <section class="sec">
      <button class="next" type="button" data-open="career" aria-label="Open Career">
        <span class="nx-ic">${icon('career')}</span>
        <span class="nx-txt"><span class="nx-k">Next</span><span class="nx-n">Career &amp; journey</span><span class="nx-s">3+ years of operations, ${journey.length} milestones</span></span>
        <span class="nx-a">${SVG.next}</span>
      </button>
    </section>
    ${footBar()}
  </div>`;
}

/* ------------------------------------------------------------------ process lab */
const BASE = { acc: 82.0, uph: 34.0, cycle: 14.0, rew: 9.5 };
const LEVERS = [
  { phase: 'Measure', c: '#3b9dff', title: 'Barcode scan at dispatch', hint: '+9.5 accuracy · −4.2 rework · −1.5 units/hr · +0.8 min cycle', d: { acc: 9.5, uph: -1.5, cycle: 0.8, rew: -4.2 } },
  { phase: 'Measure', c: '#3b9dff', title: 'Daily cycle count', hint: '+2.6 accuracy · −1.2 rework · −0.6 units/hr · +0.1 min cycle', d: { acc: 2.6, uph: -0.6, cycle: 0.1, rew: -1.2 } },
  { phase: 'Analyze', c: '#ffb020', title: 'Root-cause follow-up', hint: '+1.5 accuracy · −0.9 rework · +1.2 units/hr · −0.3 min cycle', d: { acc: 1.5, uph: 1.2, cycle: -0.3, rew: -0.9 } },
  { phase: 'Improve', c: '#16c79a', title: '5S + labelled bin locations', hint: '+1.8 accuracy · −1.5 rework · +5.0 units/hr · −2.1 min cycle', d: { acc: 1.8, uph: 5.0, cycle: -2.1, rew: -1.5 } },
  { phase: 'Control', c: '#b48bff', title: 'SOP checklist every shift', hint: '+2.8 accuracy · −1.6 rework · +2.5 units/hr · −0.4 min cycle', d: { acc: 2.8, uph: 2.5, cycle: -0.4, rew: -1.6 } },
];
const KPIS = [
  { key: 'acc', label: 'Dispatch accuracy', unit: '%', good: 'up', c: '#22dcab', c2: '#0f8f7a', bar: (v) => v },
  { key: 'uph', label: 'Units / worker / hr', unit: '', good: 'up', c: '#4db2ff', c2: '#1b5fd8', bar: (v) => (v / 46) * 100 },
  { key: 'cycle', label: 'Order cycle time', unit: 'min', good: 'down', c: '#ffcf5c', c2: '#d97a0c', bar: (v) => ((16.5 - v) / 4.5) * 100 },
  { key: 'rew', label: 'Rework', unit: '%', good: 'down', c: '#c79bff', c2: '#6b46e5', bar: (v) => ((12 - v) / 12) * 100 },
];
const QUIZ = [
  { q: 'Wrong-item dispatches keep repeating. What do you do first?', o: ['Change the whole process at once', 'Measure where the errors happen, then trace the root cause', 'Add overtime to clear the backlog'], a: 1, fb: 'Measure first, then analyze: you need the actual numbers and the failure point before choosing a fix.' },
  { q: 'A line hits its target but rework is high. What does that usually hide?', o: ['Nothing — target is target', 'Extra cost and capacity being eaten by fixing mistakes', 'Machine speed is too low'], a: 1, fb: 'Hitting target with high rework means you are paying twice for the same output — rework % belongs on the same board as target vs actual.' },
  { q: 'Which KPI best shows whether manpower is being used well?', o: ['Units / worker / hour', 'Total overtime hours', 'Number of SOPs written'], a: 0, fb: 'Units per worker per hour puts output and manpower in one number, so idle time and imbalance show up quickly.' },
];

function labValues() {
  const v = { ...BASE };
  LEVERS.forEach((l, i) => { if (state.lab[i]) { v.acc += l.d.acc; v.uph += l.d.uph; v.cycle += l.d.cycle; v.rew += l.d.rew; } });
  v.acc = Math.min(99, v.acc);
  v.rew = Math.max(0.4, v.rew);
  return { acc: v.acc, uph: Math.round(v.uph * 10) / 10, cycle: Math.round(v.cycle * 10) / 10, rew: Math.round(v.rew * 10) / 10 };
}
const barPct = (k, v) => Math.max(0, Math.min(100, k.bar(v)));

function kpiCards(v) {
  return KPIS.map((k) => {
    const val = v[k.key], base = BASE[k.key], d = val - base;
    const better = k.good === 'up' ? d > 0.049 : d < -0.049;
    const worse = k.good === 'up' ? d < -0.049 : d > 0.049;
    const cls = better ? 'up' : worse ? 'down' : '';
    const txt = Math.abs(d) < 0.049 ? '—' : `${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(1)}${k.unit === '%' ? ' pp' : k.unit ? ' ' + k.unit : ''}`;
    return `<div class="kpi">
      <div class="k-top"><span>${esc(k.label)}</span><span class="k-delta ${cls}" aria-label="Change from baseline">${txt}</span></div>
      <div class="k-val">${val.toFixed(1)}<small>${k.unit}</small></div>
      <div class="track"><span class="base-mark" style="left:${barPct(k, base).toFixed(1)}%"></span><div class="fill" data-fill="${k.key}" style="width:${barPct(k, val).toFixed(1)}%;--a:${k.c};--b:${k.c2}"></div></div>
    </div>`;
  }).join('');
}

function labSummary() {
  const on = state.lab.filter(Boolean).length;
  if (on === 0) return `<b>All levers are off.</b> Dispatch runs on memory and optimism — accuracy leaks, rework hides inside the numbers and cycle time drifts. Switch on a lever above and watch which KPI moves first.`;
  if (on <= 2) return `<b>The line is tightening.</b> ${on} of 5 controls are on. Early gains show up first where you would expect — keep an eye on the trade-off between accuracy and cycle time.`;
  if (on <= 4) return `<b>One control away from a closed loop.</b> ${on} of 5 are on. Accuracy and rework are moving together now — add the last lever to complete Measure → Analyze → Improve → Control.`;
  return `<b>Closed loop.</b> Every lever is on: errors are caught at the source, bins are labelled and the SOP keeps the gain from slipping. This is the shape of a controlled line — and it still needs a real baseline on a real floor.`;
}

function quizHTML() {
  const score = state.labQuiz.filter((a) => a !== null).length;
  const right = state.labQuiz.filter((a, i) => a === QUIZ[i].a).length;
  const allDone = score === QUIZ.length;
  const msg = !allDone
    ? `<b>${score} / ${QUIZ.length}</b><span>Answer all three. The loop always starts with a number, not a fix.</span>`
    : right === 3
      ? `<b>${right} / 3</b><span>Clean sweep — you think in Measure → Analyze → Improve → Control.</span>`
      : right === 2
        ? `<b>${right} / 3</b><span>Solid. Re-read the one you missed — the loop starts with a number, not a fix.</span>`
        : `<b>${right} / 3</b><span>Worth another pass: Measure comes before any fix.</span>`;
  return `
    <div class="quiz">
      ${QUIZ.map((q, qi) => {
        const picked = state.labQuiz[qi];
        const done = picked !== null;
        return `<div class="q-card">
          <div class="q-num">Question ${qi + 1} / ${QUIZ.length}</div>
          <div class="q-q">${esc(q.q)}</div>
          ${q.o.map((o, oi) => {
            let cls = '';
            if (done) cls = oi === q.a ? ' correct' : oi === picked ? ' wrong' : '';
            return `<button class="opt${cls}" type="button" data-opt="${oi}" data-q="${qi}" ${done ? 'disabled' : ''}>${esc(o)}</button>`;
          }).join('')}
          ${done ? `<div class="fb ${picked === q.a ? '' : 'bad'}">${picked === q.a ? '✓ Correct. ' : 'Not quite. '}${esc(q.fb)}</div>` : ''}
        </div>`;
      }).join('')}
      <div class="score">${msg}</div>
      <button class="btn ghost sm" type="button" data-quiz-reset style="justify-self:start">Reset quiz</button>
    </div>`;
}

function labHTML() {
  const v = labValues();
  return `
  ${appBar('Process Lab')}
  <div class="sheet-inner">
    <section class="hero">
      <div class="hero-top">
        <div class="hero-ic">${icon('lab')}</div>
        <div>
          <h1>Process Lab</h1>
          <div class="pills" style="margin-top:8px">
            <span class="pill status" style="${TONE_SOFT('#ffb020')}"><i></i>Illustrative model</span>
          </div>
        </div>
      </div>
      <p class="hero-tag">A shift simulator for a pack-and-dispatch line: five operational levers, four KPIs, one improvement loop.</p>
      <p class="hero-note">Not a claim of measured results — a teaching model of how controls interact on a typical line.</p>
    </section>

    <div class="lab-dock">
      <div class="lab-kpis" data-lab-kpis>${kpiCards(v)}</div>
      <div class="track-key"><span><i></i> Now</span><span><em></em> Baseline</span><span style="margin-left:auto">Illustrative numbers</span></div>
    </div>

    <section class="sec">
      <h2 class="sec-k">Your levers <span class="sk-r" data-lab-count>${state.lab.filter(Boolean).length} of 5 on</span></h2>
      <div class="lab-levers">
        ${LEVERS.map((l, i) => `
          <button class="lever" type="button" role="switch" aria-checked="${state.lab[i]}" data-lever="${i}">
            <span class="switch" aria-hidden="true"></span>
            <span class="lv-main">
              <span class="lv-phase" style="--c:${l.c}">● ${esc(l.phase)}</span>
              <span class="lv-name">${esc(l.title)}</span>
              <span class="lv-hint">${esc(l.hint)}</span>
            </span>
          </button>`).join('')}
      </div>
      <div class="lab-summary" data-lab-summary style="margin-top:11px">${labSummary()}</div>
      <div class="lab-actions">
        <button class="btn ghost sm" type="button" data-lab-reset>Reset all levers</button>
      </div>
    </section>

    <section class="sec">
      <div class="note warm">${SVG.info}<span><b>Why this exists.</b> The same loop runs through my day job and every system on this phone: MEASURE the actual, ANALYZE the constraint, IMPROVE it, CONTROL the gain. The numbers here are illustrative; the order of steps is not.</span></div>
    </section>

    <section class="sec">
      <h2 class="sec-k">Quick check <span class="sk-r">3 questions</span></h2>
      <div data-quiz-wrap>${quizHTML()}</div>
    </section>

    <section class="sec">
      <button class="next" type="button" data-open="career" aria-label="Next: Career">
        <span class="nx-ic">${icon('career')}</span>
        <span class="nx-txt"><span class="nx-k">Next</span><span class="nx-n">Career &amp; journey</span><span class="nx-s">Where this loop meets real operations</span></span>
        <span class="nx-a">${SVG.next}</span>
      </button>
    </section>
    ${footBar()}
  </div>`;
}

const APPS_RENDER = { career: careerHTML, resume: resumeHTML, toolkit: toolkitHTML, lab: labHTML };

function animateBars(root, prevV) {
  $$('[data-fill]', root).forEach((fill) => {
    const k = KPIS.find((x) => x.key === fill.dataset.fill);
    if (!k) return;
    const from = barPct(k, prevV[k.key]).toFixed(1) + '%';
    const to = fill.style.width;
    fill.style.transition = 'none';
    fill.style.width = from;
    void fill.offsetWidth;
    fill.style.transition = '';
    fill.style.width = to;
  });
}

function updateLab() {
  if (state.app !== 'lab') return;
  const kpiWrap = $('[data-lab-kpis]', appEl);
  const quizWrap = $('[data-quiz-wrap]', appEl);
  if (!kpiWrap || !quizWrap) return;
  const prevV = state.labPrev || labValues();
  const v = labValues();
  $$('[data-lever]', appEl).forEach((b, i) => b.setAttribute('aria-checked', String(state.lab[i])));
  const count = $('[data-lab-count]', appEl);
  if (count) count.textContent = `${state.lab.filter(Boolean).length} of 5 on`;
  kpiWrap.innerHTML = kpiCards(v);
  if (!reduced()) animateBars(kpiWrap, prevV);
  const sum = $('[data-lab-summary]', appEl);
  if (sum) sum.innerHTML = labSummary();
  quizWrap.innerHTML = quizHTML();
  state.labPrev = v;
}

/* ------------------------------------------------------------------ app open / close */
function currentRoute() {
  const m = (location.hash || '').match(/^#\/app\/([a-z0-9-]+)/i);
  const id = m && m[1];
  return id && (projectBySlug[id] || APPS[id]) ? id : null;
}

function originFor(id) {
  const sr = screenEl.getBoundingClientRect();
  const scale = sr.width / 393 || 1;
  const cands = $$(`[data-open="${id}"]`, document).map((b) => b.querySelector('.ic') || b);
  const inside = cands.find((el) => {
    const r = el.getBoundingClientRect();
    return r.width > 4 && r.left >= sr.left - 2 && r.right <= sr.right + 2 && r.top >= sr.top - 2 && r.bottom <= sr.bottom + 2;
  });
  if (!inside) return '50% 92%';
  const r = inside.getBoundingClientRect();
  return `${Math.round((r.left + r.width / 2 - sr.left) / scale)}px ${Math.round((r.top + r.height / 2 - sr.top) / scale)}px`;
}

function closeLightbox() {
  const lb = $('#lightbox', appEl);
  if (lb) { lb.hidden = true; lb.innerHTML = ''; }
  state.lightboxOpen = false;
}
function openLightbox(src, cap) {
  const lb = $('#lightbox', appEl);
  if (!lb) return;
  lb.innerHTML = `<button class="iconbtn lb-close" type="button" data-lb-close aria-label="Close preview">${SVG.x}</button>
    <div class="lb-stage" id="lb-stage"><img src="${esc(src)}" alt="Enlarged interface preview"></div>
    <div class="lb-cap" id="lb-cap">${esc(cap || 'Interface preview — illustrative')}</div>`;
  lb.hidden = false;
  state.lightboxOpen = true;
}

function renderApp(id) {
  let html, a, b, ac;
  if (projectBySlug[id]) {
    const p = projectBySlug[id];
    html = projectHTML(p);
    [a, b] = p.accent; ac = p.accent[0];
  } else {
    html = APPS_RENDER[id]();
    [a, b] = APPS[id].accent; ac = APPS[id].ac;
  }
  appEl.innerHTML = `<div class="sheet" style="--a:${a};--b:${b};--a-soft:${hexA(a, .32)};--ac:${ac}">
      <div class="sheet-scroll" id="sheet-scroll"><div class="sheet-glow" aria-hidden="true"></div>${html}</div>
      <div class="lightbox" id="lightbox" hidden></div>
    </div>`;
  if (id === 'lab') state.labPrev = labValues();
}

function openApp(id) {
  renderApp(id);
  state.app = id;
  closeIsland(); closeLightbox();
  appEl.classList.add('open');
  appEl.removeAttribute('aria-hidden');
  screenEl.classList.add('app-open');
  const sheet = $('.sheet', appEl);
  const scroller = $('#sheet-scroll', appEl);
  if (scroller) scroller.scrollTop = 0;
  const origin = originFor(id);
  sheet.style.transformOrigin = origin;
  if (!reduced() && sheet.animate) {
    sheet.animate([
      { transform: 'scale(.12)', opacity: 0, borderRadius: '46px' },
      { transform: 'scale(.72)', opacity: 1, offset: .55 },
      { transform: 'scale(1)', opacity: 1, borderRadius: '0px' },
    ], { duration: 520, easing: 'cubic-bezier(.2,.85,.2,1)' });
  }
  if (window.matchMedia('(pointer:fine)').matches) {
    setTimeout(() => { const b = $('.abar-btn', appEl); if (b && state.app === id) b.focus({ preventScroll: true }); }, 80);
  }
}

function closeApp() {
  if (!state.app) return;
  const prev = state.app;
  state.app = null;
  closeLightbox();
  appEl.classList.remove('open');
  screenEl.classList.remove('app-open');
  const src = $$(`[data-open="${prev}"]`, homeEl).find((el) => el.offsetParent !== null);
  if (src && window.matchMedia('(pointer:fine)').matches) {
    setTimeout(() => { try { src.focus({ preventScroll: true }); } catch (_) {} }, 120);
  }
}

function navigate(id, { replace = false } = {}) {
  const base = location.pathname + location.search;
  const url = id ? `${base}#/app/${id}` : base;
  if (replace) history.replaceState(null, '', url);
  else if (currentRoute() !== id) history.pushState(null, '', url);
  applyRoute(id);
}

function applyRoute(id) {
  if (!id) { if (state.app) closeApp(); return; }
  if (!state.unlocked) { doUnlock(); openApp(id); return; }
  if (state.app !== id) openApp(id);
}

/* ------------------------------------------------------------------ lock / unlock */
function doUnlock() {
  if (state.unlocked) return;
  state.unlocked = true;
  screenEl.classList.remove('locked');
  screenEl.classList.add('unlocked');
  lockEl.setAttribute('aria-hidden', 'true');
  lockEl.inert = true;
  homeEl.inert = false;
}

function unlockThen(id) {
  if (state.unlocked) { navigate(id); return; }
  doUnlock();
  if (!id) return;
  const delay = reduced() ? 0 : 430;
  setTimeout(() => { if (state.unlocked && !state.app) navigate(id); }, delay);
}

function doLock() {
  closeIsland(); closeLightbox();
  if (state.app) { state.app = null; appEl.classList.remove('open'); }
  if (state.lightboxOpen) state.lightboxOpen = false;
  history.replaceState(null, '', location.pathname + location.search);
  state.unlocked = false;
  screenEl.classList.remove('unlocked', 'app-open');
  screenEl.classList.add('locked');
  lockEl.removeAttribute('aria-hidden');
  lockEl.inert = false;
  homeEl.inert = true;
  setPage(0);
}

/* ------------------------------------------------------------------ clock */
const fmtTime = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const fmtDate = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', weekday: 'long', day: 'numeric', month: 'long' });
function tick() {
  const now = new Date();
  const t = fmtTime.format(now);
  const lt = $('#lock-time'); if (lt) lt.textContent = t;
  const ld = $('#lock-date'); if (ld) ld.textContent = fmtDate.format(now).toUpperCase();
  const sb = $('#sb-time'); if (sb) sb.textContent = t.replace(/^0/, '');
}
setInterval(tick, 1000);

/* ------------------------------------------------------------------ events */
document.addEventListener('click', (e) => {
  // lightbox
  if (e.target.closest('[data-lb-close]') || e.target.id === 'lightbox' || e.target.id === 'lb-stage' || e.target.id === 'lb-cap') { closeLightbox(); return; }
  const zoom = e.target.closest('[data-zoom]');
  if (zoom) { openLightbox(zoom.dataset.zoom, zoom.dataset.cap); return; }

  // carousel arrows
  const snav = e.target.closest('[data-snav]');
  if (snav) {
    const wrap = $('#shots', appEl);
    if (wrap) wrap.scrollBy({ left: (+snav.dataset.snav) * 244, behavior: reduced() ? 'auto' : 'smooth' });
    return;
  }

  // copy link / email
  const cp = e.target.closest('[data-copy]');
  if (cp) {
    const url = location.href;
    copyText(url).then((ok) => toast(ok ? 'Link copied — share it anywhere' : 'Copy failed — copy the address bar'));
    return;
  }
  const cpe = e.target.closest('[data-copy-email]');
  if (cpe) {
    copyText(profile.email).then((ok) => toast(ok ? `Copied ${profile.email}` : profile.email));
    return;
  }

  const lockBtn = e.target.closest('[data-lock]');
  if (lockBtn) { doLock(); return; }

  // lab controls
  const lever = e.target.closest('[data-lever]');
  if (lever) { const i = +lever.dataset.lever; state.lab[i] = !state.lab[i]; updateLab(); return; }
  if (e.target.closest('[data-lab-reset]')) { state.lab = [false, false, false, false, false]; updateLab(); toast('Levers reset to baseline'); return; }
  const opt = e.target.closest('[data-opt]');
  if (opt) {
    const qi = +opt.dataset.q, oi = +opt.dataset.opt;
    if (state.labQuiz[qi] === null) { state.labQuiz[qi] = oi; updateLab(); }
    return;
  }
  if (e.target.closest('[data-quiz-reset]')) { state.labQuiz = [null, null, null]; updateLab(); return; }

  // close app
  if (e.target.closest('[data-close]')) { navigate(null); return; }

  // notifications
  const notif = e.target.closest('[data-notif]');
  if (notif) {
    const i = +notif.dataset.notif;
    if (!notif.classList.contains('expanded')) {
      $$('.notif', lockEl).forEach((n) => { n.classList.remove('expanded'); n.setAttribute('aria-expanded', 'false'); });
      notif.classList.add('expanded');
      notif.setAttribute('aria-expanded', 'true');
    } else {
      unlockThen(NOTIFS[i].target);
    }
    return;
  }
  const quick = e.target.closest('[data-quick]');
  if (quick) { unlockThen(quick.dataset.quick); return; }

  // page dots
  const dot = e.target.closest('[data-dot]');
  if (dot) { setPage(+dot.dataset.dot); return; }

  // open an app
  const opener = e.target.closest('[data-open]');
  if (opener) {
    e.preventDefault();
    const id = opener.dataset.open;
    if (state.app === id) return;
    navigate(id);
    return;
  }

  // tapping the lock wallpaper unlocks
  if (e.target.closest('#lock') && !e.target.closest('.notif, .qbtn, #island')) unlockThen(null);
});

// island toggle (ignore clicks on its action buttons)
islandEl.addEventListener('click', (e) => {
  if (e.target.closest('.is-btn')) return;
  toggleIsland();
});
islandEl.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target === islandEl) { e.preventDefault(); toggleIsland(); }
  if (e.key === 'Escape') closeIsland();
});
scrimEl.addEventListener('click', () => closeIsland());

// lock: wheel + swipe
window.addEventListener('wheel', (e) => {
  if (state.unlocked) return;
  if (e.deltaY > 14 && !e.target.closest?.('.notif')) unlockThen(null);
}, { passive: true });

let tStart = null;
lockEl.addEventListener('touchstart', (e) => { const t = e.touches[0]; tStart = { x: t.clientX, y: t.clientY }; }, { passive: true });
lockEl.addEventListener('touchend', (e) => {
  if (!tStart || state.unlocked) return;
  const t = e.changedTouches[0];
  const dy = t.clientY - tStart.y, dx = t.clientX - tStart.x;
  tStart = null;
  if (dy < -48 && Math.abs(dx) < 90 && !e.target.closest('.notif.expanded')) unlockThen(null);
}, { passive: true });

// home pager swipe
let pStart = null;
homeEl.addEventListener('touchstart', (e) => {
  if (state.app) return;
  const t = e.touches[0]; pStart = { x: t.clientX, y: t.clientY };
}, { passive: true });
homeEl.addEventListener('touchend', (e) => {
  if (!pStart || state.app || !state.unlocked) return;
  const t = e.changedTouches[0];
  const dx = t.clientX - pStart.x, dy = t.clientY - pStart.y;
  pStart = null;
  if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.3) {
    setPage(dx < 0 ? Math.min(1, state.page + 1) : Math.max(0, state.page - 1));
  }
}, { passive: true });

// keyboard
document.addEventListener('keydown', (e) => {
  const tag = (e.target.tagName || '').toLowerCase();
  if (tag === 'input' || tag === 'textarea') return;

  if (!state.unlocked) {
    if ((e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowUp') && !e.target.closest('.notif, .qbtn, #island, a, button')) {
      e.preventDefault(); unlockThen(null);
    }
    return;
  }
  if (e.key === 'Escape') {
    if (state.lightboxOpen) { closeLightbox(); return; }
    if (state.islandOpen) { closeIsland(); return; }
    if (state.app) { e.preventDefault(); navigate(null); }
    return;
  }
  if (state.islandOpen || state.app) return;
  if (e.key === 'ArrowRight') { e.preventDefault(); setPage(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); setPage(0); }
});

// back / forward
window.addEventListener('popstate', () => applyRoute(currentRoute()));

/* ------------------------------------------------------------------ fit + boot */
function fit() {
  if (window.innerWidth <= 600) { document.documentElement.style.removeProperty('--s'); return; }
  const s = Math.min(1, (window.innerHeight - 36) / 878, (window.innerWidth - 40) / 419);
  document.documentElement.style.setProperty('--s', Math.max(0.45, s).toFixed(4));
}
window.addEventListener('resize', fit);

function boot() {
  renderLock();
  renderHome();
  renderIsland();
  renderRail();
  tick();
  fit();
  homeEl.inert = true;
  lockEl.inert = false;

  // honour a deep link on load
  const id = currentRoute();
  if (id) { doUnlock(); openApp(id); }
  else if (location.hash) { history.replaceState(null, '', location.pathname + location.search); }
}
boot();
