// Leiterschleife im Magnetfeld (Blick längs der Drehachse) und die entstehende Spannung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
import { plot } from './induktion-plot.js';
const A = 0.01; // Fläche der Schleife in m²
const scheitel = (s) => s.N * s.B * A * 2 * Math.PI * s.f;
const FENSTER = 4;
export default (el) => sim(el, {
  alt: 'Eine Leiterschleife dreht sich zwischen Nordpol und Südpol. Daneben entsteht die Kurve der Spannung.', hoehe: (b) => (b < 520 ? 380 : 300),
  lauf: 'gleich',
  regler: [{ id: 'f', name: 'Drehfrequenz', min: 0.5, max: 2, schritt: 0.25, wert: 1, einheit: 'Hz' }, { id: 'N', name: 'Windungszahl', min: 100, max: 500, schritt: 100, wert: 400 }, { id: 'B', name: 'Stärke des Feldes', min: 0.1, max: 0.2, schritt: 0.05, wert: 0.2, einheit: 'T' }],
  schalter: [{ id: 'werte', name: 'Scheitelwert und Effektivwert zeigen', wert: true }],
  start: (s) => { s.uhr = 0; s.phi = 0; s.verlauf = [[0, 0]]; for (let i = 0; i < 250; i++) vor(s, 0.01); },
  schritt: (s, dt) => vor(s, dt),
  anzeige: (s) => [['Spannung jetzt', `${de(scheitel(s) * Math.sin(s.phi), 1)} V`], ['Scheitelwert', `${de(scheitel(s), 1)} V`], ['Effektivwert', `${de(scheitel(s) / Math.SQRT2, 1)} V`], ['Periodendauer', `${de(1 / s.f, 2)} s`]],
  zeichne(c, s) {
    const schmal = c.b < 520, gw = schmal ? c.b : c.b * 0.38, gh = schmal ? 170 : c.h;
    const mx = gw / 2, my = gh / 2, r = Math.min(58, gh * 0.33), pw = 34;
    // Polschuhe und Feldlinien
    const l = mx - r - 22, rr = mx + r + 22;
    for (const d of [-0.66, -0.22, 0.22, 0.66]) c.pfeil(l, my + d * r, rr, my + d * r, c.F.grau, { dicke: 1.2 });
    c.kasten(l - pw, my - r - 8, pw, 2 * r + 16, c.F.rot, { r: 4 }); c.kasten(rr, my - r - 8, pw, 2 * r + 16, c.F.gruen, { r: 4 });
    c.text('N', l - pw / 2, my, { farbe: '#fff', fett: true, gr: 18 }); c.text('S', rr + pw / 2, my, { farbe: '#fff', fett: true, gr: 18 });
    // Schleife: zwei Leiter im Querschnitt
    const dx = -Math.sin(s.phi) * r, dy = -Math.cos(s.phi) * r, u = Math.sin(s.phi);
    c.linie(mx - dx, my - dy, mx + dx, my + dy, c.F.braun, 5); c.kreis(mx, my, 4, c.F.text);
    for (const [vz, x, y] of [[1, mx + dx, my + dy], [-1, mx - dx, my - dy]]) {
      c.kreis(x, y, 11, c.F.karte, c.F.text);
      const zu = vz * u; // > 0: Strom kommt auf dich zu
      if (zu > 0.05) c.kreis(x, y, 4, c.F.orange);
      else if (zu < -0.05) { c.linie(x - 5, y - 5, x + 5, y + 5, c.F.orange, 3); c.linie(x - 5, y + 5, x + 5, y - 5, c.F.orange, 3); }
    }
    // Spannung über der Zeit
    const x = schmal ? 36 : gw + 36, y = schmal ? gh + 30 : 30, b = c.b - x - 12, h = c.h - y - 30;
    const us = scheitel(s), T = s.uhr, strich = [7, 5], punktiert = [2, 4];
    const linie = (v) => [[T - FENSTER, v], [T, v]];
    const kurven = [{ p: s.verlauf, farbe: c.F.violett }];
    if (s.werte) kurven.push({ p: linie(us), farbe: c.F.grau, strich, dicke: 1.5 }, { p: linie(us / Math.SQRT2), farbe: c.F.text, strich: punktiert, dicke: 2 });
    const d = plot(c, { x, y, b, h, xMin: T - FENSTER, xMax: T, yMax: 13, yStep: 5, yName: 'u in V', xName: 'Zeit, 1 Kästchen = 1 s', zahlen: false, kurven });
    c.kreis(d.x(T), d.y(us * u), 5, c.F.violett);
    if (s.werte) { const e = c.b - 12, v = y - 14; c.text('U eff', e, v, { aus: 'right', gr: 12 }); c.linie(e - 62, v, e - 42, v, c.F.text, 2, punktiert); c.text('û', e - 74, v, { aus: 'right', fett: true }); c.linie(e - 108, v, e - 88, v, c.F.grau, 1.5, strich); }
  },
});
function vor(s, dt) { s.uhr += dt; s.phi += 2 * Math.PI * s.f * dt; s.verlauf.push([s.uhr, scheitel(s) * Math.sin(s.phi)]); while (s.verlauf[0][0] < s.uhr - FENSTER) s.verlauf.shift(); }
