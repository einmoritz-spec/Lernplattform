// Waagerechter Wurf neben freiem Fall, Spuren alle 0,2 s
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81;
const dauer = (s) => Math.sqrt((2 * s.h) / G);
export default (el) => sim(el, {
  alt: 'Eine waagerecht geworfene Kugel und eine fallende Kugel sind immer auf gleicher Höhe.', hoehe: (b) => Math.min(350, 78 + 20 * Math.min(13.6, (b - 99) / 25)), lauf: true, tempo: 0.5,
  regler: [{ id: 'v', name: 'Abwurfgeschwindigkeit', min: 0, max: 12, schritt: 1, wert: 8, einheit: 'm/s' }, { id: 'h', name: 'Abwurfhöhe', min: 5, max: 20, schritt: 5, wert: 20, einheit: 'm' }],
  schalter: [{ id: 'pfeile', name: 'Geschwindigkeitspfeile', wert: true }],
  geaendert: (s, id) => { if (id !== 'pfeile') { s.halt(); s.t = 0; s.fertig = false; } },
  schritt: (s) => { if (s.t >= dauer(s)) { s.t = dauer(s); s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Zeit', `${de(s.t, 2)} s`], ['Fallhöhe', `${de((G / 2) * s.t * s.t, 1)} m`], ['Weite', `${de(s.v * s.t, 1)} m`], ['Fallzeit gesamt', `${de(dauer(s), 2)} s`]],
  zeichne(c, s) {
    const x0 = 44, o = 40, u = c.h - 38, m = Math.min((u - o) / 20, (c.b - x0 - 55) / 25), Y = (hoehe) => u - hoehe * m, X = (w) => x0 + w * m;
    c.linie(0, u, c.b, u, c.F.braun, 4);
    c.kasten(x0 - 22, Y(s.h) + 8, 20, u - Y(s.h) - 8, c.F.grund, { rand: c.F.linie });
    for (let w = 0; X(w) < c.b - 12; w += 5) { c.linie(X(w), u, X(w), u + 6, c.F.grau, 1); c.text(`${w}`, X(w), u + 16, { gr: 11, farbe: c.F.grau }); }
    c.text('m', c.b - 8, u + 16, { gr: 11, farbe: c.F.grau, aus: 'right' });
    if (s.v) c.zug(Array.from({ length: 41 }, (_, i) => { const t = (i / 40) * dauer(s); return [X(s.v * t), Y(s.h - (G / 2) * t * t)]; }), c.F.linie, 1.5, { strich: [3, 5] });
    const xf = x0 + 4;
    for (let t = 0; t <= s.t + 1e-9; t += 0.2) { const y = Y(s.h - (G / 2) * t * t); c.linie(xf, y, X(s.v * t), y, c.F.fein, 1.5); c.kreis(xf, y, 3.5, c.F.grau); c.kreis(X(s.v * t), y, 3.5, c.F.grau); }
    const y = Y(s.h - (G / 2) * s.t * s.t), x = X(s.v * s.t);
    c.kreis(xf, y, 7, c.F.gelb, c.F.text); c.kreis(x, y, 7, c.F.violett);
    if (s.pfeile) {
      const k = c.b > 500 ? 4 : 3, vy = G * s.t;
      if (s.v) c.pfeil(x, y, x + s.v * k, y, c.F.blau, { dicke: 2 });
      if (vy > 1) c.pfeil(x, y, x, y + vy * k, c.F.blau, { dicke: 2 });
      if (vy > 1 && s.v) c.pfeil(x, y, x + s.v * k, y + vy * k, c.F.blau, { dicke: 4 });
    }
    c.text('gelb: fällt', 8, 12, { aus: 'left', gr: 12 }); c.text('violett: geworfen', c.b - 8, 12, { aus: 'right', gr: 12 });
    c.text('graue Punkte: alle 0,2 s', c.b - 8, 29, { aus: 'right', gr: 12, farbe: c.F.grau, grund: true });
  },
});
