// Schiefer Wurf, gestrichelt ohne Luft, durchgezogen mit Luftwiderstand F = k·m·v²
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81;
function bahn(s, k) {
  const a = (s.a * Math.PI) / 180, dt = 0.002;
  let x = 0, y = s.h, vx = s.v * Math.cos(a), vy = s.v * Math.sin(a), H = y, t = 0;
  const p = [[x, y]];
  while (y >= 0 && t < 20) {
    // Halbschrittverfahren
    const u = Math.hypot(vx, vy), mx = vx - (k * u * vx * dt) / 2, my = vy - ((G + k * u * vy) * dt) / 2, um = Math.hypot(mx, my);
    const nx = x + mx * dt, ny = y + my * dt;
    vx -= k * um * mx * dt; vy -= (G + k * um * my) * dt;
    if (ny < 0) { x += ((nx - x) * y) / (y - ny); y = 0; p.push([x, 0]); break; }
    x = nx; y = ny; H = Math.max(H, y); t += dt; p.push([x, y]);
  }
  return { p, w: x, H, t };
}
export default (el) => sim(el, {
  alt: 'Bahnen eines schiefen Wurfs ohne und mit Luftwiderstand.', hoehe: (b) => (b < 500 ? 230 : 300),
  regler: [{ id: 'v', name: 'Abwurfgeschwindigkeit', min: 5, max: 25, schritt: 1, wert: 20, einheit: 'm/s' }, { id: 'a', name: 'Abwurfwinkel', min: 0, max: 85, schritt: 1, wert: 45, text: (v) => `${v}°` }, { id: 'h', name: 'Abwurfhöhe', min: 0, max: 10, schritt: 0.5, wert: 0, einheit: 'm' }, { id: 'k', name: 'Luftwiderstand', min: 0, max: 0.2, schritt: 0.005, wert: 0.015, text: (k) => (k ? `k = ${de(k)} 1/m` : 'keiner') }],
  anzeige: (s) => { const o = bahn(s, 0), l = bahn(s, s.k); return [['Weite ohne Luft', `${de(o.w, 1)} m`], ['Weite mit Luft', `${de(l.w, 1)} m`], ['Höchster Punkt mit Luft', `${de(l.H, 1)} m`]]; },
  zeichne(c, s) {
    const F = c.F, o = bahn(s, 0), l = bahn(s, s.k);
    // fester Maßstab in Stufen, damit man Änderungen sieht
    const wMax = [20, 40, 70].find((q) => o.w <= q && o.H <= q * 0.55) || Math.ceil(Math.max(o.w, o.H / 0.55) / 10) * 10;
    const k = Math.min((c.b - 52) / wMax, (c.h - 70) / (wMax * 0.55)), x0 = 36, y0 = c.h - 36;
    const X = (x) => x0 + x * k, Y = (y) => y0 - y * k;
    const d = wMax <= 20 ? 5 : wMax <= 40 ? 10 : wMax <= 80 ? 20 : 50;
    for (let q = 0; X(q) <= c.b - 12; q += d) { c.linie(X(q), y0, X(q), y0 + 5, F.grau, 1.5); c.text(`${q}`, X(q), y0 + 15, { gr: 11, farbe: F.grau }); }
    for (let q = d; Y(q) > 24; q += d) { c.linie(x0, Y(q), c.b - 8, Y(q), F.fein, 1); c.text(`${q}`, x0 - 6, Y(q), { gr: 11, farbe: F.grau, aus: 'right' }); }
    c.linie(x0, y0, c.b - 8, y0, F.text, 2); c.linie(x0, y0, x0, 16, F.grau, 1.5);
    c.text('x in m', c.b - 8, c.h - 8, { gr: 12, farbe: F.grau, aus: 'right' });
    c.zug(o.p.map(([x, y]) => [X(x), Y(y)]), F.grau, 2, { strich: [5, 5] });
    c.zug(l.p.map(([x, y]) => [X(x), Y(y)]), F.violett, 3);
    const a = (s.a * Math.PI) / 180, len = 18 + s.v * 1.6;
    c.pfeil(X(0), Y(s.h), X(0) + len * Math.cos(a), Y(s.h) - len * Math.sin(a), F.blau, { dicke: 3 });
    c.text('gestrichelt: ohne Luft', c.b - 8, 12, { gr: 12, farbe: F.grau, aus: 'right' });
  },
});
