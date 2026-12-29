// Zwei Kugeln und das F-r-Diagramm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 6.6743e-11;
const F = (s, r = s.r) => (G * s.m1 * s.m2 * 1e6) / (r * r); // Massen in Tonnen, r in m, F in N
const mN = (s, r) => F(s, r) * 1000;
export default (el) => sim(el, {
  alt: 'Zwei Kugeln mit gleich großen, entgegengesetzten Kraftpfeilen und ein Diagramm der Kraft über dem Abstand.', hoehe: (b) => Math.min(370, Math.max(330, b * 0.55)),
  regler: [{ id: 'm1', name: 'Masse links', min: 1, max: 10, schritt: 1, wert: 5, einheit: 't' }, { id: 'm2', name: 'Masse rechts', min: 1, max: 10, schritt: 1, wert: 5, einheit: 't' }, { id: 'r', name: 'Abstand der Mittelpunkte', min: 2, max: 10, schritt: 0.5, wert: 4, einheit: 'm' }],
  anzeige: (s) => [['Kraft auf jede Kugel', `${de(mN(s), 3)} mN`]],
  zeichne(c, s) {
    const k = (c.b - 70) / 10, xa = c.b / 2 - (s.r * k) / 2, xb = c.b / 2 + (s.r * k) / 2, y = 52;
    const rad = (m) => Math.min(32, 11 * Math.cbrt(m), s.r * k * 0.42);
    c.linie(xa, y + 40, xb, y + 40, c.F.grau, 1.5); c.linie(xa, y + 34, xa, y + 46, c.F.grau, 1.5); c.linie(xb, y + 34, xb, y + 46, c.F.grau, 1.5);
    c.text(`r = ${de(s.r)} m`, c.b / 2, y + 54, { gr: 12 });
    c.kreis(xa, y, rad(s.m1), c.F.metall, c.F.text, 1.5); c.kreis(xb, y, rad(s.m2), c.F.metall, c.F.text, 1.5);
    const l = Math.min(s.r * k * 0.45, 14 + Math.sqrt(mN(s)) * 24);
    c.pfeil(xa, y, xa + l, y, c.F.rot); c.pfeil(xb, y, xb - l, y, c.F.rot);
    c.text('F', xa, y - rad(s.m1) - 11, { farbe: c.F.rot, fett: true }); c.text('F', xb, y - rad(s.m2) - 11, { farbe: c.F.rot, fett: true });
    const p = []; for (let r = 2; r <= 10.001; r += 0.1) p.push([r, mN(s, r)]);
    const max = Math.max(0.1, Math.ceil(mN(s, 2) * 1.05 * 10) / 10);
    const D = c.diagramm({ x: 48, y: 142, b: c.b - 64, h: c.h - 178, xMax: 10, yMax: max, xName: 'r in m', yName: 'Kraft in mN', kurven: [{ p, farbe: c.F.rot }] });
    c.kreis(D.x(s.r), D.y(mN(s)), 6, c.F.rot, c.F.text, 1.5);
  },
});
