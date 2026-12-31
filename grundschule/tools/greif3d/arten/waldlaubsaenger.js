/* Waldlaubsänger. Gestalt aus zilpzalp.js (laub): sehr lange Flügel, kurzer Schwanz, moosig gelbgrüne Oberseite, zitronengelber Überaugenstreif,
   Kehle und Oberbrust gelb, scharf gegen den reinweißen Bauch, gelbgrüne Säume an Schwingen und Steuerfedern, rötlich hellbraune Beine */
"use strict";
const { V, auf, mi } = require("../rechnen.js"), { laub } = require("./zilpzalp.js");
const GELB = [236, 214, 70], WEISS = [240, 242, 238];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .85, breit: .20, heb: .06, ...extra });
module.exports = kleid => laub({
  name: "Waldlaubsänger", laenge_cm: 12, spannweite_cm: 21.5, saat: 41,
  kipp: 14, breit: .79, kopf: 1.14, kopfvor: -.3,
  schnabel: { lang: 3.9, hoch: .62, tief: .48, dick: .54, first: 1.4, haken: .12 }, horn: [106, 80, 60], spitz: [74, 58, 48],
  schnabelfarbe: (t, q, oben) => oben ? V.mi([134, 100, 70], [72, 56, 46], auf(.25, .75, t)) : V.mi([230, 170, 108], [150, 110, 80], auf(.6, .95, t)),
  lippe: [210, 148, 82], ring: [150, 136, 50], ringaussen: [200, 186, 60], lid: [[.20, .16, .02], [.55, .45, .05]], hautbauch: [.70, .71, .68],
  flz: .95, hand: .78, schwanz: 13.6, schwanzbreit: 1.2, stufe: -.06, beine: [172, 126, 90],
  farben: { ruecken: [126, 128, 48], ruecken2: [114, 116, 42], buerzel: [144, 150, 50], scheitel: [116, 116, 40], wange: GELB, ohr: [162, 154, 34],
    kehle: GELB, kinn: [240, 220, 70], brust: WEISS, bauch: WEISS, flanke: [224, 228, 224], flanke2: [210, 214, 208], steiss: [244, 246, 240], hose: [190, 190, 150],
    strich: [62, 60, 20], streif: [248, 222, 40], lidring: [244, 220, 60] },
  kehlkante: -1.3,
  /* gelbe Oberbrust mit scharfer Unterkante, an den Seiten olivgelb */
  brustfarbe: (col, { u, z, r, v, h }) => {
    const d = u + (r - .5) * .35 - .25 * v;
    if (d > 6.0) return feder(V.mi(V.mi(GELB, [228, 204, 48], z), [160, 160, 40], auf(-.05, .5, v)), { kehle: auf(5.8, 6.6, u), franse: .8 });
    return feder(V.mi(col, [168, 168, 60], auf(-.05, .35, v)), { franse: .9 });
  },
  feder: { dunkel: [66, 66, 34], deck: [106, 114, 30], saum: [172, 172, 52], unter: [218, 214, 150], schirm: [170, 172, 112], schwanz: [128, 132, 46], kante: .52 }
});
