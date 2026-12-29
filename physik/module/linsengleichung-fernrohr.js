// Keplersches Fernrohr: parallele Strahlen eines fernen Punkts, Zwischenbild, steilere parallele Strahlen am Auge
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { strahl } from './spiegel-reflexion.js';
const T = 0.13; // Steigung der einfallenden Strahlen (überhöht gezeichnet)
export default (el) => sim(el, {
  alt: 'Zwei Sammellinsen im Abstand der Summe ihrer Brennweiten. Schräg einfallende parallele Strahlen verlassen das Okular steiler.', hoehe: (b) => Math.max(230, Math.min(330, b * 0.5)),
  regler: [{ id: 'a', name: 'Brennweite Objektiv', min: 30, max: 80, schritt: 5, wert: 60, einheit: 'cm' }, { id: 'o', name: 'Brennweite Okular', min: 5, max: 20, schritt: 1, wert: 15, einheit: 'cm' }],
  anzeige: (s) => [['Vergrößerung', `${de(s.a / s.o, 1)}-fach`], ['Länge des Rohrs', `${s.a + s.o} cm`], ['Bild', 'auf dem Kopf']],
  zeichne(c, s) {
    const k = (c.b - 20) / 140, x1 = 10 + 26 * k, x2 = x1 + (s.a + s.o) * k, xF = x1 + s.a * k, m = c.h * 0.48;
    const h = c.h * 0.2, zF = T * s.a * k; // Höhe des Zwischenbilds unter der Achse in px
    c.linie(4, m, c.b - 4, m, c.F.linie, 1.5);
    const linse = (x, hh) => { c.ctx.beginPath(); c.ctx.ellipse(x, m, 6, hh, 0, 0, 7); c.ctx.fillStyle = c.F.wasser; c.ctx.fill(); c.linie(x, m - hh, x, m + hh, c.F.blau, 1.5); };
    linse(x1, h + 12); linse(x2, c.h * 0.36);
    c.linie(xF, m - h, xF, m + h, c.F.grau, 1, [4, 4]);
    for (const y of [-h * 0.55, 0, h * 0.55]) {
      const P = [x1, m + y], F = [xF, m + zF], y2 = m + zF + ((zF - y) * (x2 - xF)) / (xF - x1);
      strahl(c, 4, P[1] - T * (x1 - 4), P[0], P[1], c.F.orange, 2);
      strahl(c, P[0], P[1], F[0], F[1], c.F.orange, 2);
      // Pfeilspitzen nur am mittleren Strahl, sonst überdecken sie sich
      const kurz = y ? (...a) => c.linie(...a) : (...a) => strahl(c, ...a);
      kurz(F[0], F[1], x2, y2, c.F.orange, 2);
      const steig = -zF / (s.o * k), l = Math.min(c.b - 4 - x2, 60, (c.h * 0.3) / Math.abs(steig));
      kurz(x2, y2, x2 + l, y2 + steig * l, c.F.violett, 2);
    }
    c.pfeil(xF, m, xF, m + zF, c.F.rot, { dicke: 3 });
    c.text('Objektiv', x1, c.h - 12, { grund: true }); c.text('Okular', Math.min(x2, c.b - 30), 14, { grund: true });
    c.text('Zwischenbild', xF, c.h - 30, { farbe: c.F.rot, grund: true });
  },
});
