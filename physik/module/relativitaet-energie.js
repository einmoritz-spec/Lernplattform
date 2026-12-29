// Elektron durchläuft eine Beschleunigungsspannung: klassisch und relativistisch
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const E0 = 511; // Ruheenergie des Elektrons in keV
const rel = (U) => Math.sqrt(1 - (E0 / (E0 + U)) ** 2), kl = (U) => Math.sqrt((2 * U) / E0);
export default (el) => sim(el, {
  alt: 'Diagramm der Geschwindigkeit eines Elektrons über der Beschleunigungsspannung, klassisch und relativistisch gerechnet.', hoehe: () => 300,
  regler: [{ id: 'U', name: 'Beschleunigungsspannung U', min: 5, max: 2000, schritt: 5, wert: 500, einheit: 'kV' }],
  anzeige: (s) => [['v/c klassisch', de(kl(s.U), 3)], ['v/c relativistisch', de(rel(s.U), 3)], ['γ = m/m₀', de(1 + s.U / E0, 3)], ['E<sub>kin</sub>', `${de(s.U)} keV`]],
  zeichne(c, s) {
    const x = 34, y = 50, b = c.b - 48, h = c.h - 86;
    const kurve = (f) => Array.from({ length: 401 }, (_, i) => [i * 5, f(i * 5)]);
    const d = c.diagramm({ x, y, b, h, xMax: 2000, yMax: 3, yName: 'v/c', xName: 'U in kV', kurven: [{ p: kurve(kl), farbe: c.F.grau, strich: [6, 4] }, { p: kurve(rel), farbe: c.F.blau }, { p: [[0, 1], [2000, 1]], farbe: c.F.gelb, dicke: 2 }] });
    c.linie(d.x(s.U), y, d.x(s.U), y + h, c.F.text, 1, [3, 3]);
    c.kreis(d.x(s.U), d.y(rel(s.U)), 5, c.F.blau); c.kreis(d.x(s.U), d.y(kl(s.U)), 5, c.F.grau);
    [['klassisch', c.F.grau], ['relativistisch', c.F.blau], ['v = c', c.F.gelb]].forEach(([n, f], i) => { const xx = 10 + i * ((c.b - 10) / 3); c.linie(xx, 14, xx + 14, 14, f, 4); c.text(n, xx + 19, 14, { aus: 'left', gr: 12, fett: true }); });
  },
});
