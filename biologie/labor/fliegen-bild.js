// Taufliege von oben als SVG-Symbol. Jedes Aussehen wird nur einmal gezeichnet und dann mit <use> wiederverwendet
const KOERPER = {
  hell: { brust: ['#d9a866', '#a8723a'], bauch: ['#efd193', '#cf9a55'], band: '#4b301d', bein: '#a9763f', linie: '#6d4522', kopf: '#d2a063' },
  ebenholz: { brust: ['#7a5136', '#41291c'], bauch: ['#835a3c', '#4b2f20'], band: '#1f130d', bein: '#5b3c28', linie: '#22140d', kopf: '#6d4830' },
  schwarz: { brust: ['#565459', '#29282c'], bauch: ['#626066', '#333236'], band: '#0e0e10', bein: '#3d3b40', linie: '#0f0f12', kopf: '#4a484d' },
  tief: { brust: ['#2f2d31', '#0f0e10'], bauch: ['#343236', '#151416'], band: '#000', bein: '#242226', linie: '#000', kopf: '#262428' },
};
const AUGE = { rot: ['#d8412f', '#8d150f', '#5f0b08'], weiss: ['#ffffff', '#ebe5da', '#857b6a'], hell: ['#ff8a4a', '#f4460f', '#a82a04'] };

export const DEFS = Object.entries(KOERPER).map(([k, f]) => `<radialGradient id="fl-b-${k}" cx=".42" cy=".32" r=".75"><stop offset="0" stop-color="${f.brust[0]}"/><stop offset="1" stop-color="${f.brust[1]}"/></radialGradient><linearGradient id="fl-h-${k}" x1="0" x2="1"><stop offset="0" stop-color="${f.bauch[1]}"/><stop offset=".45" stop-color="${f.bauch[0]}"/><stop offset="1" stop-color="${f.bauch[1]}"/></linearGradient>`).join('')
  + Object.entries(AUGE).map(([k, f]) => `<radialGradient id="fl-a-${k}" cx=".38" cy=".3" r=".8"><stop offset="0" stop-color="${f[0]}"/><stop offset="1" stop-color="${f[1]}"/></radialGradient><pattern id="fl-f-${k}" width="1.8" height="1.8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx=".9" cy=".9" r=".42" fill="${f[2]}" fill-opacity=".38"/></pattern>`).join('')
  + '<linearGradient id="fl-w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7fbff" stop-opacity=".9"/><stop offset=".5" stop-color="#cfdce6" stop-opacity=".72"/><stop offset="1" stop-color="#e9e2f2" stop-opacity=".8"/></linearGradient>'
  + '<clipPath id="fl-cw"><path d="M50 57C62 57 66 65 66 74C66 87 61 98 50 107C39 98 34 87 34 74C34 65 38 57 50 57z"/></clipPath><clipPath id="fl-cm"><path d="M50 57C61 57 64 64 64 73C64 87 59 97 50 97C41 97 36 87 36 73C36 64 39 57 50 57z"/></clipPath>';

const spiegel = (t) => `${t}<g transform="matrix(-1 0 0 1 100 0)">${t}</g>`;
const bein = (d, f, b) => `<path d="${d}" fill="none" stroke="${f.linie}" stroke-width="${b + 0.9}"/><path d="${d}" fill="none" stroke="${f.bein}" stroke-width="${b}"/>`;

function fluegel(art, f) {
  if (art === 'stummel') return spiegel(`<path d="M39 46C33 46 28 50 27 56C26 60 29 62 31 60C32 63 35 62 35 59C38 58 41 53 41 49z" fill="url(#fl-w)" stroke="${f.linie}" stroke-width=".9"/><path d="M38 48C33 50 31 54 30 58M38 50C36 53 34 56 34 58" fill="none" stroke="${f.linie}" stroke-opacity=".6" stroke-width=".6"/>`);
  const adern = '<path d="M-3 4C-8 18-9 34-4 58M-1 5C-3 22-2 42 0 64M1 5C4 20 7 38 6 59M2 6C8 16 12 24 14 38M-2.500 34L-1.200 34M0 27L5 28" fill="none" stroke="#5d5046" stroke-opacity=".62" stroke-width=".75"/>';
  const form = 'M0 0C-7 5-13 18-12 36C-11 54-6 65 1 65C10 65 16 52 15 36C14 22 9 8 3 1z';
  if (art === 'curly') return spiegel(`<g transform="translate(39 47) rotate(27)"><path d="M0 0C-7 5-13 18-12 34C-11 42-8 47 1 47C11 47 15 41 15 34C14 21 9 8 3 1z" fill="url(#fl-w)" stroke="#5d5046" stroke-width=".9"/><path d="M-3 4C-8 18-9 30-7 44M-1 5C-3 20-2 34 0 46M1 5C4 20 7 32 7 45M2 6C8 16 11 24 12 40" fill="none" stroke="#5d5046" stroke-opacity=".55" stroke-width=".75"/><path d="M-11.500 41C-15 28-7 24 1 25C10 24 18 29 14.500 41C12 48-9 48-11.500 41z" fill="#eaf1f7" fill-opacity=".95" stroke="#5d5046" stroke-width="1"/><path d="M-6 44C-8 37-7 31-5 27M1 46C0 38 1 32 1 26M8 44C10 37 9 31 7 27" fill="none" stroke="#5d5046" stroke-opacity=".6" stroke-width=".75"/><path d="M-11 42C-7 47 10 47 14 42" fill="none" stroke="#5d5046" stroke-width="1.600" stroke-opacity=".55"/></g>`);
  return spiegel(`<g transform="translate(39 47) rotate(27)"><path d="${form}" fill="url(#fl-w)" stroke="#5d5046" stroke-width=".9"/>${adern}</g>`);
}

function augen(farbe, form) {
  const d = { rund: 'M37 13C43 13 45 18 45 23C45 29 41 32 37.500 32C32 32 29 28 29 22C29 17 32 13 37 13z', niere: 'M38 13C43 13 44 16 42 19.500C40.500 22 40.500 24 42 26.500C44 30 42 32 38 32C32 32 30 28 30 22.500C30 17 33 13 38 13z', band: 'M36.500 14C39 14 39.500 18 39.500 22.500C39.500 27 39 31 36.500 31C34 31 33.500 27 33.500 22.500C33.500 18 34 14 36.500 14z' }[form];
  return spiegel(`<path d="${d}" fill="url(#fl-a-${farbe})" stroke="${AUGE[farbe][2]}" stroke-width=".8"/><path d="${d}" fill="url(#fl-f-${farbe})"/>${form === 'band' ? '' : '<ellipse cx="34.500" cy="18.500" rx="1.700" ry="2.400" fill="#fff" fill-opacity=".5" transform="rotate(25 34.500 18.500)"/>'}`);
}

export function zeichne(p) {
  const f = KOERPER[p.koerper], w = p.sex === 'w', k = w ? 'fl-cw' : 'fl-cm';
  const beine = spiegel(bein('M41 36L28 30L22 17L18 8', f, 2) + bein('M39 44L21 44L8 54L2 62', f, 2) + bein('M41 51L24 58L9 78L3 95', f, 2.2) + (w ? '' : '<path d="M22.500 18.500L20.500 13" stroke="#17100b" stroke-width="3"/>'));
  const umriss = w ? 'M50 57C62 57 66 65 66 74C66 87 61 98 50 107C39 98 34 87 34 74C34 65 38 57 50 57z' : 'M50 57C61 57 64 64 64 73C64 87 59 97 50 97C41 97 36 87 36 73C36 64 39 57 50 57z';
  const ring = (y, h) => `<path d="M30 ${y}Q50 ${y + 5} 70 ${y}V${y + h}Q50 ${y + h + 5} 30 ${y + h}z" fill="${f.band}"/>`;
  const streifen = w ? ring(64, 2.4) + ring(71, 3) + ring(78.5, 3.3) + ring(86, 3.4) + ring(93, 3.2) + ring(99.500, 2.500) : ring(64, 2.4) + ring(70.500, 3) + ring(77, 3.2) + ring(82.500, 20);
  const bauch = `<path d="${umriss}" fill="url(#fl-h-${p.koerper})"/><g clip-path="url(#${k})">${streifen}<path d="M44 58C41 70 42 84 46 96" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none"/></g><path d="${umriss}" fill="none" stroke="${f.linie}" stroke-width="1"/>${w ? `<path d="M47.800 105L49.200 109.500H50.800L52.200 105" fill="${f.band}"/>` : ''}`;
  const halteren = p.fluegel === 'stummel' ? spiegel(`<path d="M41 55L34 65" stroke="${f.linie}" stroke-width="1"/><circle cx="33.500" cy="66" r="2.200" fill="#f0e3bd" stroke="${f.linie}" stroke-width=".6"/>`) : '';
  const brust = `<path d="M50 29C60 29 64 36 64 43C64 51 59 56 50 56C41 56 36 51 36 43C36 36 40 29 50 29z" fill="url(#fl-b-${p.koerper})" stroke="${f.linie}" stroke-width="1"/><path d="M41.500 53.500Q50 57 58.500 53.500Q57 62 50 62.500Q43 62 41.500 53.500z" fill="${f.brust[0]}" stroke="${f.linie}" stroke-width=".9"/>`
    + spiegel(`<path d="M46 33V50M41.500 36V48" stroke="${f.linie}" stroke-opacity=".32" stroke-width="1.200"/><path d="M40 38L36.500 35M39.500 48L35 50.500M46 59L43.500 65M44 44l-.8 4M44 36l-.8 4" stroke="${f.linie}" stroke-width=".7"/>`);
  const kopf = `<path d="M50 11C58 11 63 16 63 22C63 28 58 32 50 32C42 32 37 28 37 22C37 16 42 11 50 11z" fill="${f.kopf}" stroke="${f.linie}" stroke-width=".9"/><path d="M47 10.500h6l-1-4h-4z" fill="${f.bein}" stroke="${f.linie}" stroke-width=".7"/>`
    + augen(p.auge, p.form)
    + spiegel(`<path d="M47.500 13L45.500 8.500" stroke="${f.linie}" stroke-width="2.800"/><path d="M47.500 13L45.500 8.500" stroke="${f.bein}" stroke-width="1.700"/><path d="M45 9L39.500 5M43 7.500L42.800 4.500M41.500 6.500L39 7.500" stroke="${f.linie}" stroke-width=".6" fill="none"/><path d="M47.500 26L45.500 30" stroke="${f.linie}" stroke-width=".6"/>`)
    + `<g fill="${f.linie}"><circle cx="50" cy="21" r="1"/><circle cx="48" cy="24" r="1"/><circle cx="52" cy="24" r="1"/></g>`;
  const t = w ? '' : ' transform="translate(8.500 12) scale(.83)"';
  return `<g${t} stroke-linecap="round" stroke-linejoin="round">${beine}${bauch}${halteren}${fluegel(p.fluegel, f)}${brust}${kopf}</g>`;
}
export const symbolId = (p) => `fl-s-${p.auge}-${p.form}-${p.fluegel}-${p.koerper}-${p.sex}`;
