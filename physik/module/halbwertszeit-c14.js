// C-14-Methode: aus dem gemessenen Anteil das Alter bestimmen, mit Messunsicherheit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export const HWZ = 5730; // a
export const alter = (p) => (p >= 100 ? 0 : HWZ * Math.log2(100 / p));
const jahre = (t) => de(Math.round(t / 10) * 10, 0);
export default (el) => sim(el, {
  alt: 'Zerfallskurve von Kohlenstoff-14 mit dem abgelesenen Alter und seinem Unsicherheitsbereich.', hoehe: (b) => Math.max(270, Math.min(360, b * 0.6)),
  regler: [{ id: 'p', name: 'gemessener C-14-Anteil', min: 1, max: 100, schritt: 0.5, wert: 50, einheit: '%' }, { id: 'u', name: 'Messunsicherheit (Prozentpunkte)', min: 0.1, max: 1, schritt: 0.1, wert: 0.5 }],
  anzeige: (s) => { const a = alter(s.p + s.u), e = s.p - s.u > 0 ? alter(s.p - s.u) : null; return [['Alter', `${jahre(alter(s.p))} Jahre`], ['möglich von', `${jahre(a)} Jahre`], ['bis', e === null ? 'beliebig alt' : `${jahre(e)} Jahre`]]; },
  zeichne(c, s) {
    const kurve = []; for (let t = 0; t <= 40000; t += 400) kurve.push([t / 1000, 100 * 0.5 ** (t / HWZ)]);
    const d = c.diagramm({ x: 40, y: 28, b: c.b - 54, h: c.h - 64, xMax: 40, yMax: 100, xName: 'Alter in 1000 Jahren', yName: 'C-14-Anteil in %', kurven: [{ p: kurve, farbe: c.F.gruen }] });
    const t = alter(s.p) / 1000, a = alter(s.p + s.u) / 1000, e = Math.min(40, s.p - s.u > 0 ? alter(s.p - s.u) / 1000 : 40);
    c.ctx.globalAlpha = 0.25; c.kasten(d.x(Math.min(40, a)), d.y(100), Math.max(0, d.x(e) - d.x(Math.min(40, a))), d.y(0) - d.y(100), c.F.orange); c.ctx.globalAlpha = 1;
    c.linie(d.x(0), d.y(s.p), d.x(Math.min(40, t)), d.y(s.p), c.F.orange, 2, [6, 4]);
    if (t <= 40) { c.linie(d.x(t), d.y(s.p), d.x(t), d.y(0), c.F.orange, 2, [6, 4]); c.kreis(d.x(t), d.y(s.p), 6, c.F.orange); }
  },
});
