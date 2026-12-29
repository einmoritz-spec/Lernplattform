// Empfangsschwingkreis abstimmen: Resonanzkurve und drei gedachte Sender
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const L = 200e-6, SENDER = [['A', 700], ['B', 1000], ['C', 1400]];
const f0 = (s) => 1 / (2 * Math.PI * Math.sqrt(L * s.C * 1e-12)) / 1000; // kHz
const amp = (s, f) => { const x = f / f0(s); return 1 / Math.sqrt(1 + (s.Q * (x - 1 / x)) ** 2); };
export default (el) => sim(el, {
  alt: 'Resonanzkurve eines Empfangsschwingkreises mit drei Sendern.', hoehe: () => 280,
  regler: [
    { id: 'C', name: 'Drehkondensator C', min: 40, max: 500, schritt: 1, wert: 300, einheit: 'pF' },
    { id: 'Q', name: 'Güte (wenig Verluste = hoch)', min: 10, max: 100, schritt: 10, wert: 40 },
  ],
  anzeige: (s) => [['Eigenfrequenz f₀ (L = 200 µH)', `${de(f0(s), 0)} kHz`], ...SENDER.map(([n, f]) => [`Sender ${n}, ${f} kHz`, `${de(amp(s, f) * 100, 0)} %`])],
  zeichne(c, s) {
    const x = 42, y = 30, b = c.b - 56, h = c.h - 76;
    const p = []; for (let f = 500; f <= 1700; f += 2) p.push([f, amp(s, f) * 100]);
    const d = c.diagramm({ x, y, b, h, xMin: 500, xMax: 1700, yMax: 120, yName: 'Empfang in %', xName: 'f in kHz', kurven: [{ p, farbe: c.F.blau }] });
    for (const [n, f] of SENDER) { const a = amp(s, f) * 100; c.linie(d.x(f), d.y(0), d.x(f), d.y(100), c.F.grau, 1, [4, 4]); c.linie(d.x(f), d.y(0), d.x(f), d.y(a), c.F.violett, 6); c.text(n, d.x(f), d.y(110), { fett: true, grund: true }); }
  },
});
