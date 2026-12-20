// SVG icon system — Apple-style squircle tiles: superellipse shape, three-stop
// gradient, top gloss and bottom shade for depth, bold centred glyphs.
const SQ = 'M100 50L99.96 66.8L99.83 72.14L99.61 76.01L99.31 79.12L98.92 81.75L98.44 84.05L97.87 86.08L97.2 87.89L96.44 89.52L95.58 91L94.61 92.33L93.53 93.53L92.33 94.61L91 95.58L89.52 96.44L87.89 97.2L86.08 97.87L84.05 98.44L81.75 98.92L79.12 99.31L76.01 99.61L72.14 99.83L66.8 99.96L50 100L33.2 99.96L27.86 99.83L23.99 99.61L20.88 99.31L18.25 98.92L15.95 98.44L13.92 97.87L12.11 97.2L10.48 96.44L9 95.58L7.67 94.61L6.47 93.53L5.39 92.33L4.42 91L3.56 89.52L2.8 87.89L2.13 86.08L1.56 84.05L1.08 81.75L0.69 79.12L0.39 76.01L0.17 72.14L0.04 66.8L0 50L0.04 33.2L0.17 27.86L0.39 23.99L0.69 20.88L1.08 18.25L1.56 15.95L2.13 13.92L2.8 12.11L3.56 10.48L4.42 9L5.39 7.67L6.47 6.47L7.67 5.39L9 4.42L10.48 3.56L12.11 2.8L13.92 2.13L15.95 1.56L18.25 1.08L20.88 0.69L23.99 0.39L27.86 0.17L33.2 0.04L50 0L66.8 0.04L72.14 0.17L76.01 0.39L79.12 0.69L81.75 1.08L84.05 1.56L86.08 2.13L87.89 2.8L89.52 3.56L91 4.42L92.33 5.39L93.53 6.47L94.61 7.67L95.58 9L96.44 10.48L97.2 12.11L97.87 13.92L98.44 15.95L98.92 18.25L99.31 20.88L99.61 23.99L99.83 27.86L99.96 33.2Z';

const S = 'fill="none" stroke="#fff" stroke-linejoin="round" stroke-linecap="round"';

const icons = [
  ['wms', ['#34e6b6', '#10b28c', '#057566'], `
    <path d="M20 45 50 27l30 18v28H20z" ${S} stroke-width="5.8"/>
    <rect x="32" y="53.5" width="15" height="15.5" rx="2.6" fill="#fff"/>
    <rect x="53" y="53.5" width="15" height="15.5" rx="2.6" fill="#fff" opacity=".82"/>
    <rect x="40" y="47.5" width="15" height="13" rx="2.6" fill="#fff" opacity=".62"/>`],
  ['storeos', ['#66bcff', '#2b84f5', '#1049c4'], `
    <rect x="27" y="21.5" width="46" height="57" rx="9.5" ${S} stroke-width="5.6"/>
    <path d="M36.5 34v22M44.5 34v22M52.5 34v22M60.5 34v15" stroke="#fff" stroke-width="5.4" stroke-linecap="round"/>
    <path d="M35.5 66.5h29" stroke="#fff" stroke-width="5.4" stroke-linecap="round" opacity=".85"/>`],
  ['k2', ['#84ec90', '#34b95a', '#147a3e'], `
    <path d="M50 21c19.5 4 27.5 17.5 24.5 37-18.5 2-31.5-5-34.5-20.5" ${S} stroke-width="5.8"/>
    <path d="M23.5 76.5c9.5-19.5 21.5-30.5 42.5-36.5" stroke="#fff" stroke-width="5.8" stroke-linecap="round" fill="none"/>
    <path d="M59 60.5h16.5M67.25 52.25v16.5" stroke="#fff" stroke-width="5.8" stroke-linecap="round"/>`],
  ['lakera', ['#c694ff', '#8b4df0', '#4e22c4'], `
    <path d="M50 16.5l29 16.5v34L50 83.5 21 67V33z" ${S} stroke-width="5.6"/>
    <circle cx="50" cy="50" r="7.6" fill="#fff"/>
    <path d="M50 32v9.5M50 58.5V68M34.6 41l8.4 4.8M57 54.2l8.4 4.8M65.4 41 57 45.8M43 54.2l-8.4 4.8" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  ['socialos', ['#ff92ab', '#ff4d7d', '#c9185a'], `
    <path d="M20 31.5h36a8.5 8.5 0 0 1 8.5 8.5v12.5A8.5 8.5 0 0 1 56 61H40.5L30 71.5V61h-10a8.5 8.5 0 0 1-8.5-8.5V40A8.5 8.5 0 0 1 20 31.5z" ${S} stroke-width="5.4"/>
    <path d="M60.5 42H78a8.5 8.5 0 0 1 8.5 8.5v8.5A8.5 8.5 0 0 1 78 67.5h-3.5v8.5l-8.5-8.5" ${S} stroke-width="5.4" opacity=".78"/>`],
  ['hrms', ['#ffcf5c', '#ff9a1f', '#d45a0a'], `
    <rect x="16.5" y="27.5" width="67" height="46" rx="10.5" ${S} stroke-width="5.6"/>
    <circle cx="36" cy="45" r="6.8" fill="#fff"/>
    <path d="M26 62.5c2-6.2 6-9.2 10-9.2s8 3 10 9.2" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M55 42.5h17.5M55 52.5h12M55 61.5h17.5" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`],
  ['nearloom', ['#ff86c0', '#e64c9a', '#6e2bd9'], `
    <path d="M50 17.5a21.5 21.5 0 0 1 21.5 21.5c0 15.5-21.5 37-21.5 37S28.5 54.5 28.5 39A21.5 21.5 0 0 1 50 17.5z" ${S} stroke-width="5.6"/>
    <path d="M42.5 31.5 59.5 39.6 42.5 47.8z" fill="#fff" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>`],
  ['karspa', ['#5ce6ff', '#16b8e8', '#0668b8'], `
    <path d="M20.5 58 26.5 42a6.5 6.5 0 0 1 6.1-4.2h22.8a6.5 6.5 0 0 1 6.1 4.2L67.5 58" ${S} stroke-width="5.4"/>
    <rect x="16.5" y="56" width="67" height="15.5" rx="7" ${S} stroke-width="5.4"/>
    <circle cx="34" cy="73" r="5.8" fill="#fff"/><circle cx="66" cy="73" r="5.8" fill="#fff"/>
    <path d="M73.5 24c4.2 5.3 6.3 9 6.3 12.2a6.3 6.3 0 0 1-12.6 0c0-3.2 2.1-6.9 6.3-12.2z" fill="#fff" opacity=".95"/>`],
  ['agentic', ['#b0adff', '#6a67f0', '#2f2f9e'], `
    <path d="M50 19.5 81.5 37 50 54.5 18.5 37z" fill="#fff"/>
    <path d="M18.5 50.5 50 68l31.5-17.5" ${S} stroke-width="5.8" opacity=".85"/>
    <path d="M18.5 64 50 81.5 81.5 64" ${S} stroke-width="5.8" opacity=".55"/>`],
  ['agencyos', ['#ffb0cc', '#e2679f', '#8a2f83'], `
    <circle cx="47.5" cy="52.5" r="26" ${S} stroke-width="5.6"/>
    <circle cx="47.5" cy="52.5" r="11.5" ${S} stroke-width="5.4"/>
    <circle cx="47.5" cy="52.5" r="3.8" fill="#fff"/>
    <path d="M47.5 52.5 72.5 27.5M62.5 27.5h10v10" ${S} stroke-width="5.6"/>`],
  ['b2c', ['#58ebd8', '#17b3a0', '#0b6a60'], `
    <path d="M26.5 39.5h47l-4.2 38H30.7z" ${S} stroke-width="5.6"/>
    <path d="M38.5 39.5V33a11.5 11.5 0 0 1 23 0v6.5" ${S} stroke-width="5.6"/>
    <path d="M41 55.5h18M41 65h11.5" stroke="#fff" stroke-width="5.2" stroke-linecap="round"/>`],
  ['attendance', ['#ffa58a', '#f05a3c', '#a81f1c'], `
    <circle cx="50" cy="50" r="27.5" ${S} stroke-width="5.8"/>
    <path d="M36.5 51.5 45.5 60.5 64 41" ${S} stroke-width="6.4"/>`],
  ['workforce', ['#a0c2ff', '#4f7ff0', '#1f3ba0'], `
    <circle cx="34" cy="34.5" r="8" fill="#fff"/><circle cx="66" cy="34.5" r="8" fill="#fff"/>
    <path d="M19.5 67c1-10.5 6-15.5 14.5-15.5s13.5 5 14.5 15.5M51.5 67c1-10.5 6-15.5 14.5-15.5s13.5 5 14.5 15.5" ${S} stroke-width="5.6"/>`],
  ['career', ['#ffffff', '#e6ecf4', '#b3c2d6'], `
    <circle cx="50" cy="37.5" r="11.5" fill="none" stroke="#0c1626" stroke-width="6.2"/>
    <path d="M26 75.5c2-13.5 11.2-20.5 24-20.5s22 7 24 20.5" fill="none" stroke="#0c1626" stroke-width="6.2" stroke-linecap="round"/>`],
  ['resume', ['#ffffff', '#eef2f7', '#c2ccda'], `
    <rect x="26.5" y="16.5" width="47" height="67" rx="9.5" fill="none" stroke="#0c1626" stroke-width="6"/>
    <path d="M38 34h24M38 47.5h24M38 61h15" stroke="#0c1626" stroke-width="5.8" stroke-linecap="round"/>`],
  ['lab', ['#ffe07a', '#ffab24', '#d15f05'], `
    <path d="M21.5 64.5a28.5 28.5 0 1 1 57 0" ${S} stroke-width="6.2"/>
    <path d="M50 62.5 65.5 42" stroke="#fff" stroke-width="6.2" stroke-linecap="round"/>
    <circle cx="50" cy="63.5" r="6.8" fill="#fff"/>
    <path d="M23.5 77h53" stroke="#fff" stroke-width="5.6" stroke-linecap="round" opacity=".82"/>`],
  ['toolkit', ['#bccbdb', '#7d8fa6', '#3a4a5e'], `
    <path d="M62 21.5a15.5 15.5 0 0 0-17.5 19.5L24 61.5a8.8 8.8 0 0 0 12.5 12.5l20.5-20.5A15.5 15.5 0 0 0 76.5 36l-10.3 10.3-9.3-2-2-9.3z" ${S} stroke-width="5.6"/>`],
  ['mail', ['#6ecaff', '#2a8cf5', '#0a56d6'], `
    <rect x="18.5" y="29.5" width="63" height="43" rx="10.5" ${S} stroke-width="5.6"/>
    <path d="M21.5 35.5 50 56.5l28.5-21" ${S} stroke-width="5.6"/>`],
  ['phone', ['#66f2a0', '#22c55e', '#0c8a43'], `
    <path d="M31 20c5-3 11-2 14 3l5 9c2 4 1 8-2 11l-5 5c4 8 10 14 18 18l5-5c3-3 7-4 11-2l9 5c5 3 6 9 3 14-4 6-10 9-18 8-22-3-42-23-45-45-1-8 1-16 5-21z" fill="#fff"/>`],
  ['linkedin', ['#5aaeff', '#1e7be8', '#0a4fb8'], `
    <text x="50" y="65.5" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="-1" fill="#fff">in</text>`],
  ['hire', ['#c9a6ff', '#8d54f6', '#5a23c9'], `
    <path d="M36.5 39c0-7.8 5.7-13.5 13.6-13.5 7.9 0 13.4 5.2 13.4 12.2 0 5.6-2.8 9.1-7.8 12.3-4 2.6-5.4 4.7-5.4 8.5" ${S} stroke-width="6.8"/>
    <circle cx="50" cy="73.5" r="4.6" fill="#fff"/>`],
];

export const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<path id="ic-sq" d="${SQ}"/>
<radialGradient id="ic-gloss" cx=".5" cy="-.08" r="1.02"><stop offset="0" stop-color="#fff" stop-opacity=".36"/><stop offset=".4" stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="ic-shade" x1="0" y1=".52" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
${icons.map(([id, c]) => `<linearGradient id="g-${id}" x1=".12" y1="0" x2=".88" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".52" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join('')}
</defs>${icons.map(([id, , glyph]) => `<symbol id="i-${id}" viewBox="0 0 100 100"><use href="#ic-sq" fill="url(#g-${id})"/><use href="#ic-sq" fill="url(#ic-gloss)"/><use href="#ic-sq" fill="url(#ic-shade)"/><g>${glyph}</g></symbol>`).join('')}</svg>`;

export function icon(id, cls = 'ic') {
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#i-${id}"/></svg>`;
}
