// Abschirmung mit Zählrohr: Impulse sind zufällig, die Nullrate kommt immer dazu (Modellwerte)
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const NULL = 24, VOLL = 600; // Impulse je Minute
const DICHTE = { papier: 0.8, alu: 2.7, blei: 11.3 }; // g/cm³
// Anteil, der durchkommt. d in mm
export function durch(art, stoff, d) {
  if (stoff === 'nichts') return 1;
  const mm = stoff === 'papier' ? 0.1 : d;
  if (mm === 0) return 1;
  if (art === 'a') return 0;
  const m = (DICHTE[stoff] * mm) / 10; // g/cm²
  if (art === 'b') return Math.max(0, 1 - m / 1.1) ** 2;
  return 0.5 ** (mm / { papier: 80, alu: 34, blei: 6.5 }[stoff]);
}
const poisson = (l) => { let n = 0, p = Math.exp(-l), s = p, u = Math.random(); while (u > s && n < 200) { n++; p *= l / n; s += p; } return n; };
export default (el) => sim(el, {
  alt: 'Ein radioaktives Präparat, davor eine Abschirmung, dahinter ein Zählrohr, das die Impulse zählt.', hoehe: (b) => Math.max(190, Math.min(260, b * 0.4)),
  lauf: 'gleich', tempo: 5,
  wahl: [{ id: 'art', name: 'Strahlung', werte: { a: 'Alpha', b: 'Beta', g: 'Gamma' }, wert: 'b' }, { id: 'stoff', name: 'Abschirmung', werte: { nichts: 'keine', papier: 'Papier', alu: 'Alu', blei: 'Blei' }, wert: 'nichts' }],
  regler: [{ id: 'd', name: 'Dicke von Alu oder Blei', min: 0, max: 30, schritt: 0.5, wert: 2, einheit: 'mm' }],
  start: (s) => { s.n = 0; s.zeit = 0; s.alt = 0; },
  geaendert: (s) => { s.n = 0; s.zeit = 0; },
  schritt: (s, dt) => { s.zeit += dt; s.n += poisson(((NULL + VOLL * durch(s.art, s.stoff, s.d)) / 60) * dt); },
  anzeige: (s) => { const rate = s.zeit > 0.5 ? (s.n / s.zeit) * 60 : null; return [['Messzeit', `${de(s.zeit || 0, 0)} s`], ['Impulse', String(s.n || 0)], ['je Minute', rate === null ? 'läuft' : de(rate, 0)], ['ohne Nullrate (24)', rate === null ? 'läuft' : de(Math.max(0, rate - NULL), 0)]]; },
  zeichne(c, s) {
    const m = c.h / 2, x0 = c.b * 0.14, x1 = c.b * 0.74, xm = (x0 + x1) / 2;
    const d = s.stoff === 'nichts' ? 0 : s.stoff === 'papier' ? 0.1 : s.d;
    const w = d === 0 ? 0 : Math.max(3, (d / 30) * (x1 - x0) * 0.55), T = durch(s.art, s.stoff, s.d);
    c.kasten(6, m - 22, x0 - 6, 44, c.F.gelb, { r: 6 });
    c.kasten(x1, m - 30, c.b - x1 - 6, 60, c.F.metall, { r: 8 });
    if (w) c.kasten(xm - w / 2, m - 52, w, 104, { papier: c.F.braun, alu: c.F.metall, blei: c.F.grau }[s.stoff], { rand: c.F.text, dicke: 1 });
    const farbe = { a: c.F.rot, b: c.F.blau, g: c.F.violett }[s.art];
    for (let i = 0; i < 18; i++) {
      const u = (s.t * 0.11 + i * 0.381) % 1, x = x0 + u * (x1 - x0), y = m + ((i % 7) - 3) * 9 * (0.3 + u);
      if (w && x > xm - w / 2 && ((i * 0.6180339) % 1) >= T) continue;
      if (s.art === 'g') c.zug([0, 1, 2, 3, 4].map((k) => [x - 12 + k * 3, y + (k % 2 ? -3 : 3)]), farbe, 2); else c.kreis(x, y, s.art === 'a' ? 5 : 3, farbe);
    }
    c.text('Präparat', 6, m + 40, { aus: 'left', grund: true }); c.text('Zählrohr', c.b - 6, m + 46, { aus: 'right', grund: true });
    if (w) c.text(s.stoff === 'papier' ? 'Papier' : `${de(s.d, 1)} mm ${s.stoff === 'alu' ? 'Alu' : 'Blei'}`, xm, c.h - 12, { grund: true });
  },
});
