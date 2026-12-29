// Gendrift: Allelhäufigkeit in mehreren gleichen Populationen, Ziehen mit Zurücklegen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const farben = ['blau', 'rot', 'gruen', 'orange', 'violett', 'tuerkis'];
const binom = (n, p) => { let k = 0; for (let i = 0; i < n; i++) k += Math.random() < p; return k / n; };
export default (el) => sim(el, {
  alt: 'Häufigkeit eines Allels in sechs Populationen über die Generationen', hoehe: 320, lauf: true, tempo: 1,
  wahl: [{ id: 'n', name: 'Tiere je Population', werte: { 10: '10', 50: '50', 500: '500' }, wert: '10' }], regler: [{ id: 'sel', name: 'Vorteil des Allels', min: 0, max: 20, schritt: 5, wert: 0, einheit: '%' }],
  start: (s) => { s.g = 0; s.u = 0; s.k = farben.map(() => [[0, 50]]); },
  schritt(s, dt) { s.u += dt * 7; while (s.u >= 1) { s.u--; s.g++; for (const k of s.k) { const p = k.at(-1)[1] / 100, w = 1 + s.sel / 100; k.push([s.g, 100 * binom(2 * +s.n, p * w / (p * w + 1 - p))]); } if (s.g >= 50) return 'halt'; } },
  zeichne(c, s) { const F = c.F; c.text('Sechs Populationen, Start bei 50 %', 44, 14, { aus: 'left', fett: true, gr: 13 }); c.diagramm({ x: 44, y: 44, b: c.b - 60, h: c.h - 90, xMax: 50, yMax: 100, xName: 'Generation', yName: '', kurven: (s.k || []).map((p, i) => ({ p, farbe: F[farben[i]] })) }); },
  anzeige: (s) => { const e = (s.k || []).map((k) => k.at(-1)[1]); return [['Generation', String(s.g || 0)], ['Allel verloren', `${e.filter((x) => x === 0).length} von 6`], ['Allel überall', `${e.filter((x) => x === 100).length} von 6`]]; },
});
