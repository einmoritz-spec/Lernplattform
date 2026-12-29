// Planet auf einer Ellipse, Flächen in gleichen Zeiten
import { sim } from '../../gemeinsam/nawi/js/sim.js';
import { de } from '../../gemeinsam/nawi/js/kern.js';
const T = 8; // Sekunden je Umlauf in der Darstellung
// Ort zur mittleren Anomalie M (in Einheiten der Halbachse), Sonne im Ursprung
function ort(M, e) { let E = M; for (let i = 0; i < 30; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E)); return [Math.cos(E) - e, Math.sqrt(1 - e * e) * Math.sin(E)]; }
export default (el) => sim(el, {
  alt: 'Ellipsenbahn mit der Sonne in einem Brennpunkt. Gefärbte Sektoren zeigen gleiche Zeitabschnitte.', hoehe: (b) => Math.min(360, b * 0.68),
  lauf: true,
  regler: [{ id: 'e', name: 'Exzentrizität (0 = Kreis)', min: 0, max: 0.7, schritt: 0.05, wert: 0.5 }],
  anzeige: (s) => { const [x, y] = ort((s.t / T) * 2 * Math.PI, s.e), r = Math.hypot(x, y); return [['Abstand zur Sonne (große Halbachse = 1)', de(r, 2)], ['Tempo (Kreisbahn = 1)', de(Math.sqrt(2 / r - 1), 2)]]; },
  zeichne(c, s) {
    const a = Math.min((c.b - 24) / 2, (c.h - 56) / 2), mx = c.b / 2, my = c.h / 2 + 8, sx = mx + a * s.e;
    const P = (M) => { const [x, y] = ort(M, s.e); return [sx + a * x, my - a * y]; };
    // Sektoren: je 1/12 der Umlaufzeit, jeden zweiten färben; zwei besonders
    for (let i = 0; i < 12; i += 2) { const p = [[sx, my]]; for (let k = 0; k <= 12; k++) p.push(P(((i + k / 12) / 12) * 2 * Math.PI)); c.ctx.globalAlpha = 0.25; c.zug(p, '', 0, { zu: true, fuell: c.F.gelb }); c.ctx.globalAlpha = 1; }
    for (let i = 0; i < 12; i++) c.linie(sx, my, ...P((i / 12) * 2 * Math.PI), c.F.fein, 1);
    const bahn = []; for (let k = 0; k <= 120; k++) bahn.push(P((k / 120) * 2 * Math.PI));
    c.zug(bahn, c.F.grau, 2);
    c.kreis(sx, my, 12, c.F.gelb, c.F.orange, 2);
    c.kreis(mx - a * s.e, my, 3, c.F.grau);
    const M = (s.t / T) * 2 * Math.PI, [px, py] = P(M), [qx, qy] = P(M + 0.01), r = Math.hypot(...ort(M, s.e)), v = Math.sqrt(2 / r - 1), l = Math.hypot(qx - px, qy - py) || 1, len = Math.min(70, 28 * v);
    c.linie(sx, my, px, py, c.F.text, 1.5);
    c.pfeil(px, py, px + ((qx - px) / l) * len, py + ((qy - py) / l) * len, c.F.blau, { dicke: 3 });
    c.kreis(px, py, 7, c.F.tuerkis, c.F.text, 1.5);
    c.text('gleich große Flächen in gleichen Zeiten', c.b / 2, 13, { gr: 12, farbe: c.F.grau });
    c.text('Sonne', sx, my + 24, { gr: 12, grund: true });
  },
});
