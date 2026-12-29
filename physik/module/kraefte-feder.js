// Feder dehnen: Kraft einstellen, Verlängerung am Lineal und im Diagramm ablesen (hookesches Gesetz)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const D = { a: 0.25, b: 0.5 }; // Federkonstanten in N/cm
export default (el) => sim(el, {
  alt: 'Eine Schraubenfeder wird mit einer Kraft gedehnt. Daneben zeigt ein Diagramm Kraft und Verlängerung.', hoehe: (b) => Math.max(300, Math.min(360, b * 0.6)),
  wahl: [{ id: 'feder', name: 'Feder', werte: { a: 'A (weich)', b: 'B (hart)' }, wert: 'a' }],
  regler: [{ id: 'F', name: 'Zugkraft', min: 0, max: 6, schritt: 0.5, wert: 2, einheit: 'N' }],
  schalter: [{ id: 'beide', name: 'Beide Federn im Diagramm', wert: false }],
  anzeige: (s) => [['Kraft F', `${de(s.F)} N`], ['Verlängerung s', `${de(s.F / D[s.feder], 1)} cm`], ['F : s', s.F ? `${de(D[s.feder], 2)} N/cm` : 'F = 0']],
  zeichne(c, s) {
    const links = Math.max(118, Math.min(210, c.b * 0.36)), xf = links * 0.64, oben = 16, L0 = 76, k = (c.h - oben - L0 - 82) / 24, weg = s.F / D[s.feder];
    const null_ = oben + L0, ende = null_ + weg * k;
    // Aufhängung und Feder
    c.linie(xf - 30, oben, xf + 30, oben, c.F.text, 4);
    const n = 14, p = [[xf, oben], [xf, oben + 8]];
    for (let i = 0; i < n; i++) p.push([xf + (i % 2 ? 11 : -11), oben + 8 + ((i + 0.5) / n) * (ende - oben - 16)]);
    p.push([xf, ende - 8], [xf, ende]);
    c.zug(p, s.feder === 'a' ? c.F.grau : c.F.text, s.feder === 'a' ? 2 : 3.5);
    c.kreis(xf, ende, 5, c.F.text);
    if (s.F) c.pfeil(xf, ende, xf, ende + 10 + s.F * 5, c.F.rot, { name: 'F' });
    // Lineal: 0 am Ende der unbelasteten Feder
    const xl = xf - 30;
    c.linie(xl, null_, xl, null_ + 24 * k, c.F.grau, 1.5);
    for (let v = 0; v <= 24; v += 2) { const y = null_ + v * k; c.linie(xl - (v % 8 ? 4 : 8), y, xl, y, c.F.grau, 1.2); if (v % 8 === 0) c.text(String(v), xl - 11, y, { gr: 11, aus: 'right', farbe: c.F.grau }); }
    c.text('cm', xl - 6, null_ - 12, { gr: 11, aus: 'right', farbe: c.F.grau });
    c.linie(xl, null_, xf + 26, null_, c.F.grau, 1, [4, 4]);
    c.linie(xl, ende, xf - 14, ende, c.F.violett, 2);
    // Diagramm
    const x = links + 34, y = 30, b = c.b - x - 16, h = c.h - 80;
    const kurve = (id) => ({ p: [[0, 0], [Math.min(24, 6 / D[id]), Math.min(6, 24 * D[id])]], farbe: id === s.feder ? c.F.rot : c.F.metall, dicke: id === s.feder ? 2.5 : 2 });
    const d = c.diagramm({ x, y, b, h, xMax: 24, yMax: 6, xName: 'Verlängerung s in cm', yName: 'Kraft F in N', kurven: s.beide ? [kurve(s.feder === 'a' ? 'b' : 'a'), kurve(s.feder)] : [kurve(s.feder)], punkte: [{ x: weg, y: s.F }] });
    if (s.F) { c.linie(d.x(weg), d.y(s.F), d.x(weg), d.y(0), c.F.violett, 1.5, [4, 4]); c.linie(d.x(0), d.y(s.F), d.x(weg), d.y(s.F), c.F.rot, 1.5, [4, 4]); }
    if (s.beide) { c.text('B', d.x(12) - 12, d.y(6) + 4, { fett: true, grund: true }); c.text('A', d.x(24) - 10, d.y(6) + 16, { fett: true, grund: true }); }
  },
});
