// Widerstandsgesetz R = ρ·l/A: Material, Länge und Querschnitt eines geraden Drahtes ändern
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const RHO = { kupfer: 0.017, alu: 0.028, eisen: 0.1, konst: 0.5 }; // Ω·mm²/m bei 20 °C
const R = (s, l = s.l) => (RHO[s.stoff] * l) / s.a;
export default (el) => sim(el, {
  alt: 'Ein Draht mit wählbarer Länge und Dicke, darunter sein Widerstand über der Länge.', hoehe: 320,
  wahl: [{ id: 'stoff', name: 'Material', werte: { kupfer: 'Kupfer', alu: 'Aluminium', eisen: 'Eisen', konst: 'Konstantan' }, wert: 'konst' }],
  regler: [{ id: 'l', name: 'Länge l', min: 0.5, max: 10, schritt: 0.5, wert: 5, einheit: 'm' }, { id: 'a', name: 'Querschnitt A', min: 0.1, max: 1, schritt: 0.1, wert: 0.2, einheit: 'mm²' }],
  anzeige: (s) => [['Spezifischer Widerstand', `${de(RHO[s.stoff])} Ω·mm²/m`], ['Widerstand R', `${de(R(s), 2)} Ω`]],
  zeichne(c, s) {
    const x = 46, b = c.b - 66, d = 30 * Math.sqrt(s.a), lx = (b * s.l) / 10, f = { kupfer: c.F.orange, alu: c.F.metall, eisen: c.F.grau, konst: c.F.braun }[s.stoff];
    c.kasten(x, 28 - d / 2, lx, d, f, { r: Math.min(d / 2, 4) });
    c.linie(x, 52, x + lx, 52, c.F.text, 1.5); for (const e of [x, x + lx]) c.linie(e, 47, e, 57, c.F.text, 1.5);
    c.text(`l = ${de(s.l)} m`, Math.max(x + lx / 2, x + 30), 65, { gr: 12 });
    const max = (RHO[s.stoff] * 10) / 0.1;
    c.diagramm({ x, y: 108, b, h: c.h - 146, xMax: 10, yMax: max, xName: 'l in m', yName: 'R in Ω', kurven: [{ p: [[0, 0], [10, R(s, 10)]], farbe: c.F.blau }], punkte: [{ x: s.l, y: R(s), r: 6 }] });
  },
});
