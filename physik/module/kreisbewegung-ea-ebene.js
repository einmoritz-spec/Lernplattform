// Klotz auf der geneigten Ebene mit Haft- und Gleitreibung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const G = 9.81, M = 2;
const lage = (s) => {
  const a = (s.w * Math.PI) / 180, FH = M * G * Math.sin(a), FN = M * G * Math.cos(a), rutscht = Math.tan(a) > s.mh + 1e-9;
  const FR = rutscht ? s.mg * FN : FH;
  return { a, FH, FN, FR, rutscht, b: (FH - FR) / M };
};
// Formelzeichen mit tiefgestelltem Index
const fz = (c, z, i, x, y, farbe) => { c.text(z, x, y, { farbe, fett: true, aus: 'right' }); c.text(i, x, y + 4, { farbe, fett: true, gr: 10, aus: 'left' }); };
export default (el) => sim(el, {
  alt: 'Ein Klotz auf einer geneigten Ebene mit Pfeilen für Gewichtskraft, Normalkraft, Hangabtriebskraft und Reibungskraft.', hoehe: 320,
  regler: [{ id: 'w', name: 'Neigungswinkel', min: 0, max: 45, schritt: 1, wert: 20, text: (v) => `${v}°` }, { id: 'mh', name: 'Haftreibungszahl', min: 0.1, max: 0.9, schritt: 0.05, wert: 0.5 }, { id: 'mg', name: 'Gleitreibungszahl', min: 0.05, max: 0.9, schritt: 0.05, wert: 0.35 }],
  geaendert: (s, id) => { if (id === 'mh' && s.mg > s.mh) s.regler('mg', { wert: s.mh }); if (id === 'mg' && s.mg > s.mh) s.regler('mh', { wert: s.mg }); },
  anzeige: (s) => { const l = lage(s); return [['Hangabtrieb', `${de(l.FH, 1)} N`], [l.rutscht ? 'Gleitreibung' : 'Haftreibung', `${de(l.FR, 1)} N`], ['Beschleunigung', `${de(Math.max(0, l.b), 2)} m/s²`]]; },
  zeichne(c, s) {
    const F = c.F, l = lage(s), yB = 250, L = Math.min(c.b - 40, 420), x0 = (c.b - L * Math.cos(l.a)) / 2, x1 = x0 + L * Math.cos(l.a), y1 = yB - L * Math.sin(l.a);
    c.zug([[x0, yB], [x1, yB], [x1, y1]], F.text, 2, { zu: true, fuell: F.grund });
    c.text(`${s.w}°`, x0 + 58, yB + 14, { fett: true });
    const ux = Math.cos(l.a), uy = -Math.sin(l.a), nx = -Math.sin(l.a), ny = -Math.cos(l.a); // hangaufwärts und senkrecht zur Ebene
    const d = L * 0.55, px = x0 + d * ux + 22 * nx, py = yB + d * uy + 22 * ny;
    const ecke = (p, q) => [px + p * ux + q * nx, py + p * uy + q * ny];
    c.zug([ecke(-30, -22), ecke(30, -22), ecke(30, 22), ecke(-30, 22)], F.text, 2, { zu: true, fuell: F.metall });
    const k = 4.6, Gk = M * G * k;
    c.pfeil(px, py, px, py + Gk, F.rot); fz(c, 'F', 'G', px + 18, py + Gk - 6, F.rot);
    c.pfeil(px, py, px + l.FN * k * nx, py + l.FN * k * ny, F.rot); fz(c, 'F', 'N', px + l.FN * k * nx - 14, py + l.FN * k * ny + 6, F.rot);
    if (l.FH > 1) { const ex = px - l.FH * k * ux, ey = py - l.FH * k * uy; c.pfeil(px, py, ex, ey, F.orange); const [hx, hy] = ecke(-46, -34); fz(c, 'F', 'H', hx, hy, F.orange); }
    if (l.FR > 1) { const [ax, ay] = ecke(0, -18), ex = ax + l.FR * k * ux, ey = ay + l.FR * k * uy; c.pfeil(ax, ay, ex, ey, F.violett); fz(c, 'F', 'R', ex + 14, ey + 14, F.violett); }
    c.text(l.rutscht ? 'rutscht' : 'haftet', 12, 18, { fett: true, aus: 'left' });
    c.text(`tan α = ${de(Math.tan(l.a), 2)}`, 12, 38, { gr: 12, farbe: F.grau, aus: 'left' });
    c.text('Masse 2 kg', 12, c.h - 12, { gr: 12, farbe: F.grau, aus: 'left' });
  },
});
