// Ein Läufer und sein s(t)-Diagramm entstehen gleichzeitig, drei Abschnitte mit eigener Geschwindigkeit
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const D = 10;
const weg = (s, t) => [s.v1, s.v2, s.v3].reduce((a, v, i) => a + v * Math.max(0, Math.min(D, t - i * D)), 0);
const jetzt = (s) => [s.v1, s.v2, s.v3][Math.min(2, Math.floor(s.t / D))];
const regler = (i, wert) => ({ id: `v${i}`, name: `Tempo im ${i}. Abschnitt`, min: 0, max: 6, schritt: 1, wert, einheit: 'm/s' });
export default (el) => sim(el, {
  alt: 'Oben läuft ein Punkt, der Läufer, eine Bahn entlang. Unten wächst gleichzeitig das Weg-Zeit-Diagramm.', hoehe: () => 330, lauf: true, tempo: 3,
  regler: [regler(1, 4), regler(2, 0), regler(3, 2)],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; },
  schritt: (s) => { if (s.t >= 3 * D) { s.t = 3 * D; s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Zeit t', `${de(s.t, 0)} s`], ['Weg s', `${de(weg(s, s.t), 0)} m`], ['Tempo jetzt', `${jetzt(s)} m/s`]],
  zeichne(c, s) {
    const x0 = 36, L = c.b - 52, X = (m) => x0 + (m / 180) * L;
    c.linie(x0, 34, x0 + L, 34, c.F.linie, 4);
    for (let m = 0; m <= 180; m += 30) c.linie(X(m), 28, X(m), 40, c.F.grau, 1);
    const x = X(weg(s, s.t)), v = jetzt(s);
    const xp = Math.min(x, c.b - 6 - v * 7);
    if (v && s.t < 30) c.pfeil(xp, 14, xp + v * 7, 14, c.F.blau, { dicke: 3 });
    c.kreis(x, 34, 10, c.F.violett);
    c.text('Läufer', Math.max(30, Math.min(c.b - 30, x)), 58, { gr: 12 });
    const p = [0, D, 2 * D, 3 * D].filter((t) => t < s.t).concat(s.t).map((t) => [t, weg(s, t)]);
    const d = c.diagramm({ x: x0, y: 98, b: L, h: c.h - 134, xMax: 30, yMax: 180, xName: 't in s', yName: 's in m', kurven: [{ p, farbe: c.F.violett }], punkte: [{ x: s.t, y: weg(s, s.t), farbe: c.F.violett }] });
    for (const t of [10, 20]) c.linie(d.x(t), d.y(0), d.x(t), d.y(180), c.F.grau, 1, [3, 5]);
    ['1.', '2.', '3.'].forEach((n, i) => c.text(n, d.x(5 + i * D), d.y(172), { gr: 12, farbe: c.F.grau }));
  },
});
