// Fermatsches Prinzip: den Übergangspunkt verschieben und die Laufzeit des Lichts vergleichen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { strahl } from './spiegel-reflexion.js';
const C = 0.29979; // m je ns
const W = 4, H = 1.5; // A liegt H über, B H unter der Grenze, waagerechter Abstand W in m
const zeit = (x, n) => (Math.hypot(x, H) + n * Math.hypot(W - x, H)) / C;
export function bester(n) { let a = 0, b = W; for (let i = 0; i < 60; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (zeit(p, n) < zeit(q, n)) b = q; else a = p; } return (a + b) / 2; }
export default (el) => sim(el, {
  alt: 'Licht läuft von A in Luft über einen verschiebbaren Punkt zu B in Wasser. Darunter die Laufzeit für jede Lage des Punktes.', hoehe: (b) => Math.max(320, Math.min(380, b * 0.65)),
  regler: [{ id: 'x', name: 'Lage des Übergangspunkts', min: 0, max: 4, schritt: 0.02, wert: 2, einheit: 'm' }, { id: 'n', name: 'Brechzahl unten', min: 1, max: 2.4, schritt: 0.01, wert: 1.33, text: (v) => de(v, 2) }],
  schalter: [{ id: 'z', name: 'Schnellsten Weg zeigen', wert: false }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') s.x = Math.round(Math.max(0, Math.min(W, ((x - 26) / (c.b - 52)) * W)) * 50) / 50; },
  anzeige: (s) => { const a = s.x / Math.hypot(s.x, H), b = (W - s.x) / Math.hypot(W - s.x, H); return [['Laufzeit', `${de(zeit(s.x, s.n), 2)} ns`], ['länger als nötig', `${de(Math.max(0, zeit(s.x, s.n) - zeit(bester(s.n), s.n)), 2)} ns`], ['sin α : sin β', b < 0.02 ? 'sehr groß' : de(a / b, 2)]]; },
  zeichne(c, s) {
    const k = (c.b - 52) / W, hb = c.h * 0.63, y = hb / 2, ky = Math.min(k, (hb / 2 - 16) / H);
    const X = (v) => 26 + v * k, A = [X(0), y - H * ky], B = [X(W), y + H * ky];
    c.kasten(0, y, c.b, hb - y, c.F.wasser);
    c.linie(0, y, c.b, y, c.F.text, 2); c.linie(X(s.x), 6, X(s.x), hb - 6, c.F.grau, 1.5, [5, 5]);
    if (s.z) { const m = X(bester(s.n)); c.zug([A, [m, y], B], c.F.gruen, 2.5, { strich: [7, 5] }); }
    strahl(c, A[0], A[1], X(s.x), y, c.F.orange, 3.5); strahl(c, X(s.x), y, B[0], B[1], c.F.orange, 3.5);
    c.kreis(A[0], A[1], 6, c.F.text); c.kreis(B[0], B[1], 6, c.F.text); c.kreis(X(s.x), y, 7, c.F.violett);
    c.text('A', A[0] - 16, A[1], { fett: true }); c.text('B', B[0] + 16, B[1], { fett: true });
    c.text('Luft', c.b - 8, 14, { aus: 'right', grund: true }); c.text(`unten: n = ${de(s.n, 2)}`, 8, hb - 14, { aus: 'left', grund: true });
    // Laufzeit über der Lage des Punktes
    const p = []; for (let i = 0; i <= 80; i++) p.push([(i / 80) * W, zeit((i / 80) * W, s.n)]);
    const min = zeit(bester(s.n), s.n), max = Math.max(...p.map((q) => q[1]));
    const Y = (t) => c.h - 12 - ((t - min) / (max - min)) * (c.h - hb - 36);
    c.zug(p.map(([a, t]) => [X(a), Y(t)]), c.F.blau, 2.5);
    c.kreis(X(s.x), Y(zeit(s.x, s.n)), 6, c.F.violett);
    c.text('Laufzeit', c.b / 2, hb + 13, { farbe: c.F.blau, fett: true, grund: true });
  },
});
