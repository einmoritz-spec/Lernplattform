// Waagerechter Wurf neben dem freien Fall: Stroboskopbild mit Geschwindigkeitsanteilen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, dauer = (s) => Math.sqrt((2 * s.h) / G);
// Formelzeichen mit tiefgestelltem Index
const fz = (c, z, i, x, y, farbe) => { c.text(z, x, y, { farbe, fett: true, aus: 'right' }); c.text(i, x, y + 4, { farbe, fett: true, gr: 10, aus: 'left' }); };
export default (el) => sim(el, {
  alt: 'Eine Kugel wird waagerecht geworfen, eine zweite fällt gleichzeitig aus derselben Höhe senkrecht.', hoehe: (b) => Math.min(340, Math.max(250, b * 0.72)), lauf: true, tempo: 0.5,
  regler: [{ id: 'v', name: 'Abwurfgeschwindigkeit', min: 2, max: 10, schritt: 1, wert: 7, einheit: 'm/s' }, { id: 'h', name: 'Abwurfhöhe', min: 2, max: 10, schritt: 1, wert: 8, einheit: 'm' }],
  schalter: [{ id: 'pf', name: 'Geschwindigkeitsanteile zeigen', wert: true }],
  geaendert: (s, id) => { if (id !== 'pf') { s.halt(); s.t = 0; s.fertig = false; } },
  schritt: (s) => { if (s.t >= dauer(s)) { s.t = dauer(s); s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Zeit (halbes Tempo)', `${de(s.t, 2)} s`], ['Flugzeit', `${de(dauer(s), 2)} s`], ['Wurfweite', `${de(s.v * dauer(s), 1)} m`]],
  zeichne(c, s) {
    const F = c.F, T = dauer(s), x0 = 54, y0 = 26, boden = c.h - 30;
    const k = Math.min((boden - y0) / 10, (c.b - x0 - 40) / (10 * Math.sqrt(20 / G)));
    const X = (m) => x0 + m * k, Y = (m) => boden - m * k;
    c.linie(0, boden, c.b, boden, F.text, 2.5);
    c.kasten(x0 - 46, Y(s.h) + 7, 46, boden - Y(s.h) - 7, F.metall);
    c.text(`${s.h} m`, x0 - 23, Y(s.h) - 16, { gr: 12 });
    const bahn = Array.from({ length: 41 }, (_, i) => (i / 40) * T).map((t) => [X(s.v * t), Y(s.h - (G / 2) * t * t)]);
    c.zug(bahn, F.grau, 1.5, { strich: [4, 4] });
    for (let t = 0; t <= s.t + 1e-9; t += 0.25) { const y = Y(s.h - (G / 2) * t * t); c.kreis(X(s.v * t), y, 3.5, F.grau); c.kreis(x0 + 14, y, 3.5, F.grau); c.linie(x0 + 14, y, X(s.v * t), y, F.fein, 1); }
    const y = s.h - (G / 2) * s.t * s.t, px = X(s.v * s.t), py = Y(y);
    c.kreis(x0 + 14, py, 7, F.metall, F.text, 1.5); c.kreis(px, py, 7, F.violett, F.text, 1.5);
    if (s.pf) {
      const m = 3.6, vy = G * s.t;
      c.pfeil(px, py, px + s.v * m, py, F.blau, { dicke: 3 });
      fz(c, 'v', 'x', px + s.v * m + 11, py - 11, F.blau);
      if (vy > 1) { const e = Math.min(c.h - 4, py + vy * m); c.pfeil(px, py, px, e, F.blau, { dicke: 3 }); fz(c, 'v', 'y', px - 12, Math.min(e - 4, boden - 12), F.blau); }
    }
    c.text(`waagerecht ${s.v} m/s`, c.b - 8, 14, { farbe: F.blau, aus: 'right' });
    c.text(`senkrecht ${de(G * s.t, 1)} m/s`, c.b - 8, 32, { farbe: F.blau, aus: 'right' });
    c.text(`${de(s.v * T, 1)} m`, X(s.v * T), boden + 15, { gr: 12, fett: true });
  },
});
