// Bläschen der Wasserpest: begrenzende Faktoren Licht, Kohlenstoffdioxid, Temperatur
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const lt = (l) => l / (l + 18), ct = (c) => c / (c + 0.045), tt = (t) => t >= 45 ? 0 : t <= 30 ? Math.exp(-(((t - 30) / 14) ** 2)) : Math.exp(-(((t - 30) / 8) ** 2));
const rate = (l, c, t) => 90 * Math.min(l / 45, c / 0.12 * 0.95, 1.05 * tt(t), 1) * (0.8 + 0.2 * lt(l) * ct(c));
const grenze = (s) => { const f = { Licht: s.licht / 45, Kohlenstoffdioxid: s.co2 / 0.12 * 0.95, Temperatur: 1.05 * tt(s.temp) }, k = Object.keys(f).sort((a, b) => f[a] - f[b])[0]; return f[k] >= 0.98 ? 'keiner, fast das Maximum' : k; };
export default (el) => sim(el, {
  alt: 'Wasserpest im Becherglas mit Lampe und Kurve der Fotosynthese', hoehe: 320, lauf: 'gleich',
  regler: [{ id: 'licht', name: 'Lichtstärke', min: 0, max: 100, schritt: 5, wert: 30, einheit: '%' }, { id: 'co2', name: 'Kohlenstoffdioxid', min: 0, max: 0.2, schritt: 0.01, wert: 0.04, einheit: '%' }, { id: 'temp', name: 'Temperatur', min: 5, max: 45, schritt: 1, wert: 20, einheit: '°C' }],
  start: (s) => { s.b = []; s.n = 0; },
  schritt(s, dt) { s.n += rate(s.licht, s.co2, s.temp) / 60 * dt * 3; while (s.n > 1) { s.n--; s.b.push([Math.random(), Math.random() * 0.5]); } s.b = s.b.map(([x, y]) => [x, y + dt * 0.5]).filter((b) => b[1] < 1); },
  zeichne(c, s) {
    const F = c.F, w = Math.min(170, c.b * 0.36), x = 12, y = 70, h = c.h - y - 14;
    c.ctx.globalAlpha = 0.1 + s.licht / 130; c.zug([[x + w / 2 - 14, 30], [x + w / 2 + 14, 30], [x + w, y + 20], [x, y + 20]], F.gelb, 0, { zu: true, fuell: F.gelb }); c.ctx.globalAlpha = 1;
    c.kasten(x + w / 2 - 20, 12, 40, 18, F.metall, { r: 5 }); c.kasten(x, y + 18, w, h - 18, F.wasser, { r: 6 }); c.zug([[x, y], [x, y + h], [x + w, y + h], [x + w, y]], F.metall, 3);
    for (const k of [-0.22, 0, 0.22]) { const mx = x + w / 2 + k * w; const st = Array.from({ length: 12 }, (_, i) => [mx + Math.sin(i / 2 + k * 9) * 5, y + h - 4 - i * h * 0.055]); c.zug(st, F.gruen, 3); for (const [a, b] of st) { c.linie(a, b, a - 11, b - 6, F.gruen, 3); c.linie(a, b, a + 11, b - 6, F.gruen, 3); } }
    for (const [a, b] of s.b || []) c.kreis(x + w * (0.22 + a * 0.56), y + h - 20 - b * (h - 42), 3, F.karte, F.blau, 1.2);
    const p = Array.from({ length: 51 }, (_, i) => [i * 2, rate(i * 2, s.co2, s.temp)]), dx = x + w + 42;
    c.diagramm({ x: dx, y: 40, b: c.b - dx - 14, h: c.h - 92, xMax: 100, yMax: 100, xName: 'Licht in %', yName: 'Bläschen je Minute', kurven: [{ p, farbe: F.gruen }], punkte: [{ x: s.licht, y: rate(s.licht, s.co2, s.temp), farbe: F.rot, r: 6 }] });
  },
  anzeige: (s) => [['Bläschen je Minute', String(Math.round(rate(s.licht, s.co2, s.temp)))], ['Begrenzender Faktor', grenze(s)]],
});
