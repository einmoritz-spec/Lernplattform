// Störungen: Die Nadel folgt der Summe aus Erdfeld und dem Feld eines Gegenstands in der Nähe
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const ERDE = 20; // waagerechter Anteil des Erdfelds in Mitteleuropa, Mikrotesla
// Stärke als magnetisches Moment in Am² (typische Beispielwerte), Gegenstand liegt östlich, Nordpol zum Kompass gedreht (nach Westen)
const DINGE = { magnet: ['kleiner Magnet', 0.1], laut: ['Lautsprecher', 1], handy: ['Handyhülle mit Magnet', 0.3] };
const winkel = (s) => { const b = (2e-7 * 2 * DINGE[s.ding][1]) / (s.d / 100) ** 3 * 1e6; return (Math.atan2(b, ERDE) * 180) / Math.PI; }; // Ablenkung nach Westen

export default (el) => sim(el, {
  alt: 'Ein Kompass, daneben ein magnetischer Gegenstand. Die Nadel wird umso stärker abgelenkt, je näher er liegt.', hoehe: (b) => Math.min(290, Math.max(240, b * 0.46)),
  wahl: [{ id: 'ding', name: 'Gegenstand', werte: Object.fromEntries(Object.entries(DINGE).map(([k, v]) => [k, v[0]])), wert: 'magnet' }],
  regler: [{ id: 'd', name: 'Abstand vom Kompass', min: 10, max: 100, schritt: 1, wert: 30, einheit: 'cm' }],
  zieh: (s, x, y, art, c) => { if (art !== 'ab') { const x0 = Math.min(c.b * 0.25, 130), nah = x0 + Math.min(x0 - 16, c.h * 0.33) + 18; s.d = Math.max(10, Math.min(100, Math.round(10 + ((x - nah) / (c.b - 18 - nah)) * 90))); } }, ziehAchse: 'x',
  anzeige: (s) => [['Fehler des Kompasses', `${de(winkel(s), 0)}°`]],
  zeichne(c, s) {
    const x0 = Math.min(c.b * 0.25, 130), cy = c.h / 2 - 6, r = Math.min(x0 - 16, c.h * 0.33), a = (winkel(s) * Math.PI) / 180;
    c.kreis(x0, cy, r, c.F.grund, c.F.text, 2.5);
    for (const [n, x, y] of [['N', 0, -1], ['O', 1, 0], ['S', 0, 1], ['W', -1, 0]]) c.text(n, x0 + x * (r - 11), cy + y * (r - 11), { fett: true, gr: 12, farbe: c.F.grau });
    c.linie(x0, cy - r, x0, cy - r - 14, c.F.grau, 1.5, [4, 4]); c.text('Norden', x0, cy - r - 24, { gr: 12 });
    const spitze = (w, f) => { const sx = -Math.sin(w), sy = -Math.cos(w), l = r - 20; c.zug([[x0 + sx * l, cy + sy * l], [x0 - sy * 7, cy + sx * 7], [x0 + sy * 7, cy - sx * 7]], f, 0, { zu: true, fuell: f }); };
    spitze(a, c.F.rot); spitze(a + Math.PI, c.F.metall); c.kreis(x0, cy, 4, c.F.text);
    const nah = x0 + r + 18, x = nah + ((c.b - 18 - nah) * (s.d - 10)) / 90;
    c.kasten(x - 18, cy - 13, 18, 26, c.F.rot); c.kasten(x, cy - 13, 18, 26, c.F.gruen);
    c.text('N', x - 9, cy, { farbe: c.F.karte, fett: true }); c.text('S', x + 9, cy, { farbe: c.F.karte, fett: true });
    c.text(DINGE[s.ding][0], Math.min(x, c.b - 70), cy - 28, { gr: 12 });
    const y = c.h - 30; c.linie(x0, y, x, y, c.F.text, 1.5); c.linie(x0, y - 6, x0, y + 6); c.linie(x, y - 6, x, y + 6);
    c.text(`${s.d} cm`, (x0 + x) / 2, y + 15, {});
  },
});
