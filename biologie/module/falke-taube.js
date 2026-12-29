// Falke-Taube-Modell: welche Strategie setzt sich durch?
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const lohn = (s) => ({ ff: (s.V - s.C) / 2, ft: s.V, tf: 0, tt: s.V / 2 }), z = (v) => (v < 0 ? `−${de(-v)}` : de(v));
export default (el) => sim(el, {
  alt: 'Anteil der Strategien Falke und Taube über Generationen', hoehe: 380, lauf: true, tempo: 9,
  regler: [{ id: 'V', name: 'Gewinn V', min: 2, max: 10, schritt: 1, wert: 4 }, { id: 'C', name: 'Kosten einer Verletzung C', min: 2, max: 16, schritt: 1, wert: 10 }, { id: 'p0', name: 'Falken am Anfang', min: 5, max: 95, schritt: 5, wert: 5, einheit: '%' }],
  start: (s) => { s.p = s.p0 / 100; s.k = [[0, s.p * 100]]; }, geaendert: (s, id) => { if (id === 'p0' || !s.t) { s.t = 0; s.p = s.p0 / 100; s.k = [[0, s.p0]]; } },
  schritt(s, dt) { const L = lohn(s), f = s.p * L.ff + (1 - s.p) * L.ft, t = (1 - s.p) * L.tt; s.p = Math.max(0.001, Math.min(0.999, s.p + s.p * (1 - s.p) * (f - t) * dt * 0.06)); s.k.push([s.t, s.p * 100]); if (s.t >= 100) return 'halt'; },
  zeichne(c, s) {
    const F = c.F, L = lohn(s), a = 96, b = (c.b - a - 8) / 2, g = Math.min(100, s.V / s.C * 100), zeile = (y, n, f, w) => { c.text(n, 6, y + 17, { aus: 'left', fett: true, farbe: f }); w.forEach((v, i) => { c.kasten(a + i * b, y, b - 6, 34, F.grund, { r: 8 }); c.text(z(v), a + i * b + b / 2 - 3, y + 18, { fett: true, gr: 15, farbe: v < 0 ? F.rot : F.text }); }); };
    c.text('Punkte für', 6, 14, { aus: 'left', farbe: F.grau, gr: 12.5 }); c.text('gegen Falke', a + b / 2 - 3, 14, { farbe: F.rot, fett: true }); c.text('gegen Taube', a + b * 1.5 - 3, 14, { farbe: F.blau, fett: true }); zeile(28, 'Falke', F.rot, [L.ff, L.ft]); zeile(68, 'Taube', F.blau, [L.tf, L.tt]);
    const d = { x: 42, y: 140, b: c.b - 56, h: c.h - 186 }, Y = d.y + d.h * (1 - g / 100); c.linie(d.x, Y, d.x + d.b, Y, F.orange, 2, [5, 5]); c.diagramm({ ...d, xMax: 100, yMax: 100, xName: 'Generationen', yName: 'Falken in %', kurven: [{ p: s.k || [[0, s.p0]], farbe: F.rot, dicke: 3 }] }); c.text(g < 100 ? 'stabile Mischung' : 'nur Falken stabil', d.x + d.b - 4, Y + (Y < d.y + 16 ? 13 : -11), { aus: 'right', fett: true, farbe: F.orange, grund: true });
  },
  anzeige: (s) => [['Falken jetzt', `${Math.round((s.p ?? s.p0 / 100) * 100)} %`], ['Stabil bei', `${Math.round(Math.min(1, s.V / s.C) * 100)} %`]],
});
