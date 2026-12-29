// Linearisieren: dieselbe Messreihe über x, x², Wurzel x oder 1/x auftragen
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const D = {
  pendel: { x: 'l', xe: 'm', y: 'T', ye: 's', p: [[0.2, 0.9], [0.4, 1.27], [0.6, 1.55], [0.8, 1.8], [1.0, 2.0], [1.2, 2.2]] },
  fall: { x: 't', xe: 's', y: 's', ye: 'm', p: [[0.1, 0.05], [0.2, 0.2], [0.3, 0.44], [0.4, 0.78], [0.5, 1.23], [0.6, 1.76]] },
  gas: { x: 'V', xe: 'ml', y: 'p', ye: 'kPa', p: [[20, 251], [25, 199], [30, 168], [40, 125], [50, 101], [60, 83]] },
};
const F = {
  x: { f: (v) => v, name: (n) => n, e: (e) => e },
  q: { f: (v) => v * v, name: (n) => `${n}²`, e: (e) => `${e}²` },
  w: { f: (v) => Math.sqrt(v), name: (n) => `√${n}`, e: (e) => `√${e}` },
  k: { f: (v) => 1 / v, name: (n) => `1/${n}`, e: (e) => `1/${e}` },
};
// Ursprungsgerade durch die Punkte und größte relative Abweichung davon
export function pruefe(p) {
  const m = p.reduce((a, [x, y]) => a + x * y, 0) / p.reduce((a, [x]) => a + x * x, 0);
  const rest = Math.max(...p.map(([x, y]) => Math.abs(y - m * x))) / Math.max(...p.map((q) => q[1]));
  return { m, gerade: rest < 0.03 };
}
export default (el) => sim(el, {
  alt: 'Diagramm einer Messreihe. Die Größe auf der Rechtsachse lässt sich umrechnen, bis die Punkte auf einer Geraden liegen.', hoehe: (b) => Math.max(280, Math.min(370, b * 0.6)),
  wahl: [{ id: 'r', name: 'Messreihe', werte: { pendel: 'Pendel', fall: 'Fall', gas: 'Gas' }, wert: 'pendel' }, { id: 'f', name: 'Rechtsachse: Messgröße', werte: { x: 'x', q: 'x²', w: '√x', k: '1/x' }, wert: 'x' }],
  anzeige: (s) => { const r = D[s.r], f = F[s.f], g = pruefe(r.p.map(([x, y]) => [f.f(x), y])); return [['Aufgetragen', `${r.y} über ${f.name(r.x)}`], ['Ursprungsgerade?', g.gerade ? 'ja' : 'nein'], ...(g.gerade ? [['Steigung', `${de(g.m, g.m > 100 ? 0 : 2)} ${r.ye}${s.f === 'k' ? ` · ${r.xe}` : ` / ${f.e(r.xe)}`}`]] : [])]; },
  zeichne(c, s) {
    const r = D[s.r], f = F[s.f], p = r.p.map(([x, y]) => [f.f(x), y]), g = pruefe(p);
    const rund = (v) => { const e = 10 ** Math.floor(Math.log10(v)); return [1, 1.2, 1.5, 2, 3, 4, 5, 6, 8, 10].map((q) => q * e).find((q) => q >= v * 1.02); };
    const xMax = rund(Math.max(...p.map((q) => q[0]))), yMax = rund(Math.max(...p.map((q) => q[1])));
    const d = c.diagramm({ x: 40, y: 28, b: c.b - 58, h: c.h - 64, xMax, yMax, xName: `${f.name(r.x)} in ${f.e(r.xe)}`, yName: `${r.y} in ${r.ye}`, kurven: g.gerade ? [{ p: [[0, 0], [xMax, g.m * xMax]], farbe: c.F.gruen }] : [] });
    for (const [x, y] of p) c.kreis(d.x(x), d.y(y), 5, c.F.rot);
  },
});
