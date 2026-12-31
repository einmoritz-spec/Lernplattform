/* Sturmmöwe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen: schwarz mit großen weißen Flecken in den zwei äußersten, breite weiße Enden */
const W = "#eeeeeb", S = "#202227";
const hand = (i, t, x, u) => { if (i < 2) { if (t > .968 || t > .815 + .045 * i && t < .875 + .03 * i && Math.abs(x) < .4) return W; return t > .42 + .08 * i ? S : u ? "#c0c6ca" : "#96a0a9"; } const s = [0, 0, .58, .66, .76, .85][i]; if (s === undefined) return t > .9 ? W : u ? "#c0c6ca" : "#9aa3ab"; if (t > (i < 4 ? .93 : .955)) return W; return t > s + .05 * x ? S : u ? "#c0c6ca" : "#9aa3ab"; };
/* Mantelgrau auch zwischen den Flügeln, sonst stehen dort helle Bürzelfedern wie ein Kamm heraus */
const MANTEL = [154, 163, 171];
const ruecken = w => w.v > .4 && w.kopf < .1 && w.u < 4.1 && w.x > -13.6 * 42/58 && w.x < 8.5 * 42/58;
/* Winter: Kopf und Nacken fein braungrau gestrichelt */
const strichel = w => w.kopf > .3 ? w.ky > -.45 && Math.hypot(w.kx - .52, w.ky - .16) > .25 : w.u > 5 && w.v > -.2;
module.exports = kleid => ({ name: "Sturmmöwe", laenge_cm: 42, spannweite_cm: 115, ...ufer({ id: "sturmmoewe", kleid, typ: "moewe", glsl: { rund: [.62, .28, .42, .45, .24, .40] }, oberschwanz: "#98a1a9", armruhe: "#98a1a9", lippe: [176, 156, 62], mundwinkel: -.12, staffel: .85, vh: { schlag: 3 }, ringbreit: .55, ring: [128, 52, 40], iris: [38, 24, 18], pupille: .7,
  alt: A => { A.schwanz.ort = [A.schwanz.ort[0], A.schwanz.ort[1] - 42 * .02]; A.schwanz.laengen = A.schwanz.laengen.map(l => l * .92); A.offen.breite *= .8; A.auge.r = .162; for (const k of A.kette.slice(-2)) k[2] *= .93; for (const p of A.plus) for (let i = 3; i < 6; i++) p[i] *= .92; A.schnabel.laenge *= .95; },
  farbe: w => ruecken(w) ? { c: MANTEL, typ: 0, randb: 0 } : kleid === "winter" && strichel(w) && w.zz() < .38 ? { typ: 1, mc: [128, 114, 98], w: 2.4, randb: 0 } : {},
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : null }) });
