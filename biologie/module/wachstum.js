// Exponentielles und logistisches Wachstum
import { sim } from '../../gemeinsam/nawi/js/sim.js';
export default (el) => sim(el, {
  alt: 'Wachstumskurven einer Population', hoehe: 320, lauf: true, tempo: 2.2,
  regler: [{ id: 'r', name: 'Wachstumsrate r', min: 0.1, max: 0.8, schritt: 0.1, wert: 0.4 }, { id: 'K', name: 'Kapazität K', min: 200, max: 1000, schritt: 100, wert: 800 }], schalter: [{ id: 'winter', name: 'Strenger Winter in Jahr 18', wert: false }],
  start: (s) => { s.N = 10; s.E = 10; s.p = [[0, 10]]; s.q = [[0, 10]]; s.kalt = false; },
  schritt(s, dt) { for (let i = 0; i < 6; i++) { s.N += s.r * s.N * (1 - s.N / s.K) * dt / 6; s.E *= Math.exp(s.r * dt / 6); } if (s.winter && !s.kalt && s.t >= 18) { s.kalt = true; s.N *= 0.25; } s.p.push([s.t, s.N]); if (s.E < 1100) s.q.push([s.t, s.E]); if (s.t >= 30) return 'halt'; },
  zeichne(c, s) {
    const F = c.F, d = { x: 48, y: 44, b: c.b - 64, h: c.h - 90 }, Y = d.y + d.h * (1 - s.K / 1100); c.linie(d.x, Y, d.x + d.b, Y, F.orange, 1.5, [5, 5]);
    c.text('logistisch', 48, 14, { farbe: F.gruen, fett: true, aus: 'left' }); c.text('exponentiell', 136, 14, { farbe: F.violett, fett: true, aus: 'left' });
    c.diagramm({ ...d, xMax: 30, yMax: 1100, xName: 'Jahre', yName: '', kurven: [{ p: s.q || [[0, 10]], farbe: F.violett }, { p: s.p || [[0, 10]], farbe: F.gruen }] }); c.text('K', d.x + d.b - 4, Y - 10, { farbe: F.orange, fett: true, aus: 'right', grund: true });
  },
  anzeige: (s) => [['Tiere', String(Math.round(s.N || 10))], ['Zuwachs im Jahr', String(Math.round(s.r * (s.N || 10) * (1 - (s.N || 10) / s.K)))], ['Größter Zuwachs', `bei ${s.K / 2}`]],
});
