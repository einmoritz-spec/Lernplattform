// Ausgleichsgerade von Hand anpassen: Messreihe an einer Feder, mit zuschaltbarem Nullpunktfehler
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const X = [2, 4, 6, 8, 10, 12], Y = [0.54, 0.95, 1.56, 1.95, 2.56, 2.96];
const punkte = (s) => X.map((x, i) => [x, Y[i] + (s.fehler ? 0.4 : 0)]);
function beste(p) {
  const n = p.length, mx = p.reduce((a, q) => a + q[0], 0) / n, my = p.reduce((a, q) => a + q[1], 0) / n;
  const m = p.reduce((a, q) => a + (q[0] - mx) * (q[1] - my), 0) / p.reduce((a, q) => a + (q[0] - mx) ** 2, 0);
  return { m, b: my - m * mx };
}
const mass = (s) => punkte(s).reduce((a, [x, y]) => a + (y - (s.m * x + s.b)) ** 2, 0);
export default (el) => sim(el, {
  alt: 'Diagramm Kraft über Verlängerung mit sechs Messpunkten und einer verstellbaren Geraden.', hoehe: (b) => Math.max(280, Math.min(370, b * 0.6)),
  regler: [{ id: 'm', name: 'Steigung der Geraden', min: 0.15, max: 0.35, schritt: 0.005, wert: 0.18, einheit: 'N/cm' }, { id: 'b', name: 'Wert bei s = 0', min: -0.4, max: 0.8, schritt: 0.02, wert: 0.3, einheit: 'N' }],
  schalter: [{ id: 'fehler', name: 'Kraftmesser zeigt ohne Last schon 0,4 N', wert: false }, { id: 'best', name: 'Beste Gerade zeigen', wert: false }],
  anzeige: (s) => { const g = beste(punkte(s)); return [['Abweichungsmaß', `${de(mass(s), 3)} N²`], ...(s.best ? [['Beste Steigung', `${de(g.m, 3)} N/cm`], ['Bester Wert bei 0', `${de(g.b, 2)} N`]] : [])]; },
  zeichne(c, s) {
    const d = c.diagramm({ x: 36, y: 28, b: c.b - 50, h: c.h - 64, xMax: 13, yMax: 4, xName: 'Verlängerung s in cm', yName: 'Kraft F in N', kurven: [{ p: [[0, s.b], [13, s.b + 13 * s.m]], farbe: c.F.blau }] });
    if (s.best) { const g = beste(punkte(s)); c.linie(d.x(0), d.y(g.b), d.x(13), d.y(g.b + 13 * g.m), c.F.gruen, 2, [7, 5]); }
    for (const [x, y] of punkte(s)) { c.linie(d.x(x), d.y(y), d.x(x), d.y(s.m * x + s.b), c.F.grau, 2); c.kreis(d.x(x), d.y(y), 5, c.F.rot); }
  },
});
