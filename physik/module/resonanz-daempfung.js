// Freie gedämpfte Schwingung mit Einhüllender
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const A = 5, W0 = 2 * Math.PI; // Amplitude in cm, ohne Dämpfung T = 1 s
export default (el) => sim(el, {
  alt: 'Diagramm einer gedämpften Schwingung mit abklingender Einhüllender.', hoehe: 260,
  regler: [{ id: 'd', name: 'Abklingkonstante δ', min: 0, max: 1.5, schritt: 0.05, wert: 0.3, einheit: '1/s' }],
  schalter: [{ id: 'h', name: 'Einhüllende zeigen', wert: true }],
  anzeige: (s) => { const T = (2 * Math.PI) / Math.sqrt(W0 * W0 - s.d * s.d); return [['Periodendauer', `${de(T, 3)} s`], ['Maximum zu Maximum', `mal ${de(Math.exp(-s.d * T), 2)}`], ['Amplitude halb nach', s.d ? `${de(Math.LN2 / s.d, 1)} s` : 'nie']]; },
  zeichne(c, s) {
    const F = c.F, w = Math.sqrt(W0 * W0 - s.d * s.d), n = Array.from({ length: 401 }, (_, i) => i / 50);
    const D = c.diagramm({ x: 32, y: 30, b: c.b - 44, h: c.h - 64, xMax: 8, yMax: 6, yMin: -6, xName: 't in s', yName: 'y in cm' });
    if (s.h) for (const v of [1, -1]) c.zug(n.map((t) => [D.x(t), D.y(v * A * Math.exp(-s.d * t))]), F.orange, 2, { strich: [6, 4] });
    c.zug(n.map((t) => [D.x(t), D.y(A * Math.exp(-s.d * t) * Math.sin(w * t))]), F.violett, 2.5);
  },
});
