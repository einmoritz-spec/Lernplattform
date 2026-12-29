// Geneigte Ebene ohne Reibung: längerer Weg, kleinere Kraft, gleiche Arbeit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Ein Wagen wird eine Rampe hinaufgezogen. Die Rampe überwindet einen Meter Höhe.', hoehe: (b) => Math.max(300, Math.min(360, b * 0.6)),
  regler: [{ id: 'l', name: 'Länge der Rampe', min: 1.5, max: 5, schritt: 0.5, wert: 3, einheit: 'm' }, { id: 'G', name: 'Gewichtskraft der Last', min: 200, max: 1000, schritt: 100, wert: 600, einheit: 'N' }],
  anzeige: (s) => [['Zugkraft', `${de(s.G / s.l, 0)} N`], ['Weg', `${de(s.l)} m`], ['Kraft · Weg', `${s.G} Nm`], ['Last · Höhe', `${s.G} Nm`]],
  zeichne(c, s) {
    // Maßstab bleibt beim Verlängern gleich: Die längste Rampe füllt die Breite
    const e = Math.min((c.b - 80) / Math.sqrt(24), 150), h = 1, a = Math.asin(h / s.l), basis = Math.sqrt(s.l * s.l - 1) * e, x0 = Math.max(8, (c.b - basis) / 2 - 28), x1 = x0 + basis, yu = c.h - 92, yo = yu - h * e;
    c.linie(8, yu, c.b - 8, yu, c.F.grau, 2);
    c.zug([[x0, yu], [x1, yu], [x1, yo]], c.F.text, 2, { zu: true, fuell: c.F.grund });
    c.linie(x1, yo, Math.min(c.b - 8, x1 + 50), yo, c.F.text, 2);
    const g = Math.max(1, Math.min(1.6, e / 70)), ux = Math.cos(a), uy = -Math.sin(a), mx = (x0 + x1) / 2 - Math.sin(a) * 15 * g, my = (yu + yo) / 2 - Math.cos(a) * 15 * g;
    c.ctx.save(); c.ctx.translate(mx, my); c.ctx.rotate(-a); c.ctx.scale(g, g); c.kasten(-18, -12, 36, 22, c.F.violett, { r: 4 }); c.kreis(-10, 11, 4, c.F.text); c.kreis(10, 11, 4, c.F.text); c.ctx.restore();
    const lf = 14 + (s.G / s.l) * 0.1, lg = 14 + s.G * 0.08, r = 18 * g;
    c.pfeil(mx + ux * r, my + uy * r, mx + ux * (r + lf), my + uy * (r + lf), c.F.rot);
    c.pfeil(mx, my, mx, my + lg, c.F.rot);
    c.text('Zug', mx + ux * (r + lf) - 4, my + uy * (r + lf) - 16, { farbe: c.F.rot, fett: true, grund: true });
    c.text(`Last ${s.G} N`, mx + 8, my + lg - 6, { farbe: c.F.rot, fett: true, grund: true, aus: 'left' });
    c.text('Höhe 1 m', x1 + 7, (yu + yo) / 2, { aus: 'left' });
    c.text(`Rampe ${de(s.l)} m lang, ohne Reibung`, c.b / 2, c.h - 14, { gr: 12, farbe: c.F.grau });
  },
});
