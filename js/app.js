import { profile, projects, siteStats, toolkit, site } from './data.js';
import { SPRITE, icon } from './icons.js';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const enc = encodeURIComponent;
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const BACK = '<svg viewBox="0 0 12 20" aria-hidden="true"><path d="M10 2 2 10l8 8"/></svg>';
const ARROW = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3.5 2.5h6v6M9.5 2.5l-7 7"/></svg>';
const HOME_TITLE = site.title;
const GITHUB = site.dock.github;
// Spring curves captured from the reference site (aleksandrov.cv) open/close animations
const EASE_OPEN = 'linear(0 0%, 0.0053 1.5625%, 0.0199 3.125%, 0.0421 4.6875%, 0.0702 6.25%, 0.103 7.8125%, 0.1393 9.375%, 0.1782 10.9375%, 0.2187 12.5%, 0.2602 14.0625%, 0.3021 15.625%, 0.3438 17.1875%, 0.385 18.75%, 0.4254 20.3125%, 0.4647 21.875%, 0.5026 23.4375%, 0.539 25%, 0.5738 26.5625%, 0.607 28.125%, 0.6384 29.6875%, 0.668 31.25%, 0.6959 32.8125%, 0.7221 34.375%, 0.7466 35.9375%, 0.7694 37.5%, 0.7906 39.0625%, 0.8102 40.625%, 0.8284 42.1875%, 0.8452 43.75%, 0.8607 45.3125%, 0.8749 46.875%, 0.8879 48.4375%, 0.8998 50%, 0.9106 51.5625%, 0.9205 53.125%, 0.9295 54.6875%, 0.9376 56.25%, 0.945 57.8125%, 0.9516 59.375%, 0.9576 60.9375%, 0.963 62.5%, 0.9678 64.0625%, 0.9721 65.625%, 0.976 67.1875%, 0.9794 68.75%, 0.9824 70.3125%, 0.9851 71.875%, 0.9875 73.4375%, 0.9896 75%, 0.9914 76.5625%, 0.993 78.125%, 0.9944 79.6875%, 0.9956 81.25%, 0.9967 82.8125%, 0.9976 84.375%, 0.9983 85.9375%, 0.999 87.5%, 0.9995 89.0625%, 1 90.625%, 1.0004 92.1875%, 1.0007 93.75%, 1.0009 95.3125%, 1 96.875%, 1 98.4375%, 1 100%)';
const EASE_CLOSE = 'linear(0 0%, 0.0062 1.3513513513513513%, 0.0234 2.7027027027027026%, 0.0493 4.054054054054054%, 0.0822 5.405405405405405%, 0.1203 6.756756756756756%, 0.1624 8.108108108108107%, 0.2072 9.459459459459458%, 0.2536 10.810810810810809%, 0.3009 12.16216216216216%, 0.3483 13.51351351351351%, 0.3953 14.864864864864861%, 0.4413 16.216216216216214%, 0.4859 17.567567567567565%, 0.5289 18.918918918918916%, 0.57 20.270270270270267%, 0.609 21.621621621621617%, 0.6459 22.97297297297297%, 0.6806 24.32432432432432%, 0.713 25.67567567567567%, 0.7432 27.02702702702702%, 0.7712 28.378378378378372%, 0.797 29.729729729729723%, 0.8207 31.081081081081074%, 0.8424 32.43243243243243%, 0.8622 33.78378378378378%, 0.8801 35.13513513513514%, 0.8964 36.48648648648649%, 0.911 37.837837837837846%, 0.9242 39.1891891891892%, 0.9359 40.540540540540555%, 0.9463 41.89189189189191%, 0.9556 43.243243243243256%, 0.9637 44.59459459459461%, 0.9709 45.945945945945965%, 0.9772 47.29729729729732%, 0.9826 48.648648648648674%, 0.9873 50.00000000000002%, 0.9913 51.35135135135137%, 0.9947 52.70270270270272%, 0.9975 54.05405405405408%, 0.9999 55.405405405405425%, 1.0019 56.75675675675677%, 1.0035 58.10810810810813%, 1.0048 59.459459459459474%, 1.0058 60.81081081081082%, 1.0065 62.162162162162176%, 1.0071 63.51351351351353%, 1.0074 64.86486486486488%, 1.0076 66.21621621621624%, 1.0077 67.5675675675676%, 1.0077 68.91891891891895%, 1.0076 70.2702702702703%, 1.0074 71.62162162162166%, 1.0071 72.97297297297301%, 1.0069 74.32432432432437%, 1.0065 75.67567567567572%, 1.0062 77.02702702702707%, 1.0058 78.37837837837843%, 1.0055 79.72972972972978%, 1.0051 81.08108108108114%, 1.0047 82.43243243243248%, 1.0044 83.78378378378383%, 1.004 85.13513513513519%, 1.0037 86.48648648648653%, 1.0034 87.83783783783787%, 1.0031 89.18918918918922%, 1.0028 90.54054054054058%, 1.0025 91.89189189189192%, 1.0023 93.24324324324326%, 1.002 94.59459459459461%, 1.0018 95.94594594594597%, 1 97.2972972972973%, 1 98.64864864864865%, 1 100%)';
const APP_RADIUS_REST = 'inset(0px round 32px)';

const TOKENS = {
  projects: siteStats.projects,
  inDailyUse: siteStats.inDailyUse,
  domains: siteStats.domains,
  location: profile.location,
  languages: (profile.languages || []).join(', '),
  name: profile.name,
  role: profile.role,
  roleSub: profile.roleSub,
  email: profile.email,
  phone: profile.phone,
  toolsAI: (profile.toolsAI || []).join(', '),
};
const fill = (s = '', extra = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in extra ? extra[k] : k in TOKENS ? TOKENS[k] : m));

document.body.insertAdjacentHTML('afterbegin', SPRITE);

const screenEl = $('#screen');
const homeEl = $('#home');
const gridEl = $('#home-grid');
const dockEl = $('#dock');
const appEl = $('#app');
const appScroll = $('#app-scroll');
const appContent = $('#app-content');
const lockEl = $('#lock');
const feedEl = $('#lock-feed');
const islandEl = $('#island');
const bannerEl = $('#banner');
const bannerIcon = $('#banner-icon');
const bannerTitle = $('#banner-title');
const bannerBody = $('#banner-body');

/* ---------------- Process Lab constants ---------------- */

const LAB_BASE = { ...site.lab.base };
const LEVERS = site.lab.levers;
const KPIS = site.lab.kpis.map((k) => ({
  ...k,
  bar: (v) => {
    const t = ((v - k.min) / (k.max - k.min)) * 100;
    return k.invert ? 100 - t : t;
  },
}));
const QUIZ = site.lab.quiz;

const state = {
  unlocked: false,
  app: null,
  lab: LEVERS.map(() => false),
  quiz: QUIZ.map(() => null),
  island: 'idle',
  bannerTimer: 0,
  arriveTimer: 0,
  fromEl: null,
  anims: null,
  closeTimer: 0,
};

/* ---------------- home screen ---------------- */

const LIVE = site.live;

function laHTML(variant) {
  const n = LIVE.steps.length;
  return `<div class="la ${variant} is-live">
    <div class="la__head">
      <span class="la__icon">${icon('wms')}</span>
      <div class="la__text">
        <p class="la__title">${esc(LIVE.title)} <span>${esc(LIVE.sub)}</span></p>
        <p class="la__state"><span class="la__pulse" aria-hidden="true"></span>${esc(LIVE.state)}</p>
      </div>
    </div>
    <ol class="la__steps" style="--step:${n};--steps:${n}" aria-label="Stages, all live">${LIVE.steps.map((s) => `<li class="done">${esc(s)}</li>`).join('')}</ol>
  </div>`;
}

const TILES = [
  { id: 'hire', area: 'hire', label: site.hire.heading, ic: 'hire' },
  ...projects.map((p) => ({ id: p.slug, area: p.icon, label: p.short || p.name, ic: p.icon })),
  { id: 'lab', area: 'lab', label: site.lab.heading, ic: 'lab' },
  { id: 'toolkit', area: 'toolkit', label: site.toolkit.heading, ic: 'toolkit' },
];

const DOMAIN_KEY = {
  'Inventory & Warehouse': ['W', 'Warehouse'],
  'POS & Retail Ops': ['P', 'Retail POS'],
  'Healthcare Operations': ['H', 'Clinic'],
  'AI Business Systems': ['A', 'AI systems'],
  'HR & Workforce Ops': ['HR', 'Workforce'],
  'Local Commerce & Discovery': ['L', 'Local commerce'],
  'Consumer Product': ['C', 'Consumer'],
};

function ringsHTML() {
  const total = siteStats.projects, sc = siteStats.statusCounts;
  const rows = [
    { cls: 'a', k: 'PROTO', v: sc.Prototype, u: 'built', r: 42, c: 263.89 },
    { cls: 'b', k: 'WIP', v: sc['In Progress'], u: 'active', r: 29.5, c: 185.35 },
    { cls: 'c', k: 'LIVE', v: siteStats.inDailyUse, u: 'in use', r: 17, c: 106.81 },
  ].map((o) => ({ ...o, p: Math.min(1, o.v / total) }));
  const svg = `<svg class="rings__svg" viewBox="0 0 100 100" aria-hidden="true">${rows.map((o) => `<g class="ring ring--${o.cls}" style="--c:${o.c}"><circle class="ring__track" cx="50" cy="50" r="${o.r}"></circle><circle class="ring__lap" cx="50" cy="50" r="${o.r}" style="--p:${o.p.toFixed(4)}"></circle></g>`).join('')}</svg>`;
  const list = rows.map((o) => `<li class="ring-row ring-row--${o.cls}"><span class="ring-row__k">${o.k}</span><span class="ring-row__v"><b>${o.v}</b>/${total}</span><span class="ring-row__u">${o.u}</span></li>`).join('');
  return `<div class="rings"><div class="rings__top">${svg}<p class="rings__when">The<br>field</p></div><ul class="rings__list">${list}</ul></div>`;
}

function notesHTML() {
  const n = site.notes;
  return `<div class="nw">
    <p class="nw__app"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm0 5v11h14V8H5Zm2 3h10v1.6H7V11Zm0 3.4h7V16H7v-1.6Z"></path></svg>${esc(n.app)}</p>
    <p class="nw__title">${esc(fill(n.title))}</p>
    <p class="nw__body">${esc(fill(n.body))}</p>
    <p class="nw__body nw__more">${esc(fill(n.more))}</p>
    <p class="nw__time">${esc(fill(n.time))}</p>
  </div>`;
}

function stimeHTML() {
  const counts = {};
  projects.forEach((p) => { counts[p.domain] = (counts[p.domain] || 0) + 1; });
  const entries = Object.entries(counts);
  const max = Math.max(...entries.map(([, n]) => n));
  const bars = entries.map(([d, n]) => `<li style="--h:${(n / max).toFixed(3)}"><span>${(DOMAIN_KEY[d] || [d[0]])[0]}</span></li>`).join('');
  return `<div class="st"><div class="st__main">
    <p class="st__k"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 2h12v5.2L13.4 12 18 16.8V22H6v-5.2l4.6-4.8L6 7.2V2Zm2 2v2.4l4 4.2 4-4.2V4H8Z"></path></svg>${esc(fill(site.widgets.fieldTitle))}</p>
    <p class="st__avg">${esc(fill(site.widgets.fieldAvg))}</p>
    <p class="st__sub">${esc(fill(site.widgets.fieldSub))}</p>
    <ol class="st__bars" aria-hidden="true">${bars}</ol>
  </div></div>`;
}

function renderHome() {
  gridEl.innerHTML = `
    <a class="tile widget widget--live pad-only" href="#/${LIVE.slug}" data-open="${LIVE.slug}" style="--i:1">${laHTML('la--widget')}</a>
    <div class="tile widget widget--rings" style="--i:2">${ringsHTML()}</div>
    <a class="tile widget widget--notes" href="#/about" data-open="about" style="--i:3">${notesHTML()}</a>
    <div class="tile widget widget--st" style="--i:4">${stimeHTML()}</div>
    ${TILES.map((t, n) => `<a class="tile icon icon--${t.area}" href="#/${t.id}" data-open="${t.id}" style="--i:${n + 5}"><span class="icon__img">${icon(t.ic)}</span><span class="icon__label">${esc(t.label)}</span></a>`).join('')}`;
}

function renderDock() {
  dockEl.innerHTML = `
    <a class="dock__btn dock__btn--github" href="${GITHUB}" target="_blank" rel="noopener" aria-label="Rahul on GitHub (opens in a new tab)" title="GitHub"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"></path></svg></a>
    <a class="dock__btn dock__btn--mail" href="mailto:${profile.email}" aria-label="Email Rahul at ${profile.email}" title="Mail"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"></path></svg></a>
    <a class="dock__btn dock__btn--linkedin" href="${profile.linkedin}" target="_blank" rel="noopener" aria-label="Rahul on LinkedIn (opens in a new tab)" title="LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true"><text x="12" y="16.6" text-anchor="middle">in</text></svg></a>
    <a class="dock__btn dock__btn--phone" href="tel:${profile.phoneRaw}" aria-label="Call Rahul at ${profile.phone}" title="Phone"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.32.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"></path></svg></a>
    <button class="dock__btn dock__btn--resume" type="button" data-open="resume" aria-label="Open Résumé" title="Résumé"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="3" width="14" height="18" rx="2.6"></rect><path d="M9 8.5h6M9 12h6M9 15.5h3.6"></path></svg></button>`;
}

function layoutArrive() {
  const sr = screenEl.getBoundingClientRect();
  if (!sr.width) return;
  const cx = sr.left + sr.width / 2, cy = sr.top + sr.height / 2;
  $$('.tile', gridEl).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (!r.width) return;
    el.style.setProperty('--dx', `${Math.round((cx - (r.left + r.width / 2)) * 0.14)}px`);
    el.style.setProperty('--dy', `${Math.round((cy - (r.top + r.height / 2)) * 0.14)}px`);
  });
}

function renderLockFeed() {
  feedEl.innerHTML = `<div class="lock__la">${laHTML('la--lock')}</div>`;
}

function renderIsland() {
  islandEl.innerHTML = `
    <button type="button" class="island__toggle" aria-label="${esc(LIVE.title)} — live activity" aria-expanded="false"></button>
    <div class="island__compact" aria-hidden="true">${icon('wms')}<span class="island__state is-live"><i></i>Live</span></div>
    <a class="island__expanded" href="#/${LIVE.slug}" data-open="${LIVE.slug}" inert>${laHTML('la--island')}</a>`;
}

function setIsland(p) {
  if (state.island === p) return;
  state.island = p;
  islandEl.dataset.presentation = p;
  const exp = $('.island__expanded', islandEl), tog = $('.island__toggle', islandEl);
  if (exp) exp.inert = p !== 'expanded';
  if (tog) tog.setAttribute('aria-expanded', String(p === 'expanded'));
}

function banner(title, body, iconId = 'toolkit', ms = 2800) {
  bannerTitle.textContent = title;
  bannerBody.textContent = body || '';
  bannerIcon.innerHTML = icon(iconId);
  bannerEl.classList.add('is-on');
  clearTimeout(state.bannerTimer);
  state.bannerTimer = setTimeout(() => bannerEl.classList.remove('is-on'), ms);
}

/* ---------------- lock / unlock ---------------- */

function unlock(instant = false) {
  if (state.unlocked) return;
  state.unlocked = true;
  screenEl.classList.add('is-unlocked');
  screenEl.dataset.state = 'home';
  homeEl.inert = false;
  setIsland('compact');
  if (instant || reduced()) {
    lockEl.classList.remove('is-leaving');
    homeEl.classList.remove('is-arriving');
    return;
  }
  layoutArrive();
  homeEl.classList.remove('is-arriving');
  void homeEl.offsetWidth;
  lockEl.classList.add('is-leaving');
  homeEl.classList.add('is-arriving');
  clearTimeout(state.arriveTimer);
  state.arriveTimer = setTimeout(() => {
    homeEl.classList.remove('is-arriving');
    lockEl.classList.remove('is-leaving');
  }, 1900);
  setTimeout(() => {
    const t = $('.icon--hire', gridEl);
    if (t && state.unlocked && !state.app) t.focus({ preventScroll: true });
  }, 80);
}

function lock() {
  if (!state.unlocked) return;
  clearApp();
  state.unlocked = false;
  state.app = null;
  state.fromEl = null;
  state.island = '';
  setIsland('idle');
  screenEl.classList.remove('is-unlocked');
  screenEl.dataset.state = 'locked';
  homeEl.inert = true;
  homeEl.classList.remove('is-arriving');
  lockEl.classList.remove('is-leaving', 'is-torch');
  const torch = $('[data-torch]', lockEl);
  if (torch) torch.setAttribute('aria-pressed', 'false');
  if (location.hash) history.replaceState(null, '', location.pathname + location.search);
  document.title = HOME_TITLE;
  clearTimeout(state.arriveTimer);
}

/* ---------------- app layer + routing ---------------- */

const ROUTES = {};

function routeFromHash() {
  const m = /^#\/([^/?#]+)/.exec(location.hash);
  return m ? decodeURIComponent(m[1]) : null;
}

function stopAppAnim() {
  if (state.closeTimer) { clearTimeout(state.closeTimer); state.closeTimer = 0; }
  if (state.anims) {
    const list = state.anims;
    state.anims = null;
    list.forEach((a) => { a.onfinish = null; a.oncancel = null; try { a.cancel(); } catch {} });
  }
  appEl.classList.remove('is-moving');
  homeEl.classList.remove('is-zooming');
  appEl.style.clipPath = '';
  appEl.style.opacity = '';
  appEl.style.transform = '';
  appScroll.style.opacity = '';
}

// Current on-screen motion, so an interrupted open/close continues from where it is
function readMotion() {
  const acs = getComputedStyle(appEl), hcs = getComputedStyle(homeEl);
  let tx = 0, ty = 0, sc = 1, hs = 1;
  if (acs.transform && acs.transform !== 'none') {
    const m = new DOMMatrixReadOnly(acs.transform);
    tx = m.e; ty = m.f; sc = Math.hypot(m.a, m.b) || 1;
  }
  if (hcs.transform && hcs.transform !== 'none') {
    const hm = new DOMMatrixReadOnly(hcs.transform);
    hs = Math.hypot(hm.a, hm.b) || 1;
  }
  return {
    tf: `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px) scale(${sc.toFixed(6)})`,
    clip: acs.clipPath && acs.clipPath !== 'none' ? acs.clipPath : APP_RADIUS_REST,
    homeTf: `scale(${hs.toFixed(5)})`,
    homeOp: hcs.opacity,
  };
}

function clearApp() {
  stopAppAnim();
  appContent.innerHTML = '';
  appEl.inert = true;
}

function resolveTarget(id, fromEl) {
  let t = fromEl && fromEl.isConnected && fromEl.getBoundingClientRect().width ? fromEl : null;
  if (t && t.closest('#island')) t = islandEl;
  if (!t) {
    t = $$(`[data-open="${id}"]`).find((el) => {
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0 && el.offsetParent !== null;
    }) || null;
  }
  return t;
}

// Geometry for the iOS-style zoom: the app layer is moved onto the icon and
// clipped to an icon-shaped rounded square (same approach as the reference site).
function appGeo(target) {
  const sr = screenEl.getBoundingClientRect();
  const r = target ? target.getBoundingClientRect() : null;
  const W = appEl.offsetWidth, H = appEl.offsetHeight;
  if (!sr.width || !r || !r.width || !r.height || !W || !H) return null;
  const k = sr.width / screenEl.offsetWidth;
  if (!k) return null;
  const iw = r.width / k, ih = r.height / k;
  const dx = (r.left + r.width / 2 - sr.left - sr.width / 2) / k;
  const dy = (r.top + r.height / 2 - sr.top - sr.height / 2) / k;
  const scale = Math.max(iw / W, ih / H);
  const cw = iw / scale, ch = ih / scale;
  const inX = Math.max(0, (W - cw) / 2), inY = Math.max(0, (H - ch) / 2);
  const rad = 0.225 * Math.min(cw, ch);
  return {
    from: `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${scale.toFixed(6)})`,
    clip: `inset(${inY.toFixed(2)}px ${inX.toFixed(2)}px round ${rad.toFixed(2)}px)`,
  };
}

function openApp(id, opts = {}) {
  const route = ROUTES[id];
  if (!route) return;
  if (!state.unlocked) unlock(true);
  const mid = state.anims ? readMotion() : null;
  stopAppAnim();
  setIsland('compact');
  state.app = id;
  state.fromEl = opts.from || null;
  appContent.innerHTML = route.html();
  document.title = route.title;
  screenEl.dataset.state = 'app';
  appEl.inert = false;
  homeEl.inert = true;
  appScroll.scrollTop = 0;
  const hash = '#/' + id;
  if (location.hash !== hash) {
    if (opts.replace) history.replaceState({ app: id }, '', location.pathname + location.search + hash);
    else history.pushState({ app: id }, '', hash);
  }
  if (window.deviceClock) window.deviceClock();
  if (route.init) route.init();
  const h1 = appContent.querySelector('h1');
  if (h1) {
    h1.tabIndex = -1;
    requestAnimationFrame(() => { if (state.app === id) h1.focus({ preventScroll: true }); });
  }
  if (opts.instant || reduced() || !appEl.animate) return;
  const g = appGeo(resolveTarget(id, state.fromEl));
  if (!g) return;
  appEl.classList.add('is-moving');
  homeEl.classList.add('is-zooming');
  const anims = [
    appEl.animate([
      { transform: mid ? mid.tf : g.from, clipPath: mid ? mid.clip : g.clip },
      { transform: 'none', clipPath: APP_RADIUS_REST },
    ], { duration: 650, easing: EASE_OPEN, fill: 'both' }),
    homeEl.animate([
      { transform: mid ? mid.homeTf : 'none', opacity: mid ? mid.homeOp : 1 },
      { transform: 'scale(1.12)', opacity: 0.35 },
    ], { duration: 650, easing: EASE_OPEN, fill: 'both' }),
    appScroll.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 280, delay: 120, easing: 'ease-out', fill: 'both' }),
  ];
  state.anims = anims;
  anims[0].onfinish = () => { if (state.anims === anims) stopAppAnim(); };
}

function goHome(opts = {}) {
  if (!state.app) return;
  const prev = state.app;
  const fromEl = state.fromEl;
  const mid = state.anims ? readMotion() : null;
  state.app = null;
  state.fromEl = null;
  if (location.hash) {
    if (opts.replace) history.replaceState({}, '', location.pathname + location.search);
    else history.pushState({}, '', location.pathname + location.search);
  }
  document.title = HOME_TITLE;
  stopAppAnim();
  appEl.inert = true;
  screenEl.dataset.state = 'home';
  homeEl.inert = false;
  const finish = () => {
    stopAppAnim();
    clearApp();
    const t = $(`.tile[data-open="${prev}"]`, gridEl) || $(`.dock__btn[data-open="${prev}"]`, dockEl);
    if (t) t.focus({ preventScroll: true });
  };
  if (opts.instant || reduced() || !appEl.animate) { finish(); return; }
  const g = appGeo(resolveTarget(prev, fromEl));
  appEl.classList.add('is-moving');
  if (!g) {
    const fade = appEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 200, easing: 'ease-out', fill: 'both' });
    state.anims = [fade];
    fade.onfinish = finish;
    return;
  }
  const shrink = [
    appEl.animate([
      { transform: mid ? mid.tf : 'none', clipPath: mid ? mid.clip : APP_RADIUS_REST },
      { transform: g.from, clipPath: g.clip },
    ], { duration: 750, easing: EASE_CLOSE, fill: 'both' }),
    homeEl.animate([
      { transform: mid ? mid.homeTf : 'scale(1.12)', opacity: mid ? mid.homeOp : 0.35 },
      { transform: 'none', opacity: 1 },
    ], { duration: 750, easing: EASE_CLOSE, fill: 'both' }),
    appScroll.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-in', fill: 'both' }),
  ];
  homeEl.classList.add('is-zooming');
  state.anims = shrink;
  state.closeTimer = setTimeout(() => {
    state.closeTimer = 0;
    if (state.anims !== shrink) return;
    const fade = appEl.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: 'ease-out', fill: 'both' });
    state.anims.push(fade);
    fade.onfinish = finish;
  }, 320);
}

function applyRoute(opts = {}) {
  const id = routeFromHash();
  if (id && ROUTES[id]) {
    if (state.app !== id) openApp(id, { ...opts, replace: true });
  } else if (state.app) {
    goHome({ ...opts, replace: true });
  }
}

/* ---------------- shared page pieces ---------------- */

function navHTML(notes = false) {
  return `<nav class="sheet-nav${notes ? ' sheet-nav--notes' : ''}"><div class="sheet-nav__inner"><button class="sheet-nav__back" type="button" data-close aria-label="Back to the Home Screen">${BACK}</button></div></nav>`;
}

function storeHead(ic, title, subtitle, actions) {
  return `<header class="store__head"><span class="store__icon">${icon(ic)}</span><div class="store__title"><h1>${esc(title)}</h1><p class="store__subtitle">${esc(subtitle)}</p><div class="store__actions">${actions}</div></div></header>`;
}

function tilesHTML(facts) {
  return `<div class="tiles" role="list">${facts.map(([l, v, s]) => `<div class="tile-fact" role="listitem"><span class="tile-fact__label">${esc(l)}</span><strong class="tile-fact__value">${esc(v)}</strong>${s ? `<span class="tile-fact__sub">${esc(s)}</span>` : ''}</div>`).join('')}</div>`;
}

function infoHTML(rows) {
  return `<dl class="store__info">${rows.filter(Boolean).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
}

function linksHTML(items) {
  return `<footer class="store__links">${items.filter(Boolean).map(([label, attrs]) => `<a ${attrs}>${label} ${ARROW}</a>`).join('')}</footer>`;
}

function pillsHTML(list, ai = false) {
  return `<div class="pills">${list.map((t) => `<span class="pill${ai ? ' pill--ai' : ''}">${esc(t)}</span>`).join('')}</div>`;
}

function mailTo(subject, body) {
  return `mailto:${profile.email}?subject=${enc(subject)}&amp;body=${enc(body)}`;
}

/* ---------------- project pages ---------------- */

const DOMAIN_TILE = {
  'Inventory & Warehouse': ['Warehouse', 'inventory & stock'],
  'POS & Retail Ops': ['Retail POS', 'store ops'],
  'Healthcare Operations': ['Clinic', 'healthcare ops'],
  'AI Business Systems': ['AI systems', 'business OS'],
  'HR & Workforce Ops': ['Workforce', 'HR ops'],
  'Local Commerce & Discovery': ['Local', 'commerce & discovery'],
  'Consumer Product': ['Consumer', 'product'],
};
const STATUS_SUB = {
  Production: 'live system of record',
  'Internal Tool': 'in daily use',
  'In Progress': 'active build',
  Prototype: 'not in production',
};

function accessTile(v = '') {
  if (/^private/i.test(v)) return ['Private', 'not published'];
  return ['Local', 'not published'];
}

function liveBlock(p) {
  if (!p.liveUrl) return '';
  const meta = esc(fill(site.project.liveMeta || 'Live app — embedded from the running build.'));
  return `<div class="live" data-live data-src="${esc(p.liveUrl)}" data-state="checking">
      <div class="live__head">
        <span class="live__tag"><i class="live__dot" aria-hidden="true"></i>Live app</span>
        <span class="live__state" data-live-state>Checking if the app is running…</span>
        <a class="live__open" href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer">Open in new tab ${ARROW}</a>
      </div>
      <p class="store__meta live__meta">${meta}</p>
      <div class="live__frame">
        <iframe class="live__iframe" title="${esc(p.name)} — live app" data-live-frame loading="lazy" allow="clipboard-write; fullscreen"></iframe>
        <div class="live__wait"><span class="live__spin" aria-hidden="true"></span><span data-live-wait-text>Connecting to the live app…</span></div>
        <div class="live__off">
          <b>The live app runs on Rahul's Mac.</b>
          <span>This device can't reach it right now — the real screenshots are just below. On Rahul's Mac: if Chrome asks to allow local network access, click Allow and this will connect. Want a live walkthrough? Just ask.</span>
          <button class="btn-ghost" type="button" data-live-retry>Try again</button>
        </div>
      </div>
    </div>`;
}

function liveClipBlock(p) {
  if (!p.clip) return '';
  const meta = esc(fill(site.project.clipMeta || 'Animated capture from the running app.'));
  const poster = p.shots && p.shots[0] ? ` poster="${esc(p.shots[0])}"` : '';
  const attrs = reduced() ? 'controls muted loop playsinline preload="metadata"' : 'autoplay muted loop playsinline preload="metadata"';
  return `<div class="live live--clip" data-state="live">
      <div class="live__head">
        <span class="live__tag"><i class="live__dot" aria-hidden="true"></i>Live animation</span>
        <span class="live__state">Recorded from the running app</span>
      </div>
      <p class="store__meta live__meta">${meta}</p>
      <div class="live__frame">
        <video class="live__video" src="${esc(p.clip)}"${poster} ${attrs} aria-label="${esc(p.name)} — animated preview of the running app"></video>
      </div>
    </div>`;
}

function initLive() {
  const root = $('[data-live]', appContent);
  if (!root) return;
  const base = root.getAttribute('data-src');
  const frame = $('[data-live-frame]', root);
  const stateEl = $('[data-live-state]', root);
  const waitText = $('[data-live-wait-text]', root);
  let attempt = 0;
  let tries = 0;
  let retryTimer = 0;
  const setState = (s, label) => { root.dataset.state = s; if (stateEl) stateEl.textContent = label; };
  const probe = (src) => new Promise((resolve) => {
    const img = new Image();
    let settled = false;
    const done = (ok) => { if (settled) return; settled = true; resolve(ok); };
    img.onload = () => done(true);
    img.onerror = () => done(false);
    img.src = src + '/favicon.svg?probe=' + Date.now();
    setTimeout(() => done(false), 3000);
  });
  const connect = async (quiet) => {
    clearTimeout(retryTimer);
    const me = ++attempt;
    if (!quiet) {
      tries = 0;
      if (waitText) waitText.textContent = 'Connecting to the live app…';
      setState('checking', 'Checking if the app is running…');
    }
    tries += 1;
    const ok = await probe(base);
    if (me !== attempt || !root.isConnected) return;
    if (!ok) {
      if (!quiet) setState('off', 'Not reachable from this device');
      // Chrome holds the probe while a local-network permission prompt is open; re-check quietly.
      if (tries < 5) retryTimer = setTimeout(() => { if (root.isConnected) connect(true); }, 2500);
      return;
    }
    if (waitText) waitText.textContent = 'App is running — loading it…';
    setState('loading', 'App is running — loading it…');
    frame.addEventListener('load', () => { if (me === attempt) setState('live', 'Running live — click inside to use it'); }, { once: true });
    frame.src = base + '/?embed=portfolio';
    setTimeout(() => { if (me === attempt && root.dataset.state === 'loading') setState('live', 'Running live — click inside to use it'); }, 6000);
  };
  root.addEventListener('click', (e) => { if (e.target.closest('[data-live-retry]')) connect(); });
  connect();
}

function buildProject(p) {
  const idx = projects.indexOf(p);
  const next = projects[(idx + 1) % projects.length];
  const dom = DOMAIN_TILE[p.domain] || [p.domain, ''];
  const acc = accessTile(p.visibility);
  const ysub = /ongoing/i.test(p.year) ? 'ongoing' : 'build';
  const tools = p.tools || [];
  const facts = [
    ['Status', p.status, STATUS_SUB[p.status] || ''],
    ['Domain', dom[0], dom[1]],
    ['Year', p.iso, ysub],
    ['Stack', (p.stack && p.stack[0]) || '—', p.stack && p.stack.length > 1 ? `+ ${p.stack.length - 1} more` : 'core'],
    ['Built with', tools[0] || 'AI-assisted', tools.length > 1 ? `+ ${tools.length - 1} more` : 'reviewed at code level'],
    ['Access', acc[0], acc[1]],
  ];
  const feats = (p.features || []).slice(0, 5).map((f) => `<p class="store__feat">• ${esc(f)}</p>`).join('');
  const metrics = (p.metrics || []).length
    ? `<section class="store__section"><h2>By the numbers</h2><p class="store__meta">${esc(fill(site.project.numbersMeta))}</p><div class="mets">${p.metrics.map((m) => `<div class="met"><b>${esc(m.value)}</b><span>${esc(m.label)}</span><small>${esc(m.basis)}</small></div>`).join('')}</div></section>`
    : '';
  const future = (p.future || []).length
    ? `<section class="store__section"><h2>What's next</h2><ul class="store__list">${p.future.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></section>`
    : '';
  const live = liveBlock(p);
  const clip = liveClipBlock(p);
  const shots = (p.shots || []).length
    ? `<section class="store__section" id="preview"><h2>Preview</h2>${live}${clip}<p class="store__meta">${esc(fill(site.project.previewMeta))}</p><div class="shots" role="group" aria-label="${esc(p.name)} screenshots">${p.shots.map((s, i) => `<div class="shots__item"><img src="${esc(s)}" alt="${esc(p.name)} — real app screenshot ${i + 1} of ${p.shots.length}" width="1280" height="800" loading="lazy" decoding="async" draggable="false"></div>`).join('')}</div></section>`
    : live || clip ? `<section class="store__section" id="preview"><h2>Preview</h2>${live}${clip}</section>` : '';
  const info = infoHTML([
    ['Provider', fill(site.project.provider)],
    ['Category', p.domain],
    ['Status', p.status],
    ['Year', p.year],
    ['Built with', tools.join(', ')],
    ['Stack', (p.stack || []).join(', ')],
    ['Access', p.visibility],
  ]);
  const links = linksHTML([
    [`Next project: ${esc(next.name)}`, `href="#/${next.slug}" data-open="${next.slug}"`],
    [`Email Rahul about ${esc(p.short || p.name)}`, `href="${mailTo('Question about ' + p.name, `Hi Rahul,\n\nI had a question about ${p.name}.\n\n`)}"`],
    ['Rahul on LinkedIn', `href="${profile.linkedin}" target="_blank" rel="noopener"`],
    ['Back to the Home Screen', 'href="#/" data-close'],
  ]);
  return `${navHTML()}
  <div class="store yourapp">
    ${storeHead(p.icon, p.name, p.tagline, `<a class="btn-get" href="${mailTo('Question about ' + p.name, `Hi Rahul,\n\nI had a question about ${p.name}.\n\n`)}">Ask<span class="sr-only"> Rahul about ${esc(p.name)}</span></a>${p.shots && p.shots.length ? `<button class="btn-ghost" type="button" data-scroll-to="preview">Preview ${ARROW}</button>` : ''}`)}
    ${tilesHTML(facts)}
    <section class="store__section">
      <h2>Description</h2>
      <div class="store__desc" style="margin-top:10px">
        <p>${esc(p.tagline)}</p>
        <p>${esc(p.problem)}</p>
        <p>${esc(p.solution)}</p>
        ${feats}
        <p>${esc(p.results)}</p>
      </div>
    </section>
    ${metrics}
    <section class="store__section">
      <h2>Under the hood</h2>
      <p class="store__meta">${esc(p.status)} · ${esc(p.year)}</p>
      <div class="clamp" data-clamp><p><strong>${esc(p.status)}.</strong> ${esc(p.statusNote)}</p><p>Before the build: ${esc(p.process)}</p><p>${esc(p.results)}</p></div>
      <button class="more" type="button" data-more aria-expanded="false">more</button>
    </section>
    ${future}
    ${shots}
    <section class="store__section">
      <h2>Information</h2>
      ${info}
    </section>
    ${links}
  </div>`;
}

projects.forEach((p) => {
  ROUTES[p.slug] = { title: `${p.name} — ${p.domain} · Rahul`, html: () => buildProject(p) };
  if (p.liveUrl) ROUTES[p.slug].init = initLive;
});

/* ---------------- About (Notes style) ---------------- */

ROUTES.about = {
  title: 'About — Rahul · Production Manager',
  html() {
    const exp = profile.experience[0];
    const pick = [0, 1, 2, 4, 5];
    const A = site.about;
    const heading = fill(A.heading);
    const about = profile.aboutNote.startsWith(heading) ? profile.aboutNote.slice(heading.length).trim() : profile.aboutNote;
    const hireLine = esc(fill(A.hireLine)).replace('Tell me what you need', '<a href="#/hire" data-open="hire">Tell me what you need</a>');
    return `${navHTML(true)}
    <article class="note">
      <p class="note__date" data-clock="note-date"></p>
      <h1>${esc(heading)}</h1>
      <p>${esc(fill(profile.oneLiner))}</p>
      <p>${esc(fill(about))}</p>
      <p>${esc(fill(A.basedLine))}</p>

      <h2>Work with me</h2>
      <p>${esc(fill(A.workPara))}</p>
      <ul>
        ${(A.workBullets || []).map((b) => `<li>${esc(fill(b))}</li>`).join('\n        ')}
      </ul>
      <p>${hireLine}</p>
      <p class="note__meta">${esc(profile.location)} · ${profile.languages.join(', ')} · ${esc(profile.openTo)}</p>
      <div class="note__contacts" style="margin-top:12px">
        <a class="note__contact" href="mailto:${profile.email}">Email</a>
        <a class="note__contact" href="tel:${profile.phoneRaw}">Call</a>
        <a class="note__contact" href="${profile.linkedin}" target="_blank" rel="noopener">LinkedIn ${ARROW}</a>
        <a class="note__contact" href="${GITHUB}" target="_blank" rel="noopener">GitHub ${ARROW}</a>
      </div>

      <h2>${esc(A.collabTitle)}</h2>
      <ul class="note__checks">
        ${(A.collab || []).map((b) => `<li>${esc(fill(b))}</li>`).join('\n        ')}
      </ul>

      <h2>${esc(A.buildingTitle)}</h2>
      <ul>
        ${projects.map((p) => `<li><a href="#/${p.slug}" data-open="${p.slug}">${esc(p.name)}</a> — ${esc(p.tagline)}</li>`).join('')}
      </ul>

      <h2>${esc(A.experienceTitle)}</h2>
      <p><strong>${esc(exp.role)}</strong><br>${esc(exp.period)} · ${esc(exp.place)}</p>
      <ul>${pick.filter((i) => exp.bullets[i]).map((i) => `<li>${esc(exp.bullets[i])}</li>`).join('')}</ul>

      <h2>${esc(A.stackTitle)}</h2>
      <ul>
        ${(A.stack || []).map((s) => `<li><strong>${esc(s.label)}:</strong> ${esc(fill(s.text))}</li>`).join('\n        ')}
      </ul>

      <h2>${esc(A.educationTitle)}</h2>
      <p>${esc(profile.education.degree)} — ${esc(profile.education.board)}, ${esc(profile.education.year)} · ${esc(profile.education.detail)}</p>

      <h2>${esc(A.askTitle)}</h2>
      <ul>
        ${(A.ask || []).map((b) => `<li>${esc(fill(b))}</li>`).join('\n        ')}
      </ul>
    </article>`;
  },
};

/* ---------------- Your Project (hire page) ---------------- */

function chipsHTML(name, values, type = 'radio') {
  return `<div class="yourapp__chips">${values.map((v) => `<label class="chip"><input type="${type}" name="${name}" value="${esc(v)}"><span>${esc(v)}</span></label>`).join('')}</div>`;
}

ROUTES.hire = {
  title: 'Your Project — Let\'s talk · Rahul',
  html() {
    const H = site.hire;
    const subject = fill(H.formSubject);
    return `${navHTML()}
    <div class="store yourapp">
      ${storeHead('hire', H.heading, fill(H.subtitle), `<button class="btn-get" type="button" data-scroll-to="brief">Start</button><button class="btn-ghost" type="button" data-scroll-to="offer">What I bring ${ARROW}</button>`)}
      ${tilesHTML((H.tiles || []).map((t) => [fill(t[0]), fill(t[1]), fill(t[2] || '')]))}
      <section class="store__section">
        <h2>Description</h2>
        <div class="store__desc" style="margin-top:10px">
          ${(H.desc || []).map((p) => `<p>${esc(fill(p))}</p>`).join('\n          ')}
        </div>
      </section>

      <section class="store__section" id="offer">
        <h2>${esc(H.offerTitle)}</h2>
        <div class="yourapp__offer" style="margin-top:12px">
          <span class="yourapp__price">${esc(fill(H.offer.price))}</span>
          <div class="yourapp__offer__body">
            <h2>${esc(fill(H.offer.title))}</h2>
            <p>${esc(fill(H.offer.text))}</p>
            <a class="btn-get yourapp__cta" href="${mailTo(subject, 'Hi Rahul,\n\nI saw your portfolio and wanted to ask...\n\n')}">${esc(H.offer.cta)}</a>
          </div>
        </div>
      </section>

      <section class="store__section">
        <h2>${esc(H.stepsTitle)}</h2>
        <ol class="yourapp__steps">
          ${(H.steps || []).map((s) => `<li><strong>${esc(fill(s.title))}</strong><p>${esc(fill(s.text))}</p></li>`).join('\n          ')}
        </ol>
        <div class="yourapp__note"><strong>${esc(H.noteTitle)}</strong>${esc(fill(H.noteText))}</div>
      </section>

      <section class="store__section" id="brief">
        <h2>${esc(H.formTitle)}</h2>
        <p class="store__meta">${esc(fill(H.formMeta))}</p>
        <form class="yourapp__form" data-brief data-subject="${esc(subject)}">
          <fieldset class="yourapp__q" data-q="need" data-label="What do you need?" data-lead="true">
            <legend><span class="yourapp__n">1</span>What do you need?</legend>
            <textarea name="need" rows="4" placeholder="A role you're hiring for, or a process that's giving you trouble — a few sentences is enough"></textarea>
          </fieldset>
          <fieldset class="yourapp__q" data-q="type" data-label="Which describes it best?">
            <legend><span class="yourapp__n">2</span>Which describes it best?</legend>
            ${chipsHTML('type', ['Full-time role', 'Contract or project', 'Process audit', 'Custom internal tool', 'Not sure yet'])}
          </fieldset>
          <fieldset class="yourapp__q" data-q="where" data-label="Where is it based?">
            <legend><span class="yourapp__n">3</span>Where is it based?</legend>
            ${chipsHTML('where', ['Gurugram · on-site', 'Delhi NCR', 'Remote', 'Hybrid', 'Somewhere else'])}
          </fieldset>
          <fieldset class="yourapp__q" data-q="when" data-label="Timeline?">
            <legend><span class="yourapp__n">4</span>Timeline?</legend>
            ${chipsHTML('when', ['ASAP', 'This month', 'This quarter', 'Just exploring'])}
          </fieldset>
          <fieldset class="yourapp__q" data-q="have" data-label="What do you already have?">
            <legend><span class="yourapp__n">5</span>What do you already have?</legend>
            ${chipsHTML('have', ['Process notes', 'SOPs', 'Spreadsheets', 'Existing software', 'Nothing written yet'], 'checkbox')}
          </fieldset>
          <fieldset class="yourapp__q" data-q="company" data-label="Company or team?">
            <legend><span class="yourapp__n">6</span>Company or team?</legend>
            <input type="text" name="company" placeholder="Optional" autocomplete="organization">
          </fieldset>
          <fieldset class="yourapp__q" data-q="more" data-label="Anything else?">
            <legend><span class="yourapp__n">7</span>Anything else I should know?</legend>
            <textarea name="more" rows="3" placeholder="Optional — location, shift pattern, team size, anything that matters"></textarea>
          </fieldset>
          <div class="yourapp__send">
            <button class="btn-get" type="submit">Send by email</button>
            <button class="btn-ghost" type="button" data-brief-copy>Copy</button>
          </div>
          <p class="yourapp__status" role="status" hidden></p>
          <textarea class="yourapp__fallback" readonly hidden aria-label="Your brief"></textarea>
        </form>
      </section>

      ${linksHTML([
        ['Email Rahul', `href="mailto:${profile.email}?subject=${enc(subject)}"`],
        [`Call ${esc(profile.phone)}`, `href="tel:${profile.phoneRaw}"`],
        ['Rahul on LinkedIn', `href="${profile.linkedin}" target="_blank" rel="noopener"`],
        ['Back to the Home Screen', 'href="#/" data-close'],
      ])}
    </div>`;
  },
};

/* ---------------- Process Lab ---------------- */

function labValues() {
  const v = { ...LAB_BASE };
  LEVERS.forEach((l, i) => {
    if (state.lab[i]) for (const k in l.d) v[k] += l.d[k];
  });
  v.acc = Math.min(99, +v.acc.toFixed(1));
  v.rew = Math.max(0.4, +v.rew.toFixed(1));
  v.uph = +v.uph.toFixed(1);
  v.cycle = +v.cycle.toFixed(1);
  return v;
}

function fmtVal(v) {
  return Number.isInteger(v) ? String(v) : v.toFixed(1);
}

function kpiCards(v) {
  return KPIS.map((k) => {
    const val = v[k.key], base = LAB_BASE[k.key];
    const delta = val - base;
    const better = k.good === 'up' ? delta > 0.05 : delta < -0.05;
    const worse = k.good === 'up' ? delta < -0.05 : delta > 0.05;
    const unit = k.unit === '%' ? ' pp' : k.unit ? ' ' + k.unit : '';
    const abs = Math.abs(delta).toFixed(1);
    const dTxt = Math.abs(delta) < 0.05 ? '—' : `${delta > 0 ? '+' : '−'}${abs}${unit}`;
    const cls = better ? 'up' : worse ? 'down' : '';
    const pct = (x) => Math.max(0, Math.min(100, k.bar(x))).toFixed(1);
    return `<div class="kpi" style="--a:${k.c};--b:${k.c2}">
      <div class="k-top"><span>${esc(k.label)}</span><span class="k-delta ${cls}">${dTxt}</span></div>
      <div class="k-val">${fmtVal(val)}<small>${k.unit}</small></div>
      <div class="track" aria-hidden="true"><span class="base-mark" style="left:${pct(base)}%"></span><span class="fill" data-fill="${k.key}" style="width:${pct(val)}%"></span></div>
    </div>`;
  }).join('');
}

function syncBars(prevV) {
  if (!prevV) return;
  const now = labValues();
  KPIS.forEach((k) => {
    const el = appContent.querySelector(`[data-fill="${k.key}"]`);
    if (!el) return;
    const from = Math.max(0, Math.min(100, k.bar(prevV[k.key]))).toFixed(1) + '%';
    const to = Math.max(0, Math.min(100, k.bar(now[k.key]))).toFixed(1) + '%';
    el.style.transition = 'none';
    el.style.width = from;
    void el.offsetWidth;
    el.style.transition = '';
    el.style.width = to;
  });
}

function labSummary(v, n) {
  const nums = `<b>${fmtVal(v.acc)}%</b> accuracy, <b>${fmtVal(v.uph)}</b> units/worker/hr, <b>${fmtVal(v.cycle)} min</b> cycle, <b>${fmtVal(v.rew)}%</b> rework`;
  if (n === 0) return `No levers on — the line is running at its baseline: ${nums}. Switch on a control to see what moves.`;
  if (n <= 2) return `${n === 1 ? 'One lever' : 'Two levers'} on: ${nums}. Watch for the trade-off — every lever costs something somewhere, and the board shows you both sides.`;
  if (n <= 4) return `${n} levers on: ${nums}. The loop is working together — measure something, act on what it shows, then lock the gain in.`;
  return `All five levers on: the full MEASURE → ANALYZE → IMPROVE → CONTROL loop — ${nums}. Ask yourself what you would measure next.`;
}

function hintText(l) {
  const p = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toFixed(1)}`;
  return `${p(l.d.acc)} accuracy · ${p(l.d.rew)} rework · ${p(l.d.uph)} units/hr · ${p(l.d.cycle)} min cycle`;
}

function quizHTML() {
  const done = state.quiz.filter((x) => x !== null).length;
  const correct = state.quiz.reduce((n, x, i) => n + (x === QUIZ[i].a ? 1 : 0), 0);
  const cards = QUIZ.map((q, i) => {
    const picked = state.quiz[i];
    const ans = picked !== null;
    const opts = q.opts.map((o, j) => {
      let cls = 'opt';
      if (ans) { if (j === q.a) cls += ' correct'; else if (j === picked) cls += ' wrong'; }
      return `<button class="${cls}" type="button" data-opt="${i}:${j}" ${ans ? 'disabled' : ''}>${esc(o)}</button>`;
    }).join('');
    const fb = ans ? `<p class="fb${picked === q.a ? '' : ' bad'}" role="status">${picked === q.a ? 'Correct. ' : 'Not quite. '}${esc(q.fb)}</p>` : '';
    return `<div class="q-card"><p class="q-num">Question ${i + 1} of ${QUIZ.length}</p><p class="q-q">${esc(q.q)}</p>${opts}${fb}</div>`;
  }).join('');
  let score = '';
  if (done > 0) {
    const msg = done === QUIZ.length
      ? (correct === QUIZ.length ? 'Full marks — you read the board like a supervisor.' : 'Done. The explanations above are the takeaway.')
      : `${done} of ${QUIZ.length} answered.`;
    score = `<p class="score"><b>${correct}/${QUIZ.length}</b> ${msg} <button class="more" type="button" data-quiz-reset>Start over</button></p>`;
  }
  return cards + score;
}

function refreshLab(prevV) {
  const v = labValues();
  const n = state.lab.filter(Boolean).length;
  const kpiRoot = $('[data-lab-kpis]', appContent);
  if (kpiRoot) { kpiRoot.innerHTML = kpiCards(v); syncBars(prevV); }
  const sum = $('[data-lab-summary]', appContent);
  if (sum) sum.innerHTML = labSummary(v, n);
  const qz = $('[data-quiz-wrap]', appContent);
  if (qz) qz.innerHTML = quizHTML();
  const cnt = $('[data-lab-count]', appContent);
  if (cnt) cnt.textContent = `${n} of ${LEVERS.length} on`;
  $$('[data-lever]', appContent).forEach((b, i) => b.setAttribute('aria-checked', String(!!state.lab[i])));
}

ROUTES.lab = {
  title: 'Process Lab — Ops simulator · Rahul',
  html() {
    const on = state.lab.filter(Boolean).length;
    const v = labValues();
    const L = site.lab;
    const baseMeta = L.baseMeta || ('Baseline line: ' + KPIS.map((k) => `${fmtVal(LAB_BASE[k.key])}${k.unit === '%' ? '%' : k.unit ? ' ' + k.unit : ''} ${k.label.toLowerCase()}`).join(', ') + '.');
    return `${navHTML()}
    <div class="store yourapp">
      ${storeHead('lab', L.heading, fill(L.subtitle), `<button class="btn-get" type="button" data-scroll-to="levers">Start</button><button class="btn-ghost" type="button" data-scroll-to="check">Quick check ${ARROW}</button>`)}
      ${tilesHTML([
        ['Levers', String(LEVERS.length), 'across the loop'],
        ['KPIs', String(KPIS.length), 'on one board'],
        ['Questions', String(QUIZ.length), 'quick check'],
        ['Numbers', 'Model', 'not measured results'],
      ])}
      <section class="store__section">
        <h2>Description</h2>
        <div class="store__desc" style="margin-top:10px">
          ${(L.desc || []).map((p) => `<p>${esc(fill(p))}</p>`).join('\n          ')}
        </div>
      </section>

      <section class="store__section" id="board">
        <h2>The board</h2>
        <p class="store__meta">${esc(fill(baseMeta))}</p>
        <div class="lab-kpis" data-lab-kpis style="margin-top:12px">${kpiCards(v)}</div>
        <div class="track-key"><span><i></i>Now</span><span><em></em>Baseline</span><span>Illustrative model numbers</span></div>
      </section>

      <section class="store__section" id="levers">
        <h2>Your levers</h2>
        <p class="store__meta"><span data-lab-count>${on} of ${LEVERS.length} on</span> · tap a control to switch it on or off</p>
        <div class="lab-levers">
          ${LEVERS.map((l, i) => `<button class="lever" type="button" role="switch" aria-checked="${!!state.lab[i]}" data-lever="${i}" style="--c:${l.c}"><span class="switch" aria-hidden="true"></span><span class="lv-main"><span class="lv-phase">● ${esc(l.phase)}</span><span class="lv-name">${esc(l.title)}</span><span class="lv-hint">${hintText(l)}</span></span></button>`).join('')}
        </div>
        <div class="lab-summary" data-lab-summary aria-live="polite">${labSummary(v, on)}</div>
        <div class="lab-actions"><button class="btn-ghost" type="button" data-lab-reset>Reset all levers</button></div>
      </section>

      <section class="store__section" id="how">
        <h2>${esc(L.whyTitle)}</h2>
        <p class="store__meta">${esc(fill(L.whyMeta))}</p>
        <ol class="yourapp__steps" style="margin-top:16px">
          ${profile.framework.map((f) => `<li><strong>${esc(f.title)}</strong><p>${esc(f.text)}</p></li>`).join('')}
        </ol>
        <div class="yourapp__note"><strong>${esc(L.whyNoteTitle)}</strong>${esc(fill(L.whyNoteText))}</div>
      </section>

      <section class="store__section" id="check">
        <h2>${esc(L.quizTitle)}</h2>
        <p class="store__meta">${esc(fill(L.quizMeta, { count: QUIZ.length }))}</p>
        <div class="quiz" data-quiz-wrap style="margin-top:12px">${quizHTML()}</div>
      </section>

      ${linksHTML([
        ['Open Your Project — tell me what you need', 'href="#/hire" data-open="hire"'],
        ['Email Rahul about the lab', `href="${mailTo('Question about the Process Lab', 'Hi Rahul,\n\nI tried the Process Lab and had a question...\n\n')}"`],
        ['Back to the Home Screen', 'href="#/" data-close'],
      ])}
    </div>`;
  },
};

/* ---------------- Toolkit ---------------- */

function tkCount(item) {
  const keys = item.any.map((k) => k.toLowerCase());
  return projects.filter((p) => {
    const hay = [...(p.stack || []), ...(p.tools || [])].map((s) => s.toLowerCase());
    return keys.some((k) => hay.some((h) => h.includes(k)));
  }).length;
}

ROUTES.toolkit = {
  title: 'Toolkit · Rahul',
  html() {
    const totalItems = toolkit.reduce((a, g) => a + g.items.length, 0);
    const used = toolkit.reduce((a, g) => a + g.items.filter((it) => tkCount(it) > 0).length, 0);
    const groups = toolkit.map((g) => {
      const isAI = /AI/i.test(g.group);
      const chips = g.items.map((it) => {
        const n = tkCount(it);
        return `<span class="tk-item${isAI ? ' tk-item--ai' : ''}">${esc(it.name)}${n ? `<i title="Listed in ${n} project stack${n === 1 ? '' : 's'}">${n}</i>` : ''}</span>`;
      }).join('');
      return `<div class="tk-group"><h3>${esc(g.group)}<small>${g.items.length} item${g.items.length === 1 ? '' : 's'}</small></h3><div class="tk-items">${chips}</div></div>`;
    }).join('');
    const K = site.toolkit;
    return `${navHTML()}
    <div class="store yourapp">
      ${storeHead('toolkit', K.heading, fill(K.subtitle), `<button class="btn-get" type="button" data-open="lab">${esc(site.lab.heading)}</button><button class="btn-ghost" type="button" data-open="about">About Rahul ${ARROW}</button>`)}
      ${tilesHTML([
        ['Groups', String(toolkit.length), 'stack areas'],
        ['In the builds', String(used), `items · ${siteStats.projects} stacks`],
        ['Languages', '3', 'TypeScript, Python, SQL'],
        ['AI-assisted', 'Yes', 'reviewed at code level'],
      ])}
      <section class="store__section">
        <h2>Description</h2>
        <div class="store__desc" style="margin-top:10px">
          ${(K.desc || []).map((p) => `<p>${esc(fill(p))}</p>`).join('\n          ')}
        </div>
        <div class="yourapp__note"><strong>${esc(K.noteTitle)}</strong>${esc(fill(K.noteText))}</div>
      </section>

      <section class="store__section">
        <h2>${esc(K.groupsTitle)}</h2>
        <p class="store__meta">${esc(fill(K.groupsMeta))}</p>
        ${groups}
      </section>

      <section class="store__section">
        <h2>${esc(K.opsTitle)}</h2>
        <p class="store__meta">${esc(fill(K.opsMeta))}</p>
        ${pillsHTML(profile.techSkills)}
      </section>

      <section class="store__section">
        <h2>${esc(K.aiTitle)}</h2>
        <p class="store__meta">${esc(fill(K.aiMeta))}</p>
        ${pillsHTML(profile.toolsAI, true)}
      </section>

      <section class="store__section">
        <h2>${esc(K.howTitle)}</h2>
        <ol class="yourapp__steps">
          ${(K.how || []).map((s) => `<li><strong>${esc(fill(s.title))}</strong><p>${esc(fill(s.text))}</p></li>`).join('\n          ')}
        </ol>
      </section>

      ${linksHTML([
        [`Open ${esc(site.lab.heading)}`, 'href="#/lab" data-open="lab"'],
        ['Open Your Project — tell me what you need', 'href="#/hire" data-open="hire"'],
        ['Back to the Home Screen', 'href="#/" data-close'],
      ])}
    </div>`;
  },
};

/* ---------------- Résumé ---------------- */

ROUTES.resume = {
  title: 'Résumé — Rahul · Production Manager',
  html() {
    const exp = profile.experience[0];
    const edu = profile.education;
    return `${navHTML()}
    <div class="store yourapp">
      ${storeHead('resume', 'Résumé', `${profile.role} · ${profile.roleSub}`, `<a class="btn-get" href="resume.html" target="_blank" rel="noopener">Open<span class="sr-only"> printable résumé in a new tab</span></a><button class="btn-ghost" type="button" data-copy-email>Copy email</button>`)}
      ${tilesHTML([
        ['Now', 'Auditor', 'e-commerce ops'],
        ['Experience', '3+ yrs', '2023 — present'],
        ['Building', `${siteStats.projects} apps`, `${siteStats.inDailyUse} in daily use`],
        ['Based', 'Gurugram', 'Haryana'],
        ['Education', 'NIOS', 'Sr. Secondary, 2023'],
        ['Languages', 'HI · EN', 'Hindi, English'],
      ])}
      <section class="store__section">
        <h2>Description</h2>
        <div class="store__desc" style="margin-top:10px">
          <p>${esc(profile.oneLiner)}</p>
          <p>${esc(profile.summary)}</p>
        </div>
        <div class="yourapp__note"><strong>Printable version</strong>Open the clean one-page A4 résumé and press Print / Save as PDF. This page is the phone-friendly version of the same facts.</div>
      </section>

      <section class="store__section">
        <h2>At a glance</h2>
        ${infoHTML([
          ['Current role', exp.role],
          ['Experience', `3+ years · ${exp.period}`],
          ['Also building', `${siteStats.projects} systems · ${siteStats.inDailyUse} in daily use`],
          ['Education', `${edu.degree} · ${edu.year}`],
          ['Location', profile.location],
          ['Open to', profile.openTo],
        ])}
      </section>

      <section class="store__section">
        <h2>Experience</h2>
        <div class="exp">
          <p class="exp__role">${esc(exp.role)}</p>
          <p class="exp__meta">${esc(exp.period)} · ${esc(exp.place)}</p>
          <ul class="store__list">${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
        </div>
      </section>

      <section class="store__section">
        <h2>Core skills</h2>
        ${pillsHTML(profile.coreSkills)}
      </section>

      <section class="store__section">
        <h2>KPIs tracked</h2>
        ${pillsHTML(profile.kpis)}
      </section>

      <section class="store__section">
        <h2>Achievements</h2>
        <ul class="store__list">${profile.achievements.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
      </section>

      <section class="store__section">
        <h2>Education &amp; tools</h2>
        <p class="store__meta">${esc(edu.degree)} — ${esc(edu.board)}, ${esc(edu.year)} · ${esc(edu.detail)}</p>
        ${pillsHTML(profile.techSkills)}
        <p class="store__meta" style="margin-top:14px">Languages: ${profile.languages.join(', ')}</p>
        ${pillsHTML(profile.toolsAI, true)}
      </section>

      ${linksHTML([
        ['Open printable résumé (A4)', 'href="resume.html" target="_blank" rel="noopener"'],
        ['Email Rahul', `href="mailto:${profile.email}?subject=${enc('Hello from your portfolio')}"`],
        ['Rahul on LinkedIn', `href="${profile.linkedin}" target="_blank" rel="noopener"`],
        ['Back to the Home Screen', 'href="#/" data-close'],
      ])}
    </div>`;
  },
};

/* ---------------- forms + clipboard ---------------- */

function composeBrief(form) {
  const lead = (form.querySelector('[name="need"]') || {}).value || '';
  const lines = ['Hi Rahul,', '', lead.trim() || 'I had a question from your portfolio.', ''];
  $$('fieldset[data-q]', form).forEach((fs) => {
    if (fs.dataset.lead) return;
    const parts = [];
    $$('input[type=checkbox]:checked, input[type=radio]:checked', fs).forEach((i) => parts.push(i.value));
    $$('input[type=text], textarea', fs).forEach((i) => { const v = i.value.trim(); if (v) parts.push(v); });
    if (parts.length) lines.push(`${fs.dataset.label} ${parts.join('; ')}`);
  });
  lines.push('', '—', 'Sent from Rahul\'s portfolio');
  return lines.join('\n');
}

async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
  } catch (err) { /* fall through to execCommand */ }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;left:-9999px;top:0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch (err) { return false; }
}

document.addEventListener('submit', (e) => {
  const form = e.target.closest('form[data-brief]');
  if (!form) return;
  e.preventDefault();
  const body = composeBrief(form);
  const full = `${body}\n—\nSend to: ${profile.email}`;
  const fb = $('.yourapp__fallback', form);
  const st = $('.yourapp__status', form);
  if (fb) { fb.hidden = false; fb.value = full; }
  if (st) {
    st.hidden = false;
    st.textContent = `Opening your mail app… If nothing opens, copy the brief below or email ${profile.email} directly.`;
  }
  window.location.href = `mailto:${profile.email}?subject=${enc(form.dataset.subject || 'Hello from the portfolio')}&body=${enc(body)}`;
});

/* ---------------- events ---------------- */

document.addEventListener('click', (e) => {
  const t = e.target;
  if (!(t instanceof Element)) return;

  if (t.closest('#island .island__toggle, #island .island__compact')) {
    if (state.unlocked) setIsland(state.island === 'expanded' ? 'compact' : 'expanded');
    return;
  }
  if (t.closest('#island .island__expanded')) setIsland('compact');

  const torchBtn = t.closest('[data-torch]');
  if (torchBtn) {
    const on = torchBtn.getAttribute('aria-pressed') !== 'true';
    torchBtn.setAttribute('aria-pressed', String(on));
    lockEl.classList.toggle('is-torch', on);
    return;
  }

  const openEl = t.closest('[data-open]');
  if (openEl) {
    e.preventDefault();
    openApp(openEl.getAttribute('data-open'), { from: openEl });
    return;
  }

  const closeEl = t.closest('[data-close]');
  if (closeEl) {
    e.preventDefault();
    if (state.app) goHome();
    return;
  }

  if (t.closest('[data-unlock]')) { unlock(); return; }
  if (t.closest('[data-lock]')) { lock(); return; }
  if (t.closest('#lock') && !t.closest('a, button')) { unlock(); return; }

  const scrollEl = t.closest('[data-scroll-to]');
  if (scrollEl) {
    const el = $('#' + scrollEl.getAttribute('data-scroll-to'), appContent);
    if (el) el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' });
    return;
  }

  const moreEl = t.closest('[data-more]');
  if (moreEl) {
    const cl = $('[data-clamp]', moreEl.closest('.store__section'));
    if (cl) {
      const open = cl.classList.toggle('is-open');
      moreEl.textContent = open ? 'less' : 'more';
      moreEl.setAttribute('aria-expanded', String(open));
    }
    return;
  }

  if (t.closest('[data-copy-email]')) {
    copyText(profile.email).then((ok) => banner(ok ? 'Copied' : 'Copy failed', ok ? profile.email : `Select and copy: ${profile.email}`, 'mail'));
    return;
  }

  const lever = t.closest('[data-lever]');
  if (lever) {
    const i = +lever.getAttribute('data-lever');
    const prev = labValues();
    state.lab[i] = !state.lab[i];
    refreshLab(prev);
    return;
  }
  if (t.closest('[data-lab-reset]')) {
    const prev = labValues();
    state.lab = LEVERS.map(() => false);
    refreshLab(prev);
    banner('Levers reset', 'Back to the baseline line.', 'lab');
    return;
  }
  const opt = t.closest('[data-opt]');
  if (opt) {
    const [qi, oi] = opt.getAttribute('data-opt').split(':').map(Number);
    if (state.quiz[qi] === null) {
      state.quiz[qi] = oi;
      const qz = $('[data-quiz-wrap]', appContent);
      if (qz) qz.innerHTML = quizHTML();
    }
    return;
  }
  if (t.closest('[data-quiz-reset]')) {
    state.quiz = QUIZ.map(() => null);
    const qz = $('[data-quiz-wrap]', appContent);
    if (qz) qz.innerHTML = quizHTML();
    return;
  }

  const copyBrief = t.closest('[data-brief-copy]');
  if (copyBrief) {
    const form = copyBrief.closest('form');
    const full = `${composeBrief(form)}\n—\nSend to: ${profile.email}`;
    const fb = $('.yourapp__fallback', form);
    const st = $('.yourapp__status', form);
    copyText(full).then((ok) => {
      if (fb) { fb.hidden = false; fb.value = full; }
      if (st) {
        st.hidden = false;
        st.textContent = ok ? `Brief copied — paste it into an email to ${profile.email}.` : `Copy failed — select the text below and copy it.`;
      }
    });
    return;
  }
});

let touchY = null, touchX = null;
lockEl.addEventListener('touchstart', (e) => {
  const p = e.touches[0];
  touchY = p.clientY;
  touchX = p.clientX;
}, { passive: true });
lockEl.addEventListener('touchend', (e) => {
  if (touchY == null || state.unlocked) return;
  const p = e.changedTouches[0];
  const dy = p.clientY - touchY, dx = p.clientX - touchX;
  touchY = null;
  if (dy < -48 && Math.abs(dx) < 90) unlock();
}, { passive: true });

window.addEventListener('wheel', (e) => {
  if (!state.unlocked && e.deltaY > 14) unlock();
}, { passive: true });

window.addEventListener('keydown', (e) => {
  if (e.altKey || e.ctrlKey || e.metaKey) return;
  const tag = (e.target.tagName || '').toLowerCase();
  const typing = tag === 'input' || tag === 'textarea' || tag === 'select';
  if (!state.unlocked) {
    if (typing) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowUp' || e.key === 'PageUp') {
      if (tag === 'button' || tag === 'a') return;
      e.preventDefault();
      unlock();
    }
    return;
  }
  if (state.app) {
    if (e.key === 'Escape' && !typing) { e.preventDefault(); goHome(); }
    return;
  }
  if (e.key === 'Escape' && !typing) { e.preventDefault(); lock(); }
});

window.addEventListener('popstate', () => applyRoute({}));
window.addEventListener('hashchange', () => applyRoute({}));
window.addEventListener('resize', () => layoutArrive());

/* ---------------- boot ---------------- */

renderHome();
renderDock();
renderLockFeed();
renderIsland();
layoutArrive();

const initial = routeFromHash();
if (initial && ROUTES[initial]) {
  unlock(true);
  openApp(initial, { instant: true, replace: true });
}
