// Hinlaufende und reflektierte Welle ergeben eine stehende Welle
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const L = 6; // Länge des gezeigten Stücks in m
export default (el) => sim(el, {
  alt: 'Oben laufen zwei Wellen in entgegengesetzte Richtungen, unten steht ihre Summe mit Knoten und Bäuchen.', hoehe: 320, lauf: 'gleich', tempo: 0.5,
  wahl: [{ id: 'ende', name: 'Ende rechts', werte: { fest: 'Fest', lose: 'Lose' }, wert: 'fest' }],
  regler: [{ id: 'l', name: 'Wellenlänge', min: 1, max: 4, schritt: 0.5, wert: 3, einheit: 'm' }],
  anzeige: (s) => [['Abstand der Knoten', `${de(s.l / 2, 2)} m`], ['vom Ende zum ersten Knoten', `${de(s.ende === 'fest' ? 0 : s.l / 4, 3)} m`]],
  zeichne(c, s) {
    const x0 = 16, xe = c.b - 26, k = (xe - x0) / L, vz = s.ende === 'fest' ? -1 : 1, w = 2 * Math.PI * s.t * 0.6, kz = (2 * Math.PI) / s.l;
    const hin = (x) => Math.sin(kz * (x - L) - w), rueck = (x) => vz * Math.sin(kz * (L - x) - w);
    const zug = (f, m, a, farbe, dicke, strich) => { const p = []; for (let i = 0; i <= 240; i++) { const x = (i / 240) * L; p.push([x0 + x * k, m - a * f(x)]); } c.zug(p, farbe, dicke, { strich }); };
    c.linie(x0, 66, xe, 66, c.F.fein, 1); zug(hin, 66, 30, c.F.gruen, 2); zug(rueck, 66, 30, c.F.orange, 2);
    c.text('hinlaufend →', x0, 14, { farbe: c.F.gruen, aus: 'left', gr: 12 }); c.text('← reflektiert', xe, 14, { farbe: c.F.orange, aus: 'right', gr: 12 });
    const m = 214, a = 34, amp = (x) => 2 * Math.abs(Math.sin((kz * (L - x)) + (vz > 0 ? Math.PI / 2 : 0)));
    c.linie(x0, m, xe, m, c.F.fein, 1);
    zug(amp, m, a, c.F.grau, 1, [4, 4]); zug((x) => -amp(x), m, a, c.F.grau, 1, [4, 4]);
    zug((x) => hin(x) + rueck(x), m, a, c.F.blau, 3.5);
    for (let n = 0; ; n++) { const d = (vz < 0 ? n : n + 0.5) * (s.l / 2); if (d > L + 1e-9) break; c.kreis(x0 + (L - d) * k, m, 5, c.F.rot); }
    c.text('Summe (blau)', x0, 130, { farbe: c.F.blau, aus: 'left', fett: true, gr: 12 }); c.text('● Knoten', xe, 130, { farbe: c.F.rot, aus: 'right', gr: 12 });
    if (s.ende === 'fest') c.kasten(xe, m - 76, 10, 152, c.F.metall, { rand: c.F.text }); else c.linie(xe + 5, m - 76, xe + 5, m + 76, c.F.metall, 3);
    c.text(s.ende === 'fest' ? 'festes Ende' : 'loses Ende', xe + 10, c.h - 14, { aus: 'right', grund: true, gr: 12 });
  },
});
