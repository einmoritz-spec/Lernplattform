/* Heringsmöwe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen schiefergrau bis schwarz, kleine weiße Enden, nur außen ein Spiegel */
const W = "#eeeeeb", S = "#202227";
const hand = (i, t, x, u) => { const s = [.26, .32, .40, .50, .62, .76][i]; if (t > (i > 0 && i < 4 ? .93 : .965)) return W; if (i < 2 && x > 0 && (t > .822 && t < .84 || t > .885 && t < .903)) return W; if (s === undefined) return t > .9 ? W : u ? "#777c83" : "#474c53"; return t > s + .05 * x ? S : u ? "#777c83" : "#40454c"; };
/* Mantelgrau auch zwischen den Flügeln, sonst stehen dort helle Bürzelfedern wie ein Kamm heraus */
const MANTEL = [72, 77, 84];
const ruecken = w => w.v > .4 && w.kopf < .1 && w.u < 3.6 && w.x > -13.6 * 52/58 && w.x < 8.5 * 52/58;
/* Winter: Kopf und Nacken fein braungrau gestrichelt */
const strichel = w => w.kopf > .3 ? w.ky > -.45 && Math.hypot(w.kx - .52, w.ky - .16) > .25 : w.u > 5 && w.v > -.2;
module.exports = kleid => ({ name: "Heringsmöwe", laenge_cm: 52, spannweite_cm: 135, ...ufer({ id: "heringsmoewe", kleid, typ: "moewe", glsl: { rund: [.62, .28, .42, .45, .24, .40] }, oberschwanz: "#454b53", armruhe: "#454b53", lippe: [178, 136, 46], mundwinkel: -.12, staffel: .85, vh: { schlag: 2.8, rufen: { jauchzen: 1, offen: .5 } }, ringbreit: .55,
  alt: A => { A.schwanz.ort = [A.schwanz.ort[0], A.schwanz.ort[1] - 52 * .02]; A.schwanz.laengen = A.schwanz.laengen.map(l => l * .92); A.offen.breite *= .8;  },
  farbe: w => ruecken(w) ? { c: MANTEL, typ: 0, randb: 0 } : kleid === "winter" && strichel(w) && w.zz() < .34 ? { typ: 1, mc: [128, 114, 98], w: 2.4, randb: 0 } : {},
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : null }) });
