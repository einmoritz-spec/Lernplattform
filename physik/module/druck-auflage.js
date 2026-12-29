// Auflagedruck: ein Körper auf Sand, Gewichtskraft und Auflagefläche verändern
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Ein Körper drückt auf weichen Sand. Je größer der Druck ist, desto tiefer sinkt er ein.', hoehe: (b) => Math.min(290, Math.max(260, b * 0.5)),
  regler: [{ id: 'F', name: 'Kraft F', min: 100, max: 1000, schritt: 50, wert: 600, einheit: 'N' }, { id: 'A', name: 'Auflagefläche A', min: 50, max: 1000, schritt: 50, wert: 300, einheit: 'cm²' }],
  anzeige: (s) => { const p = s.F / s.A; return [['Druck in N/cm²', de(p, 2)], ['Druck in kPa', de(p * 10, 1)]]; },
  zeichne(c, s) {
    const p = s.F / s.A, boden = c.h * 0.6, tief = (c.h * 0.3 * p) / (p + 3);
    const w = 30 + (Math.min(c.b, 640) * 0.72 * s.A) / 1000, x = c.b / 2 - w / 2, hk = 46, oben = boden + tief - hk;
    const dellen = [[0, boden], [x - 16, boden], [x, boden + tief], [x + w, boden + tief], [x + w + 16, boden], [c.b, boden]];
    c.zug([...dellen, [c.b, c.h], [0, c.h]], '', 0, { zu: true, fuell: c.F.gelb });
    c.zug(dellen, c.F.braun, 2.5);
    c.kasten(x, oben, w, hk, c.F.metall, { r: 3, rand: c.F.text });
    const lang = 24 + (s.F / 1000) * (c.h * 0.28);
    c.pfeil(c.b / 2, oben - lang, c.b / 2, oben - 1, c.F.rot, { dicke: 4 });
    c.text(`F = ${de(s.F)} N`, c.b / 2 + 12, oben - lang / 2 - 4, { farbe: c.F.rot, fett: true, aus: 'left', grund: true });
    const u = c.h - 40;
    c.linie(x, u, x + w, u, c.F.text, 2); c.linie(x, u - 6, x, u + 6, c.F.text, 2); c.linie(x + w, u - 6, x + w, u + 6, c.F.text, 2);
    c.text(`A = ${de(s.A)} cm²`, c.b / 2, u + 18, { fett: true, grund: true });
    c.text('Sand', 8, boden + 18, { aus: 'left', grund: true });
  },
});
