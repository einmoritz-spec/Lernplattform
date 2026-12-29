// Heißer Tee kühlt ab: Gefäß und Deckel wählen (Abkühlgesetz mit typischen Richtwerten)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Zeitkonstante in Stunden: [ohne Deckel, mit Deckel]
const TAU = { tasse: [0.55, 0.9], styro: [0.8, 2], thermos: [1.2, 15] };
const temp = (g, d, h) => 20 + 70 * Math.exp(-h / TAU[g][d ? 1 : 0]);

export default (el) => sim(el, {
  alt: 'Diagramm: Temperatur von heißem Tee im Lauf der Zeit.', hoehe: (b) => Math.min(300, Math.max(240, b * 0.48)),
  wahl: [{ id: 'g', name: 'Gefäß', werte: { tasse: 'Porzellantasse', styro: 'Styroporbecher', thermos: 'Thermoskanne' }, wert: 'tasse' }],
  regler: [{ id: 'h', name: 'Wartezeit', min: 0, max: 6, schritt: 0.25, wert: 1, einheit: 'h' }],
  schalter: [{ id: 'd', name: 'Deckel zu', wert: false }],
  anzeige: (s) => [['Tee jetzt etwa', `${de(temp(s.g, s.d, s.h), 0)} °C`], ['Zimmer', '20 °C']],
  zeichne(c, s) {
    const kurve = (g, d) => Array.from({ length: 121 }, (_, i) => [i / 20, temp(g, d, i / 20)]);
    const d = c.diagramm({ x: 34, y: 24, b: c.b - 50, h: c.h - 58, xMax: 6, yMax: 100, xName: 'Zeit in h', yName: 'Temperatur in °C',
      kurven: [{ p: [[0, 20], [6, 20]], farbe: c.F.grau, strich: [6, 5] }, { p: kurve('tasse', false), farbe: c.F.grau, dicke: 1.5 }, { p: kurve(s.g, s.d), farbe: c.F.rot, dicke: 3 }], punkte: [{ x: s.h, y: temp(s.g, s.d, s.h) }] });
    c.linie(d.x(3), 30, d.x(3) + 22, 30, c.F.rot, 3); c.text('deine Wahl', d.x(3) + 28, 30, { aus: 'left', gr: 12 });
    c.linie(d.x(3), 48, d.x(3) + 22, 48, c.F.grau, 1.5); c.text('offene Tasse', d.x(3) + 28, 48, { aus: 'left', gr: 12 });
    c.text('Zimmer', d.x(6), d.y(20) + 12, { aus: 'right', gr: 12, farbe: c.F.grau });
  },
});
