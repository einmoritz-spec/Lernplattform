// Energiepyramide mit einstellbarem Anteil
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de, tz } from '../../gemeinsam/nawi/js/kern.js';
const N = [['Produzenten', 'Eiche'], ['Konsumenten 1. Ordnung', 'Raupe'], ['Konsumenten 2. Ordnung', 'Kohlmeise'], ['Konsumenten 3. Ordnung', 'Sperber']];
export default (el) => sim(el, {
  alt: 'Pyramide mit vier Stufen der Nahrungskette', hoehe: 300, regler: [{ id: 'p', name: 'Weitergegebene Energie', min: 5, max: 20, schritt: 1, wert: 10, einheit: '%' }],
  zeichne(c, s) { const F = c.F, h = c.h / 4 - 6, fa = [F.gruen, F.gelb, F.orange, F.rot]; N.forEach(([n, w], i) => { const e = 100000 * (s.p / 100) ** i, b = Math.max(3, (c.b - 10) * (s.p / 100) ** (i * 0.42)), y = c.h - (i + 1) * (h + 6) + 3; c.kasten((c.b - b) / 2, y, b, h, fa[i], { r: 6 }); c.text(`${n}: ${w}`, c.b / 2, y + h / 2 - 10, { fett: true, grund: true, gr: 13 }); c.text(`${e >= 100 ? tz(Math.round(e)).replace(/\\,/g, ' ') : de(Math.round(e * 10) / 10)} kJ`, c.b / 2, y + h / 2 + 11, { grund: true, gr: 13 }); }); },
  anzeige: (s) => [['Beim Sperber kommen an', `${de(Math.round(100000 * (s.p / 100) ** 3 * 10) / 10)} von 100 000 kJ`], ['Breite', 'nicht maßstäblich']],
});
