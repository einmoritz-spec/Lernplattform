// Kennlinien aufnehmen: Spannung einstellen, jeder Messwert bleibt als Punkt im Diagramm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Lämpchen: Widerstand steigt mit der Temperatur des Glühdrahts (Modell für 6 V, 0,1 A)
const R = { a: () => 60, b: () => 120, lampe: (u) => 6 + 54 * Math.sqrt(u / 6) };
const I = (t, u) => (u / R[t](u)) * 1000;
const merke = (s) => (s.p[s.teil] ||= new Set()).add(s.u);
export default (el) => sim(el, {
  alt: 'Diagramm der Stromstärke über der Spannung mit den bisher gemessenen Punkten.', hoehe: 320, werte: { p: {} },
  wahl: [{ id: 'teil', name: 'Bauteil', werte: { a: 'Widerstand A', b: 'Widerstand B', lampe: 'Lämpchen' }, wert: 'a' }],
  regler: [{ id: 'u', name: 'Spannung', min: 0, max: 6, schritt: 0.5, wert: 3, einheit: 'V' }],
  schalter: [{ id: 'kurve', name: 'Kennlinie zeigen', wert: false }],
  start: (s) => { s.p = {}; merke(s); },
  geaendert: (s) => merke(s),
  anzeige: (s) => [['U', `${de(s.u)} V`], ['I', `${de(I(s.teil, s.u), 0)} mA`], ['R = U : I', s.u ? `${de(R[s.teil](s.u), 0)} Ω` : 'nicht berechenbar']],
  zeichne(c, s) {
    const F = { a: c.F.blau, b: c.F.gruen, lampe: c.F.rot }, kurven = [], punkte = [];
    if (s.kurve) kurven.push({ p: Array.from({ length: 121 }, (_, i) => [i / 20, I(s.teil, i / 20)]), farbe: F[s.teil] });
    for (const [t, m] of Object.entries(s.p)) for (const u of m) punkte.push({ x: u, y: I(t, u), farbe: F[t], r: 4.5 });
    punkte.push({ x: s.u, y: I(s.teil, s.u), farbe: F[s.teil], r: 7 });
    c.diagramm({ x: 46, y: 56, b: c.b - 66, h: c.h - 96, xMax: 6, yMax: 110, xName: 'U in V', yName: 'I in mA', kurven, punkte });
    [['a', 'A'], ['b', 'B'], ['lampe', 'Lämpchen']].forEach(([t, n], i) => { const x = 50 + i * 52; c.kreis(x, 16, 5, F[t]); c.text(n, x + 10, 16, { aus: 'left', gr: 12 }); });
  },
});
