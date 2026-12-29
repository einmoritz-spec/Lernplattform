// Kreisbewegung und Sinuskurve nebeneinander
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const TM = 4;
export default (el) => sim(el, {
  alt: 'Ein Punkt läuft auf einem Kreis, seine Höhe wird als Sinuskurve über der Zeit aufgetragen.', hoehe: 230, lauf: 'gleich', tempo: 0.5,
  regler: [{ id: 'A', name: 'Amplitude', min: 1, max: 5, schritt: 0.5, wert: 4, einheit: 'cm' }, { id: 'T', name: 'Periodendauer', min: 1, max: 4, schritt: 0.5, wert: 2, einheit: 's' }, { id: 'p', name: 'Startphase φ₀', min: 0, max: 360, schritt: 15, wert: 0, text: (v) => `${v}°` }],
  anzeige: (s) => { const t = s.t % TM, ph = (360 * t) / s.T + s.p; return [['Zeit (halbes Tempo)', `${de(t, 1)} s`], ['Phase', `${de(ph % 360, 0)}°`], ['Elongation', `${de(s.A * Math.sin((ph * Math.PI) / 180), 1)} cm`]]; },
  zeichne(c, s) {
    const F = c.F, t = s.t % TM, R = Math.min(c.b * 0.14, 66), mx = R + 10, my = 110, k = R / 5, r = s.A * k;
    const phi = (q) => (2 * Math.PI * q) / s.T + (s.p * Math.PI) / 180, y = (q) => my - r * Math.sin(phi(q));
    const x0 = mx + R + 34, b = c.b - x0 - 10, X = (q) => x0 + (q / TM) * b;
    c.linie(mx - R - 4, my, mx + R + 4, my, F.fein, 1); c.linie(mx, my - R - 4, mx, my + R + 4, F.fein, 1);
    c.kreis(mx, my, r, null, F.linie, 2);
    const px = mx + r * Math.cos(phi(t)), py = y(t);
    c.linie(mx, my, px, py, F.violett, 2.5); c.kreis(px, py, 6, F.violett);
    for (let q = 0; q <= TM; q++) { c.linie(X(q), my - 5 * k, X(q), my + 5 * k, F.fein, 1); c.text(`${q}`, X(q), my + 5 * k + 14, { gr: 11, farbe: F.grau }); }
    for (const v of [-5, 5]) { c.linie(x0, my - v * k, x0 + b, my - v * k, F.fein, 1); c.text(de(v), x0 - 6, my - v * k, { gr: 11, farbe: F.grau, aus: 'right' }); }
    c.linie(x0, my, x0 + b, my, F.grau, 1.5); c.linie(x0, my - 5 * k - 6, x0, my + 5 * k, F.grau, 1.5);
    const p = Array.from({ length: 161 }, (_, i) => (i / 160) * TM);
    c.zug(p.map((q) => [X(q), y(q)]), F.violett, 1.5, { strich: [4, 4] });
    c.zug(p.filter((q) => q < t).concat(t).map((q) => [X(q), y(q)]), F.violett, 3);
    c.linie(px, py, X(t), py, F.grau, 1.5, [3, 4]); c.kreis(X(t), py, 6, F.violett);
    c.text('y in cm', x0 - 4, my - 5 * k - 18, { gr: 12, farbe: F.grau, aus: 'left' });
    c.text('t in s', c.b - 8, my + 5 * k + 30, { gr: 12, farbe: F.grau, aus: 'right' });
  },
});
