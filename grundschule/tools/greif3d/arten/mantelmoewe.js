/* Mantelmöwe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen fast schwarz, die äußerste mit breiter weißer Spitze, die zweite mit großem Fleck */
const W = "#eeeeeb", S = "#202227";
const hand = (i, t, x, u) => { if (i === 0 && t > .83 + .02 * x) return W; if (i === 1 && (t > .93 || t > .80 && t < .885 && Math.abs(x) < .8)) return W; if (t > .945) return W; const s = [.34, .40, .50, .60, .72, .84][i]; if (s === undefined) return t > .9 ? W : u ? "#676b72" : "#2d3036"; return t > s + .05 * x ? S : u ? "#676b72" : "#2c2f35"; };
/* Mantelgrau auch zwischen den Flügeln, sonst stehen dort helle Bürzelfedern wie ein Kamm heraus */
const MANTEL = [42, 45, 51];
const ruecken = w => w.v > .4 && w.kopf < .1 && w.u < 4.1 && w.x > -13.6 * 68/58 && w.x < 8.5 * 68/58;
/* Winter: Kopf und Nacken fein braungrau gestrichelt */
const strichel = w => w.kopf > .3 ? w.ky > -.45 && Math.hypot(w.kx - .52, w.ky - .16) > .25 : w.u > 5 && w.v > -.2;
module.exports = kleid => ({ name: "Mantelmöwe", laenge_cm: 68, spannweite_cm: 160, ...ufer({ id: "mantelmoewe", kleid, typ: "moewe", vh: { schlag: 2.4, rufen: { jauchzen: 1, offen: .45 } }, ringbreit: .55,
  alt: A => { A.schnabel.form = A.schnabel.form.map(z => [z[0], z[1] * 1.18, z[2] * 1.22, z[3] * 1.18, z[4]]); A.schnabel.laenge *= 1.04; for (const k of A.kette.slice(-3)) k[2] *= 1.05; A.bein.dicke *= 1.1; for (const k of A.kette.slice(1, 5)) k[2] *= 1.04; },
  farbe: w => ruecken(w) ? { c: MANTEL, typ: 0, randb: 0 } : kleid === "winter" && strichel(w) && w.zz() < .16 ? { typ: 1, mc: [128, 114, 98], w: 2.4, randb: 0 } : {},
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : null }) });
