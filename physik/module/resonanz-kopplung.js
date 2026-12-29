// Zwei gleiche Pendel mit Federkopplung (kleine Ausschläge, ohne Dämpfung)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const W0 = 2 * Math.PI * 0.8, TM = 12;
const START = { einer: [1, 0], gleich: [1, 1], gegen: [1, -1] };
// Überlagerung aus gleichsinniger und gegensinniger Eigenschwingung
function lage(s, t) {
  const [a, b] = START[s.start], p = ((a + b) / 2) * Math.cos(W0 * t), m = ((a - b) / 2) * Math.cos(W0 * (1 + s.k) * t);
  return [p + m, p - m];
}
export default (el) => sim(el, {
  alt: 'Zwei Pendel sind durch eine Feder verbunden, darunter ihre Auslenkungen über der Zeit.', hoehe: 340, lauf: true,
  wahl: [{ id: 'start', name: 'Start', werte: { einer: 'Ein Pendel', gleich: 'Gleichsinnig', gegen: 'Gegensinnig' }, wert: 'einer' }],
  regler: [{ id: 'k', name: 'Stärke der Kopplung', min: 0.05, max: 0.3, schritt: 0.05, wert: 0.1, text: (k) => (k < 0.1 ? 'schwach' : k < 0.2 ? 'mittel' : 'stark') }],
  geaendert: (s) => { s.t = 0; },
  anzeige: (s) => [['Zeit', `${de(s.t, 1)} s`], ['Energie einmal hin und zurück', s.start === 'einer' ? `${de((2 * Math.PI) / (W0 * s.k), 1)} s` : 'kein Austausch']],
  zeichne(c, s) {
    const F = c.F, [x1, x2] = lage(s, s.t), L = 90, pend = [c.b * 0.3, c.b * 0.7].map((x0, i) => { const w = 0.3 * (i ? x2 : x1); return { x0, x: x0 + L * Math.sin(w), y: 16 + L * Math.cos(w), w }; });
    c.linie(c.b * 0.12, 16, c.b * 0.88, 16, F.text, 4);
    const [a, b] = pend.map((q) => [q.x0 + 55 * Math.sin(q.w), 16 + 55 * Math.cos(q.w)]);
    const n = 18, feder = [a]; for (let i = 1; i < n; i++) feder.push([a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n + (i % 2 ? -5 : 5)]); feder.push(b);
    c.zug(feder, F.metall, 1.8);
    pend.forEach((q, i) => { const farbe = i ? F.tuerkis : F.violett; c.linie(q.x0, 16, q.x, q.y, F.text, 1.8); c.kreis(q.x, q.y, 12, farbe); c.text(`${i + 1}`, q.x, q.y, { farbe: F.karte, fett: true, gr: 12 }); });
    const x0 = 30, br = c.b - x0 - 10, ab = Math.max(0, s.t - TM);
    [[0, 176, F.violett], [1, 264, F.tuerkis]].forEach(([i, y, farbe]) => {
      c.text(`Pendel ${i + 1}`, x0 + 4, y - 36, { gr: 12, fett: true, farbe, aus: 'left' });
      c.linie(x0, y, x0 + br, y, F.grau, 1); c.linie(x0, y - 28, x0, y + 28, F.grau, 1.5);
      c.zug(Array.from({ length: 401 }, (_, j) => (j / 400) * Math.min(TM, s.t)).map((u) => [x0 + (u / TM) * br, y - 26 * lage(s, u + ab)[i]]), farbe, 2);
    });
    for (let u = Math.ceil(ab / 2) * 2; u <= ab + TM; u += 2) c.text(de(u), x0 + ((u - ab) / TM) * br, c.h - 26, { gr: 11, farbe: F.grau });
    c.text('t in s', c.b - 8, c.h - 9, { gr: 12, farbe: F.grau, aus: 'right' });
  },
});
