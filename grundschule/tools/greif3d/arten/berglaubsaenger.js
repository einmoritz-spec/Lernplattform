/* Berglaubsänger. Gestalt aus zilpzalp.js (laub): graubrauner Kopf mit nur schwachem Streif, darin das große dunkle Auge im hellen Gesicht,
   seidig weiße Unterseite bis zum Kinn, graubrauner Rücken, gelbgrüner Bürzel und leuchtende Säume an Schwingen und Schwanz */
"use strict";
const { V, auf } = require("../rechnen.js"), { laub } = require("./zilpzalp.js");
const WEISS = [238, 238, 232];
module.exports = kleid => laub({
  name: "Berglaubsänger", laenge_cm: 11, spannweite_cm: 18.5, saat: 43,
  kipp: 13, breit: .77, kopf: 1.14, kopfvor: -.3,
  schnabel: { lang: 3.8, hoch: .60, tief: .47, dick: .52, first: 1.4, haken: .12 }, horn: [110, 86, 70], spitz: [70, 56, 48],
  schnabelfarbe: (t, q, oben) => oben ? V.mi([128, 100, 80], [66, 52, 46], auf(.25, .75, t)) : V.mi([228, 176, 130], [130, 100, 80], auf(.6, .95, t)),
  lippe: [200, 146, 100], ring: [200, 194, 174], ringaussen: [220, 216, 198], lid: [[.16, .14, .09], [.55, .52, .40]], hautbauch: [.70, .70, .66],
  auge: 1.14, strich: .45, streif: .75, lidring: 1,
  flz: .80, hand: .68, schwanz: 15, schwanzbreit: 1.15, stufe: -.05, beine: [112, 90, 74],
  farben: { ruecken: [128, 118, 90], ruecken2: [120, 111, 84], buerzel: [144, 146, 70], scheitel: [128, 119, 100], wange: [196, 190, 172], ohr: [162, 153, 132],
    kehle: WEISS, kinn: [234, 234, 228], brust: [232, 232, 225], bauch: WEISS, flanke: [212, 210, 196], flanke2: [204, 202, 190], steiss: [242, 242, 236], hose: [190, 188, 172],
    strich: [104, 92, 70], streif: [226, 221, 200], lidring: [240, 238, 224] },
  kehlkante: -1.05,
  feder: { dunkel: [72, 68, 50], deck: [112, 108, 70], saum: [144, 144, 70], unter: [226, 222, 180], schirm: [210, 208, 180], schwanz: [110, 108, 60], kante: .60 },
  vh: { lied: "triller" }
});
