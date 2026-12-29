// Hamilton-Regel: r mal B gegen C
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const R = { k: 0.5, h: 0.25, c: 0.125, f: 0 };
export default (el) => sim(el, {
  alt: 'Waage zwischen Nutzen mal Verwandtschaft und Kosten', hoehe: 250,
  wahl: [{ id: 'w', name: 'Hilfe für', werte: { k: 'Geschwister', h: 'Halbgeschwister', c: 'Cousin', f: 'Fremde' }, wert: 'k' }],
  regler: [{ id: 'B', name: 'Nutzen B', min: 0, max: 10, schritt: 1, wert: 5, einheit: 'Junge mehr' }, { id: 'C', name: 'Kosten C', min: 0, max: 5, schritt: 1, wert: 2, einheit: 'Junge weniger' }],
  zeichne(c, s) {
    const F = c.F, rb = R[s.w] * s.B, d = Math.max(-1, Math.min(1, (rb - s.C) / 3)) * 0.3, m = c.b / 2, y = 66, L = Math.min(130, c.b * 0.34), f = rb > s.C ? F.gruen : F.rot;
    c.linie(m, y, m, 210, F.grau, 6); c.linie(m - 40, 212, m + 40, 212, F.grau, 6); const p = (v) => [m + v * L * Math.cos(d), y - v * L * Math.sin(d)], [ax, ay] = p(-1), [bx, by] = p(1); c.linie(ax, ay, bx, by, F.text, 5); c.kreis(m, y, 7, F.text);
    for (const [x, Y, n, fa, t] of [[ax, ay, rb, F.blau, 'r · B'], [bx, by, s.C, F.orange, 'C']]) { c.linie(x, Y, x - 34, Y + 84, F.grau, 1.5); c.linie(x, Y, x + 34, Y + 84, F.grau, 1.5); c.linie(x - 42, Y + 85, x + 42, Y + 85, F.text, 4); const g = Math.floor(n); for (let i = 0; i < g; i++) c.kreis(x - 24 + (i % 3) * 24, Y + 73 - Math.floor(i / 3) * 21, 9.5, fa); const rest = n - g; if (rest) c.kreis(x - 24 + (g % 3) * 24, Y + 73 - Math.floor(g / 3) * 21, 9.5 * Math.sqrt(rest), fa); c.text(`${t} = ${de(n)}`, x, Y + 104, { fett: true, farbe: fa }); }
    c.text(rb > s.C ? 'Helfen kann sich durchsetzen.' : rb === s.C ? 'Gerade ausgeglichen.' : 'Helfen setzt sich nicht durch.', m, 18, { fett: true, farbe: rb === s.C ? F.text : f });
  },
  anzeige: (s) => [['r', de(R[s.w])], ['r · B', de(R[s.w] * s.B)], ['C', String(s.C)]],
});
