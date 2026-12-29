// Elementarmagnete in einem Eisenstab: Überstreichen richtet sie aus, Erschüttern bringt sie durcheinander
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const zufall = (i) => { const x = Math.sin(i * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };

export default (el) => sim(el, {
  alt: 'Modell eines Eisenstabs mit vielen kleinen Elementarmagneten.', hoehe: (b) => Math.min(230, Math.max(190, b * 0.36)),
  regler: [{ id: 'g', name: 'Wie stark magnetisiert', min: 0, max: 100, schritt: 5, wert: 0, einheit: '%' }],
  wahl: [{ id: 'teil', name: 'Stab', werte: { ganz: 'ganz', halb: 'durchgesägt' }, wert: 'ganz' }],
  anzeige: (s) => [['Der Stab ist', s.g === 0 ? 'unmagnetisch' : s.g < 60 ? 'ein schwacher Magnet' : 'ein starker Magnet']],
  zeichne(c, s) {
    const w = c.b, halb = s.teil === 'halb', spalte = halb ? 58 : 0, rand = 34, bb = w - 2 * rand - spalte, y = 40, h = c.h - 80;
    const n = Math.max(8, Math.floor(bb / 36) & ~1), m = 4, dx = bb / n;
    const X = (i) => rand + (i + 0.5) * dx + (halb && i >= n / 2 ? spalte : 0);
    const stuecke = halb ? [[rand, bb / 2], [rand + bb / 2 + spalte, bb / 2]] : [[rand, bb]];
    for (const [x, b] of stuecke) {
      c.kasten(x, y, b, h, c.F.grund, { rand: c.F.text });
      if (s.g > 0) { c.text('S', x - 14, y + h / 2, { fett: true, gr: 17, farbe: c.F.gruen }); c.text('N', x + b + 14, y + h / 2, { fett: true, gr: 17, farbe: c.F.rot }); }
    }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const k = i * m + j, start = (zufall(k) - 0.5) * 2 * Math.PI;
      const a = start * (1 - s.g / 100); // 0 = Nordende zeigt nach rechts
      const x = X(i), yy = y + ((j + 0.5) * h) / m, l = Math.min(dx, h / m) * 0.42, ex = Math.cos(a) * l, ey = Math.sin(a) * l;
      c.linie(x, yy, x + ex, yy + ey, c.F.rot, 5); c.linie(x, yy, x - ex, yy - ey, c.F.gruen, 5);
    }
    c.text('Elementarmagnete: rot Nordende, grün Südende', w / 2, c.h - 16, { gr: 12, farbe: c.F.grau });
    c.text(halb ? 'zwei Stücke, jedes mit N und S' : 'Eisenstab', w / 2, 18, { gr: 13 });
  },
});
