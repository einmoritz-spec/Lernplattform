// Fluss Φ(t) und Spannung U(t) = −N·ΔΦ/Δt für die beiden Spezialfälle
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const A = 0.002; // 20 cm²
// Verlauf in Einheiten von T: B(t) als Trapez (Anstieg T, halten T, Abfall T, halten T)
const trapez = (u) => (u < 1 ? u : u < 2 ? 1 : u < 3 ? 3 - u : 0);
const steil = (u) => (u < 1 ? 1 : u < 2 ? 0 : u < 3 ? -1 : 0);
const phi = (s, t) => (s.fall === 'feld' ? s.B * A * trapez((t / s.T) % 4) : s.B * A * Math.cos((2 * Math.PI * t) / s.T));
const u = (s, t) => (s.fall === 'feld' ? -s.N * ((s.B * A) / s.T) * steil((t / s.T) % 4) : s.N * s.B * A * ((2 * Math.PI) / s.T) * Math.sin((2 * Math.PI * t) / s.T));
export default (el) => sim(el, {
  alt: 'Zwei Diagramme: oben der magnetische Fluss, unten die Induktionsspannung.', hoehe: () => 360,
  lauf: 'gleich',
  wahl: [{ id: 'fall', name: 'Was ändert sich', werte: { feld: 'B, Fläche fest', dreh: 'Fläche, B fest' }, wert: 'feld' }],
  regler: [
    { id: 'T', name: 'Dauer T (Anstieg bzw. Umdrehung)', min: 0.5, max: 2, schritt: 0.25, wert: 1, einheit: 's' },
    { id: 'B', name: 'größte Flussdichte', min: 0.1, max: 0.5, schritt: 0.1, wert: 0.3, einheit: 'T' },
    { id: 'N', name: 'Windungszahl', min: 100, max: 1000, schritt: 100, wert: 500 },
  ],
  anzeige: (s) => [[s.fall === 'feld' ? '|U| während der Änderung' : 'Scheitelwert von U', `${de(s.N * s.B * A * (s.fall === 'feld' ? 1 : 2 * Math.PI) / s.T, 2)} V`], ['jetzt: Φ', `${de(phi(s, s.t % 8) * 1000, 2)} mVs`], ['jetzt: U', `${de(u(s, s.t % 8), 2)} V`]],
  zeichne(c, s) {
    const x = 46, b = c.b - 60, h = 122, t = s.t % 8;
    const kurve = (f) => { const p = []; for (let i = 0; i <= 640; i++) { const a = i / 80; p.push([a, f(a)]); } return p; };
    const eins = (y, f, yMax, farbe, name) => {
      const d = c.diagramm({ x, y, b, h, xMax: 8, yMin: -yMax, yMax, yName: name, xName: 't in s', kurven: [{ p: kurve(f), farbe }] });
      c.linie(d.x(t), y, d.x(t), y + h, c.F.text, 1, [4, 4]); c.kreis(d.x(t), d.y(f(t)), 5, farbe);
    };
    eins(24, (a) => phi(s, a) * 1000, 1, c.F.tuerkis, 'Φ in mVs');
    const amp = (s.N * s.B * A * (s.fall === 'feld' ? 1 : 2 * Math.PI)) / s.T, top = [0.5, 1, 2, 5, 10, 15].find((v) => v >= amp) || 15;
    eins(200, (a) => u(s, a), top, c.F.violett, 'U in V');
  },
});
