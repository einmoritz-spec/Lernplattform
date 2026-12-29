// Mach-Zehnder-Interferometer mit einzelnen Photonen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const p1 = (s) => (s.w ? 0.5 : Math.cos((s.phi * Math.PI) / 360) ** 2);
export default (el) => sim(el, {
  alt: 'Mach-Zehnder-Interferometer mit zwei Strahlteilern, zwei Spiegeln und zwei Detektoren.', hoehe: 310, lauf: 'gleich',
  regler: [{ id: 'phi', name: 'Phasenverschiebung im unteren Weg', min: 0, max: 360, schritt: 15, wert: 0, text: (v) => `${v}°` }],
  schalter: [{ id: 'w', name: 'Wege markieren (Weginformation)', wert: false }],
  start: (s) => { s.n1 = 0; s.n2 = 0; s.tt = 0; s.ziel = 0; s.rest = 0; },
  geaendert: (s) => { s.n1 = 0; s.n2 = 0; },
  schritt(s, dt) {
    s.tt += dt / 1.4;
    s.rest += dt * 12; while (s.rest >= 1) { s.rest -= 1; if (Math.random() < p1(s)) s.n1++; else s.n2++; }
    if (s.tt >= 1) s.tt %= 1;
  },
  anzeige: (s) => { const n = (s.n1 || 0) + (s.n2 || 0); return [['Photonen', de(n)], ['Anteil Detektor 1', n ? `${de((100 * s.n1) / n, 0)} %` : '0 %'], ['Vorhersage', `${de(100 * p1(s), 0)} %`]]; },
  zeichne(c, s) {
    const F = c.F, a = 72, b = c.b - 92, o = 64, u = 214;
    const teiler = (x, y) => c.linie(x - 13, y + 13, x + 13, y - 13, F.tuerkis, 6);
    const spiegel = (x, y) => c.linie(x - 13, y + 13, x + 13, y - 13, F.text, 5);
    const weg = s.w ? [F.blau, F.braun] : [F.rot, F.rot];
    c.linie(14, u, a, u, F.rot, 2.5);
    c.zug([[a, u], [a, o], [b, o]], weg[0], 2.5); c.zug([[a, u], [b, u], [b, o]], weg[1], 2.5);
    c.linie(b, o, b, 24, F.rot, 2.5); c.linie(b, o, c.b - 30, o, F.rot, 2.5);
    teiler(a, u); teiler(b, o); spiegel(a, o); spiegel(b, u);
    const m = (a + b) / 2;
    c.kasten(m - 34, u - 17, 68, 34, F.karte, { rand: F.violett, r: 6 }); c.text(`φ = ${de(s.phi)}°`, m, u, { farbe: F.violett, fett: true });
    c.kasten(c.b - 32, o - 18, 24, 36, F.metall, { r: 6 }); c.kasten(b - 18, 6, 36, 20, F.metall, { r: 6 });
    const n = (s.n1 || 0) + (s.n2 || 0) || 1;
    c.text('1', c.b - 20, o, { fett: true }); c.text('2', b, 16, { fett: true });
    c.text('Strahlteiler', a, u + 30, { gr: 12, aus: 'left' }); c.text('Spiegel', a - 16, o - 26, { gr: 12, aus: 'left' });
    c.text('Spiegel', b, u + 30, { gr: 12 }); c.text('Quelle', 14, u - 16, { gr: 12, aus: 'left' });
    if (s.w) { c.text('Weg oben markiert', m, o + 18, { gr: 12, farbe: F.blau }); c.text('Weg unten markiert', m, u - 30, { gr: 12, farbe: F.braun }); }
    // Zählbalken
    [['Detektor 1', s.n1 || 0], ['Detektor 2', s.n2 || 0]].forEach(([t, k], i) => {
      const y = 266 + i * 26, x = 88, w = c.b - x - 14;
      c.text(t, 12, y, { aus: 'left', gr: 12 }); c.kasten(x, y - 9, w, 18, F.grund, { r: 4 }); c.kasten(x, y - 9, (w * k) / n, 18, F.rot, { r: 4 });
    });
  },
});
