// Röntgenspektrum: Bremsstrahlung mit Grenzwellenlänge und K-Linien der Anode
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
// Z, Energie der K-Kante, Kα und Kβ in keV
const A = { fe: { Z: 26, K: 7.11, a: 6.404, b: 7.058 }, cu: { Z: 29, K: 8.98, a: 8.048, b: 8.905 }, mo: { Z: 42, K: 20.0, a: 17.479, b: 19.608 } };
const lmin = (U) => 1239.84 / U; // pm bei U in kV
export default (el) => sim(el, {
  alt: 'Intensität der Röntgenstrahlung über der Wellenlänge.', hoehe: 320,
  wahl: [{ id: 'z', name: 'Anodenmaterial', werte: { fe: 'Eisen', cu: 'Kupfer', mo: 'Molybdän' }, wert: 'mo' }],
  regler: [{ id: 'U', name: 'Anodenspannung', min: 10, max: 35, schritt: 1, wert: 30, einheit: 'kV' }],
  anzeige: (s) => { const a = A[s.z], an = s.U > a.K; return [['Grenzwellenlänge λ<sub>min</sub>', `${de(lmin(s.U), 1)} pm`], ['Kα-Linie', an ? `${de(1239.84 / a.a, 1)} pm` : 'fehlt'], ['Kβ-Linie', an ? `${de(1239.84 / a.b, 1)} pm` : 'fehlt'], ['nötig für K-Linien', `über ${de(a.K, 1)} kV`]]; },
  zeichne(c, s) {
    const F = c.F, a = A[s.z], l0 = lmin(s.U), brems = (l) => (l <= l0 ? 0 : ((l / l0 - 1) / (l * l)) * 3e4 * (a.Z / 42));
    const linie = (l, E, h) => (s.U > a.K ? h * Math.min(1, ((s.U - a.K) / 15) ** 1.3 + 0.08) * Math.exp(-(((l - 1239.84 / E) / 1.1) ** 2)) : 0);
    const p = []; for (let l = 0; l <= 250; l += 0.4) p.push([l, brems(l) + linie(l, a.a, 7) + linie(l, a.b, 3)]);
    const d = c.diagramm({ x: 24, y: 30, b: c.b - 36, h: 250, xMax: 250, yMax: 14, yName: 'Intensität', xName: 'λ in pm', kurven: [{ p, farbe: F.blau }] });
    c.linie(d.x(l0), 30, d.x(l0), 280, F.violett, 1.5, [5, 4]);
    c.text('λ', d.x(l0) + 4, 40, { aus: 'left', farbe: F.violett, fett: true, grund: true });
    c.text('min', d.x(l0) + 12, 44, { aus: 'left', farbe: F.violett, fett: true, gr: 10 });
    c.text('Bremsspektrum', c.b - 14, 70, { aus: 'right', gr: 12, grund: true });
    if (s.U > a.K) c.text('spitze Linien: Kα und Kβ', c.b - 14, 92, { aus: 'right', gr: 12, farbe: F.grau, grund: true });
  },
});
