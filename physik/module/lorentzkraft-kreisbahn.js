// Fadenstrahlrohr: Teilchen mit U beschleunigt, homogenes B senkrecht zur Bildebene. F = q·v×B, r = m·v/(|q|·B)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const e = 1.602e-19, m = 9.109e-31;
const werte = (s) => {
  const q = s.art === 'e' ? -e : e, B = s.B / 1000, v = Math.sqrt((2 * e * s.U) / m), r = (m * v) / (e * B);
  // x rechts, y oben, z aus dem Bild; v startet nach rechts: v×B = x × (±z) = ∓y
  const hoch = -Math.sign(q) * (s.feld === 'raus' ? 1 : -1);
  return { q, B, v, r, hoch, F: e * v * B, T: (2 * Math.PI * m) / (e * B) };
};
export default (el) => sim(el, {
  alt: 'Ein Elektron oder Positron läuft in einem homogenen Magnetfeld auf einer Kreisbahn. Pfeile zeigen Geschwindigkeit und Lorentzkraft.',
  hoehe: (b) => Math.max(320, Math.min(380, b * 0.6)), lauf: 'gleich',
  wahl: [{ id: 'art', name: 'Teilchen', werte: { e: 'Elektron (−)', p: 'Positron (+)' }, wert: 'e' }, { id: 'feld', name: 'Magnetfeld zeigt', werte: { raus: 'aus dem Bild ⊙', rein: 'ins Bild ⊗' }, wert: 'raus' }],
  regler: [{ id: 'U', name: 'Beschleunigungsspannung U', min: 100, max: 300, schritt: 10, wert: 200, einheit: 'V' }, { id: 'B', name: 'Flussdichte B', min: 0.6, max: 2, schritt: 0.1, wert: 1, einheit: 'mT' }],
  anzeige: (s) => { const w = werte(s); return [['Geschwindigkeit v', `${de(w.v / 1e6, 2)} · 10⁶ m/s`], ['Radius r', `${de(w.r * 100, 1)} cm`], ['Kraft F', `${de(w.F * 1e15, 2)} · 10⁻¹⁵ N`], ['Umlaufzeit T', `${de(w.T * 1e9, 1)} ns`]]; },
  zeichne(c, s) {
    const w = werte(s);
    // 20 cm ist der größte mögliche Durchmesser
    const k = Math.min((c.h - 70) / 19.6, (c.b - 30) / 19.6), mx = c.b / 2, y0 = w.hoch > 0 ? c.h - 32 : 32, R = w.r * 100 * k, cy = y0 - w.hoch * R;
    for (let x = mx % 46 || 46; x < c.b - 8; x += 46) for (let y = 24; y < c.h - 8; y += 46) {
      c.ctx.globalAlpha = 0.4; c.kreis(x, y, 6, null, c.F.tuerkis, 1.3);
      if (s.feld === 'raus') c.kreis(x, y, 1.8, c.F.tuerkis); else { c.linie(x - 3.5, y - 3.5, x + 3.5, y + 3.5, c.F.tuerkis, 1.3); c.linie(x - 3.5, y + 3.5, x + 3.5, y - 3.5, c.F.tuerkis, 1.3); }
      c.ctx.globalAlpha = 1;
    }
    c.ctx.beginPath(); c.ctx.arc(mx, cy, R, 0, 7); c.ctx.strokeStyle = c.F.gruen; c.ctx.lineWidth = 2.5; c.ctx.stroke();
    // Elektronenkanone: Austritt bei (mx|y0), Flugrichtung nach rechts
    c.kasten(mx - 30, y0 - 8, 30, 16, c.F.metall, { r: 3 }); c.text('Quelle', mx - 36, y0, { aus: 'right', gr: 12, grund: true });
    c.kreis(mx, cy, 2.5, c.F.grau);
    if (R > 45) { c.linie(mx, cy, mx - R, cy, c.F.grau, 1, [4, 4]); c.text('r', mx - R / 2, cy - 10, { fett: true, grund: true }); }
    // Umlauf in Zeitlupe (gleiches B: immer gleiche Dauer, unabhängig von v)
    const a = ((s.t * s.B) / 3.5) * 2 * Math.PI, px = mx + R * Math.sin(a), py = cy + w.hoch * R * Math.cos(a);
    const vx = Math.cos(a), vy = -w.hoch * Math.sin(a), lv = 22 + Math.sqrt(s.U) * 1.4, ux = (mx - px) / R, uy = (cy - py) / R;
    c.pfeil(px, py, px + vx * lv, py + vy * lv, c.F.blau, { dicke: 3 }); c.pfeil(px, py, px + ux * 36, py + uy * 36, c.F.rot, { dicke: 3.5 });
    c.text('v', px + vx * (lv + 10), py + vy * (lv + 10), { fett: true, farbe: c.F.blau, grund: true }); c.text('F', px + ux * 45, py + uy * 45, { fett: true, farbe: c.F.rot, grund: true });
    c.kreis(px, py, 8, s.art === 'e' ? c.F.blau : c.F.rot); c.text(s.art === 'e' ? '−' : '+', px, py + 0.5, { fett: true, gr: 14, farbe: c.F.karte });
  },
});
