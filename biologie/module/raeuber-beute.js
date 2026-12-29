// Räuber-Beute-Modell nach Lotka und Volterra mit begrenzter Nahrung der Beute
import { sim } from '../../gemeinsam/nawi/js/sim.js';
export default (el) => sim(el, {
  alt: 'Bestandskurven von Beute und Räuber', hoehe: 320, lauf: true, tempo: 2.5,
  regler: [{ id: 'r', name: 'Vermehrung der Beute', min: 2, max: 12, schritt: 1, wert: 7, text: (v) => ['', 'gering', 'mittel', 'hoch'][v < 5 ? 1 : v < 9 ? 2 : 3] }, { id: 'j', name: 'Jagderfolg der Räuber', min: 2, max: 12, schritt: 1, wert: 6, text: (v) => ['', 'gering', 'mittel', 'hoch'][v < 5 ? 1 : v < 9 ? 2 : 3] }],
  schalter: [{ id: 'gift', name: 'Gift gegen die Beute (trifft beide)', wert: false }],
  start: (s) => { s.b = 60; s.x = 14; s.p = [[0, 60]]; s.q = [[0, 14]]; }, geaendert(s, id) { if (id === 'gift' && s.gift) { s.b *= 0.25; s.x *= 0.25; s.wann = s.t; } if (!s.gift) s.wann = null; },
  schritt(s, dt) { for (let i = 0; i < 8; i++) { const h = dt / 8, f = s.j / 6 * 0.04 * s.b * s.x; s.b += (s.r / 7 * 0.9 * s.b * (1 - s.b / 420) - f) * h; s.x += (f * 0.26 - 0.55 * s.x) * h; s.b = Math.max(1, s.b); s.x = Math.max(0.6, s.x); } s.p.push([s.t, s.b]); s.q.push([s.t, s.x]); if (s.p.length > 4000) { s.p.splice(0, 500); s.q.splice(0, 500); } },
  zeichne(c, s) {
    const F = c.F, von = Math.max(0, s.t - 45), m = Math.max(120, ...s.p.filter((x) => x[0] >= von).map((x) => x[1] * 1.1));
    c.text('Beute', 44, 14, { farbe: F.gruen, fett: true, aus: 'left' }); c.text('Räuber', 104, 14, { farbe: F.rot, fett: true, aus: 'left' });
    c.diagramm({ x: 42, y: 40, b: c.b - 56, h: c.h - 86, xMin: von, xMax: von + 45, yMax: Math.ceil(m / 50) * 50, xName: 'Zeit', yName: '', kurven: [{ p: s.p, farbe: F.gruen }, { p: s.q, farbe: F.rot }] });
    if (s.wann != null && s.wann >= von) { const x = 42 + (s.wann - von) / 45 * (c.b - 56); c.linie(x, 40, x, c.h - 46, F.violett, 2, [4, 4]); c.text('Gift', x + 4, 48, { farbe: F.violett, aus: 'left', gr: 12 }); }
  },
  anzeige: (s) => [['Beute', String(Math.round(s.b))], ['Räuber', String(Math.round(s.x))]],
});
