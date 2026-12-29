// Pflanzenzelle in verschieden konzentrierter Lösung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const INNEN = 1, ziel = (a) => Math.max(0.42, Math.min(1.06, a <= INNEN ? 1 + 0.06 * (INNEN - a) : INNEN / a * 0.98 + 0.02));
export default (el) => sim(el, {
  alt: 'Pflanzenzelle mit Zellwand, Membran und Vakuole in einer Salzlösung', hoehe: (b) => Math.min(330, 190 + b * 0.25), lauf: 'gleich',
  regler: [{ id: 'aussen', name: 'Salz außen', min: 0, max: 4, schritt: 0.5, wert: 0, einheit: '%' }], schalter: [{ id: 'pfeile', name: 'Wasserstrom zeigen', wert: true }],
  start: (s) => { s.v = 1; s.k = Array.from({ length: 70 }, () => [Math.random(), Math.random(), Math.random() * 6.3]); },
  schritt(s, dt) { s.v += (ziel(s.aussen) - s.v) * dt * 0.7; for (const k of s.k) { k[2] += (Math.random() - 0.5) * 12 * dt; k[0] = (k[0] + Math.cos(k[2]) * dt * 0.05 + 1) % 1; k[1] = (k[1] + Math.sin(k[2]) * dt * 0.05 + 1) % 1; } },
  zeichne(c, s) {
    const F = c.F, B = Math.min(c.b - 70, 400), H = c.h - 90, x = (c.b - B) / 2, y = 40, v = s.v || 1, q = Math.sqrt(Math.min(1, v)), dick = Math.max(0, v - 1) * 90, pb = B * q + 2 * dick, ph = H * q + 2 * dick;
    c.kasten(0, 0, c.b, c.h, F.himmel, { r: 10 });
    c.kasten(x - 5 - dick, y - 5 - dick, B + 10 + 2 * dick, H + 10 + 2 * dick, F.himmel, { r: 16, rand: F.gruen, dicke: 8 });
    const px = x + (B - pb) / 2, py = y + (H - ph) / 2; c.kasten(px, py, pb, ph, F.karte, { r: 14 + (1 - q) * 60, rand: F.orange, dicke: 3 });
    c.kasten(px + pb * 0.14, py + ph * 0.14, pb * 0.72, ph * 0.72, F.violett + '66', { r: 14 + (1 - q) * 40, rand: F.violett, dicke: 2 });
    const n = Math.round(s.aussen * 14); (s.k || []).slice(0, n).forEach(([a, b]) => { const X = a * c.b, Y = b * c.h; if (X > px - 6 && X < px + pb + 6 && Y > py - 6 && Y < py + ph + 6) return; c.kreis(X, Y, 3.4, F.rot); });
    for (let i = 0; i < 14; i++) { const k = s.k?.[i + 56]; if (k) c.kreis(px + pb * (0.2 + 0.6 * k[0]), py + ph * (0.2 + 0.6 * k[1]), 3.4, F.rot); }
    const d = ziel(s.aussen) - v; if (s.pfeile && Math.abs(d) > 0.012) for (const [ax, ay] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) { const mx = c.b / 2, my = y + H / 2, r1 = ax ? pb / 2 - 14 : ph / 2 - 10, r2 = r1 + 34, [a, b] = d > 0 ? [r2, r1] : [r1, r2]; c.pfeil(mx + ax * a, my + ay * a, mx + ax * b, my + ay * b, F.blau, { dicke: 4 }); }
    c.text('Vakuole', c.b / 2, y + H / 2, { fett: true, grund: true }); c.text('Zellwand', x + B / 2, c.h - 13, { gr: 12.5, farbe: F.gruen, fett: true, grund: true });
  },
  anzeige: (s) => [['Zelle', (s.v || 1) > 1.005 ? 'prall (Turgor)' : (s.v || 1) > 0.93 ? 'entspannt' : 'Plasmolyse'], ['Volumen', `${Math.round((s.v || 1) * 100)} %`], ['Salz innen', 'rund 1 %']],
});
