// Kerne aus Protonen und Neutronen zusammensetzen: Symbol, Element und Stabilität (Z bis 10)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const EL = [['H', 'Wasserstoff'], ['He', 'Helium'], ['Li', 'Lithium'], ['Be', 'Beryllium'], ['B', 'Bor'], ['C', 'Kohlenstoff'], ['N', 'Stickstoff'], ['O', 'Sauerstoff'], ['F', 'Fluor'], ['Ne', 'Neon']];
// je Z die Neutronenzahlen: stabil, Beta-minus, Beta-plus oder Elektroneneinfang
const K = [
  { s: [0, 1], m: [2] }, { s: [1, 2], m: [4, 6] }, { s: [3, 4], m: [5, 6, 8] }, { s: [5], m: [6, 7, 8, 10], p: [3] },
  { s: [5, 6], m: [7, 8, 9, 10, 12], p: [3] }, { s: [6, 7], m: [8, 9, 10, 11, 12], p: [3, 4, 5] }, { s: [7, 8], m: [9, 10, 11, 12], p: [5, 6] },
  { s: [8, 9, 10], m: [11, 12], p: [5, 6, 7] }, { s: [10], m: [11, 12], p: [8, 9] }, { s: [10, 11, 12], p: [7, 8, 9] },
];
export function art(z, n) {
  const k = K[z - 1];
  return k.s.includes(n) ? 'stabil' : k.m?.includes(n) ? 'β⁻-Zerfall' : k.p?.includes(n) ? (z === 4 ? 'Elektroneneinfang' : 'β⁺-Zerfall') : null;
}
export default (el) => sim(el, {
  alt: 'Ein Atomkern aus roten Protonen und grauen Neutronen mit seiner Symbolschreibweise.', hoehe: (b) => Math.max(230, Math.min(300, b * 0.5)),
  regler: [{ id: 'z', name: 'Protonen', min: 1, max: 10, schritt: 1, wert: 6 }, { id: 'n', name: 'Neutronen', min: 0, max: 12, schritt: 1, wert: 6 }],
  anzeige: (s) => { const a = art(s.z, s.n); return [['Element', EL[s.z - 1][1]], ['Massenzahl A', String(s.z + s.n)], ['Dieser Kern', a === null ? 'hält nicht zusammen' : a === 'stabil' ? 'ist stabil' : 'ist radioaktiv'], ...(a && a !== 'stabil' ? [['Zerfallsart', a]] : [])]; },
  zeichne(c, s) {
    const A = s.z + s.n, x = c.b * 0.34, y = c.h / 2, r = Math.min(15, c.b * 0.034);
    let p = 0;
    const da = art(s.z, s.n) !== null;
    c.ctx.globalAlpha = da ? 1 : 0.35;
    for (let i = 0; i < A; i++) {
      const rr = r * 1.55 * Math.sqrt(i + 0.3) * 0.82, w = i * 2.39996;
      const proton = Math.floor(((i + 1) * s.z) / A) > p; if (proton) p++;
      c.kreis(x + rr * Math.cos(w), y + rr * Math.sin(w), r, proton ? c.F.rot : c.F.metall, c.F.karte, 1.5);
      if (proton) c.text('+', x + rr * Math.cos(w), y + rr * Math.sin(w), { farbe: '#fff', fett: true, gr: Math.round(r * 1.1) });
    }
    c.ctx.globalAlpha = 1;
    const xs = c.b * 0.76;
    c.text(EL[s.z - 1][0], xs, y - 10, { aus: 'left', gr: 46, fett: true });
    c.text(String(A), xs - 4, y - 28, { aus: 'right', gr: 20, fett: true });
    c.text(String(s.z), xs - 4, y + 8, { aus: 'right', gr: 20, fett: true, farbe: c.F.rot });
    c.kreis(14, c.h - 14, 6, c.F.rot); c.text('Proton', 24, c.h - 14, { aus: 'left', gr: 12 });
    c.kreis(86, c.h - 14, 6, c.F.metall); c.text('Neutron', 96, c.h - 14, { aus: 'left', gr: 12 });
  },
});
