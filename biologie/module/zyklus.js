// Weiblicher Zyklus: Hormone, Eierstock und Schleimhaut an einem Modellzyklus mit 28 Tagen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const g = (t, m, b, h) => h * Math.exp(-(((t - m) / b) ** 2));
const K = { oestrogen: (t) => 12 + g(t, 12.6, 2.9, 70) + g(t, 21, 4, 38), progesteron: (t) => 4 + g(t, 21.5, 4, 82), lh: (t) => 8 + g(t, 13.7, 1, 86), fsh: (t) => 14 + g(t, 3, 4, 12) + g(t, 13.7, 1.1, 30) };
const haut = (t) => t < 5 ? 1 - 0.85 * t / 5 : t < 14 ? 0.15 + 0.65 * (t - 5) / 9 : t < 26 ? 0.8 + 0.2 * Math.min(1, (t - 14) / 6) : 1 - 0.05 * (t - 26);
const phase = (t) => t <= 5 ? 'Menstruation' : t < 13.5 ? 'Follikel reift' : t < 15 ? 'Eisprung' : 'Gelbkörper aktiv';
export default (el) => sim(el, {
  alt: 'Hormonkurven, Follikel und Gebärmutterschleimhaut im Zyklus', hoehe: 400, regler: [{ id: 'tag', name: 'Tag', min: 1, max: 28, schritt: 1, wert: 8 }], ziehAchse: 'x',
  schalter: [{ id: 'hypo', name: 'LH und FSH zeigen', wert: true }],
  zieh(s, x, y, a, c) { s.tag = Math.max(1, Math.min(28, Math.round(1 + (x - 14) / (c.b - 28) * 27))); },
  zeichne(c, s) {
    const x = 14, b = c.b - 28, X = (t) => x + (t - 1) / 27 * b, F = c.F, h = 150, y0 = 60, namen = [['oestrogen', 'Östrogen', F.rot], ['progesteron', 'Progesteron', F.blau], ...(s.hypo ? [['lh', 'LH', F.gruen], ['fsh', 'FSH', F.orange]] : [])];
    c.text('Hormone im Blut', x, 14, { aus: 'left', fett: true }); let lx = x; for (const [, n, f] of namen) { c.linie(lx, 36, lx + 14, 36, f, 4); c.text(n, lx + 19, 36, { aus: 'left', gr: 12 }); lx += 19 + n.length * 7.2 + 14; }
    c.kasten(X(1), y0, X(5) - X(1), c.h - y0 - 26, F.grund); c.linie(x, y0 + h, x + b, y0 + h, F.linie, 1);
    for (const [k, , f] of namen) c.zug(Array.from({ length: 136 }, (_, i) => { const t = 1 + i / 5; return [X(t), y0 + h - K[k](t) / 100 * h]; }), f, 2.5);
    const y1 = y0 + h + 46; c.text('Eierstock', x, y1 - 30, { aus: 'left', fett: true });
    for (const t of [3, 6, 9, 12]) { const r = 3 + t * 0.9; c.kreis(X(t), y1, r, F.karte, F.orange, 2.5); c.kreis(X(t), y1, 3, F.rot); }
    c.kreis(X(14), y1 + 4, 10, null, F.orange, 2.5); c.kreis(X(14) + 5, y1 - 16, 4, F.rot); for (const t of [17, 20, 23, 26]) c.kreis(X(t), y1, [9, 12, 11, 6][(t - 17) / 3], F.gelb, F.orange, 1.5);
    const y2 = c.h - 28; c.text('Schleimhaut', x, y2 - 76, { aus: 'left', fett: true }); c.zug([[X(1), y2], ...Array.from({ length: 55 }, (_, i) => { const t = 1 + i / 2; return [X(t), y2 - haut(t) * 56]; }), [X(28), y2]], F.rot, 1.5, { zu: true, fuell: F.rot + '55' });
    c.linie(X(s.tag), y0 - 6, X(s.tag), y2, F.text, 2); for (const t of [1, 5, 14, 21, 28]) c.text(String(t), X(t), y2 + 14, { gr: 12, farbe: F.grau });
  },
  anzeige: (s) => [['Tag', String(s.tag)], ['Phase', phase(s.tag)]],
});
