// Teilchenkette: quer oder längs, ein markiertes Teilchen und sein y(t)-Diagramm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { plot } from './induktion-plot.js';
const C = 2, L = 6, A = 0.3, XM = 2; // Geschwindigkeit in m/s, Länge in m, Amplitude in m (vergrößert gezeichnet)
const aus = (s, x, t) => (x <= C * t ? A * Math.sin(2 * Math.PI * s.f * (t - x / C)) : 0);
export default (el) => sim(el, {
  alt: 'Eine Reihe von Teilchen, durch die eine Welle läuft, darunter das y(t)-Diagramm eines Teilchens.', hoehe: 320, lauf: true,
  wahl: [{ id: 'art', name: 'Welle', werte: { quer: 'Quer', laengs: 'Längs' }, wert: 'quer' }],
  regler: [{ id: 'f', name: 'Frequenz', min: 0.4, max: 1.6, schritt: 0.2, wert: 0.8, einheit: 'Hz' }],
  start: (s) => { s.t = 0; }, geaendert: (s, id) => { if (id === 'f') s.t = 0; },
  anzeige: (s) => [['Geschwindigkeit', `${de(C)} m/s`], ['Wellenlänge', `${de(C / s.f, 2)} m`], ['Periodendauer', `${de(1 / s.f, 2)} s`]],
  zeichne(c, s) {
    const x0 = 20, k = (c.b - 40) / L, m = 66, t = s.t % 12, amp = s.art === 'quer' ? 34 : Math.min(14, A * k);
    c.text(s.art === 'quer' ? 'Schwingung quer zur Ausbreitung' : 'Schwingung längs zur Ausbreitung', c.b / 2, 14, { farbe: c.F.grau, gr: 12 });
    const n = 40;
    for (let i = 0; i <= n; i++) {
      const x = (i / n) * L, y = aus(s, x, t) / A, mark = Math.abs(x - XM) < 0.01;
      const px = x0 + x * k + (s.art === 'quer' ? 0 : y * amp), py = m - (s.art === 'quer' ? y * amp : 0);
      if (mark) c.linie(x0 + x * k, m - 42, x0 + x * k, m + 42, c.F.grau, 1, [4, 4]);
      if (s.art === 'quer') c.kreis(px, py, mark ? 6.5 : 3.5, mark ? c.F.rot : c.F.blau);
      else c.linie(px, m - (mark ? 30 : 24), px, m + (mark ? 30 : 24), mark ? c.F.rot : c.F.blau, mark ? 3.5 : 2);
    }
    // Wellenlänge
    const lam = (C / s.f) * k, yl = 120;
    c.pfeil(x0 + lam / 2, yl, x0, yl, c.F.text, { dicke: 1.5 }); c.pfeil(x0 + lam / 2, yl, x0 + lam, yl, c.F.text, { dicke: 1.5 });
    c.text('λ', x0 + lam / 2, yl - 11);
    c.pfeil(c.b - 90, yl, c.b - 30, yl, c.F.blau, { dicke: 2.5 }); c.text('c', c.b - 18, yl, { farbe: c.F.blau, fett: true });
    const p = []; for (let i = 0; i <= 300; i++) { const u = (i / 300) * 6; if (u <= t) p.push([u, aus(s, XM, u) / A]); }
    plot(c, { x: 40, y: 170, b: c.b - 56, h: 112, xMin: 0, xMax: 6, yMax: 1, yStep: 1, yName: 'y / y max des roten Teilchens', xName: 't in s', kurven: [{ p, farbe: c.F.rot }] });
  },
});
