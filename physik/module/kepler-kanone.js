// Newtons Kanone: waagerechter Start in 400 km Höhe, Bahn numerisch berechnet
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const GM = 3.986e14, R = 6.371e6, r0 = R + 4e5;
const vK = Math.sqrt(GM / r0), vF = Math.SQRT2 * vK; // Kreis- und Fluchtgeschwindigkeit in dieser Höhe
function bahn(v) {
  let x = 0, y = r0, vx = v, vy = 0, w = 0; const p = [[x, y]];
  for (let i = 0; i < 20000; i++) {
    const r = Math.hypot(x, y), dt = Math.min(60, 4 * (r / r0) ** 1.5), a = -GM / r ** 3;
    vx += a * x * dt / 2; vy += a * y * dt / 2; const ax = x, ay = y; x += vx * dt; y += vy * dt;
    const r2 = Math.hypot(x, y), a2 = -GM / r2 ** 3; vx += a2 * x * dt / 2; vy += a2 * y * dt / 2;
    w += Math.atan2(ay * x - ax * y, ax * x + ay * y); p.push([x, y]);
    if (r2 < R) return { p, art: 'Aufprall auf die Erde' };
    if (w >= 2 * Math.PI) break;
    if (r2 > 12 * R) break;
  }
  const art = v >= vF - 5 ? (v > vF + 60 ? 'Hyperbel: kommt nicht zurück' : 'etwa Parabel: kommt nicht zurück') : Math.abs(v - vK) < 60 ? 'Kreisbahn' : 'Ellipse';
  return { p, art };
}
export default (el) => sim(el, {
  alt: 'Die Erde und die Bahn eines waagerecht abgeschossenen Geschosses.', hoehe: (b) => Math.min(370, Math.max(300, b * 0.6)),
  regler: [{ id: 'v', name: 'Startgeschwindigkeit', min: 5, max: 12, schritt: 0.05, wert: 6, einheit: 'km/s' }],
  anzeige: (s) => [['Bahn', bahn(s.v * 1000).art], ['Kreisbahn hier bei', `${de(vK / 1000, 2)} km/s`], ['Flucht ab', `${de(vF / 1000, 2)} km/s`]],
  zeichne(c, s) {
    const { p } = bahn(s.v * 1000);
    // Ausschnitt: so groß, dass Erde und (begrenzt) die Bahn Platz haben
    const nah = p.filter(([x, y]) => Math.hypot(x, y) < 5 * R);
    const xs = [-R, R, ...nah.map((q) => q[0])], ys = [-R, r0, ...nah.map((q) => q[1])];
    const x1 = Math.min(...xs), x2 = Math.max(...xs), y1 = Math.min(...ys), y2 = Math.max(...ys);
    const k = Math.min((c.b - 30) / (x2 - x1), (c.h - 40) / (y2 - y1));
    const X = (x) => c.b / 2 + (x - (x1 + x2) / 2) * k, Y = (y) => c.h / 2 + 8 - (y - (y1 + y2) / 2) * k;
    c.kreis(X(0), Y(0), R * k, c.F.blau);
    c.zug(p.map(([x, y]) => [X(x), Y(y)]), c.F.orange, 2.5);
    c.pfeil(X(0), Y(r0), X(0) + s.v * 4.5, Y(r0), c.F.blau, { dicke: 3 });
    c.kreis(X(0), Y(r0), 5, c.F.text);
    c.text('Start', X(0) - 8, Y(r0) - 12, { aus: 'right', gr: 12, grund: true });
    c.text('Erde', X(0), Y(0), { farbe: c.F.karte, fett: true });
  },
});
