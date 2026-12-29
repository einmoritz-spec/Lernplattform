// Ebene Welle trifft auf eine Wand mit Spalt: dahinter Summe vieler Elementarwellen (huygenssches Prinzip)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
export default (el) => sim(el, {
  alt: 'Eine gerade Welle läuft von links auf eine Wand mit Spalt. Hinter dem Spalt breitet sie sich aus.', hoehe: (b) => Math.min(340, Math.max(240, b * 0.62)), lauf: 'gleich',
  regler: [{ id: 'd', name: 'Breite des Spalts', min: 0.5, max: 8, schritt: 0.5, wert: 1.5, einheit: 'cm' }, { id: 'l', name: 'Wellenlänge', min: 1, max: 3, schritt: 0.5, wert: 2, einheit: 'cm' }],
  schalter: [{ id: 'punkte', name: 'Erreger der Elementarwellen zeigen', wert: false }],
  anzeige: (s) => [['Spaltbreite : Wellenlänge', de(s.d / s.l, 2)]],
  zeichne(c, s) {
    const k = c.h / 14, xw = c.b * 0.28, m = c.h / 2, g = 4, lam = s.l * k, kz = (2 * Math.PI) / lam, w = 4 * s.t;
    const n = Math.max(1, Math.ceil((s.d / s.l) * 6)), q = [];
    for (let i = 0; i < n; i++) q.push(m + ((i + 0.5) / n - 0.5) * s.d * k);
    c.ctx.save();
    for (let x = 0; x < c.b; x += g) for (let y = 0; y < c.h; y += g) {
      let v;
      if (x < xw) v = Math.cos(kz * (x - xw) - w);
      else {
        let sum = 0;
        for (const yq of q) { const r = Math.max(g, Math.hypot(x + g / 2 - xw, y + g / 2 - yq)); sum += (Math.cos(kz * r - w - Math.PI / 4) * ((x + g / 2 - xw) / r + 1)) / 2 / Math.sqrt(r * lam); }
        v = Math.max(-1, Math.min(1, sum * (s.d * k / n)));
      }
      if (v > 0.02) { c.ctx.globalAlpha = Math.min(1, v) * 0.85; c.ctx.fillStyle = c.F.blau; c.ctx.fillRect(x, y, g, g); }
    }
    c.ctx.restore();
    const o = m - (s.d * k) / 2, u = m + (s.d * k) / 2;
    c.kasten(xw - 4, 0, 6, o, c.F.text); c.kasten(xw - 4, u, 6, c.h - u, c.F.text);
    if (s.punkte) for (const yq of q) c.kreis(xw, yq, 2.5, c.F.rot);
    c.pfeil(14, 18, 62, 18, c.F.text, { dicke: 2 });
    c.text('Wellenberge blau', c.b - 10, c.h - 14, { aus: 'right', grund: true, gr: 12 });
  },
});
