// Stabmagnet und Spule. Fluss aus einem Modell (Magnet und Spule in Scheiben), Spannung aus seiner Änderung.
// Vorzeichen: U > 0 heißt, das linke Spulenende ist ein Nordpol (lenzsche Regel).
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { plot } from './induktion-plot.js';
// x: Mitte des Magneten, gemessen von der Spulenmitte, in cm. Ergebnis 0 … 1
const form = (x) => { let q = 0; for (let m = -3.5; m <= 3.5; m++) for (let w = -3; w <= 3; w++) q += (1 + ((x + m - w) / 2) ** 2) ** -1.5; return q; };
const Q0 = form(0), PHI = { schwach: 5e-5, stark: 1e-4 }; // größter Fluss durch eine Windung in Wb
const phi = (s, x) => (s.pol === 'n' ? 1 : -1) * PHI[s.magnet] * (form(x) / Q0);
const LINKS = -14, DAUER = 6;
// hinein, warten, heraus, warten
const bahn = (u) => { const g = (a) => (1 - Math.cos(Math.PI * a)) / 2; return u < 0.3 ? LINKS * (1 - g(u / 0.3)) : u < 0.5 ? 0 : u < 0.8 ? LINKS * g((u - 0.5) / 0.3) : LINKS; };
const spannung = (s) => s.N * ((phi(s, s.x + 0.01) - phi(s, s.x - 0.01)) / 0.02) * s.v; // in V
export default (el) => sim(el, {
  alt: 'Ein Stabmagnet bewegt sich in eine Spule. Ein Messgerät und ein Diagramm zeigen die Induktionsspannung.', hoehe: (b) => Math.min(380, Math.max(360, b * 0.62)),
  lauf: 'gleich',
  wahl: [{ id: 'art', name: 'Magnet bewegen', werte: { auto: 'Von selbst', hand: 'Mit dem Finger' }, wert: 'auto' }, { id: 'pol', name: 'Pol voran', werte: { n: 'Nordpol', s: 'Südpol' }, wert: 'n' }, { id: 'magnet', name: 'Magnet', werte: { schwach: 'Schwach', stark: 'Stark' }, wert: 'stark' }],
  regler: [{ id: 'N', name: 'Windungszahl', min: 300, max: 1200, schritt: 300, wert: 600 }, { id: 'tempo', name: 'Tempo (von selbst)', min: 0.5, max: 2, schritt: 0.5, wert: 1, text: (v) => `${de(v)}-fach` }],
  start: (s) => { s.u = 0; s.x = bahn(0); s.alt = s.x; s.v = 0; s.verlauf = []; s.uhr = 0; },
  schritt: (s, dt) => {
    if (!dt) return;
    if (s.art === 'auto') { s.u = (s.u + (dt * s.tempo) / DAUER) % 1; const neu = bahn(s.u); s.v = (neu - s.x) / dt; s.x = neu; }
    else { s.v += ((s.x - s.alt) / dt - s.v) * Math.min(1, dt * 5); }
    s.alt = s.x; s.uhr += dt; s.verlauf.push([s.uhr, spannung(s) * 1000]); while (s.verlauf[0][0] < s.uhr - 6 && s.verlauf.length > 1) s.verlauf.shift();
  },
  geaendert: (s, id) => { if (id === 'pol' || id === 'magnet' || id === 'N') s.verlauf = []; },
  zieh: (s, x, y, art, c) => {
    if (art === 'an') { s.art = 'hand'; s.alt = s.x; s.los(); }
    if (art !== 'ab') { const g = geo(c); s.x = Math.max(LINKS, Math.min(0, (x - g.mx) / g.k)); }
  },
  anzeige: (s) => { const U = spannung(s) * 1000; return [['Spannung', `${de(Math.abs(U) < 0.5 ? 0 : U, 0)} mV`], ['Linkes Spulenende', Math.abs(U) < 5 ? 'kein Pol' : U > 0 ? 'Nordpol' : 'Südpol']]; },
  zeichne(c, s) {
    const g = geo(c), { k, mx, my } = g, U = spannung(s) * 1000, an = Math.abs(U) >= 5;
    const R = 2.2 * k, halb = 3.5 * k, n = 3 + s.N / 150, ex = R * 0.32;
    const wx = (i) => mx - halb + (i + 0.5) * ((2 * halb) / n);
    const bogen = (x, von, bis) => { c.ctx.beginPath(); c.ctx.ellipse(x, my, ex, R, 0, von, bis); c.ctx.strokeStyle = c.F.braun; c.ctx.lineWidth = 3; c.ctx.stroke(); };
    for (let i = 0; i < n; i++) bogen(wx(i), Math.PI / 2, Math.PI * 1.5);
    // Magnet
    const ml = 8 * k, mh = 1.7 * k, x0 = mx + s.x * k - ml / 2;
    const vorn = s.pol === 'n' ? ['N', c.F.rot] : ['S', c.F.gruen], hinten = s.pol === 'n' ? ['S', c.F.gruen] : ['N', c.F.rot];
    c.kasten(x0, my - mh / 2, ml / 2, mh, hinten[1]); c.kasten(x0 + ml / 2, my - mh / 2, ml / 2, mh, vorn[1]);
    c.text(hinten[0], x0 + ml * 0.2, my, { farbe: '#fff', fett: true, gr: 15 }); c.text(vorn[0], x0 + ml * 0.8, my, { farbe: '#fff', fett: true, gr: 15 });
    for (let i = 0; i < n; i++) bogen(wx(i), -Math.PI / 2, Math.PI / 2);
    // Stromrichtung auf der Vorderseite der Windungen: nach oben, wenn links ein Nordpol ist
    if (an) { const d = U > 0 ? -1 : 1; for (const i of [1, Math.floor(n) - 1]) c.pfeil(wx(i) + ex, my - d * 15, wx(i) + ex, my + d * 15, c.F.orange, { dicke: 4 }); }
    if (an) { c.text(U > 0 ? 'N' : 'S', mx - halb - 2, my - R - 14, { fett: true, gr: 16, farbe: U > 0 ? c.F.rot : c.F.gruen, grund: true }); c.text(U > 0 ? 'S' : 'N', mx + halb + 2, my - R - 14, { fett: true, gr: 16, farbe: U > 0 ? c.F.gruen : c.F.rot, grund: true }); }
    // Leitungen und Messgerät
    const zx = mx, r = 38, gy = my + R + 62;
    for (const [von, zu] of [[wx(0), zx - 30], [wx(Math.ceil(n) - 1), zx + 30]]) c.zug([[von, my + R], [von, my + R + 8], [zu, my + R + 8], [zu, gy - r - 8]], c.F.braun, 2);
    c.kasten(zx - r - 8, gy - r - 8, 2 * r + 16, r + 20, c.F.grund, { r: 8, rand: c.F.text });
    for (let i = -2; i <= 2; i++) { const a = i * 0.45; c.linie(zx + Math.sin(a) * (r - 6), gy - Math.cos(a) * (r - 6), zx + Math.sin(a) * r, gy - Math.cos(a) * r, c.F.grau, i ? 1.5 : 3); }
    const a = Math.max(-1.05, Math.min(1.05, U / 250));
    c.linie(zx, gy, zx + Math.sin(a) * (r - 4), gy - Math.cos(a) * (r - 4), c.F.violett, 3); c.kreis(zx, gy, 4, c.F.text);
    c.text('mV', zx - r + 6, gy + 2, { gr: 12 });
    // Diagramm der letzten 6 Sekunden
    const voll = Math.max(200, ...s.verlauf.map((p) => Math.abs(p[1]))), top = Math.ceil(voll / 200) * 200, T = Math.max(6, s.uhr);
    plot(c, { x: 44, y: g.dy, b: c.b - 58, h: c.h - g.dy - 18, xMin: T - 6, xMax: T, yMax: top, yStep: top / 2, yName: 'U in mV', xName: 'Zeit, 1 Kästchen = 1 s', zahlen: false, kurven: [{ p: s.verlauf, farbe: c.F.violett }] });
  },
});
function geo(c) { const b = Math.min(c.b, 620), x0 = (c.b - b) / 2, k = Math.min((b * 0.72) / 18.3, 16); return { k, mx: x0 + b * 0.73, my: 66, dy: c.h - 140 }; }
