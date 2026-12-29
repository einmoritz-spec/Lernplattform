// Spiegelbild: Kerze vor einem ebenen Spiegel, Auge zum Verschieben
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { strahl } from './spiegel-reflexion.js';
const lage = (c) => ({ k: Math.min(c.b / 84, (c.h - 24) / 70), m: c.b / 2 });
const klemm = (v, a, b) => Math.max(a, Math.min(b, v));
export default (el) => sim(el, {
  alt: 'Von oben gesehen: eine Kerze vor einem Spiegel, Lichtwege zum Auge und das Spiegelbild hinter dem Spiegel.', hoehe: (b) => Math.max(260, Math.min(360, b * 0.62)),
  regler: [{ id: 'g', name: 'Abstand Kerze bis Spiegel', min: 8, max: 22, schritt: 1, wert: 16, einheit: 'cm' }, { id: 'a', name: 'Auge nach links oder rechts', min: -12, max: 34, schritt: 1, wert: 22, text: (v) => `${v} cm` }],
  schalter: [{ id: 'verl', name: 'Strahlen nach hinten verlängern', wert: true }],
  ziehAchse: 'x', zieh: (s, x, y, art, c) => { if (art !== 'ab') { const { k, m } = lage(c); s.a = klemm(Math.round((x - m) / k), -12, 34); } },
  anzeige: (s) => [['Kerze vor dem Spiegel', `${s.g} cm`], ['Spiegelbild hinter dem Spiegel', `${s.g} cm`]],
  zeichne(c, s) {
    // Blick von oben: Spiegel waagerecht in der Mitte, davor unten, dahinter oben
    const { k, m } = lage(c), ys = 12 + 35 * k;
    const kx = m - 16 * k, ky = ys + s.g * k, by = ys - s.g * k, ax = m + s.a * k, ay = ys + 28 * k;
    c.kasten(0, 0, c.b, ys, c.F.himmel);
    c.linie(6, ys, c.b - 6, ys, c.F.text, 4);
    // zwei Strahlen, die ins Auge treffen (linker und rechter Rand der Pupille)
    for (const d of [-7, 7]) {
      const ex = ax + d, t = (ys - by) / (ay - by), px = kx + (ex - kx) * t;
      strahl(c, kx, ky, px, ys, c.F.orange, 2); strahl(c, px, ys, ex, ay, c.F.orange, 2);
      if (s.verl) c.linie(px, ys, kx, by, c.F.orange, 1.8, [5, 5]);
    }
    c.linie(kx, ky, kx, by, c.F.grau, 1, [2, 5]);
    c.kreis(kx, ky, 10, c.F.rot); c.kreis(kx, ky, 4, c.F.licht);
    c.ctx.globalAlpha = 0.4; c.kreis(kx, by, 10, c.F.rot); c.kreis(kx, by, 4, c.F.licht); c.ctx.globalAlpha = 1;
    c.kreis(kx, by, 10, null, c.F.rot, 1.5);
    c.kreis(ax, ay, 12, c.F.karte, c.F.text); c.kreis(ax, ay - 4, 5, c.F.blau);
    c.text('Kerze', kx - 15, ky, { aus: 'right', grund: true });
    c.text('Spiegelbild', kx - 15, by, { aus: 'right', grund: true });
    c.text('Auge', ax, ay + 24, { grund: true });
    c.text('Spiegel', c.b - 6, ys + 13, { aus: 'right', gr: 12, grund: true });
    c.text('hinter dem Spiegel', c.b - 6, 14, { aus: 'right', gr: 12, farbe: c.F.grau });
  },
});
