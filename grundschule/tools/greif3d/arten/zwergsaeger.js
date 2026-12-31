/* Zwergsäger. Erpel: weiß, schwarze Augenmaske, schwarzer Streif am Hinterkopf unter dem kleinen Schopf, schwarzer Rücken, zwei feine schwarze Linien an der Brustseite, graue Flanken, kurzer blaugrauer Schnabel.
   "w" Weibchen: kastanienbraune Kappe bis in den Nacken, dunkler Zügel, scharf abgesetzte weiße Wange und Kehle, grauer Körper. Klein, kompakt, kurzer Hals. */
"use strict";
const { mi, auf, V, klemm } = require("../rechnen.js"), saeger = require("./_saeger.js");
module.exports = kleid => {
  const erpel = !kleid;
  const WEISS = [242, 241, 236], SCHWARZ = [18, 18, 21], KAST = [102, 60, 42], KASTD = [68, 40, 30];
  const feder = (c, o) => ({ c, typ: 0, franse: .45, breit: .34, heb: .05, ...o });
  function farbeE({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals" && p[1] > 24) {
      const maske = Math.hypot((x - .55) / 1.35, (y + .3 - .15 * (x - .5)) / 1.1) + (z - .5) * .12;
      if (maske < 1) return feder([14, 15, 18], { rand: [24, 56, 48], randb: .08, breit: .2 });
      const streif = Math.hypot((x + 3.6) / 2.0, (y - .1 + .35 * (x + 3)) / .72) + (z - .5) * .15;
      if (streif < 1) return feder(SCHWARZ, { breit: .2 });
      return feder(V.mi(WEISS, [250, 249, 246], z), { breit: .22, franse: .6 });
    }
    if (teil === "ruecken" && v > .7 && u < 5.6 && u > 1.6) return feder(SCHWARZ);
    if (teil === "buerzel" || u < 1.2 || teil === "ruecken" && u <= 1.6) return feder(V.mi([96, 100, 108], [124, 128, 134], z));
    if (u < 3.6 && v < .3 && v > -.6) return feder(V.mi([204, 207, 210], [214, 216, 218], z), { breit: .42, franse: .3 });
    return feder(V.mi(WEISS, [250, 249, 244], z), { breit: .42 });
  }
  function farbeW({ teil, p, x, y, u, v, z, r }) {
    if (teil === "kopf" || teil === "hals" && p[1] > 23) {
      /* Grenze vom Schnabelansatz unter dem Auge durch zum Nacken */
      const g = y - (-.75 - .04 * x - .05 * Math.min(0, x + 2) ** 2) + (z - .5) * .12;
      if (g < 0 && x > -4.2) return feder(V.mi(WEISS, [248, 246, 242], z), { breit: .2, franse: .5 });
      if (g >= 0) { const zuegel = auf(-.9, .2, x) * auf(1.0, .3, Math.abs(y - .0)) * auf(3.6, 2.8, x) + auf(1.0, 2.2, x) * auf(1.0, .4, Math.abs(y)); return feder(V.mi(V.mi(KAST, KASTD, z * .5), [34, 22, 20], klemm(zuegel)), { breit: .2, franse: .7, rand: [120, 78, 54], randb: .07 }); }
      return feder([166, 168, 170], { breit: .26 });
    }
    if (teil === "ruecken" || teil === "buerzel") return feder(V.mi([84, 88, 96], [106, 110, 118], z), { rand: [132, 136, 144], randb: .12, breit: .42 });
    const hell = Math.max(auf(-.25, -.65, v), auf(5.2, 6, u) * .8);
    return { c: V.mi(V.mi([128, 130, 134], [154, 154, 158], z), WEISS, hell), typ: hell > .5 ? 0 : 1, mc: [100, 102, 108], w: 1.2, rand: [182, 184, 186], randb: .10, franse: .45, breit: .44, heb: .08 };
  }
  const T = erpel
    ? { HS: [28, 28, 32], AS: [40, 40, 46], ASk: WEISS, TE: [222, 224, 224], SI: SCHWARZ, SA: WEISS, GD: WEISS, DE: WEISS, SW: [110, 114, 122], RU: [92, 96, 104], UN: [186, 188, 190] }
    : { HS: [40, 40, 44], AS: [52, 52, 58], ASk: WEISS, TE: [98, 102, 110], SI: [84, 88, 96], SA: [118, 122, 130], GD: WEISS, DE: [160, 162, 166], SW: [96, 100, 108], RU: [90, 94, 102], UN: [178, 178, 180] };
  const schopfE = saeger.schopf([[3.8, 35.7, 196, 2.8, 60, WEISS, 18, -.4, .13], [2.8, 34.0, 222, 2.6, 45, WEISS, 16, -.3, .13]]);
  /* zwei dünne glatte Linien an der Brustseite: Ketten schmaler Federn auf der Haut, x = s - .30 * (y - 14) */
  const linien = ({ feld, normal }) => [[10.6, 9.6, 17.4], [5.8, 11.0, 17.6]].flatMap(([s0, y0, y1]) => [1, -1].flatMap(q => { const P = []; for (let y = y1; y >= y0; y -= .3) { const x = s0 - .30 * (y - 14); let z = 11; while (z > 0 && feld([x, y, q * z]) > 0) z -= .03; if (z <= .3) continue; const p = [x, y, q * z], n = normal(p); P.push([[p[0] + n[0] * .45, p[1] + n[1] * .45, p[2] + n[2] * .45], { d: [.30, -1, 0], n, L: 1.1, fall: 0, f: { c: SCHWARZ, rand: SCHWARZ, randb: 0, typ: 0, franse: 0, breit: .28, heb: 0 } }]); } return P; }));
  return saeger(kleid, { name: "Zwergsäger", laenge_cm: 42, spannweite_cm: 62, mcm: .2271, spann: 40, saat: 41, kopfmitte: [13.0, 25.6], kopf: 1.14, halsdick: .95,
    farbe: erpel ? farbeE : farbeW, T, glsl: erpel ? { sa: 2.4, teSaum: "0." } : { sa: 2.5, bauch: [.55, .55, .55], lid: [[.06, .025, .015], [.14, .055, .03]] },
    iris: [60, 24, 18], augenort: [8.0, 34.2],
    kopfkugeln: erpel ? [{ m: [6.6, 35.5, 0], r: [2.5, 2.0, 1.9], k: 1.3 }] : [{ m: [5.2, 34.9, 0], r: [2.5, 2.1, 2.0], k: 1.4 }],
    /* kurzer hängender Schopf am Hinterkopf */
    schopf: erpel ? undefined : [[3.0, 34.4, 215, 2.2, 50, KASTD, 16, -.3, .12]],
    schnabelform: { ...saeger.saegeschnabel(5.2, 1.15), breit: [[0, 1.3], [.3, 1.05], [.6, .84], [.85, .66], [1, .5]] },
    beinfarbe: [120, 124, 132], mehr: erpel ? { zusatz: z => [...schopfE(z), ...linien(z)] } : undefined,
    schnabelfarbe: ({ t, h, w }) => t > .9 ? [40, 44, 52] : V.mi([112, 122, 138], [58, 64, 76], auf(.5, .95, h) * (1 - w) * .8), lippe: [60, 64, 74] });
};
