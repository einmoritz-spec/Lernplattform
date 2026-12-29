// Lichtleiter: Einkopplung aus Luft in den Kern, Totalreflexion an der Grenze zum Mantel
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { strahl } from './spiegel-reflexion.js';
const K = 1.5, rad = Math.PI / 180;
export function rechne(s) {
  const innen = Math.asin(Math.sin(s.w * rad) / K), alpha = 90 - innen / rad, grenz = Math.asin(s.m / K) / rad;
  return { innen, alpha, grenz, total: alpha > grenz, max: Math.asin(Math.min(1, Math.sqrt(K * K - s.m * s.m))) / rad };
}
export default (el) => sim(el, {
  alt: 'Ein Lichtstrahl tritt schräg in eine Glasfaser aus Kern und Mantel ein.', hoehe: (b) => Math.max(230, Math.min(320, b * 0.5)),
  regler: [{ id: 'w', name: 'Eintrittswinkel in Luft', min: 0, max: 80, schritt: 1, wert: 20, einheit: '°' }, { id: 'm', name: 'Brechzahl des Mantels (Kern 1,50)', min: 1, max: 1.49, schritt: 0.01, wert: 1.45, text: (v) => de(v, 2) }],
  anzeige: (s) => { const r = rechne(s); return [['Winkel an der Kernwand', `${de(r.alpha, 1)}°`], ['Grenzwinkel', `${de(r.grenz, 1)}°`], ['Das Licht', r.total ? 'bleibt im Kern' : 'entweicht in den Mantel'], ['Größter Eintrittswinkel', r.max > 89.9 ? 'jeder' : `${de(r.max, 1)}°`]]; },
  zeichne(c, s) {
    const r = rechne(s), x0 = c.b * 0.16, m = c.h / 2, h = c.h * 0.2;
    c.kasten(x0, m - h - c.h * 0.16, c.b - x0, 2 * h + c.h * 0.32, c.F.metall);
    c.kasten(x0, m - h, c.b - x0, 2 * h, c.F.himmel);
    c.linie(x0, m - h, c.b, m - h, c.F.text, 1.5); c.linie(x0, m + h, c.b, m + h, c.F.text, 1.5);
    c.linie(4, m, c.b - 4, m, c.F.grau, 1, [5, 5]);
    const w = s.w * rad, L = Math.min(x0 / Math.cos(w), (c.h / 2 - 8) / Math.max(0.01, Math.sin(w)));
    strahl(c, x0 - L * Math.cos(w), m + L * Math.sin(w), x0, m, c.F.orange, 3.5);
    const t = Math.tan(r.innen); let x = x0, y = m, v = -1;
    if (t < 1e-6) strahl(c, x, y, c.b, y, c.F.orange, 3);
    else for (let i = 0; i < 60 && x < c.b; i++) {
      const wand = m + v * h, nx = x + Math.abs(wand - y) / t;
      if (nx > c.b) { strahl(c, x, y, c.b, y + v * (c.b - x) * t, c.F.orange, 3); break; }
      strahl(c, x, y, nx, wand, c.F.orange, 3); x = nx; y = wand;
      if (!r.total) {
        // gebrochener Teil im Mantel (streifend bis schräg)
        const b = Math.asin(Math.min(1, (K * Math.sin(r.alpha * rad)) / s.m)), l = c.h * 0.16 - 4;
        strahl(c, x, y, x + Math.min(c.b - x, l * Math.tan(Math.min(b, 1.45))), y + v * l, c.F.rot, 3); break;
      }
      v = -v;
    }
    c.text('Luft', 6, 14, { aus: 'left' });
    c.text('Mantel', c.b - 8, m - h - c.h * 0.08, { aus: 'right', fett: true, grund: true });
    c.text('Kern', c.b - 8, m + h - 13, { aus: 'right', fett: true, grund: true });
  },
});
