// Plattenkondensator: C = ε0·εr·A/d. Entweder an der Quelle (U bleibt) oder abgetrennt (Q bleibt).
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const E0 = 8.854e-12, STOFF = { luft: ['Luft', 1], papier: ['Papier', 3], glas: ['Glas', 7] };
const werte = (s) => {
  const C = (E0 * STOFF[s.stoff][1] * (s.A / 1e4)) / (s.d / 1000);
  const Q = s.quelle === 'an' ? C * s.U : s.Q, U = Q / C;
  return { C, Q, U, E: U / (s.d / 1000), W: (Q * U) / 2 };
};
export default (el) => sim(el, {
  alt: 'Zwei Kondensatorplatten mit Ladungszeichen und Feldlinien, Spannungsquelle mit Schalter.',
  hoehe: (b) => Math.max(270, Math.min(320, b * 0.5)), werte: { Q: 0 },
  wahl: [{ id: 'quelle', name: 'Spannungsquelle 200 V', werte: { an: 'angeschlossen', ab: 'abgetrennt' }, wert: 'an' }, { id: 'stoff', name: 'Zwischen den Platten', werte: { luft: 'Luft (εr 1)', papier: 'Papier (εr 3)', glas: 'Glas (εr 7)' }, wert: 'luft' }],
  regler: [{ id: 'A', name: 'Plattenfläche A', min: 100, max: 600, schritt: 50, wert: 400, einheit: 'cm²' }, { id: 'd', name: 'Plattenabstand d', min: 1, max: 6, schritt: 0.5, wert: 2, einheit: 'mm' }],
  start: (s) => { s.U = 200; s.alteWahl = 'an'; s.Q = werte(s).Q; },
  geaendert: (s, id) => {
    // Beim Trennen bleibt die Ladung, die gerade auf den Platten sitzt
    if (s.quelle === 'an') s.Q = werte(s).Q;
    else if (id === 'quelle') { const C = (E0 * STOFF[s.stoff][1] * (s.A / 1e4)) / (s.d / 1000); s.Q = C * 200; }
  },
  anzeige: (s) => { const w = werte(s); return [['Kapazität C', `${de(w.C * 1e12, 0)} pF`], ['Spannung U', `${de(w.U, 0)} V`], ['Ladung Q', `${de(w.Q * 1e9, 1)} nC`], ['Feldstärke E', `${de(w.E / 1000, 1)} kV/m`], ['Energie W', `${de(w.W * 1e6, 2)} µJ`]]; },
  zeichne(c, s) {
    const w = werte(s), mx = c.b / 2 + 24, breit = Math.min(c.b - 110, 420) * (0.35 + (0.65 * s.A) / 600), ab = 24 + s.d * 17, my = c.h / 2;
    const o = my - ab / 2, u = my + ab / 2, x0 = mx - breit / 2;
    if (s.stoff !== 'luft') { c.ctx.globalAlpha = s.stoff === 'glas' ? 0.4 : 0.25; c.kasten(x0, o, breit, ab, c.F.gelb); c.ctx.globalAlpha = 1; }
    // Ladungszeichen: Anzahl proportional zu Q/A·Breite, also zu Q
    const n = Math.max(1, Math.min(40, Math.round(w.Q * 1e9 / 4)));
    // Feldlinien: Dichte proportional zur Ladungsdichte der freien Ladung abzüglich Polarisation, also zu E
    const nf = Math.max(1, Math.min(26, Math.round((w.E / 1000 / 100) * 10 * (s.A / 400))));
    for (let i = 0; i < nf; i++) { const x = x0 + ((i + 0.5) * breit) / nf; c.linie(x, o + 7, x, u - 7, c.F.tuerkis, 1.6); c.zug([[x, my + 6], [x - 4, my - 3], [x + 4, my - 3]], c.F.tuerkis, 0, { zu: true, fuell: c.F.tuerkis }); }
    c.kasten(x0, o - 8, breit, 8, c.F.rot, { r: 2 }); c.kasten(x0, u, breit, 8, c.F.blau, { r: 2 });
    for (let i = 0; i < n; i++) { const x = x0 + ((i + 0.5) * breit) / n; c.text('+', x, o - 20, { farbe: c.F.rot, gr: 14, fett: true, grund: true }); c.text('−', x, u + 20, { farbe: c.F.blau, gr: 14, fett: true, grund: true }); }
    // Leitungen, Schalter, Quelle links
    const qx = 26, oy = 24, uy = c.h - 24;
    c.zug([[mx, o - 8], [mx, oy], [qx + 30, oy]], c.F.text, 2); c.zug([[mx, u + 8], [mx, uy], [qx, uy], [qx, my + 6]], c.F.text, 2);
    c.zug([[qx, my - 6], [qx, oy], [qx + 8, oy]], c.F.text, 2);
    c.linie(qx + 8, oy, s.quelle === 'an' ? qx + 30 : qx + 26, s.quelle === 'an' ? oy : oy - 15, c.F.text, 2.5); c.kreis(qx + 8, oy, 3, c.F.text); c.kreis(qx + 30, oy, 3, c.F.text);
    c.linie(qx - 14, my - 6, qx + 14, my - 6, c.F.text, 2); c.linie(qx - 7, my + 6, qx + 7, my + 6, c.F.text, 5);
    c.text('+', qx + 13, my - 17, { gr: 14, fett: true }); c.text('200 V', qx - 2, my + 24, { gr: 12, farbe: c.F.violett, fett: true, grund: true });
    c.text(`d = ${de(s.d)} mm`, c.b - 6, uy, { aus: 'right', gr: 12, farbe: c.F.grau });
  },
});
