// Hydraulik: zwei Kolben, gleicher Druck in der Flüssigkeit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Zwei verbundene Zylinder mit einem kleinen und einem großen Kolben.', hoehe: (b) => Math.min(360, Math.max(300, b * 0.6)),
  regler: [
    { id: 'F', name: 'Kraft am kleinen Kolben', min: 20, max: 200, schritt: 10, wert: 100, einheit: 'N' },
    { id: 'A1', name: 'Fläche kleiner Kolben', min: 2, max: 10, schritt: 1, wert: 5, einheit: 'cm²' },
    { id: 'A2', name: 'Fläche großer Kolben', min: 20, max: 200, schritt: 10, wert: 100, einheit: 'cm²' },
    { id: 's', name: 'Weg des kleinen Kolbens', min: 0, max: 20, schritt: 1, wert: 10, einheit: 'cm' },
  ],
  anzeige: (s) => { const p = s.F / s.A1; return [['Druck', `${de(p / 10, 2)} bar`], ['Kraft am großen Kolben', `${de(p * s.A2, 0)} N`], ['Weg großer Kolben', `${de((s.s * s.A1) / s.A2, 2)} cm`]]; },
  zeichne(c, s) {
    const b = Math.min(c.b, 640), x0 = (c.b - b) / 2, k = c.h / 85, grund = c.h - 34, stand = c.h * 0.5;
    const w1 = b * 0.05 + b * 0.025 * Math.sqrt(s.A1), w2 = b * 0.05 + b * 0.025 * Math.sqrt(s.A2);
    const m1 = x0 + b * 0.22, m2 = x0 + b * 0.68;
    const y1 = stand + s.s * k, y2 = stand - ((s.s * s.A1) / s.A2) * k;
    // Flüssigkeit
    c.kasten(m1 - w1 / 2, y1, w1, grund - y1, c.F.wasser); c.kasten(m2 - w2 / 2, y2, w2, grund - y2, c.F.wasser);
    c.kasten(m1 - w1 / 2, grund - 30, m2 + w2 / 2 - m1 + w1 / 2, 30, c.F.wasser);
    // Wände
    const top = c.h * 0.28;
    c.zug([[m1 - w1 / 2, top], [m1 - w1 / 2, grund], [m2 + w2 / 2, grund], [m2 + w2 / 2, top]], c.F.text, 2.5);
    c.zug([[m1 + w1 / 2, top], [m1 + w1 / 2, grund - 30], [m2 - w2 / 2, grund - 30], [m2 - w2 / 2, top]], c.F.text, 2.5);
    // Kolben mit Stangen
    for (const [m, w, y] of [[m1, w1, y1], [m2, w2, y2]]) { c.kasten(m - 4, y - 28, 8, 20, c.F.metall); c.kasten(m - w / 2 + 1, y - 10, w - 2, 10, c.F.metall, { rand: c.F.text }); }
    const F2 = (s.F / s.A1) * s.A2;
    c.pfeil(m1, y1 - 28 - 22 - s.F * 0.16, m1, y1 - 29, c.F.rot, { dicke: 4 });
    c.text(`${de(s.F)} N`, m1 + w1 / 2 + 6, y1 - 46, { farbe: c.F.rot, fett: true, aus: 'left', grund: true });
    c.pfeil(m2, y2 - 29, m2, y2 - 29 - 22 - Math.sqrt(F2) * 0.5, c.F.rot, { dicke: 4 });
    c.text(`${de(F2, 0)} N`, m2 + (w2 / 2 > 70 ? 8 : w2 / 2 + 6), y2 - 46, { farbe: c.F.rot, fett: true, aus: 'left', grund: true });
    c.linie(m1 - w1 / 2 - 14, stand, m1 - w1 / 2 - 2, stand, c.F.grau, 2); c.linie(m2 + w2 / 2 + 2, stand, m2 + w2 / 2 + 14, stand, c.F.grau, 2);
    c.text(`${de(s.A1)} cm²`, m1, c.h - 16, { fett: true }); c.text(`${de(s.A2)} cm²`, m2, c.h - 16, { fett: true });
  },
});
