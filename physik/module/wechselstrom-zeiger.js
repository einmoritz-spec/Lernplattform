// Reihenschaltung aus R, L und C: rotierendes Zeigerdiagramm und u(t), i(t)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const U0 = 10; // Scheitelwert der Gesamtspannung in V
const rechne = (s) => { const w = 2 * Math.PI * s.f, XL = w * s.L, XC = 1 / (w * s.C * 1e-6), Z = Math.hypot(s.R, XL - XC), I0 = U0 / Z; return { XL, XC, Z, I0, phi: Math.atan2(XL - XC, s.R) }; };
export default (el) => sim(el, {
  alt: 'Zeigerdiagramm der Spannungen an Widerstand, Spule und Kondensator und Verlauf von Spannung und Stromstärke.', hoehe: () => 370,
  lauf: true,
  regler: [
    { id: 'R', name: 'Widerstand R', min: 20, max: 200, schritt: 10, wert: 100, einheit: 'Ω' },
    { id: 'L', name: 'Induktivität L', min: 0, max: 1, schritt: 0.05, wert: 0.5, einheit: 'H' },
    { id: 'C', name: 'Kapazität C', min: 10, max: 100, schritt: 5, wert: 40, einheit: 'µF' },
    { id: 'f', name: 'Frequenz f', min: 20, max: 100, schritt: 1, wert: 50, einheit: 'Hz' },
  ],
  anzeige: (s) => { const e = rechne(s), g = (e.phi * 180) / Math.PI; return [['X_L | X_C', `${de(e.XL, 0)} Ω | ${de(e.XC, 0)} Ω`], ['Scheinwiderstand Z', `${de(e.Z, 0)} Ω`], ['Phasenwinkel φ', `${de(g, 0)}°`], [Math.abs(g) < 3 ? 'Resonanz' : g > 0 ? 'Spannung eilt vor' : 'Strom eilt vor', Math.abs(g) < 3 ? 'in Phase' : `um ${de(Math.abs(g), 0)}°`]]; },
  zeichne(c, s) {
    const e = rechne(s), t = (s.t * 1.2) % (2 * Math.PI); // stark verlangsamt
    const UR = e.I0 * s.R, UL = e.I0 * e.XL, UC = e.I0 * e.XC;
    const mx = c.b / 2, my = 100, k = 84 / Math.max(U0, UL, UC);
    const P = (betrag, w) => [mx + betrag * k * Math.cos(t + w), my - betrag * k * Math.sin(t + w)];
    c.linie(mx - 100, my, mx + 100, my, c.F.fein, 1); c.linie(mx, my - 92, mx, my + 92, c.F.fein, 1);
    const pfeil = (p, farbe, d = 3) => c.pfeil(mx, my, p[0], p[1], farbe, { dicke: d });
    if (UL > 0.05) pfeil(P(UL, Math.PI / 2), c.F.tuerkis);
    pfeil(P(UC, -Math.PI / 2), c.F.braun);
    pfeil(P(UR, 0), c.F.gruen);
    pfeil(P(U0, e.phi), c.F.violett, 4);
    const [ix, iy] = P(U0 * 0.6, 0); c.pfeil(mx, my, ix, iy, c.F.orange, { dicke: 2 });
    [['U', c.F.violett], ['I', c.F.orange], ['U_R', c.F.gruen], ['U_L', c.F.tuerkis], ['U_C', c.F.braun]].forEach(([n, f], i) => { c.linie(8, 20 + i * 20, 24, 20 + i * 20, f, 4); c.text(n, 30, 20 + i * 20, { aus: 'left', farbe: f, fett: true }); });
    const x = 34, y = 222, b = c.b - 48, h = 116, imax = e.I0;
    const kurve = (w, a) => Array.from({ length: 181 }, (_, i) => [i * 2, a * Math.sin((i * 2 * Math.PI) / 180 + w)]);
    const d = c.diagramm({ x, y, b, h, xMax: 360, yMin: -12, yMax: 12, yName: 'u in V (violett), i (orange)', xName: 'ωt in Grad', kurven: [{ p: kurve(e.phi, U0), farbe: c.F.violett }, { p: kurve(0, imax > 0 ? 7 : 0), farbe: c.F.orange }] });
    const g = (t * 180) / Math.PI;
    c.linie(d.x(g), y, d.x(g), y + h, c.F.text, 1, [4, 4]);
    c.kreis(d.x(g), d.y(U0 * Math.sin(t + e.phi)), 5, c.F.violett); c.kreis(d.x(g), d.y(7 * Math.sin(t)), 5, c.F.orange);
  },
});
