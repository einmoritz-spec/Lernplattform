// Elektronenbeugungsröhre: Ringe an Graphit, Radius hängt von der Spannung ab
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const L = 135, D = [213, 123]; // Abstand Folie bis Schirm in mm, Netzebenenabstände in pm
const lambda = (kV) => { const h = 6.62607e-34, m = 9.10938e-31, e = 1.60218e-19; return (h / Math.sqrt(2 * m * e * kV * 1000)) * 1e12; }; // pm
const radius = (kV, d) => L * Math.tan(2 * Math.asin(lambda(kV) / (2 * d))); // mm
export default (el) => sim(el, {
  alt: 'Leuchtschirm mit zwei Beugungsringen um den hellen Mittelfleck.', hoehe: (b) => Math.min(340, b * 0.86),
  regler: [{ id: 'U', name: 'Beschleunigungsspannung', min: 2, max: 7, schritt: 0.5, wert: 3, einheit: 'kV' }],
  anzeige: (s) => [['Wellenlänge', `${de(lambda(s.U), 1)} pm`], ['innerer Ring, Radius', `${de(radius(s.U, D[0]), 1)} mm`], ['äußerer Ring, Radius', `${de(radius(s.U, D[1]), 1)} mm`]],
  zeichne(c, s) {
    const F = c.F, x = c.b / 2, y = c.h / 2, R = Math.min(x, y) - 8, k = R / 34; // Schirm: 34 mm Radius
    c.kreis(x, y, R, F.nacht, F.linie, 2);
    D.forEach((d, i) => { const r = radius(s.U, d) * k; for (const [dk, al] of [[14, 0.2], [7, 0.45], [3, 1]]) { c.ctx.globalAlpha = al * (i ? 0.7 : 1); c.kreis(x, y, r, null, F.gruen, dk); } });
    c.ctx.globalAlpha = 1; c.kreis(x, y, 6, F.gruen);
    const r1 = radius(s.U, D[0]) * k;
    c.pfeil(x, y, x + r1 * 0.707, y - r1 * 0.707, F.licht, { dicke: 2 });
    c.text('r', x + r1 * 0.35 - 10, y - r1 * 0.35 - 8, { farbe: F.text, grund: true, fett: true });
  },
});
