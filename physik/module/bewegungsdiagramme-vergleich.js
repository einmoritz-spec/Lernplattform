// Zwei Bewegungen in einem Diagramm: Steigung, Vorsprung, Treffpunkt
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const treff = (s) => (s.b > s.a ? s.d / (s.b - s.a) : null);
export default (el) => sim(el, {
  alt: 'Zwei Geraden in einem Weg-Zeit-Diagramm. A startet mit Vorsprung, B startet bei null.', hoehe: () => 300,
  regler: [{ id: 'a', name: 'Tempo von A', min: 0, max: 8, schritt: 1, wert: 2, einheit: 'm/s' }, { id: 'b', name: 'Tempo von B', min: 0, max: 8, schritt: 1, wert: 5, einheit: 'm/s' }, { id: 'd', name: 'Vorsprung von A', min: 0, max: 60, schritt: 10, wert: 40, einheit: 'm' }],
  anzeige: (s) => { const t = treff(s); return [['B holt A ein', t === null ? (s.d === 0 && s.a === s.b ? 'beide gleichauf' : 'nie') : t > 20 ? 'erst nach mehr als 20 s' : `nach ${de(t, 1)} s`], ['Treffpunkt', t !== null && t <= 20 ? `bei ${de(s.b * t, 1)} m` : 'nicht im Bild']]; },
  zeichne(c, s) {
    const t = treff(s);
    const d = c.diagramm({ x: 40, y: 34, b: c.b - 56, h: c.h - 70, xMax: 20, yMax: 220, xName: 't in s', yName: 's in m', kurven: [{ p: [[0, s.d], [20, s.d + 20 * s.a]], farbe: c.F.violett }, { p: [[0, 0], [20, 20 * s.b]], farbe: c.F.orange }], punkte: t !== null && t <= 20 && s.b * t <= 220 ? [{ x: t, y: s.b * t, farbe: c.F.text, r: 6 }] : [] });
    c.kasten(48, 40, 46, 46, c.F.karte, { r: 8, rand: c.F.linie, dicke: 1 });
    [['A', c.F.violett, 53], ['B', c.F.orange, 73]].forEach(([n, f, y]) => { c.linie(56, y, 72, y, f, 4); c.text(n, 82, y, { fett: true }); });
  },
});
