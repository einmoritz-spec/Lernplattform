/* Gänsesäger. Erpel: schwarzgrüner Kopf mit vollem Hinterkopf, cremeweiße Brust und Flanken, schwarzer Rücken, großes weißes Flügelfeld, grauer Bürzel und Schwanz, roter Hakenschnabel.
   Kleider: "" Erpel, "w" Weibchen (rotbrauner Kopf mit struppigem Schopf, scharf abgesetzt, weißes Kinn, grauer Körper), "schlicht" Erpel im Schlichtkleid (wie Weibchen, mehr Weiß im Flügel) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), saeger = require("./_saeger.js");
module.exports = kleid => {
  const erpel = !kleid, schl = kleid === "schlicht";
  const GRUEN = [16, 48, 38], GRUEND = [9, 22, 20], CREME = [240, 232, 214], BRAUN = [100, 62, 44], BRAUND = [68, 42, 32], GRAU = [146, 150, 154], GRAUH = [190, 192, 192], WEISS = [236, 234, 228];
  function farbeE({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals") {
      const h = p[1] - .22 * (p[0] - 13) + (z - .5) * .2;
      if (h > 23.2) { const c = V.mi(GRUEND, GRUEN, .25 + .75 * z * auf(-2, 2, y)); return { c, rand: [26, 82, 62], randb: z > .5 ? .14 : 0, typ: 0, franse: .7, breit: .24, heb: .06 }; }
    }
    if (teil === "ruecken" && v > .66 - .1 * auf(2, 4, u) && u < 5.8 && u > 1.6) return { c: V.mi([18, 18, 20], [30, 30, 34], z), typ: 0, franse: .4, breit: .42, heb: .08 };
    if (teil === "buerzel" || teil === "steiss" && v > -.2 || teil === "ruecken" && u <= 1.6) return { c: V.mi([128, 132, 138], [158, 160, 164], z), typ: 0, franse: .35, breit: .42, heb: .06 };
    if (teil === "steiss" || u < 1.0) return { c: V.mi(WEISS, [196, 196, 194], z), typ: 0, franse: .4, breit: .42, heb: .06 };
    return { c: V.mi(CREME, [247, 243, 232], z), typ: 0, rand: [226, 214, 192], randb: .06, franse: .6, breit: teil === "hose" ? .34 : .42, heb: .06 };
  }
  function farbeW({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals") {
      const h = p[1] - .10 * (p[0] - 13) + (z - .5) * .2;
      if (x > -.6 && y < -1.9 - .25 * x && x < 4) return { c: WEISS, typ: 0, franse: .4, breit: .2, heb: .04 };
      if (h > 23.6) { const zuegel = auf(1.2, 2.6, x) * auf(1.2, .4, Math.abs(y + .2)); return { c: V.mi(V.mi(BRAUN, BRAUND, z * .5 + auf(.6, 2.6, y) * .5), [52, 26, 20], zuegel), typ: 0, rand: [122, 84, 60], randb: .08, franse: .8, breit: .2, heb: .1 }; }
      if (h > 19.5 || u > 6.4) return { c: V.mi([216, 214, 208], GRAUH, auf(0, 7, -p[0] + 15) * .6), typ: 0, franse: .5, breit: .3, heb: .06 };
    }
    if (teil === "steiss") return { c: V.mi(WEISS, GRAUH, z), typ: 0, franse: .4, breit: .42, heb: .06 };
    if (teil === "ruecken" || teil === "buerzel") return { c: V.mi([106, 112, 118], [128, 134, 140], z), typ: 0, rand: [160, 164, 168], randb: .12, franse: .35, breit: .42, heb: .08 };
    const unten = auf(0, -.55, v), brust = auf(4.6, 5.4, u);
    return { c: V.mi(V.mi(V.mi(GRAU, [166, 168, 170], z), WEISS, unten), WEISS, brust * .85), typ: brust > .5 || unten > .5 ? 0 : 2, mc: [132, 136, 142], w: 2, rand: GRAUH, randb: .10, franse: .5, breit: .44, heb: .08 };
  }
  const T = erpel
    ? { HS: [30, 28, 28], AS: WEISS, ASk: WEISS, TE: CREME, SI: [20, 20, 23], SA: CREME, GD: WEISS, DE: WEISS, SW: [142, 146, 150], RU: [136, 140, 146], UN: [200, 198, 194] }
    : { HS: [40, 38, 38], AS: schl ? WEISS : [230, 230, 226], ASk: WEISS, TE: [112, 116, 122], SI: [108, 114, 120], SA: [138, 142, 148], GD: schl ? WEISS : [128, 132, 138], DE: schl ? [196, 196, 196] : [116, 120, 128], SW: [128, 132, 138], RU: [122, 126, 132], UN: [190, 190, 188] };
  return saeger(kleid, { name: "Gänsesäger", laenge_cm: 62, spannweite_cm: 90, mcm: .1792, spann: 39, saat: 21,
    farbe: erpel ? farbeE : farbeW, T, glsl: erpel ? { sa: 2.6, teSaum: "0." } : { sa: 2.5, bauch: [.55, .55, .53], lid: [[.09, .035, .02], [.18, .07, .035]] },
    iris: [66, 30, 20],
    kopfkugeln: erpel ? [{ m: [4.2, 32.9, 0], r: [2.8, 2.4, 2.1], k: 1.8 }] : [{ m: [4.8, 34.0, 0], r: [2.2, 1.9, 1.8], k: 1.4 }],
    /* Erpel: volle glatte Mähne, die in den Nacken hängt. Weibchen: langer hängender Schopf */
    schopf: erpel
      ? [[3.5, 34.7, 206, 3.4, 110, GRUEND, 12, -.3, .28], [2.8, 33.2, 224, 3.5, 140, GRUEND, 12, -.3, .28], [3.3, 31.8, 240, 2.9, 80, GRUEND, 12, -.2, .28]]
      : [[4.2, 35.6, 188, schl ? 3.0 : 3.8, 70, BRAUN, 18, -.6, .13], [3.4, 34.2, 204, schl ? 3.4 : 4.6, 90, BRAUN, 18, -.6, .13], [3.0, 32.8, 222, schl ? 2.8 : 3.8, 70, BRAUND, 18, -.5, .13]],
    schnabelfarbe: ({ t, h, w }) => t > .93 ? [44, 24, 20] : V.mi(erpel ? [200, 40, 28] : [176, 72, 48], [88, 28, 24], auf(.6, .95, h) * (1 - w) * .8), lippe: [110, 36, 28] });
};
