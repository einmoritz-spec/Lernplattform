// Rutherfords Streuversuch: Bahnen von Alphateilchen im Coulombfeld eines Kerns (Kern ruht)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const Z = { gold: 79, alu: 13 };
// kleinster Abstand beim zentralen Stoß in fm: d = 2 Z e² / (4 π ε0 E), e²/(4 π ε0) = 1,440 MeV fm
export const abstand = (s) => (1.44 * 2 * Z[s.k]) / s.e;
export const winkel = (s, q) => (q === 0 ? 180 : (2 * Math.atan(abstand(s) / (2 * q)) * 180) / Math.PI);
export function bahn(d, q) {
  let x = -2000, y = q, vx = 1, vy = 0; const p = [];
  for (let i = 0; i < 5000; i++) {
    const r = Math.hypot(x, y), v = Math.hypot(vx, vy), h = Math.max(0.2, r / 80), dt = h / v, a = (d / 2 / r ** 3) * dt;
    // Einheiten so, dass die Anfangsgeschwindigkeit 1 ist; der Betrag folgt aus der Energieerhaltung
    vx += a * x; vy += a * y; const n = Math.hypot(vx, vy), soll = Math.sqrt(Math.max(0.0004, 1 - d / r));
    vx *= soll / n; vy *= soll / n; x += vx * dt; y += vy * dt; p.push([x, y]);
    if (x > 700 || Math.abs(y) > 700 || (x < -700 && vx < 0)) break;
  }
  return p;
}
export default (el) => sim(el, {
  alt: 'Alphateilchen fliegen von links an einem Atomkern vorbei und werden abgelenkt.', hoehe: (b) => Math.max(260, Math.min(360, b * 0.62)),
  wahl: [{ id: 'k', name: 'Kern', werte: { gold: 'Gold (79 Protonen)', alu: 'Aluminium (13)' }, wert: 'gold' }],
  regler: [{ id: 'q', name: 'Zielabstand von der Mitte', min: 0, max: 150, schritt: 1, wert: 40, einheit: 'fm' }, { id: 'e', name: 'Energie der Alphateilchen', min: 3, max: 8, schritt: 0.5, wert: 5, einheit: 'MeV' }],
  anzeige: (s) => [['Ablenkwinkel', `${de(winkel(s, s.q), 0)}°`], ['Kleinster Abstand beim Frontalstoß', `${de(abstand(s), 1)} fm`]],
  zeichne(c, s) {
    const k = c.h / 320, x0 = c.b * 0.55, y0 = c.h / 2, d = abstand(s);
    const male = (q, farbe, dicke) => c.zug(bahn(d, q).filter(([x]) => x * k + x0 > -20).map(([x, y]) => [x0 + x * k, y0 - y * k]), farbe, dicke);
    c.ctx.globalAlpha = 0.45; for (const q of [-140, -100, -60, -25, 25, 60, 100, 140]) male(q, c.F.grau, 1.5); c.ctx.globalAlpha = 1;
    male(s.q === 0 ? 0.001 : s.q, c.F.orange, 3.5);
    c.linie(4, y0, x0, y0, c.F.linie, 1, [4, 4]);
    if (s.q > 8) { c.linie(14, y0, 14, y0 - s.q * k, c.F.blau, 2.5); c.text('Zielabstand', 20, y0 - (s.q * k) / 2, { aus: 'left', farbe: c.F.blau, gr: 12, grund: true }); }
    c.kreis(x0, y0, Math.max(4, (s.k === 'gold' ? 7 : 3.6) * k), c.F.rot);
    c.text('Kern', x0, y0 + 20, { fett: true, farbe: c.F.rot, grund: true });
    const L = Math.min(100 * k, c.b - 20); c.linie(c.b - 8 - L, c.h - 10, c.b - 8, c.h - 10, c.F.text, 3); c.text('100 fm', c.b - 8 - L / 2, c.h - 24, { gr: 12, grund: true });
  },
});
