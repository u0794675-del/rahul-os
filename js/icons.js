// SVG icon system — gradients + glyph symbols, injected once into the document.
const icons = [
  ['wms', '#16c79a', '#0b7a75', `
    <path d="M20 45 50 27l30 18v28H20z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <rect x="32" y="54" width="15" height="15" rx="2.5" fill="#fff"/>
    <rect x="53" y="54" width="15" height="15" rx="2.5" fill="#fff" opacity=".82"/>
    <rect x="40" y="48" width="15" height="13" rx="2.5" fill="#fff" opacity=".62"/>`],
  ['storeos', '#3b9dff', '#1355c9', `
    <rect x="27" y="22" width="46" height="56" rx="9" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M36 34v22M44 34v22M52 34v22M60 34v15" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M35 66h30" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"/>`],
  ['k2', '#58d66b', '#1b8f4a', `
    <path d="M50 22c19 4 27 17 24 36-18 2-31-5-34-20" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M24 76c9-19 21-30 42-36" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M59 60h16M67 52v16" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  ['lakera', '#b072ff', '#5b2bd9', `
    <path d="M50 17l28 16v32L50 81 22 65V33z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <circle cx="50" cy="49" r="7" fill="#fff"/>
    <path d="M50 32v9M50 57v9M35 41l8 4.5M57 52.5l8 4.5M65 41l-8 4.5M43 52.5l-8 4.5" stroke="#fff" stroke-width="4.4" stroke-linecap="round"/>`],
  ['socialos', '#ff6a8b', '#d92b6b', `
    <path d="M20 32h36a8 8 0 0 1 8 8v12a8 8 0 0 1-8 8H40l-10 10V60h-10a8 8 0 0 1-8-8V40a8 8 0 0 1 8-8z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M60 42h18a8 8 0 0 1 8 8v8a8 8 0 0 1-8 8h-3v8l-8-8" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".78"/>`],
  ['hrms', '#ffb020', '#e2701a', `
    <rect x="17" y="28" width="66" height="45" rx="10" fill="none" stroke="#fff" stroke-width="5"/>
    <circle cx="36" cy="45" r="6.5" fill="#fff"/>
    <path d="M26 62c2-6 6-9 10-9s8 3 10 9" stroke="#fff" stroke-width="4.6" fill="none" stroke-linecap="round"/>
    <path d="M55 42h17M55 52h12M55 61h17" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/>`],
  ['nearloom', '#ff5fa2', '#7c3aed', `
    <path d="M50 18a21 21 0 0 1 21 21c0 15-21 36-21 36S29 54 29 39a21 21 0 0 1 21-21z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M43 32l16 8-16 8z" fill="#fff"/>`],
  ['karspa', '#27d3f5', '#0b78c9', `
    <path d="M21 58l6-16a6 6 0 0 1 6-4h22a6 6 0 0 1 6 4l6 16" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <rect x="17" y="56" width="66" height="15" rx="6.5" fill="none" stroke="#fff" stroke-width="5"/>
    <circle cx="34" cy="73" r="5.5" fill="#fff"/><circle cx="66" cy="73" r="5.5" fill="#fff"/>
    <path d="M73 25c4 5 6 8.5 6 11.5a6 6 0 0 1-12 0c0-3 2-6.5 6-11.5z" fill="#fff" opacity=".92"/>`],
  ['agentic', '#8f8cff', '#3b3bb3', `
    <path d="M50 21 81 38 50 55 19 38z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M19 51l31 17 31-17" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".8"/>
    <path d="M19 64l31 17 31-17" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" opacity=".5"/>`],
  ['agencyos', '#f78fb3', '#9b3d8f', `
    <circle cx="48" cy="52" r="25" fill="none" stroke="#fff" stroke-width="5"/>
    <circle cx="48" cy="52" r="11" fill="none" stroke="#fff" stroke-width="5"/>
    <circle cx="48" cy="52" r="3.6" fill="#fff"/>
    <path d="M48 52l24-24M63 28h9v9" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`],
  ['b2c', '#2dd4bf', '#0f766e', `
    <path d="M27 40h46l-4 37H31z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M39 40v-6a11 11 0 0 1 22 0v6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M41 56h18M41 65h11" stroke="#fff" stroke-width="4.6" stroke-linecap="round"/>`],
  ['attendance', '#ff7a59', '#c9302c', `
    <circle cx="50" cy="50" r="27" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M37 51l9 9 17-19" fill="none" stroke="#fff" stroke-width="5.6" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['workforce', '#7aa7ff', '#2a4bb8', `
    <circle cx="34" cy="35" r="7.5" fill="#fff"/><circle cx="66" cy="35" r="7.5" fill="#fff"/>
    <path d="M20 66c1-10 6-15 14-15s13 5 14 15M52 66c1-10 6-15 14-15s13 5 14 15" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  ['career', '#e9f2ff', '#9fb4cf', `
    <circle cx="50" cy="38" r="11" fill="none" stroke="#0b1220" stroke-width="5.4"/>
    <path d="M27 74c2-13 11-20 23-20s21 7 23 20" fill="none" stroke="#0b1220" stroke-width="5.4" stroke-linecap="round"/>`],
  ['resume', '#ffffff', '#cfd8e3', `
    <rect x="27" y="17" width="46" height="66" rx="9" fill="none" stroke="#0b1220" stroke-width="5.2"/>
    <path d="M38 34h24M38 47h24M38 60h15" stroke="#0b1220" stroke-width="5" stroke-linecap="round"/>`],
  ['lab', '#ffcf5c', '#e07a0c', `
    <path d="M22 64a28 28 0 1 1 56 0" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <path d="M50 62l15-20" stroke="#fff" stroke-width="6" stroke-linecap="round"/>
    <circle cx="50" cy="63" r="6.5" fill="#fff"/>
    <path d="M24 76h52" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`],
  ['toolkit', '#9db0c6', '#3e5068', `
    <path d="M62 22a15 15 0 0 0-17 19L24 62a8.5 8.5 0 0 0 12 12l21-21a15 15 0 0 0 19-17l-10 10-9-2-2-9z" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>`],
  ['mail', '#4db2ff', '#0b66ee', `
    <rect x="19" y="30" width="62" height="42" rx="10" fill="none" stroke="#fff" stroke-width="5"/>
    <path d="M22 36l28 20 28-20" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['phone', '#4be08a', '#109a4e', `
    <path d="M31 20c5-3 11-2 14 3l5 9c2 4 1 8-2 11l-5 5c4 8 10 14 18 18l5-5c3-3 7-4 11-2l9 5c5 3 6 9 3 14-4 6-10 9-18 8-22-3-42-23-45-45-1-8 1-16 5-21z" fill="#fff"/>`],
  ['linkedin', '#3d9fff', '#0a55c9', `
    <text x="50" y="64" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="40" letter-spacing="-1" fill="#fff">in</text>`],
];

export const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${icons.map(([id, a, b]) => `<linearGradient id="g-${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`).join('')}</defs>${icons.map(([id, , , glyph]) => `<symbol id="i-${id}" viewBox="0 0 100 100"><rect width="100" height="100" rx="24" fill="url(#g-${id})"/><rect x=".75" y=".75" width="98.5" height="98.5" rx="23.25" fill="none" stroke="rgba(255,255,255,.30)" stroke-width="1.2"/><g>${glyph}</g></symbol>`).join('')}</svg>`;

export function icon(id, cls = 'ic') {
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#i-${id}"/></svg>`;
}
