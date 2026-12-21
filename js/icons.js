// SVG icon system — Apple-style squircle tiles: superellipse shape, three-stop
// gradient, top gloss and bottom shade for depth, bold centred glyphs.
const SQ = 'M100 50L99.96 66.8L99.83 72.14L99.61 76.01L99.31 79.12L98.92 81.75L98.44 84.05L97.87 86.08L97.2 87.89L96.44 89.52L95.58 91L94.61 92.33L93.53 93.53L92.33 94.61L91 95.58L89.52 96.44L87.89 97.2L86.08 97.87L84.05 98.44L81.75 98.92L79.12 99.31L76.01 99.61L72.14 99.83L66.8 99.96L50 100L33.2 99.96L27.86 99.83L23.99 99.61L20.88 99.31L18.25 98.92L15.95 98.44L13.92 97.87L12.11 97.2L10.48 96.44L9 95.58L7.67 94.61L6.47 93.53L5.39 92.33L4.42 91L3.56 89.52L2.8 87.89L2.13 86.08L1.56 84.05L1.08 81.75L0.69 79.12L0.39 76.01L0.17 72.14L0.04 66.8L0 50L0.04 33.2L0.17 27.86L0.39 23.99L0.69 20.88L1.08 18.25L1.56 15.95L2.13 13.92L2.8 12.11L3.56 10.48L4.42 9L5.39 7.67L6.47 6.47L7.67 5.39L9 4.42L10.48 3.56L12.11 2.8L13.92 2.13L15.95 1.56L18.25 1.08L20.88 0.69L23.99 0.39L27.86 0.17L33.2 0.04L50 0L66.8 0.04L72.14 0.17L76.01 0.39L79.12 0.69L81.75 1.08L84.05 1.56L86.08 2.13L87.89 2.8L89.52 3.56L91 4.42L92.33 5.39L93.53 6.47L94.61 7.67L95.58 9L96.44 10.48L97.2 12.11L97.87 13.92L98.44 15.95L98.92 18.25L99.31 20.88L99.61 23.99L99.83 27.86L99.96 33.2Z';

const S = 'fill="none" stroke="#fff" stroke-linejoin="round" stroke-linecap="round"';

const icons = [
  ['wms', ['#5cf7d4', '#0db68e', '#03635b'], `
    <path d="M50 18 84 40v36a7 7 0 0 1-7 7H23a7 7 0 0 1-7-7V40z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <path d="M31 83V64a19 19 0 0 1 38 0v19z" fill="url(#g-wms)"/>
    <rect x="34.5" y="64" width="14.5" height="9" rx="2" fill="#fff"/>
    <rect x="50.5" y="64" width="15" height="9" rx="2" fill="#fff"/>
    <rect x="39" y="74.5" width="22" height="7.6" rx="2" fill="#fff"/>`],
  ['storeos', ['#7cc9ff', '#2f8bf7', '#0b42bf'], `
    <path d="M33 14h34a6 6 0 0 1 6 6v60l-9.2 7-9.2-7-9.2 7-9.2-7-9.2 7V20a6 6 0 0 1 6-6z" fill="#fff"/>
    <path d="M36 27.5v31M45 27.5v26.5M55 27.5v31M64 27.5v26.5" fill="none" stroke="url(#g-storeos)" stroke-width="5.6" stroke-linecap="round"/>
    <path d="M37 68h26" fill="none" stroke="url(#g-storeos)" stroke-width="5" stroke-linecap="round"/>`],
  ['k2', ['#86f79c', '#2cbd5e', '#0d7a43'], `
    <path d="M24 81C22 49 40 23 81 17c-3 39-25 64-57 64z" fill="#fff"/>
    <path d="M49 36v24M37 48h24" fill="none" stroke="url(#g-k2)" stroke-width="8.6" stroke-linecap="round"/>`],
  ['lakera', ['#d2adff', '#8f4ef5', '#4a1fc9'], `
    <path d="M50 19 76.2 34.1v30.2L50 79.4 23.8 64.3V34.1z" fill="#fff" stroke="#fff" stroke-width="8" stroke-linejoin="round"/>
    <path d="M66.8 50 58.4 64.5H41.6L33.2 50l8.4-14.5h16.8z" fill="url(#g-lakera)" stroke="url(#g-lakera)" stroke-width="3" stroke-linejoin="round"/>
    <path d="M50 41.5c1.5 4.6 3.2 6.3 7.8 7.8-4.6 1.5-6.3 3.2-7.8 7.8-1.5-4.6-3.2-6.3-7.8-7.8 4.6-1.5 6.3-3.2 7.8-7.8z" fill="#fff"/>`],
  ['socialos', ['#ff9cb6', '#ff4a7d', '#bf1258'], `
    <rect x="50" y="35" width="33" height="27" rx="11" fill="#fff" opacity=".72"/>
    <path d="M64 60h12l-8.5 10z" fill="#fff" opacity=".72" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <rect x="15" y="22" width="50" height="38" rx="13" fill="#fff"/>
    <path d="M26 57h15L26 71z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    <circle cx="30.5" cy="41" r="3.7" fill="url(#g-socialos)"/>
    <circle cx="40" cy="41" r="3.7" fill="url(#g-socialos)"/>
    <circle cx="49.5" cy="41" r="3.7" fill="url(#g-socialos)"/>`],
  ['hrms', ['#ffd968', '#ff9a1f', '#cf5209'], `
    <rect x="41" y="12" width="18" height="15" rx="4.5" fill="#fff" opacity=".88"/>
    <rect x="14" y="20" width="72" height="62" rx="14" fill="#fff"/>
    <rect x="40" y="27.5" width="20" height="7" rx="3.5" fill="url(#g-hrms)"/>
    <circle cx="35.5" cy="51" r="8.4" fill="url(#g-hrms)"/>
    <path d="M23.5 72.5c1.4-7.8 5.8-11.4 12-11.4s10.6 3.6 12 11.4z" fill="url(#g-hrms)" stroke="url(#g-hrms)" stroke-width="2.6" stroke-linejoin="round"/>
    <path d="M55 46.5h19M55 56h13M55 65.5h19" fill="none" stroke="url(#g-hrms)" stroke-width="5.2" stroke-linecap="round"/>`],
  ['nearloom', ['#ff8fd0', '#e94aa0', '#6e2bd9'], `
    <path d="M50 14.5C33.7 14.5 21 27 21 42.7 21 59.5 41.5 75.5 50 86c8.5-10.5 29-26.5 29-43.3C79 27 66.3 14.5 50 14.5z" fill="#fff"/>
    <path d="M44 30.5 62 42 44 53.5z" fill="url(#g-nearloom)" stroke="url(#g-nearloom)" stroke-width="4.5" stroke-linejoin="round"/>`],
  ['karspa', ['#6beaff', '#14b8ef', '#0462bd'], `
    <path d="M31.5 50 40 36.2c1.8-2.9 5-4.6 8.4-4.6h13.2c3.4 0 6.6 1.7 8.4 4.6L78.5 50z" fill="#fff" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <path d="M38.8 46.8 44.3 38.4c1-1.6 2.8-2.6 4.7-2.6h3.5v11z" fill="url(#g-karspa)"/>
    <path d="M57.5 35.8h3.5c1.9 0 3.7 1 4.7 2.6l5.5 8.4H57.5z" fill="url(#g-karspa)"/>
    <rect x="14.5" y="46.5" width="71" height="22" rx="10" fill="#fff"/>
    <circle cx="29.5" cy="68.5" r="9.6" fill="#fff"/>
    <circle cx="70.5" cy="68.5" r="9.6" fill="#fff"/>
    <circle cx="29.5" cy="68.5" r="3.9" fill="url(#g-karspa)"/>
    <circle cx="70.5" cy="68.5" r="3.9" fill="url(#g-karspa)"/>
    <path d="M80 12q1.6 8.4 10 10-8.4 1.6-10 10-1.6-8.4-10-10 8.4-1.6 10-10z" fill="#fff"/>`],
  ['agentic', ['#bfbcff', '#6d6af5', '#2b2aa3'], `
    <path d="M50 16 82 34 50 52 18 34z" fill="#fff" stroke="#fff" stroke-width="3.5" stroke-linejoin="round"/>
    <path d="M19 47 50 65l31-18" fill="none" stroke="#fff" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round" opacity=".88"/>
    <path d="M19 61.5 50 79.5l31-18" fill="none" stroke="#fff" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round" opacity=".62"/>`],
  ['agencyos', ['#ffb3d4', '#e35fa0', '#8a2f8f'], `
    <circle cx="46" cy="54" r="27" fill="#fff"/>
    <circle cx="46" cy="54" r="18.5" fill="none" stroke="url(#g-agencyos)" stroke-width="5.6"/>
    <circle cx="46" cy="54" r="9.5" fill="none" stroke="url(#g-agencyos)" stroke-width="5.6"/>
    <path d="M46 54 76 24" fill="none" stroke="#fff" stroke-width="7.2" stroke-linecap="round"/>
    <path d="M62 23h15v15" fill="none" stroke="#fff" stroke-width="7.2" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['b2c', ['#5cf2e4', '#10b3bd', '#07598a'], `
    <path d="M37 40V30a13 13 0 0 1 26 0v10" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M23 38h54l-4.4 39.5a7 7 0 0 1-7 6.2H34.4a7 7 0 0 1-7-6.2z" fill="#fff" stroke="#fff" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M37 50v17.5M45.4 50v17.5M53.2 50v11.5M61 50v17.5" fill="none" stroke="url(#g-b2c)" stroke-width="5.4" stroke-linecap="round"/>
    <path d="M38 75.5h22" fill="none" stroke="url(#g-b2c)" stroke-width="4.8" stroke-linecap="round"/>`],
  ['attendance', ['#ffab8e', '#f25a3a', '#a81f1c'], `
    <rect x="16" y="22" width="68" height="62" rx="14" fill="#fff"/>
    <path d="M33.5 14.5v13M66.5 14.5v13" fill="none" stroke="#fff" stroke-width="7.6" stroke-linecap="round"/>
    <path d="M16 41h68" fill="none" stroke="url(#g-attendance)" stroke-width="5.2"/>
    <path d="M34.5 59.5 45.5 70.5 66 48" fill="none" stroke="url(#g-attendance)" stroke-width="7.6" stroke-linecap="round" stroke-linejoin="round"/>`],
  ['workforce', ['#a9c4ff', '#4a76ee', '#1c349c'], `
    <circle cx="24.5" cy="40.5" r="8.6" fill="#fff" opacity=".78"/>
    <path d="M12.5 76.5c.9-12.4 6.4-19 14.2-19 4.4 0 8.1 1.9 10.6 5.6l-3.4 13.4z" fill="#fff" opacity=".78" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="75.5" cy="40.5" r="8.6" fill="#fff" opacity=".78"/>
    <path d="M87.5 76.5c-.9-12.4-6.4-19-14.2-19-4.4 0-8.1 1.9-10.6 5.6l3.4 13.4z" fill="#fff" opacity=".78" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/>
    <circle cx="50" cy="34" r="11.2" fill="#fff"/>
    <path d="M31.5 79c1.2-15.4 8.6-24 18.5-24s17.3 8.6 18.5 24z" fill="#fff" stroke="#fff" stroke-width="3.4" stroke-linejoin="round"/>`],
  ['career', ['#ffffff', '#e6ecf4', '#b3c2d6'], `
    <circle cx="50" cy="37.5" r="11.5" fill="none" stroke="#0c1626" stroke-width="6.2"/>
    <path d="M26 75.5c2-13.5 11.2-20.5 24-20.5s22 7 24 20.5" fill="none" stroke="#0c1626" stroke-width="6.2" stroke-linecap="round"/>`],
  ['resume', ['#ffffff', '#eef2f7', '#c2ccda'], `
    <rect x="26.5" y="16.5" width="47" height="67" rx="9.5" fill="none" stroke="#0c1626" stroke-width="6"/>
    <path d="M38 34h24M38 47.5h24M38 61h15" stroke="#0c1626" stroke-width="5.8" stroke-linecap="round"/>`],
  ['lab', ['#ffe873', '#ffb41f', '#d17205'], `
    <path d="M18 68a32 32 0 0 1 64 0z" fill="#fff" stroke="#fff" stroke-width="5" stroke-linejoin="round"/>
    <path d="M30.5 68a19.5 19.5 0 0 1 39 0z" fill="url(#g-lab)"/>
    <path d="M50 66 65 48.5" fill="none" stroke="#fff" stroke-width="6.6" stroke-linecap="round"/>
    <circle cx="50" cy="65.5" r="5.8" fill="#fff"/>
    <rect x="12.5" y="67.5" width="75" height="10.5" rx="5.25" fill="#fff"/>`],
  ['toolkit', ['#c8d5e5', '#7f92ab', '#37465c'], `
    <rect x="44" y="38" width="12" height="48" rx="6" transform="rotate(45 50 50)" fill="#fff"/>
    <circle cx="65" cy="35" r="13.5" fill="#fff"/>
    <rect x="64" y="30.5" width="19" height="9" rx="2.4" transform="rotate(-45 65 35)" fill="url(#g-toolkit)"/>
    <circle cx="25" cy="75" r="10.2" fill="#fff"/>
    <circle cx="25" cy="75" r="4.6" fill="url(#g-toolkit)"/>`],
  ['mail', ['#6ecaff', '#2a8cf5', '#0a56d6'], `
    <rect x="18.5" y="29.5" width="63" height="43" rx="10.5" ${S} stroke-width="5.6"/>
    <path d="M21.5 35.5 50 56.5l28.5-21" ${S} stroke-width="5.6"/>`],
  ['phone', ['#66f2a0', '#22c55e', '#0c8a43'], `
    <path d="M31 20c5-3 11-2 14 3l5 9c2 4 1 8-2 11l-5 5c4 8 10 14 18 18l5-5c3-3 7-4 11-2l9 5c5 3 6 9 3 14-4 6-10 9-18 8-22-3-42-23-45-45-1-8 1-16 5-21z" fill="#fff"/>`],
  ['linkedin', ['#5aaeff', '#1e7be8', '#0a4fb8'], `
    <text x="50" y="65.5" text-anchor="middle" font-family="-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="-1" fill="#fff">in</text>`],
  ['hire', ['#d9bcff', '#9a5cf8', '#5c24cc'], `
    <rect x="15" y="19" width="70" height="52" rx="16" fill="#fff"/>
    <path d="M28 66h17L28 83z" fill="#fff" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>
    <path d="M41 40c0-6.2 4.2-10 9.6-10 5.4 0 9.4 3.7 9.4 8.8 0 4.2-2.2 6.8-5.9 9.1-2.5 1.6-3.4 2.9-3.4 5.4" fill="none" stroke="url(#g-hire)" stroke-width="6.8" stroke-linecap="round"/>
    <circle cx="50.7" cy="61.5" r="4.1" fill="url(#g-hire)"/>`],
];

export const SPRITE = `<svg xmlns="http://www.w3.org/2000/svg" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>
<path id="ic-sq" d="${SQ}"/>
<radialGradient id="ic-gloss" cx=".5" cy="-.08" r="1.02"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".4" stop-color="#fff" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="ic-shade" x1="0" y1=".52" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".26"/></linearGradient>
<filter id="ic-ds" x="-8%" y="-8%" width="116%" height="116%"><feDropShadow dx="0" dy="1.6" stdDeviation="1.1" flood-color="#000" flood-opacity=".32"/></filter>
${icons.map(([id, c]) => `<linearGradient id="g-${id}" x1=".12" y1="0" x2=".88" y2="1"><stop offset="0" stop-color="${c[0]}"/><stop offset=".52" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></linearGradient>`).join('')}
</defs>${icons.map(([id, , glyph]) => `<symbol id="i-${id}" viewBox="0 0 100 100"><use href="#ic-sq" fill="url(#g-${id})"/><use href="#ic-sq" fill="url(#ic-gloss)"/><use href="#ic-sq" fill="url(#ic-shade)"/><use href="#ic-sq" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2"/><g filter="url(#ic-ds)">${glyph}</g></symbol>`).join('')}</svg>`;

export function icon(id, cls = 'ic') {
  return `<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><use href="#i-${id}"/></svg>`;
}
