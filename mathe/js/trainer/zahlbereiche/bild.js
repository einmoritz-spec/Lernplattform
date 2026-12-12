// Schaubild der Zahlbereiche: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ als ineinanderliegende Kreise (mit oder ohne Beispiele)
export const BEREICHE = [
  { id: 'N', cx: 104, cy: 174, rx: 66, ry: 60, f: '#fef3c7', s: '#d97706', t: '#b45309', name: 'natürliche', x: 104, y: 152, bsp: ['0 · 3 · 17'] },
  { id: 'Z', cx: 152, cy: 166, rx: 124, ry: 96, f: '#dcfce7', s: '#16a34a', t: '#15803d', name: 'ganze', x: 223, y: 124, bsp: ['−1', '−5', '−√16'] },
  { id: 'Q', cx: 196, cy: 158, rx: 178, ry: 122, f: '#e0f2fe', s: '#0284c7', t: '#0369a1', name: 'rationale', x: 325, y: 114, bsp: ['½', '−0,75', '0,333…', '−7/3'] },
  { id: 'R', cx: 240, cy: 150, rx: 232, ry: 142, f: '#eef2ff', s: '#6366f1', t: '#4338ca', name: 'reelle', x: 423, y: 108, bsp: ['√2', 'π', 'e', '−√5'] },
];
const ZEICHEN = { N: 'ℕ', Z: 'ℤ', Q: 'ℚ', R: 'ℝ' };
const ring = (b) => `<ellipse cx="${b.cx}" cy="${b.cy}" rx="${b.rx}" ry="${b.ry}" fill="${b.f}" stroke="${b.s}" stroke-width="2"/>`;
const spalte = (b) => `<text x="${b.x}" y="${b.y}" text-anchor="middle" font-size="26" font-weight="700" fill="${b.t}">${ZEICHEN[b.id]}</text>`
  + `<text x="${b.x}" y="${b.y + 16}" text-anchor="middle" font-size="11.5" font-weight="600" fill="${b.t}">${b.name}</text>`
  + b.bsp.map((x, i) => `<text x="${b.x}" y="${b.y + 44 + i * 22}" text-anchor="middle" font-size="15.5" fill="#0f172a">${x}</text>`).join('');
// Ohne Beispiele: nur die Zeichen, klein am oberen Rand des eigenen Rings
const zeichen = (b) => `<text x="${b.id === 'N' ? b.cx : b.x}" y="${b.id === 'N' ? b.cy - b.ry + 24 : b.y - 8}" text-anchor="middle" font-size="22" font-weight="700" fill="${b.t}">${ZEICHEN[b.id]}</text>`;
const svg = (inhalt) => `<svg viewBox="0 0 480 300" width="100%" role="img" aria-label="Zahlbereiche als ineinanderliegende Kreise" style="font-family:Inter,system-ui,sans-serif;display:block">${[...BEREICHE].reverse().map(ring).join('')}${inhalt}</svg>`;

export const ZAHLBEREICHE_BILD = svg(BEREICHE.map(spalte).join(''));
export const ZAHLBEREICHE_LEER = svg(BEREICHE.map(zeichen).join(''));
