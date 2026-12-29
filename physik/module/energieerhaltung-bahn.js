// Achterbahn mit Hügel: Lage-, Bewegungs- und innere Energie als Balken
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, W = 36; // Breite der Bahn in m
// Höhe der Bahn in m: Start links, Tal, Hügel (7 m), Tal, rechte Wand
const P = [[0, 16], [8, 0], [18, 7], [27, 0], [36, 16]];
const teil = (x) => { let i = 0; while (i < 3 && x > P[i + 1][0]) i++; const [a, ya] = P[i], [b, yb] = P[i + 1]; return { a, b, ya, yb, u: (x - a) / (b - a) }; };
const y = (x) => { const t = teil(x); return t.ya + ((t.yb - t.ya) * (1 - Math.cos(Math.PI * t.u))) / 2; };
const steig = (x) => { const t = teil(x); return (((t.yb - t.ya) * Math.PI) / (2 * (t.b - t.a))) * Math.sin(Math.PI * t.u); };
const startX = (h) => (8 * Math.acos((2 * h) / 16 - 1)) / Math.PI; // Stelle mit Höhe h auf dem ersten Hang
const energie = (s) => { const E0 = s.m * G * s.h, pot = s.m * G * y(s.x), kin = Math.max(0, 0.5 * s.m * s.v * s.v); return { E0, pot, kin, innen: Math.max(0, E0 - pot - kin) }; };
export default (el) => sim(el, {
  alt: 'Ein Wagen fährt auf einer Achterbahn. Balken zeigen Lageenergie, Bewegungsenergie und innere Energie.', hoehe: 335, lauf: true,
  regler: [{ id: 'h', name: 'Starthöhe', min: 4, max: 14, schritt: 1, wert: 10, einheit: 'm' }, { id: 'R', name: 'Reibungszahl', min: 0, max: 0.1, schritt: 0.01, wert: 0 }, { id: 'm', name: 'Masse des Wagens', min: 100, max: 500, schritt: 100, wert: 200, einheit: 'kg' }],
  geaendert: (s) => { s.halt(); s.t = 0; s.fertig = false; s.x = startX(s.h); s.v = 0; s.q = 0; },
  start: (s) => { s.x = startX(s.h); s.v = 0; s.q = 0; },
  schritt: (s, dt) => {
    for (let i = 0, n = 20; i < n; i++) {
      const d = dt / n, m = steig(s.x), cos = 1 / Math.hypot(1, m), sin = m * cos;
      s.v += (-G * sin - s.R * G * cos * Math.sign(s.v)) * d;
      const dx = s.v * cos * d; s.x = Math.max(0, Math.min(W, s.x + dx));
      s.q += s.R * G * Math.abs(dx); // Reibungsarbeit je Kilogramm
      // Betrag der Geschwindigkeit aus der Energiebilanz, damit sich keine Rechenfehler aufsummieren
      const rest = G * (s.h - y(s.x)) - s.q;
      if (rest > 0 && Math.abs(s.v) > 0.3) s.v = Math.sign(s.v) * Math.sqrt(2 * rest);
    }
    if (s.R && Math.abs(s.v) < 0.15 && Math.abs(steig(s.x)) <= s.R) { s.v = 0; s.fertig = true; return 'halt'; }
  },
  anzeige: (s) => { const e = energie(s); return [['Höhe', `${de(y(s.x), 1)} m`], ['Tempo', `${de(Math.abs(s.v), 1)} m/s`], ['Gesamtenergie', `${de(e.E0 / 1000, 1)} kJ`]]; },
  zeichne(c, s) {
    const x0 = 10, L = c.b - 20, u = 188, m = 10, X = (v) => x0 + (v / W) * L, Y = (h) => u - h * m;
    c.zug(Array.from({ length: 121 }, (_, i) => [X((i / 120) * W), Y(y((i / 120) * W))]), c.F.metall, 4);
    c.linie(x0, Y(s.h), x0 + L, Y(s.h), c.F.grau, 1.5, [5, 5]); c.text('Starthöhe', c.b / 2, Y(s.h) - 10, { gr: 12, farbe: c.F.grau, grund: true });
    const mm = steig(s.x), a = Math.atan((mm * m * W) / L);
    c.ctx.save(); c.ctx.translate(X(s.x), Y(y(s.x))); c.ctx.rotate(-a); c.kasten(-11, -15, 22, 11, c.F.violett, { r: 3 }); c.kreis(-6, -4, 4, c.F.text); c.kreis(6, -4, 4, c.F.text); c.ctx.restore();
    const e = energie(s), bx = 118, bl = c.b - bx - 62;
    [['Lage', e.pot, c.F.tuerkis], ['Bewegung', e.kin, c.F.blau], ['innere', e.innen, c.F.braun]].forEach(([n, w, f], i) => {
      const yy = 228 + i * 40;
      c.text(n, bx - 8, yy, { aus: 'right' }); c.kasten(bx, yy - 11, bl, 22, c.F.grund, { r: 4 });
      if (w > 1) c.kasten(bx, yy - 11, Math.min(1, w / e.E0) * bl, 22, f, { r: 4 });
      c.text(`${de(w / 1000, 1)} kJ`, c.b - 6, yy, { aus: 'right', gr: 12 });
    });
  },
});
