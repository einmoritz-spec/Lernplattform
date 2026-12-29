// Klotz auf der Rampe: Kräftezerlegung, Haft- und Gleitreibung
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const MU = { holz: [0.5, 0.3], stahl: [0.15, 0.1], gummi: [0.9, 0.7] };
const kraft = (s) => {
  const w = (s.a * Math.PI) / 180, G = s.m * 9.81, H = G * Math.sin(w), N = G * Math.cos(w), [mh, mg] = MU[s.p];
  const los = H > mh * N + 1e-9, gleitet = los || s.stoss;
  const R = gleitet ? mg * N : H;
  return { w, G, H, N, R, gleitet, los, a: gleitet ? (H - R) / s.m : 0 };
};
export default (el) => sim(el, {
  alt: 'Klotz auf einer geneigten Ebene mit Gewichtskraft, Hangabtriebskraft, Normalkraft und Reibungskraft.', hoehe: (b) => Math.min(370, Math.max(330, b * 0.55)),
  wahl: [{ id: 'p', name: 'Flächen', werte: { holz: 'Holz auf Holz', stahl: 'Stahl', gummi: 'Gummi' }, wert: 'holz' }],
  regler: [{ id: 'a', name: 'Neigungswinkel', min: 0, max: 45, schritt: 1, wert: 20, einheit: '°' }, { id: 'm', name: 'Masse', min: 1, max: 3, schritt: 0.5, wert: 2, einheit: 'kg' }],
  schalter: [{ id: 'stoss', name: 'Klotz angestoßen (rutscht schon)', wert: false }],
  anzeige: (s) => { const k = kraft(s); return [['Gewichtskraft', `${de(k.G, 1)} N`], ['Hangabtrieb', `${de(k.H, 1)} N`], ['Normalkraft', `${de(k.N, 1)} N`], ['Reibung', `${de(k.R, 1)} N`], ['Beschleunigung', `${de(k.a, 2)} m/s²`]]; },
  zeichne(c, s) {
    const k = kraft(s), cw = Math.cos(k.w), sw = Math.sin(k.w);
    // Ebene: Drehpunkt links unten, Länge passt in Breite und Höhe
    const L = Math.min((c.b - 24) / cw, sw ? 190 / sw : 9999), x0 = (c.b - L * cw) / 2, y0 = c.h - 105;
    c.zug([[x0, y0], [x0 + L * cw, y0 - L * sw], [x0 + L * cw, y0]], c.F.linie, 2, { zu: true, fuell: c.F.grund });
    const u = [cw, -sw], n = [-sw, -cw], mitte = L * 0.55, bx = x0 + u[0] * mitte, by = y0 + u[1] * mitte;
    const p = (a, b) => [bx + u[0] * a + n[0] * b, by + u[1] * a + n[1] * b];
    c.zug([p(-28, 1), p(28, 1), p(28, 38), p(-28, 38)], c.F.text, 2, { zu: true, fuell: c.F.karte });
    const [sx, sy] = p(0, 20), f = 4; // Pixel je Newton
    const G = k.G * f, H = k.H * f, N = k.N * f, R = k.R * f;
    const eH = [sx - u[0] * H, sy - u[1] * H], eN = [sx - n[0] * N, sy - n[1] * N];
    c.zug([eH, [sx, sy + G], eN], c.F.grau, 1.5, { strich: [5, 5] });
    if (H > 4) c.pfeil(sx, sy, ...eH, c.F.rot, { dicke: 2.5 });
    c.pfeil(sx, sy, ...eN, c.F.rot, { dicke: 2.5 });
    c.pfeil(sx, sy, sx, sy + G, c.F.rot, { dicke: 4 });
    if (R > 4) { const [rx, ry] = p(8, 4); c.pfeil(rx, ry, rx + u[0] * R, ry + u[1] * R, c.F.rot, { dicke: 3.5 }); c.text('Reibung', Math.min(c.b - 34, rx + u[0] * R + 8), ry + u[1] * R - 14, { farbe: c.F.rot, fett: true, grund: true }); }
    if (H > 14) c.text('Hangabtrieb', Math.max(44, eH[0] - 30), eH[1] - 4, { farbe: c.F.rot, fett: true, grund: true });
    c.text('Normalkraft', Math.min(c.b - 42, eN[0] + 30), Math.min(c.h - 28, eN[1] + 8), { farbe: c.F.rot, fett: true, grund: true });
    c.text('Gewichtskraft', sx - 8, Math.min(c.h - 10, sy + G - 4), { farbe: c.F.rot, fett: true, aus: 'right', grund: true });
    if (s.a) c.text(`α = ${s.a}°`, c.b - 10, y0 + 16, { aus: 'right' });
    const txt = !k.gleitet ? 'Klotz haftet' : k.a > 0.005 ? 'Klotz rutscht schneller' : k.a < -0.005 ? 'Angestoßen: Klotz wird langsamer' : 'rutscht gleichmäßig';
    c.text(txt, c.b / 2, 14, { fett: true });
  },
});
