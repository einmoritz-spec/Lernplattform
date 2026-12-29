// Lochkamera: Abstand des Gegenstands, Länge der Kamera und Lochgröße
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const G = 12; // Höhe der Kerze in cm
const bild = (s) => (G * s.b) / s.g;               // Bildhöhe in cm
const unschaerfe = (s) => (s.d * (s.g + s.b)) / s.g; // Lichtfleck eines Punktes in mm
export default (el) => sim(el, {
  alt: 'Licht einer Kerze fällt durch ein kleines Loch auf den Schirm einer Lochkamera, das Bild steht auf dem Kopf.', hoehe: (b) => Math.max(220, Math.min(300, b * 0.5)),
  regler: [{ id: 'g', name: 'Abstand Kerze bis Loch', min: 20, max: 60, schritt: 5, wert: 30, einheit: 'cm' }, { id: 'b', name: 'Abstand Loch bis Schirm', min: 5, max: 30, schritt: 5, wert: 15, einheit: 'cm' }, { id: 'd', name: 'Durchmesser des Lochs', min: 1, max: 12, schritt: 1, wert: 2, einheit: 'mm' }],
  anzeige: (s) => [['Höhe der Kerze', `${G} cm`], ['Höhe des Bildes', `${String(Math.round(bild(s) * 10) / 10).replace('.', ',')} cm`], ['Das Bild ist', s.d <= 3 ? 'ziemlich scharf, aber dunkel' : s.d <= 7 ? 'heller, aber etwas unscharf' : 'hell und sehr unscharf']],
  zeichne(c, s) {
    const k = (c.b - 24) / 92, ky = Math.min(2.4 * k, (c.h - 44) / 35), m = c.h / 2 - 10, xl = 12 + 60 * k, xg = xl - s.g * k, xb = xl + s.b * k;
    const B = bild(s), oben = m - (G / 2) * ky, unten = m + (G / 2) * ky;
    const lh = (s.d / 10) * ky * 1.5; // Loch im Bild halb so hoch, übertrieben gezeichnet
    c.kasten(xl, m - 17 * ky, xb - xl + 8, 34 * ky, c.F.grund, { rand: c.F.linie });
    // Lichtbündel von Spitze und Fuß der Kerze durch das Loch
    for (const [y, f] of [[oben, c.F.orange], [unten, c.F.violett]]) {
      const zu = (yl) => y + ((yl - y) * (xb - xg)) / (xl - xg);
      const a = zu(m - lh / 2), e = zu(m + lh / 2);
      c.ctx.globalAlpha = 0.35; c.zug([[xg, y], [xl, m - lh / 2], [xb, a], [xb, e], [xl, m + lh / 2]], '', 0, { zu: true, fuell: f }); c.ctx.globalAlpha = 1;
      c.linie(xg, y, xb, zu(m), f, 1.5);
      c.linie(xb, a, xb, e, f, 6);
    }
    c.linie(xl, m - 17 * ky, xl, m - lh / 2, c.F.text, 4); c.linie(xl, m + lh / 2, xl, m + 17 * ky, c.F.text, 4);
    c.linie(xb + 8, m - 17 * ky, xb + 8, m + 17 * ky, c.F.grau, 2);
    // Kerze und ihr Bild als Pfeile
    c.pfeil(xg, unten, xg, oben, c.F.gruen, { dicke: 4 });
    c.pfeil(xb + 4, m - (B / 2) * ky, xb + 4, m + (B / 2) * ky, c.F.gruen, { dicke: 3 });
    const u = c.h - 12;
    c.text('Kerze', Math.max(24, xg), u, { gr: 12 }); c.text('Loch', xl, u, { gr: 12 }); c.text('Schirm', Math.min(c.b - 24, Math.max(xl + 48, xb + 6)), u, { gr: 12 });
  },
});
