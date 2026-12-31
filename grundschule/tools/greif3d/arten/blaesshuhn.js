/* Blässhuhn: rundlich, schieferschwarz, Kopf und Hals tiefschwarz, weißer spitzer Kegelschnabel und weiße Stirnplatte, rotes Auge, große graugrüne Füße mit breiten Lappenzehen ohne Schwimmhaut, weißer Armschwingensaum im Flug */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), R = require("./_rallen.js");
module.exports = kleid => {
const WEISS = [236, 233, 224];
function farbe({ teil, p, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals" && p[1] > 23.5 + r) return { c: V.mi([9, 9, 11], [17, 17, 20], z), typ: 0, franse: .8, breit: .22, heb: .08 };
  const hals = auf(19, 24, p[1]);
  if (teil === "hose") return { c: V.mi([52, 53, 56], [66, 66, 68], z), typ: 0, franse: .8, breit: .34, heb: .14 };
  if (teil === "steiss" || teil === "buerzel") return { c: V.mi([20, 20, 22], [30, 30, 32], z), typ: 0, franse: .4, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi([V.mi([34, 36, 40], [44, 43, 42], r), [20, 20, 24]][0], [28, 29, 33], z), rand: [62, 63, 66], randb: .10, typ: 0, franse: .45, breit: .42, heb: .08 };
  const bauch = auf(-.3, -.85, v), c = V.mi(V.mi([47, 50, 55], [58, 60, 65], z), [88, 87, 86], bauch * .6);
  return { c: V.mi(c, [15, 15, 18], hals), rand: V.mi([72, 75, 80], [24, 24, 28], hals), randb: .06 + .04 * bauch, typ: 0, franse: .6, breit: .36, heb: .1 };
}
const art = schwimmer({
  farbe, saat: 11,
  achse: [[-13.6, 14.2, 1.6, 2.2, 2.6], [-11.0, 14.6, 4.0, 4.8, 5.0], [-6.8, 14.7, 7.0, 7.6, 7.4], [-1.2, 14.8, 8.6, 8.8, 8.6], [4.0, 15.2, 8.3, 8.4, 8.2], [8.3, 17.6, 6.2, 6.6, 6.2], [11.0, 21.2, 4.0, 4.2, 4.0], [12.0, 25.0, 3.1, 3.1, 3.1]],
  kopfmitte: [13.4, 29.3], kopf: 1.04, halsdick: 1.18, flanke: { m: [.2, 13.2, 3.8], r: [10.8, 6.6, 5.6] }, wl: 11.2,
  auge: .60, augenort: [7.55, 34.0], iris: [190, 34, 22], pupille: .48, ring: [20, 14, 14],
  schnabelform: { x: 9.0, lang: 5.3, ab: 9.5, rund: .9, eck: .9, kante: [[0, 0], [.4, -.45], [.75, -.82], [1, -1.0]], oben: [[0, 2.3], [.2, 1.85], [.45, 1.3], [.7, .88], [.9, .52], [1, .3]], unten: [[0, 1.05], [.35, .85], [.6, .74], [.85, .42], [1, .2]], breit: [[0, 1.15], [.3, 1.0], [.6, .74], [.85, .48], [1, .24]] },
  schnabelfarbe: ({ t, h }) => V.mi(V.mi([238, 228, 216], [226, 206, 196], auf(.2, .7, t)), [202, 196, 186], auf(.93, 1, t)), lippe: [190, 170, 160], winkel: 8.9, hornglanz: .4,
  /* Stirnplatte: oval, zieht vom First die Stirn hinauf */
  kuppeln: [{ m: [9.1, 34.96, 0], r: [2.3, .66, 1.12], w: 2.12, farbe: WEISS }, { m: [9.8, 33.95, 0], r: [1.45, .55, 1.02], w: 1.95, farbe: WEISS }],
  schwanzdecken: .8, schwanz: 6.2, schwanzbreit: 1.2, faecher: 36, schwanzrichtung: [-.99, .10], flz: .76, fbreit: .9, arm: .92, hand: 1.02, tief: .72, spann: 53,
  beinfarbe: [124, 138, 100], kralle: [44, 44, 40], schwimmhaut: false, lauf: 1.25, fuss: 1.18, taucht: true,
  zehen: [[.62, 6.0], [0, 6.8], [-.55, 5.4]], bein: { zehR: [.74, .58, .14], hautfarbe: [82, 90, 80] },
  gewichte: { tauchen: 2.5, picken: 2.5, schwimmen: 5, rufen: 1 }, vh: { schwimmer: { kopfruck: 1.2 } }
}, kleid);
return { name: "Blässhuhn", laenge_cm: 38, spannweite_cm: 75, mcm: .2266, ...art,
  glsl: { ...R.glsl({ hs: [34, 33, 34], as: [32, 34, 38], spitze: [150, 150, 150], deck: [34, 36, 40], rand: [62, 64, 68], ruecken: [28, 29, 33], mitte: [20, 20, 22], schwanz: [18, 18, 20], unter: [84, 84, 88], saum: .3 }),
    schaft: [.05, .05, .055], bauch: [.06, .062, .068], lid: [[.004, .004, .005], [.012, .012, .014]], glanz: [.55, .6, .7], hornglanz: .4, rund: [.26, .30, .40, .42, .34, .40], kerbe: [1, 1, .5, .7, 1], atem: [18, 11] } };
};
