// Parallele Strahlen auf ebenen Spiegel, Hohlspiegel und Wölbspiegel; jeder Strahl wird am Kreisbogen gespiegelt
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { strahl } from './spiegel-reflexion.js';
export default (el) => sim(el, {
  alt: 'Parallele Lichtstrahlen treffen auf einen Spiegel.', hoehe: (b) => Math.max(230, Math.min(340, b * 0.6)),
  wahl: [{ id: 'f', name: 'Spiegel', werte: { hohl: 'Hohlspiegel', eben: 'eben', woelb: 'Wölbspiegel' }, wert: 'hohl' }],
  regler: [{ id: 'r', name: 'Krümmung', min: 1, max: 10, schritt: 1, wert: 6, text: (v) => v < 4 ? 'schwach' : v < 8 ? 'mittel' : 'stark' }],
  schalter: [{ id: 'verl', name: 'beim Wölbspiegel nach hinten verlängern', wert: true }],
  anzeige: (s) => [['Nach der Reflexion', s.f === 'hohl' ? 'Strahlen treffen sich' : s.f === 'eben' ? 'Strahlen bleiben parallel' : 'Strahlen laufen auseinander']],
  zeichne(c, s) {
    const m = c.h / 2, H = Math.min(c.h * 0.36, c.b * 0.28), xs = c.b * (s.f === 'woelb' ? 0.62 : 0.84);
    // Radius des Spiegels: größer = schwächer gekrümmt
    const R = H * (6.5 - 0.45 * s.r), vz = s.f === 'hohl' ? 1 : -1, eben = s.f === 'eben';
    const x = (y) => (eben ? xs : xs - vz * (R - Math.sqrt(R * R - (y - m) ** 2)));
    const bogen = []; for (let i = -20; i <= 20; i++) { const y = m + (H * 1.12 * i) / 20; bogen.push([x(y), y]); }
    c.linie(4, m, c.b - 4, m, c.F.linie, 1, [4, 5]);
    for (const q of [-1, -0.55, 0.55, 1]) {
      const y = m + q * H * 0.8, px = x(y);
      strahl(c, 6, y, px, y, c.F.orange, 2);
      // Normale zum Lichteinfall hin (nach links)
      let nx = -1, ny = 0;
      if (!eben) { const cx = xs - vz * R; nx = vz * (cx - px) / R; ny = vz * (m - y) / R; }
      const p = nx, rx = 1 - 2 * p * nx, ry = -2 * p * ny;
      let L = Math.min((px - 6) / Math.max(0.01, -rx), ry > 0.001 ? (c.h - 6 - y) / ry : ry < -0.001 ? (y - 6) / -ry : 1e4);
      strahl(c, px, y, px + rx * L, y + ry * L, c.F.gruen, 2);
      if (s.f === 'woelb' && s.verl) { const l = Math.min((c.b - 6 - px) / -rx, (y - m) / ry); c.linie(px, y, px - rx * l, y - ry * l, c.F.gruen, 1.5, [5, 5]); }
    }
    c.zug(bogen, c.F.text, 4);
    for (let i = 2; i < 40; i += 4) { const [bx, by] = bogen[i]; c.linie(bx + 3, by, bx + 9, by - 6, c.F.grau, 1.5); }
    if (!eben && (s.f === 'hohl' || s.verl)) { const fx = xs - vz * (R / 2); if (fx < c.b - 10) { c.kreis(fx, m, 5, c.F.rot); c.text('F', fx, m + 16, { farbe: c.F.rot, fett: true, grund: true }); } }
    c.text('Licht von weit her', 6, 14, { aus: 'left', gr: 12, farbe: c.F.orange, grund: true });
    c.text('zurückgeworfen', 6, c.h - 12, { aus: 'left', gr: 12, farbe: c.F.gruen, grund: true });
  },
});
