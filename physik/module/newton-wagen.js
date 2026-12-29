// Wagen mit Zugkraft und Reibung, gleichzeitig entsteht das v(t)-Diagramm
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const acc = (s) => Math.max(0, s.F - s.R) / s.m;
const T = 4;
export default (el) => sim(el, {
  alt: 'Ein Wagen wird von einer Kraft gezogen, darunter das Geschwindigkeit-Zeit-Diagramm.', hoehe: 340, lauf: true,
  regler: [{ id: 'F', name: 'Zugkraft', min: 0, max: 8, schritt: 1, wert: 2, einheit: 'N' }, { id: 'm', name: 'Masse des Wagens', min: 1, max: 4, schritt: 0.5, wert: 2, einheit: 'kg' }, { id: 'R', name: 'Reibungskraft', min: 0, max: 4, schritt: 1, wert: 0, einheit: 'N' }],
  werte: { alt: [] },
  geaendert: (s) => { merke(s); s.halt(); s.t = 0; s.fertig = false; },
  start: (s) => { merke(s); s.lauf = null; },
  schritt: (s) => { s.lauf = [s.F, s.R, s.m]; if (s.t >= T) { s.t = T; s.fertig = true; return 'halt'; } },
  anzeige: (s) => [['Resultierende Kraft', `${Math.max(0, s.F - s.R)} N`], ['Beschleunigung', `${de(acc(s), 2)} m/s²`], ['Geschwindigkeit', `${de(acc(s) * s.t, 1)} m/s`]],
  zeichne(c, s) {
    const a = acc(s), x0 = 44, L = c.b - 60;
    // Bahn und Wagen (die Bahn entspricht 64 m)
    const weg = Math.min(64, 0.5 * a * s.t * s.t), wb = 52, x = 62 + (weg / 64) * Math.max(0, c.b - 62 - wb - 80), y = 86;
    c.linie(8, y + 9, c.b - 8, y + 9, c.F.linie, 3);
    c.kasten(x, y - 26, wb, 26, c.F.violett, { r: 5 }); c.kreis(x + 11, y + 1, 7, c.F.text); c.kreis(x + wb - 11, y + 1, 7, c.F.text);
    c.text(`${de(s.m)} kg`, x + wb / 2, y - 13, { farbe: c.F.karte, fett: true });
    if (s.F) { c.pfeil(x + wb, y - 13, x + wb + s.F * 9, y - 13, c.F.rot); c.text('Zug', x + wb + 4, y - 29, { farbe: c.F.rot, fett: true, aus: 'left' }); }
    const R = Math.min(s.R, s.F);
    if (R) { c.pfeil(x, y - 6, x - R * 9, y - 6, c.F.rot); c.text('Reibung', x - 4, y - 24, { farbe: c.F.rot, fett: true, aus: 'right' }); }
    if (a * s.t > 0.05) { c.pfeil(x + 6, y - 40, x + 6 + Math.min(70, a * s.t * 4), y - 40, c.F.blau); c.text('v', x - 2, y - 40, { farbe: c.F.blau, fett: true, aus: 'right' }); }
    const spitze = Math.max(a, ...s.alt.map((p) => Math.max(0, p[0] - p[1]) / p[2])) * T, vMax = [8, 16, 32].find((v) => v >= spitze) || 32, gerade = (p) => { const q = Math.max(0, p[0] - p[1]) / p[2]; return [[0, 0], [T, q * T]]; };
    const d = c.diagramm({ x: x0, y: 134, b: L, h: c.h - 170, xMax: T, yMax: vMax, xName: 't in s', yName: 'v in m/s', kurven: [...s.alt.map((p) => ({ p: gerade(p), farbe: c.F.grau, dicke: 1.5, strich: [5, 5] })), { p: [[0, 0], [s.t, a * s.t]], farbe: c.F.blau, dicke: 3 }], punkte: [{ x: s.t, y: a * s.t, farbe: c.F.blau }] });
    if (s.alt.length) c.text('gestrichelt: frühere Läufe', d.x(0) + 8, d.y(vMax) + 8, { gr: 11, farbe: c.F.grau, aus: 'left', grund: true });
  },
});
// gelaufene Einstellung als graue Vergleichsgerade merken
function merke(s) { if (s.lauf && !s.alt.some((p) => String(p) === String(s.lauf))) s.alt = [...s.alt, s.lauf].slice(-3); s.lauf = null; }
