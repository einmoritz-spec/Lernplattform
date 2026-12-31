/* Zwergsäger. Erpel: weiß, schwarze Augenmaske, schwarzer Streif am Hinterkopf unter dem kleinen Schopf, schwarzer Rücken, zwei feine schwarze Linien an der Brustseite, graue Flanken, kurzer blaugrauer Schnabel.
   "w" Weibchen: kastanienbraune Kappe bis in den Nacken, dunkler Zügel, scharf abgesetzte weiße Wange und Kehle, grauer Körper. Klein, kompakt, kurzer Hals. */
"use strict";
const { mi, auf, V, klemm } = require("../rechnen.js"), saeger = require("./_saeger.js");
module.exports = kleid => {
  const erpel = !kleid;
  const WEISS = [242, 241, 236], SCHWARZ = [18, 18, 21], KAST = [128, 58, 32], KASTD = [84, 38, 24];
  const feder = (c, o) => ({ c, typ: 0, franse: .45, breit: .34, heb: .05, ...o });
  function farbeE({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals" && p[1] > 24) {
      const maske = Math.hypot((x - .55) / 1.35, (y + .3 - .15 * (x - .5)) / 1.1) + (z - .5) * .12;
      if (maske < 1) return feder([14, 15, 18], { rand: [24, 56, 48], randb: .08, breit: .2 });
      const streif = Math.hypot((x + 3.6) / 2.0, (y - .1 + .35 * (x + 3)) / .72) + (z - .5) * .15;
      if (streif < 1) return feder(SCHWARZ, { breit: .2 });
      return feder(V.mi(WEISS, [250, 249, 246], z), { breit: .22, franse: .6 });
    }
    /* zwei Linien an der Brustseite, schräg nach hinten unten */
    const s = p[0] + .30 * (p[1] - 14), seite = Math.abs(p[2]) > 2.2 && v < .7 && v > -.7;
    if (seite && (Math.abs(s - 11.2) < .42 || Math.abs(s - 6.0) < .48 && v > -.35)) return feder(SCHWARZ, { franse: .2, breit: .42 });
    if (teil === "ruecken" && v > .7 && u < 5.6 && u > 1.6) return feder(SCHWARZ);
    if (teil === "buerzel" || u < 1.2 || teil === "ruecken" && u <= 1.6) return feder(V.mi([96, 100, 108], [124, 128, 134], z));
    if (u < 4.6 && v < .45 && v > -.6) return { c: V.mi([200, 202, 202], [220, 220, 218], z), typ: 2, mc: [144, 148, 154], w: 6, franse: .5, breit: .4, heb: .06 };
    return feder(V.mi(WEISS, [250, 249, 244], z), { breit: .42 });
  }
  function farbeW({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals" && p[1] > 23) {
      /* Grenze vom Schnabelansatz unter dem Auge durch zum Nacken */
      const g = y - (-.75 - .04 * x - .05 * Math.min(0, x + 2) ** 2) + (z - .5) * .12;
      if (g < 0 && x > -4.2) return feder(V.mi(WEISS, [248, 246, 242], z), { breit: .2, franse: .5 });
      if (g >= 0) { const zuegel = auf(-.9, .2, x) * auf(1.0, .3, Math.abs(y - .0)) * auf(3.6, 2.8, x) + auf(1.0, 2.2, x) * auf(1.0, .4, Math.abs(y)); return feder(V.mi(V.mi(KAST, KASTD, z * .5), [34, 22, 20], klemm(zuegel)), { breit: .2, franse: .7, rand: [156, 80, 44], randb: .07 }); }
      return feder([166, 168, 170], { breit: .26 });
    }
    if (teil === "ruecken" || teil === "buerzel") return feder(V.mi([84, 88, 96], [106, 110, 118], z), { rand: [132, 136, 144], randb: .12, breit: .42 });
    const hell = Math.max(auf(-.25, -.65, v), auf(5.2, 6, u) * .8);
    return { c: V.mi(V.mi([128, 130, 134], [154, 154, 158], z), WEISS, hell), typ: hell > .5 ? 0 : 1, mc: [100, 102, 108], w: 1.2, rand: [182, 184, 186], randb: .10, franse: .45, breit: .44, heb: .08 };
  }
  const T = erpel
    ? { HS: [28, 28, 32], AS: [40, 40, 46], ASk: WEISS, TE: [152, 156, 162], SI: SCHWARZ, SA: WEISS, GD: WEISS, DE: [236, 236, 232], SW: [110, 114, 122], RU: [92, 96, 104], UN: [186, 188, 190] }
    : { HS: [40, 40, 44], AS: [52, 52, 58], ASk: WEISS, TE: [98, 102, 110], SI: [84, 88, 96], SA: [118, 122, 130], GD: WEISS, DE: [160, 162, 166], SW: [96, 100, 108], RU: [90, 94, 102], UN: [178, 178, 180] };
  return saeger(kleid, { name: "Zwergsäger", laenge_cm: 42, spannweite_cm: 62, mcm: .2271, spann: 40, saat: 41, kopfmitte: [13.5, 28.0], kopf: 1.14, halsdick: 1.0,
    /* an den zwei Brustlinien kurze Federn, sonst zerfallen sie in Striche */
    laenge: erpel ? ({ p, L }) => { const s = p[0] + .30 * (p[1] - 14); return Math.abs(p[2]) > 2 && p[1] < 19 && (Math.abs(s - 11.2) < 1.1 || Math.abs(s - 6.0) < 1.1) ? Math.min(L, .8) : L; } : undefined,
    farbe: erpel ? farbeE : farbeW, T, glsl: erpel ? { sa: 2.4, teSaum: "0." } : { sa: 2.5, bauch: [.55, .55, .55], lid: [[.06, .025, .015], [.14, .055, .03]] },
    iris: [60, 24, 18], augenort: [8.0, 34.2],
    kopfkugeln: erpel ? [{ m: [6.6, 35.5, 0], r: [2.5, 2.0, 1.9], k: 1.3 }] : [{ m: [5.2, 34.9, 0], r: [2.5, 2.1, 2.0], k: 1.4 }],
    schopf: erpel ? [[5.9, 35.9, 160, 2.2, 45, WEISS, 36, -.3, .18], [4.0, 35.1, 185, 2.3, 30, WEISS, 26, -.6, .18]] : [[4.0, 34.6, 188, 1.6, 26, KASTD, 26, -.6, .16]],
    schnabelform: { ...saeger.saegeschnabel(5.2, 1.15), breit: [[0, 1.3], [.3, 1.05], [.6, .84], [.85, .66], [1, .5]] },
    beinfarbe: [120, 124, 132],
    schnabelfarbe: ({ t, h, w }) => t > .9 ? [40, 44, 52] : V.mi([112, 122, 138], [58, 64, 76], auf(.5, .95, h) * (1 - w) * .8), lippe: [60, 64, 74] });
};
