// Lage der Atome kleiner Moleküle (vereinfacht, in der Ebene). Einheit: Bindungslänge ungefähr 1.
// a: [Symbol, x, y], b: [von, nach, Bindungen], p: freie Elektronenpaare je Atom als Winkel in Grad
import { kugelSvg, radius } from './hilfen.js';

const w = (g) => [Math.cos(g * Math.PI / 180), Math.sin(g * Math.PI / 180)];
const kette = (n, ende = null) => { // gestreckte Kohlenstoffkette mit Wasserstoff oben und unten
  const a = [], b = [];
  for (let i = 0; i < n; i++) { a.push(['C', i, 0]); if (i) b.push([i - 1, i, 1]); }
  const h = (x, y, i) => { a.push(['H', x, y]); b.push([i, a.length - 1, 1]); };
  for (let i = 0; i < n; i++) { if ((ende === 'cooh' || ende === 'cho') && i === n - 1) continue; h(i, -1, i); h(i, 1, i); }
  h(-1, 0, 0);
  if (!ende) h(n, 0, n - 1);
  const p = {};
  if (ende === 'oh') { a.push(['O', n, 0], ['H', n + 1, 0]); const o = a.length - 2; b.push([n - 1, o, 1], [o, o + 1, 1]); p[o] = [90, 270]; }
  if (ende === 'cho') { const i = a.length; a.push(['O', n - .4, -.92], ['H', n - .4, .92]); b.push([n - 1, i, 2], [n - 1, i + 1, 1]); p[i] = [200, 320]; }
  if (ende === 'cooh') { const i = a.length; a.push(['O', n - .35, -.9], ['O', n - .35, .9], ['H', n + .65, .9]); b.push([n - 1, i, 2], [n - 1, i + 1, 1], [i + 1, i + 2, 1]); p[i] = [200, 320]; p[i + 1] = [110, 230]; }
  return { a, b, p };
};
export const MOL = {
  H2: { n: 'Wasserstoff', a: [['H', 0, 0], ['H', .9, 0]], b: [[0, 1, 1]] },
  O2: { n: 'Sauerstoff', a: [['O', 0, 0], ['O', 1, 0]], b: [[0, 1, 2]], p: { 0: [125, 235], 1: [55, 305] } },
  N2: { n: 'Stickstoff', a: [['N', 0, 0], ['N', 1, 0]], b: [[0, 1, 3]], p: { 0: [180], 1: [0] } },
  Cl2: { n: 'Chlor', a: [['Cl', 0, 0], ['Cl', 1.1, 0]], b: [[0, 1, 1]], p: { 0: [90, 180, 270], 1: [90, 0, 270] } },
  HCl: { n: 'Chlorwasserstoff', a: [['H', 0, 0], ['Cl', 1, 0]], b: [[0, 1, 1]], p: { 1: [90, 0, 270] } },
  H2O: { n: 'Wasser', a: [['O', 0, 0], ['H', ...w(37.8)], ['H', ...w(142.2)]], b: [[0, 1, 1], [0, 2, 1]], p: { 0: [235, 305] } },
  NH3: { n: 'Ammoniak', a: [['N', 0, 0], ['H', ...w(20)], ['H', ...w(90)], ['H', ...w(160)]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1]], p: { 0: [270] } },
  CH4: { n: 'Methan', a: [['C', 0, 0], ['H', 1, 0], ['H', 0, 1], ['H', -1, 0], ['H', 0, -1]], b: [[0, 1, 1], [0, 2, 1], [0, 3, 1], [0, 4, 1]] },
  CO2: { n: 'Kohlenstoffdioxid', a: [['O', -1, 0], ['C', 0, 0], ['O', 1, 0]], b: [[0, 1, 2], [1, 2, 2]], p: { 0: [125, 235], 2: [55, 305] } },
  CO: { n: 'Kohlenstoffmonooxid', a: [['C', 0, 0], ['O', 1, 0]], b: [[0, 1, 3]], p: { 0: [180], 1: [0] } },
  SO2: { n: 'Schwefeldioxid', a: [['S', 0, 0], ['O', ...w(30)], ['O', ...w(150)]], b: [[0, 1, 2], [0, 2, 2]], p: { 0: [270], 1: [340, 90], 2: [200, 90] } },
  SO3: { n: 'Schwefeltrioxid', a: [['S', 0, 0], ['O', 0, -1.05], ['O', ...w(30)], ['O', ...w(150)]], b: [[0, 1, 2], [0, 2, 2], [0, 3, 2]], p: { 1: [215, 325], 2: [335, 85], 3: [205, 95] } },
  NO2: { n: 'Stickstoffdioxid', a: [['N', 0, 0], ['O', ...w(25)], ['O', ...w(155)]], b: [[0, 1, 1], [0, 2, 1]], nurKugel: true },
  NO: { n: 'Stickstoffmonooxid', a: [['N', 0, 0], ['O', 1, 0]], b: [[0, 1, 2]], nurKugel: true },
  O3: { n: 'Ozon', a: [['O', 0, 0], ['O', ...w(31)], ['O', ...w(149)]], b: [[0, 1, 1], [0, 2, 1]], nurKugel: true },
  C2H6: { n: 'Ethan', ...kette(2) },
  C3H8: { n: 'Propan', ...kette(3) },
  C2H4: { n: 'Ethen', a: [['C', 0, 0], ['C', 1.1, 0], ['H', ...w(125)], ['H', ...w(235)], ['H', 1.1 + w(55)[0], w(55)[1]], ['H', 1.1 + w(55)[0], -w(55)[1]]], b: [[0, 1, 2], [0, 2, 1], [0, 3, 1], [1, 4, 1], [1, 5, 1]] },
  C4H10: { n: 'Butan', ...kette(4) },
  C3H6: { n: 'Propen', a: [['C', 0, 0], ['C', 1.1, 0], ['C', 2, .55], ['H', ...w(125)], ['H', ...w(235)], ['H', 1.1 + w(55)[0], -w(55)[1]], ['H', 2.9, .1], ['H', 2.45, 1.4], ['H', 1.5, 1.4]], b: [[0, 1, 2], [1, 2, 1], [0, 3, 1], [0, 4, 1], [1, 5, 1], [2, 6, 1], [2, 7, 1], [2, 8, 1]] },
  C6H6: { n: 'Benzol', a: [0, 1, 2, 3, 4, 5].flatMap((i) => [['C', w(60 * i + 30)[0] * 1.15, w(60 * i + 30)[1] * 1.15], ['H', w(60 * i + 30)[0] * 2.1, w(60 * i + 30)[1] * 2.1]]), b: [0, 1, 2, 3, 4, 5].flatMap((i) => [[2 * i, (2 * i + 2) % 12, i % 2 ? 1 : 2], [2 * i, 2 * i + 1, 1]]) },
  C2H2: { n: 'Ethin', a: [['H', -1, 0], ['C', 0, 0], ['C', 1, 0], ['H', 2, 0]], b: [[0, 1, 1], [1, 2, 3], [2, 3, 1]] },
  CH3OH: { n: 'Methanol', ...kette(1, 'oh') },
  C2H5OH: { n: 'Ethanol', ...kette(2, 'oh') },
  CH3COOH: { n: 'Ethansäure', ...kette(2, 'cooh') },
  CH3CHO: { n: 'Ethanal', ...kette(2, 'cho') },
};
export const alkan = (n) => kette(n);

/** art: 'kugel' | 'struktur' */
export function molekuelSvg(m, { art = 'kugel', mass = 44, rand = 26, paare = true, name = '', breite = null, buchstaben = true } = {}) {
  const st = art === 'struktur', M = mass * (st ? 1 : .62);
  const xs = m.a.map((x) => x[1] * M), ys = m.a.map((x) => x[2] * M);
  const R = st ? 13 : rand * .85;
  const x0 = Math.min(...xs) - R - 6, y0 = Math.min(...ys) - R - 6, b = Math.max(...xs) + R + 6 - x0, h = Math.max(...ys) + R + 6 - y0;
  let s = '';
  for (const [i, j, n] of m.b) {
    const dx = xs[j] - xs[i], dy = ys[j] - ys[i], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    if (!st) continue;
    for (let k = 0; k < n; k++) { const v = (k - (n - 1) / 2) * 5, r = 11; s += `<line class="mol-b" x1="${xs[i] + ux * r - uy * v}" y1="${ys[i] + uy * r + ux * v}" x2="${xs[j] - ux * r - uy * v}" y2="${ys[j] - uy * r + ux * v}"/>`; }
  }
  if (st) {
    m.a.forEach(([e], i) => { s += `<text class="mol-t" x="${xs[i]}" y="${ys[i]}" text-anchor="middle" dominant-baseline="central">${e}</text>`; });
    if (paare) for (const [i, ws] of Object.entries(m.p || {})) for (const g of ws) { const [cx, cy] = w(g), x = xs[i] + cx * 12.5, y = ys[i] + cy * 12.5; s += `<line class="mol-p" x1="${x - cy * 6.5}" y1="${y + cx * 6.5}" x2="${x + cy * 6.5}" y2="${y - cx * 6.5}"/>`; }
  } else m.a.map((x, i) => [x[0], i]).sort((a, c) => (a[0] === 'H') - (c[0] === 'H')).forEach(([e, i]) => { s += kugelSvg(+xs[i].toFixed(1), +ys[i].toFixed(1), radius(e) * mass / 44, e, buchstaben ? {} : { text: '' }); });
  return `<svg class="mol" viewBox="${x0} ${y0} ${b} ${h}" width="${breite || Math.round(b)}" role="img" aria-label="${name || m.n || 'Molekül'}">${s}</svg>`;
}
