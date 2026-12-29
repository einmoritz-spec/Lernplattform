// Teilchenkette: quer oder längs, ein markiertes Teilchen und sein y(t)-Diagramm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { plot } from './induktion-plot.js';
const C = 2, L = 6, A = 0.3, N = 39, IM = 13, XM = (IM / N) * L; // Teilchen IM ist rot und sitzt genau bei x = 2 m
// Geschwindigkeit in m/s, Länge in m, Amplitude in m (vergrößert gezeichnet)
const aus = (s, x, t) => (x <= C * t ? A * Math.sin(2 * Math.PI * s.f * (t - x / C)) : 0);
export default (el) => sim(el, {
  alt: 'Eine Reihe von Teilchen, durch die eine Welle läuft, darunter das y(t)-Diagramm eines Teilchens.', hoehe: 320, lauf: true,
  wahl: [{ id: 'art', name: 'Welle', werte: { quer: 'Quer', laengs: 'Längs' }, wert: 'quer' }],
  regler: [{ id: 'f', name: 'Frequenz', min: 0.4, max: 1.6, schritt: 0.2, wert: 0.8, einheit: 'Hz' }],
  start: (s) => { s.t = 0; }, geaendert: (s, id) => { if (id === 'f') s.t = 0; },
  anzeige: (s) => [['Geschwindigkeit', `${de(C)} m/s`], ['Wellenlänge', `${de(C / s.f, 2)} m`], ['Periodendauer', `${de(1 / s.f, 2)} s`]],
  zeichne(c, s) {
    const x0 = 20, k = (c.b - 40) / L, m = 66, t = s.t % 12, amp = s.art === 'quer' ? 34 : Math.min(14, A * k, (0.8 * (C / s.f) * k) / (2 * Math.PI)); // längs: Teilchen überholen sich nie
    c.text(s.art === 'quer' ? 'Schwingung quer zur Ausbreitung' : 'Schwingung längs zur Ausbreitung', c.b / 2, 14, { farbe: c.F.grau, gr: 12 });
    const ort = (i) => { const x = (i / N) * L, y = aus(s, x, t) / A; return [x0 + x * k + (s.art === 'quer' ? 0 : y * amp), m - (s.art === 'quer' ? y * amp : 0)]; };
    for (let i = 0; i <= N; i++) {
      if (i === IM) continue;
      const [px, py] = ort(i);
      if (s.art === 'quer') c.kreis(px, py, 3.2, c.F.blau);
      else c.linie(px, m - 22, px, m + 22, c.F.blau, 2);
    }
    // Das rote Teilchen zuletzt und größer, damit es nie verdeckt ist. Gestrichelt: seine Ruhelage
    const [mx, my] = ort(IM), rx = x0 + XM * k;
    c.linie(rx, m - 42, rx, m + 42, c.F.grau, 1, [4, 4]);
    if (s.art === 'quer') c.kreis(mx, my, 8, c.F.rot, c.F.karte, 2);
    else { c.linie(mx, m - 34, mx, m + 34, c.F.karte, 8); c.linie(mx, m - 34, mx, m + 34, c.F.rot, 4.5); c.kreis(mx, m - 36, 6, c.F.rot); }
    // Wellenlänge
    const lam = (C / s.f) * k, yl = 128;
    c.pfeil(x0 + lam / 2, yl, x0, yl, c.F.text, { dicke: 1.5 }); c.pfeil(x0 + lam / 2, yl, x0 + lam, yl, c.F.text, { dicke: 1.5 });
    c.text('λ', x0 + lam / 2, yl - 11);
    c.pfeil(c.b - 90, yl, c.b - 30, yl, c.F.blau, { dicke: 2.5 }); c.text('c', c.b - 18, yl, { farbe: c.F.blau, fett: true });
    const p = []; for (let i = 0; i <= 300; i++) { const u = (i / 300) * 6; if (u <= t) p.push([u, aus(s, XM, u) / A]); }
    plot(c, { x: 40, y: 174, b: c.b - 56, h: 108, xMin: 0, xMax: 6, yMax: 1, yStep: 1, yName: 'rotes Teilchen: Auslenkung : Amplitude', xName: 't in s', kurven: [{ p, farbe: c.F.rot }] });
  },
});
