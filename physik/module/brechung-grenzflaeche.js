// Brechung und Totalreflexion an einer ebenen Grenzfläche, gerechnet mit dem Brechungsgesetz
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { strahl } from './spiegel-reflexion.js';
const N = { luft: 1, wasser: 1.33, glas: 1.5 }, NAME = { luft: 'Luft', wasser: 'Wasser', glas: 'Glas' };
const FALL = { lw: ['luft', 'wasser'], wl: ['wasser', 'luft'], lg: ['luft', 'glas'], gl: ['glas', 'luft'] };
export function rechne(s) {
  const [a, b] = FALL[s.fall], w = (s.a * Math.PI) / 180, q = (N[a] * Math.sin(w)) / N[b];
  if (q > 1) return { a, b, w, total: true, anteil: 1 };
  const t = Math.asin(q);
  // Anteil des reflektierten Lichts (unpolarisiert, fresnelsche Formeln)
  const rs = (N[a] * Math.cos(w) - N[b] * Math.cos(t)) / (N[a] * Math.cos(w) + N[b] * Math.cos(t));
  const rp = (N[b] * Math.cos(w) - N[a] * Math.cos(t)) / (N[b] * Math.cos(w) + N[a] * Math.cos(t));
  return { a, b, w, t, total: false, anteil: (rs * rs + rp * rp) / 2 };
}
export default (el) => sim(el, {
  alt: 'Ein Lichtstrahl trifft auf die Grenze zwischen zwei Stoffen. Ein Teil wird gebrochen, ein Teil zurückgeworfen.', hoehe: (b) => Math.max(270, Math.min(360, b * 0.62)),
  wahl: [{ id: 'fall', name: 'Licht läuft von', werte: { lw: 'Luft in Wasser', wl: 'Wasser in Luft', lg: 'Luft in Glas', gl: 'Glas in Luft' }, wert: 'lw' }],
  regler: [{ id: 'a', name: 'Einfallswinkel', min: 0, max: 80, schritt: 1, wert: 35, einheit: '°' }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') s.a = Math.max(0, Math.min(80, Math.round((Math.atan2(c.b / 2 - x, Math.max(1, Math.abs(c.h / 2 - y))) * 180) / Math.PI))); },
  anzeige: (s) => { const r = rechne(s); return [['Einfallswinkel', `${s.a}°`], ['Brechungswinkel', r.total ? 'kein Licht tritt aus' : `etwa ${Math.round((r.t * 180) / Math.PI)}°`], ['Beobachtung', r.total ? 'Totalreflexion' : s.a === 0 ? 'kein Knick' : (r.t < r.w ? 'zum Lot hin gebrochen' : 'vom Lot weg gebrochen')]]; },
  zeichne(c, s) {
    const r = rechne(s), m = c.b / 2, y0 = c.h / 2, L = Math.min(y0 - 16, (m - 8) / Math.sin((80 * Math.PI) / 180)) , lang = Math.min(c.h, m - 8);
    // Länge bis zum Rand
    const bis = (w) => Math.min((y0 - 8) / Math.max(0.01, Math.cos(w)), (m - 8) / Math.max(0.01, Math.sin(w)));
    // Licht kommt immer von oben
    c.kasten(0, 0, c.b, y0, r.a === 'luft' ? c.F.karte : r.a === 'wasser' ? c.F.wasser : c.F.himmel);
    c.kasten(0, y0, c.b, y0, r.b === 'luft' ? c.F.karte : r.b === 'wasser' ? c.F.wasser : c.F.himmel);
    c.linie(0, y0, c.b, y0, c.F.text, 2);
    c.linie(m, 8, m, c.h - 8, c.F.grau, 1.5, [6, 5]);
    const g = c.ctx, Le = bis(r.w);
    strahl(c, m - Le * Math.sin(r.w), y0 - Le * Math.cos(r.w), m, y0, c.F.orange, 3.5);
    g.globalAlpha = r.total ? 1 : Math.min(1, 0.3 + r.anteil);
    strahl(c, m, y0, m + Le * Math.sin(r.w), y0 - Le * Math.cos(r.w), c.F.orange, r.total ? 3.5 : 1.5 + 2 * r.anteil);
    g.globalAlpha = 1;
    if (!r.total) { const Lg = bis(r.t); strahl(c, m, y0, m + Lg * Math.sin(r.t), y0 + Lg * Math.cos(r.t), c.F.orange, 3.5 - 2 * r.anteil); }
    if (s.a > 4) {
      const rad = 44; g.lineWidth = 2.5; g.strokeStyle = c.F.blau; g.beginPath(); g.arc(m, y0, rad, -Math.PI / 2 - r.w, -Math.PI / 2); g.stroke();
      if (!r.total) { g.strokeStyle = c.F.gruen; g.beginPath(); g.arc(m, y0, rad, Math.PI / 2 - r.t, Math.PI / 2); g.stroke(); }
      const t1 = Math.max(0.24, r.w / 2);
      c.text(`${s.a}°`, m - 64 * Math.sin(t1), y0 - 64 * Math.cos(t1), { farbe: c.F.blau, fett: true, grund: true });
      if (!r.total) { const t2 = Math.max(0.24, r.t / 2); c.text(`${Math.round((r.t * 180) / Math.PI)}°`, m + 64 * Math.sin(t2), y0 + 64 * Math.cos(t2), { farbe: c.F.gruen, fett: true, grund: true }); }
    }
    c.text(NAME[r.a], c.b - 8, y0 - 13, { aus: 'right', fett: true, grund: true });
    c.text(NAME[r.b], c.b - 8, y0 + 14, { aus: 'right', fett: true, grund: true });
    c.text('Lot', m, c.h - 10, { gr: 12, grund: true });
  },
});
