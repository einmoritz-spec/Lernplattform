// Gärversuch: Hefe, Zucker und Wasser, Kohlenstoffdioxid füllt den Ballon
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const kraft = (t) => t >= 55 ? 0 : t <= 35 ? Math.exp(-(((t - 35) / 15) ** 2)) : Math.exp(-(((t - 35) / 9) ** 2));
export default (el) => sim(el, {
  alt: 'Flasche mit Hefe und Zucker, darauf ein Ballon', hoehe: 320, lauf: true, tempo: 6,
  regler: [{ id: 'temp', name: 'Temperatur', min: 5, max: 65, schritt: 5, wert: 35, einheit: '°C' }],
  schalter: [{ id: 'zucker', name: 'Zucker zugeben', wert: true }],
  start: (s) => { s.gas = 0; s.p = [[0, 0]]; s.bl = []; }, geaendert: (s, id) => { s.t = 0; s.gas = 0; s.p = [[0, 0]]; s.bl = []; },
  schritt(s, dt) { const v = s.zucker ? kraft(s.temp) : 0; s.gas += v * dt * 8; s.p.push([s.t, s.gas]); if (Math.random() < v * dt * 3) s.bl.push([Math.random(), 0]); s.bl = s.bl.map(([x, y]) => [x, y + dt * 0.25]).filter((b) => b[1] < 1); if (s.t >= 60) { s.fertig = true; return 'halt'; } },
  zeichne(c, s) {
    const m = Math.min(110, c.b * 0.2), y = c.h - 24, r = 6 + Math.cbrt(s.gas || 0) * 5.2;
    c.zug([[m - 13, y - 172], [m - 13, y - 135], [m - 42, y - 100], [m - 42, y], [m + 42, y], [m + 42, y - 100], [m + 13, y - 135], [m + 13, y - 172]], c.F.metall, 3, { fuell: c.F.himmel });
    c.kasten(m - 40, y - 72, 80, 70, c.F.licht, { r: 4 }); for (const [x, h] of s.bl || []) c.kreis(m - 34 + x * 68, y - 6 - h * 64, 3, c.F.karte, c.F.grau, 1);
    c.kreis(m, y - 176 - r * 0.9, r, c.F.rot); c.zug([[m - 13, y - 168], [m - 5, y - 180], [m + 5, y - 180], [m + 13, y - 168]], c.F.rot, 2, { zu: true, fuell: c.F.rot });
    const x = m + 78; c.diagramm({ x: x + 20, y: 34, b: c.b - x - 34, h: c.h - 84, xMax: 60, yMax: 500, xName: 'Minuten', yName: 'Kohlenstoffdioxid in ml', kurven: [{ p: s.p || [[0, 0]], farbe: c.F.rot }] });
  },
  anzeige: (s) => [['Zeit', `${Math.round(s.t)} min`], ['Gas', `${Math.round(s.gas || 0)} ml`], ['Hefe', !s.zucker ? 'hat keine Nahrung' : s.temp >= 55 ? 'abgetötet' : kraft(s.temp) > 0.8 ? 'sehr aktiv' : kraft(s.temp) > 0.3 ? 'aktiv' : 'träge']],
});
