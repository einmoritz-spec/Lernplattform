// Blindwiderstände und Scheinwiderstand in Abhängigkeit von der Frequenz
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const R = 50;
const XL = (s, f) => 2 * Math.PI * f * s.L, XC = (s, f) => 1 / (2 * Math.PI * f * s.C * 1e-6), Z = (s, f) => Math.hypot(R, XL(s, f) - XC(s, f));
// Zeichen mit echtem Index auf der Zeichenfläche
function mitIndex(c, haupt, index, rest, x, y, farbe, gr = 13) {
  c.text(haupt, x, y, { aus: 'left', farbe, fett: true, gr });
  const w = c.ctx.measureText(haupt).width;
  c.text(index, x + w + 1, y + 4, { aus: 'left', farbe, fett: true, gr: gr - 3 });
  const w2 = c.ctx.measureText(index).width;
  if (rest) c.text(rest, x + w + w2 + 2, y, { aus: 'left', farbe, fett: true, gr });
}
export default (el) => sim(el, {
  alt: 'Diagramm der Widerstände von Spule, Kondensator und Reihenschaltung über der Frequenz.', hoehe: () => 300,
  regler: [
    { id: 'f', name: 'Frequenz f', min: 10, max: 200, schritt: 1, wert: 50, einheit: 'Hz' },
    { id: 'L', name: 'Induktivität L', min: 0.1, max: 1, schritt: 0.05, wert: 0.4, einheit: 'H' },
    { id: 'C', name: 'Kapazität C', min: 5, max: 100, schritt: 5, wert: 20, einheit: 'µF' },
  ],
  anzeige: (s) => [['X<sub>L</sub>', `${de(XL(s, s.f), 0)} Ω`], ['X<sub>C</sub>', `${de(XC(s, s.f), 0)} Ω`], ['Z mit R = 50 Ω', `${de(Z(s, s.f), 0)} Ω`], ['Resonanzfrequenz', `${de(1 / (2 * Math.PI * Math.sqrt(s.L * s.C * 1e-6)), 0)} Hz`]],
  zeichne(c, s) {
    const x = 42, y = 56, b = c.b - 56, h = c.h - 92;
    const kurve = (fn) => Array.from({ length: 191 }, (_, i) => [10 + i, fn(s, 10 + i)]);
    const d = c.diagramm({ x, y, b, h, xMax: 200, yMax: 800, yName: 'Widerstand in Ω', xName: 'f in Hz', kurven: [{ p: kurve(XL), farbe: c.F.tuerkis }, { p: kurve(XC), farbe: c.F.braun }, { p: kurve(Z), farbe: c.F.text, strich: [6, 4] }] });
    c.linie(d.x(s.f), y, d.x(s.f), y + h, c.F.grau, 1, [3, 3]);
    for (const [fn, f] of [[XL, c.F.tuerkis], [XC, c.F.braun], [Z, c.F.text]]) { const v = fn(s, s.f); if (v <= 800) c.kreis(d.x(s.f), d.y(v), 5, f); }
    [['X', 'L', ' Spule', c.F.tuerkis], ['X', 'C', ' Kond.', c.F.braun], ['Z', '', ' gesamt', c.F.text]].forEach(([n, ix, r, f], i) => { const xx = 8 + i * ((c.b - 8) / 3); c.linie(xx, 16, xx + 14, 16, f, 4); mitIndex(c, n, ix, r, xx + 19, 16, f, 12); });
  },
});
