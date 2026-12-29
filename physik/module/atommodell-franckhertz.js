// Franck-Hertz-Versuch mit Quecksilber: Stoßzonen in der Röhre und Kennlinie
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const DE = 4.9; // Anregungsenergie in eV
// Modellkennlinie: Strom wächst mit U und bricht nach jedem Vielfachen von 4,9 V ein
function strom(U) {
  const rund = (u) => { const n = Math.floor(u / DE), r = u - n * DE; return n === 0 ? 1 : 1 - 0.72 ** n * (1 - Math.min(1, r / DE) ** 1.5) * 1.15; };
  let sum = 0, g = 0; for (let d = -1.2; d <= 1.6; d += 0.05) { const w = Math.exp(-d * d), u = Math.max(0, U - 0.8 + d); sum += w * rund(u) * (Math.max(0, U + d) / 25) ** 1.1; g += w; }
  return Math.max(0, (100 * sum) / g);
}
export default (el) => sim(el, {
  alt: 'Röhre mit Kathode, Gitter und Anode, darunter die Kennlinie Strom über Beschleunigungsspannung.', hoehe: 340,
  regler: [{ id: 'U', name: 'Beschleunigungsspannung', min: 0, max: 25, schritt: 0.2, wert: 3, einheit: 'V' }],
  anzeige: (s) => [['Energie am Gitter ohne Stoß', `${de(s.U, 1)} eV`], ['Anregungen je Elektron, höchstens', de(Math.floor(s.U / DE + 1e-9))]],
  zeichne(c, s) {
    const F = c.F, k = 36, g = c.b - 70, a = c.b - 30;
    c.kasten(12, 14, c.b - 24, 82, F.grund, { r: 24, rand: F.linie });
    for (let n = 1; n * DE <= s.U + 1e-9; n++) { const x = k + ((g - k) * n * DE) / s.U; c.ctx.globalAlpha = 0.6; c.kasten(x - 7, 26, 11, 58, F.tuerkis, { r: 5 }); c.ctx.globalAlpha = 1; }
    c.linie(k, 28, k, 82, F.metall, 8); c.linie(g, 24, g, 86, F.text, 2, [5, 5]); c.linie(a, 28, a, 82, F.metall, 8);
    c.text('Kathode', 14, 108, { aus: 'left', gr: 12 }); c.text('Gitter', g, 108, { gr: 12 }); c.text('Anode', c.b - 6, 108, { aus: 'right', gr: 12 });
    c.pfeil(k + 14, 55, k + 54, 55, F.blau, { dicke: 2.5 }); c.text('e⁻', k + 24, 42, { farbe: F.blau, gr: 12 });
    c.text('Stoßzonen', (k + g) / 2, 108, { gr: 12, farbe: F.tuerkis });
    const p = []; for (let U = 0; U <= 25.001; U += 0.1) p.push([U, strom(U)]);
    c.diagramm({ x: 40, y: 150, b: c.b - 56, h: 150, xMax: 25, yMax: 100, yName: 'Anodenstrom (willkürliche Einheit)', xName: 'U in V', kurven: [{ p, farbe: F.orange }], punkte: [{ x: s.U, y: strom(s.U), farbe: F.violett, r: 6 }] });
  },
});
