// Kettenreaktion: Regelstäbe bestimmen k, Generation für Generation
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const kVon = (s) => Math.round((1.3 - 0.6 * s.stab / 100) * 100) / 100; // Modell
const MAX = 30;
export default (el) => sim(el, {
  alt: 'Reaktorkern mit Regelstäben und Säulendiagramm der Spaltungen je Generation.', hoehe: (b) => Math.min(360, Math.max(300, b * 0.55)),
  lauf: true,
  regler: [{ id: 'stab', name: 'Regelstäbe eingefahren', min: 0, max: 100, schritt: 5, wert: 50, einheit: '%' }],
  start: (s) => { s.n = [100]; s.u = 0; },
  schritt(s, dt) {
    s.u += dt;
    if (s.u < 0.35) return undefined;
    s.u = 0; s.n.push(s.n.at(-1) * kVon(s));
    if (s.n.length > MAX) { s.fertig = true; return 'halt'; }
    return undefined;
  },
  anzeige: (s) => { const k = kVon(s); return [['Vermehrungsfaktor k', de(k, 2)], ['Spaltungen in Generation ' + (s.n.length - 1), de(s.n.at(-1), 0)], ['Zustand', k > 1 ? 'wächst' : k < 1 ? 'erlischt' : 'gleichbleibend']]; },
  zeichne(c, s) {
    const w = c.b, hk = 108;
    c.kasten(8, 26, w - 16, hk - 26, c.F.wasser, { r: 10, rand: c.F.metall, dicke: 3 });
    const m = Math.max(5, Math.floor((w - 40) / 62)), dx = (w - 32) / m;
    for (let i = 0; i < m; i++) { const x = 16 + i * dx; c.kasten(x + dx * 0.2, 38, dx * 0.22, hk - 48, c.F.gelb, { r: 2 }); c.kasten(x + dx * 0.66, 38, dx * 0.18, ((hk - 48) * s.stab) / 100, c.F.nacht, { r: 2 }); }
    c.text('gelb: Brennstäbe, dunkel: Regelstäbe', w / 2, 13, { gr: 12, farbe: c.F.grau });
    const max = Math.max(200, ...s.n) * 1.05;
    const D = c.diagramm({ x: 52, y: hk + 36, b: w - 66, h: c.h - hk - 72, xMax: MAX, yMax: max, xName: 'Generation', yName: 'Spaltungen' });
    s.n.forEach((n, i) => { const x = D.x(i), y = D.y(n); c.kasten(x - (w - 66) / MAX * 0.35, y, (w - 66) / MAX * 0.7, D.y(0) - y, c.F.orange); });
  },
});
