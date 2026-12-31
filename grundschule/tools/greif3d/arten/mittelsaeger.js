/* Mittelsäger. Erpel: schwarzgrüner Kopf mit struppigem Doppelschopf, rotes Auge, weißes Halsband, rostbraun gestrichelte Brust, schwarzer Rücken, weißes Flügelfeld, schwarze Brustseite mit weißen Flecken, graue Flanken.
   "w" Weibchen: zimtbrauner Kopf mit Schopf, ohne scharfe Grenze in den blassen Hals übergehend, graubrauner Körper. Dünner und zierlicher als der Gänsesäger, Schnabel sehr schmal. */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), saeger = require("./_saeger.js");
module.exports = kleid => {
  const erpel = !kleid;
  const KOPF = [14, 34, 30], KOPFD = [8, 16, 16], WEISS = [236, 234, 228], ZIMT = [128, 90, 68], ZIMTD = [88, 62, 48];
  function farbeE({ teil, p, x, y, u, v, z, r, zz }) {
    if (teil === "kopf" || teil === "hals") {
      const h = p[1] - .20 * (p[0] - 13);
      if (h > 22.9) return { c: V.mi(KOPFD, KOPF, .2 + .7 * z * auf(-2, 2, y)), rand: [24, 70, 58], randb: z > .55 ? .12 : 0, typ: 0, franse: .8, breit: .22, heb: .08 };
      if (h > 19.4 && !(p[0] < 11.3 && Math.abs(p[2]) < 1.0)) return { c: WEISS, typ: 0, franse: .5, breit: .3, heb: .06 };
    }
    if (teil === "ruecken" && u > 1.6 || teil === "hals" && p[0] < 9.8) return { c: V.mi([18, 18, 21], [34, 32, 34], z), typ: 0, franse: .4, breit: .42, heb: .08 };
    /* rostbraune, dunkel gestrichelte Brust */
    if (u > 4.9 && p[1] > 12) return { c: V.mi([132, 92, 70], [154, 116, 92], r), typ: 1, mc: [46, 30, 26], w: 2.2, rand: [168, 140, 118], randb: .12, franse: .5, breit: .4, heb: .1 };
    if (u > 4.2 && v > -.45) { const fleck = z > .64 && r > .35; return { c: fleck ? WEISS : [24, 24, 26], typ: 0, franse: .25, breit: .5, heb: .06 }; }
    if (teil === "steiss" && v < -.5 || v < -.62) return { c: V.mi(WEISS, [206, 204, 198], z), typ: 0, franse: .4, breit: .42, heb: .06 };
    return { c: V.mi([142, 144, 144], [168, 168, 166], z), typ: 2, mc: [96, 98, 102], w: 6, franse: .5, breit: .4, heb: .06 };
  }
  function farbeW({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals") {
      const h = p[1] - .10 * (p[0] - 13) + (z - .5) * .3, unten = auf(25, 22, h), kehle = auf(-1.4, -2.4, y) * auf(-1.5, .5, x), zuegel = auf(1.4, 2.6, x) * auf(.9, .2, Math.abs(y + .1));
      let c = V.mi(V.mi(ZIMT, ZIMTD, z * .45 + auf(.6, 2.6, y) * .55), [56, 34, 26], zuegel);
      c = V.mi(c, [196, 178, 160], Math.max(kehle * .85, unten * auf(9, 14, p[0])));
      c = V.mi(c, [124, 112, 104], unten * auf(13.5, 10, p[0]));
      return { c, typ: 0, franse: .75, breit: .2, heb: .1 };
    }
    if (teil === "ruecken" || teil === "buerzel") return { c: V.mi([92, 88, 86], [112, 106, 102], z), typ: 0, rand: [142, 134, 126], randb: .14, franse: .35, breit: .42, heb: .08 };
    const unten = auf(-.25, -.65, v), c = V.mi(V.mi([132, 124, 118], [158, 150, 142], z), WEISS, unten);
    return { c, typ: unten > .5 ? 0 : 1, mc: [96, 88, 84], w: 1.2, rand: [184, 176, 166], randb: .10, franse: .45, breit: .44, heb: .1 };
  }
  const T = erpel
    ? { HS: [32, 29, 28], AS: WEISS, ASk: WEISS, TE: [30, 30, 34], SI: [20, 20, 23], SA: [30, 30, 34], GD: WEISS, DE: [220, 218, 212], SW: [112, 112, 114], RU: [126, 126, 124], UN: [196, 194, 188] }
    : { HS: [46, 40, 38], AS: WEISS, ASk: WEISS, TE: [92, 86, 84], SI: [88, 82, 80], SA: [110, 102, 98], GD: [100, 94, 92], DE: [94, 88, 86], SW: [100, 96, 94], RU: [108, 102, 98], UN: [180, 176, 170] };
  return saeger(kleid, { name: "Mittelsäger", laenge_cm: erpel ? 55 : 52, spannweite_cm: erpel ? 77 : 74, mcm: .2077, spann: erpel ? 37.5 : 38, saat: 31, kopf: 1.02, halsdick: .84,
    farbe: erpel ? farbeE : farbeW, T, glsl: erpel ? { sa: 2.2, teSaum: "0." } : { sa: 2.5, bauch: [.52, .48, .44], lid: [[.09, .045, .025], [.2, .10, .05]] },
    iris: erpel ? [186, 30, 18] : [130, 52, 30], pupille: .5, ring: erpel ? [120, 30, 24] : [70, 40, 30],
    /* Stirn flacher */ kopfkugeln: [{ m: [4.6, 33.8, 0], r: [2.1, 1.9, 1.7], k: 1.4 }],
    /* zwei Büschel aus vielen feinen Strähnen: oben hinten und am Nacken */
    schopf: erpel
      ? [[4.2, 35.5, 166, 4.0, 110, [10, 22, 22], 26, -.5, .065], [5.2, 36.0, 152, 2.6, 40, [10, 22, 22], 24, -.3, .065], [3.0, 33.0, 200, 3.8, 110, [12, 26, 26], 26, -.7, .065]]
      : [[4.2, 35.3, 168, 3.2, 90, ZIMT, 26, -.5, .065], [5.2, 35.8, 154, 2.2, 30, ZIMT, 24, -.3, .065], [3.0, 33.0, 200, 3.0, 90, ZIMTD, 26, -.7, .065]],
    schnabelform: saeger.saegeschnabel(8.8, .9),
    schnabelfarbe: ({ t, h, w }) => t > .93 ? [70, 36, 28] : V.mi(erpel ? [204, 56, 36] : [176, 86, 56], [104, 34, 28], auf(.55, .95, h) * (1 - w) * .9), lippe: [112, 42, 30] });
};
