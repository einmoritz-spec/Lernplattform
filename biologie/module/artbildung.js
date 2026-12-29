// Zwei Teilpopulationen mit und ohne Barriere
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const N = 36, mittel = (l) => l.reduce((a, k) => a + k.g, 0) / l.length, norm = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(6.283 * Math.random());
const setz = (g) => ({ g: Math.max(0, Math.min(1, g)), x: Math.random(), y: Math.random() });
export default (el) => sim(el, {
  alt: 'Zwei Gebiete mit Tieren, deren Merkmal als Farbe gezeigt wird', hoehe: 370, lauf: true, tempo: 6,
  schalter: [{ id: 'bar', name: 'Barriere trennt die Gebiete', wert: true }, { id: 'um', name: 'Umwelt rechts ist anders', wert: true }],
  start: (s) => { s.P = [0, 1].map(() => Array.from({ length: N }, () => setz(0.4 + norm() * 0.06))); s.p = [[0, 0.4]]; s.q = [[0, 0.4]]; s.gen = 0; s.zwei = false; },
  schritt(s) {
    if (s.t < s.gen + 1) return; s.gen++; const ziel = [0.3, s.um ? 0.8 : 0.3], wirkt = (g, i) => Math.exp(-(((g - ziel[i]) / 0.35) ** 2));
    s.P = s.P.map((l, i) => { const frei = !s.bar && !s.zwei, eltern = (j) => { const q = frei && Math.random() < 0.5 ? s.P[1 - i] : s.P[i]; for (let k = 0; k < 30; k++) { const e = q[Math.floor(Math.random() * q.length)]; if (Math.random() < wirkt(e.g, i)) return e; } return q[j % q.length]; }; return l.map((_, j) => setz((eltern(j).g + eltern(j + 1).g) / 2 + norm() * 0.05)); });
    s.p.push([s.gen, mittel(s.P[0])]); s.q.push([s.gen, mittel(s.P[1])]); if (Math.abs(mittel(s.P[0]) - mittel(s.P[1])) > 0.38) s.zwei = true; if (s.gen >= 120) return 'halt';
  },
  zeichne(c, s) {
    const F = c.F, h = 170, b = c.b / 2 - 10; c.kasten(0, 0, b, h, F.himmel, { r: 10 }); c.kasten(c.b - b, 0, b, h, s.um ? F.gelb + '55' : F.himmel, { r: 10 }); if (s.bar) { for (let y = 6; y < h; y += 24) c.zug([[c.b / 2 - 9, y + 20], [c.b / 2, y], [c.b / 2 + 9, y + 20]], F.braun, 0, { zu: true, fuell: F.braun }); }
    (s.P || []).forEach((l, i) => l.forEach((k) => { const x = (i ? c.b - b : 0) + 12 + k.x * (b - 24), y = 32 + k.y * (h - 44); c.ctx.globalAlpha = 1; c.kreis(x, y, 6, F.blau, F.karte, 1.5); c.ctx.globalAlpha = Math.max(0, Math.min(1, (k.g - 0.2) / 0.6)); c.kreis(x, y, 6, F.orange); c.ctx.globalAlpha = 1; }));
    c.text('Gebiet A', 10, 14, { aus: 'left', fett: true }); c.text('Gebiet B', c.b - 10, 14, { aus: 'right', fett: true });
    c.diagramm({ x: 38, y: 214, b: c.b - 52, h: c.h - 256, xMax: 120, yMax: 1, xName: 'Generation', yName: 'Merkmal im Mittel (blau A, orange B)', kurven: [{ p: s.p || [[0, 0.4]], farbe: F.blau }, { p: s.q || [[0, 0.4]], farbe: F.orange }] });
  },
  anzeige: (s) => [['Generation', String(s.gen || 0)], ['Unterschied', de(+Math.abs(mittel(s.P?.[0] || [{ g: 0 }]) - mittel(s.P?.[1] || [{ g: 0 }])).toFixed(2))], ['Ergebnis', s.zwei ? 'zwei Arten, auch ohne Barriere' : 'noch eine Art']],
});
