// Arbeit als Fläche im Kraft-Weg-Diagramm, Leistung als Arbeit je Zeit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Diagramm mit konstanter Kraft über dem Weg. Die Fläche darunter entspricht der Arbeit.', hoehe: 270,
  regler: [{ id: 'F', name: 'Kraft', min: 10, max: 100, schritt: 10, wert: 60, einheit: 'N' }, { id: 's', name: 'Weg in Kraftrichtung', min: 1, max: 10, schritt: 1, wert: 5, einheit: 'm' }, { id: 'z', name: 'Benötigte Zeit', min: 1, max: 20, schritt: 1, wert: 10, einheit: 's' }],
  anzeige: (s) => [['Arbeit W = F · s', `${s.F * s.s} J`], ['Leistung P = W : t', `${de((s.F * s.s) / s.z, 1)} W`]],
  zeichne(c, s) {
    const d = c.diagramm({ x: 44, y: 30, b: c.b - 62, h: c.h - 80, xMax: 10, yMax: 100, xName: 'Weg s in m', yName: 'Kraft F in N' });
    const x = d.x(0), y = d.y(s.F), bb = d.x(s.s) - x, hh = d.y(0) - y;
    c.ctx.globalAlpha = 0.25; c.kasten(x, y, bb, hh, c.F.rot); c.ctx.globalAlpha = 1;
    c.linie(x, y, x + bb, y, c.F.rot, 3); c.linie(x + bb, y, x + bb, y + hh, c.F.rot, 1.5, [4, 4]);
    const t = `W = ${s.F * s.s} J`, mitte = bb > 90 && hh > 26;
    c.text(t, mitte ? x + bb / 2 : Math.min(c.b - 80, x + bb + 10), mitte ? y + hh / 2 : y + 22, { fett: true, gr: 15, grund: true, aus: mitte ? 'center' : 'left' });
  },
});
