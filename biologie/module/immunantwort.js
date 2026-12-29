// Erste und zweite Immunantwort, mit und ohne Impfung (vereinfachter Verlauf)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
const T1 = 5, T2 = 50, sm = (x) => { const q = Math.max(0, Math.min(1, x)); return q * q * (3 - 2 * q); };
const ab = (t, v, z, h, r, rest) => (t < v ? 0 : t < z ? h * sm((t - v) / (z - v)) : rest + (h - rest) * Math.exp(-(t - z) / r)), er = (t, z, e, h) => (t < 0 || t > e ? 0 : t < z ? h * sm(t / z) : h * (1 - sm((t - z) / (e - z))));
const F1 = { zwei: ['Infektion', 'gleicher Erreger'], impf: ['Impfung', 'Infektion'], neu: ['Infektion', 'anderer Erreger'] };
const A = (s, t) => ab(t - T1, 5, 14, 24, 16, 5) + (s.fall === 'neu' ? 0 : ab(t - T2, 1.5, 8, 90, 30, 30)), A2 = (s, t) => (s.fall === 'neu' ? ab(t - T2, 5, 14, 24, 16, 5) : 0), E = (s, t) => (s.fall === 'impf' ? 0 : er(t - T1, 8, 17, 95)) + (s.fall === 'neu' ? er(t - T2, 8, 17, 95) : er(t - T2, 2.5, 6, 14));
export default (el) => sim(el, {
  alt: 'Verlauf von Krankheitserregern und Antikörpern bei zwei Kontakten', hoehe: 330, lauf: true, tempo: 9,
  wahl: [{ id: 'fall', name: 'Ablauf', werte: { zwei: 'Zweimal gleich', impf: 'Erst Impfung', neu: 'Neuer Erreger' }, wert: 'zwei' }],
  start: (s) => { s.t = 0; }, geaendert: (s) => { s.t = 0; }, schritt: (s) => (s.t >= 95 ? 'halt' : undefined),
  zeichne(c, s) {
    const F = c.F, d = { x: 36, y: 66, b: c.b - 48, h: c.h - 116 }, X = (t) => d.x + t / 95 * d.b, k = (f) => Array.from({ length: Math.floor(s.t * 2) + 1 }, (_, i) => [i / 2, f(s, i / 2)]);
    c.text('Erreger im Körper', 10, 14, { aus: 'left', fett: true, farbe: F.rot }); c.text('Antikörper', 142, 14, { aus: 'left', fett: true, farbe: F.blau }); if (s.fall === 'neu') c.text('neue Sorte', 226, 14, { aus: 'left', fett: true, farbe: F.gruen });
    c.diagramm({ ...d, xMax: 95, yMax: 125, xName: 'Tage', kurven: [{ p: k(E), farbe: F.rot, dicke: 3 }, { p: k(A), farbe: F.blau, dicke: 3 }, ...(s.fall === 'neu' ? [{ p: k(A2), farbe: F.gruen, dicke: 3 }] : [])] });
    [T1, T2].forEach((t, i) => { c.linie(X(t), d.y - 8, X(t), d.y + d.h, F.orange, 2, [4, 4]); c.text(F1[s.fall][i], X(t) - (i ? 0 : 6), d.y - 18, { fett: true, farbe: F.orange, aus: i ? 'center' : 'left', gr: 12.5, grund: true }); });
  },
  anzeige: (s) => { const e = E(s, s.t); return [['Tag', String(Math.floor(s.t))], ['Zustand', e > 30 ? 'krank' : s.t < T1 ? 'gesund, ohne Schutz' : e > 1 ? 'kaum Beschwerden' : 'gesund'], ['Gedächtniszellen', s.t > T1 + 10 ? 'vorhanden' : 'keine']]; },
});
