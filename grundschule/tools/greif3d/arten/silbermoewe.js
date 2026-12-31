/* Silbermöwe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen: grau am Ansatz, schwarz zur Spitze (außen mehr), kleine weiße Perlen an den Enden; die zwei äußersten mit weißem Fleck vor der Spitze */
const W = "#eeeeeb", S = "#202227";
const hand = (i, t, x, u) => { const s = [.34, .40, .48, .58, .70, .84][i]; if (s === undefined) return t > .93 ? W : u ? "#c3c8cb" : "#a9b1b6"; if (t > (i > 0 && i < 4 ? .925 : .965)) return W; if (i < 2 && x > 0 && (t > .822 && t < .84 || t > .885 && t < .903)) return W; return t > s + .05 * x ? S : u ? "#c3c8cb" : "#a4acb1"; };
/* Mantelgrau auch zwischen den Flügeln, sonst stehen dort helle Bürzelfedern wie ein Kamm heraus */
const MANTEL = [172, 180, 185];
const ruecken = w => w.v > .4 && w.kopf < .1 && w.u < 4.1 && w.x > -13.6 * 58/58 && w.x < 8.5 * 58/58;
/* Winter: Kopf und Nacken fein braungrau gestrichelt */
const strichel = w => w.kopf > .3 ? w.ky > -.45 && Math.hypot(w.kx - .52, w.ky - .16) > .25 : w.u > 5 && w.v > -.2;
module.exports = kleid => ({ name: "Silbermöwe", laenge_cm: 58, spannweite_cm: 140, ...ufer({ id: "silbermoewe", kleid, typ: "moewe", glsl: { rund: [.62, .28, .42, .45, .24, .40] }, oberschwanz: "#a9b1b6", armruhe: "#a9b1b6", lippe: [178, 136, 46], mundwinkel: -.12, staffel: .85, vh: { rufen: { jauchzen: 1, offen: .5 } }, ringbreit: .55,
  alt: A => { A.schwanz.ort = [A.schwanz.ort[0], A.schwanz.ort[1] - 58 * .02]; A.schwanz.laengen = A.schwanz.laengen.map(l => l * .92); A.offen.breite *= .8;  },
  farbe: w => ruecken(w) ? { c: MANTEL, typ: 0, randb: 0 } : kleid === "winter" && strichel(w) && w.zz() < .42 ? { typ: 1, mc: [128, 114, 98], w: 2.4, randb: 0 } : {},
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : null }) });
