/* Fitis. Gestalt aus zilpzalp.js (laub): etwas gestreckter als der Zilpzalp, frischer gelblich-olivgrün, deutlicher heller Überaugenstreif,
   gelbliche Kehle und Brust, weißlicher Bauch, helle fleischbraune Beine, lange Handschwingen */
"use strict";
const { V, auf } = require("../rechnen.js"), { laub } = require("./zilpzalp.js");
module.exports = kleid => laub({
  name: "Fitis", laenge_cm: 12, spannweite_cm: 20, saat: 37,
  kipp: 13, breit: .77, kopf: 1.11, kopfvor: -.2,
  schnabel: { lang: 3.9, hoch: .60, tief: .46, dick: .50, first: 1.4, haken: .12 }, horn: [86, 66, 50], spitz: [56, 44, 38],
  schnabelfarbe: (t, q, oben) => oben ? V.mi([112, 84, 60], [56, 44, 38], auf(.2, .7, t)) : V.mi([214, 158, 100], [110, 84, 62], auf(.55, .95, t)),
  lippe: [186, 130, 76], ring: [134, 116, 66], ringaussen: [170, 152, 90],
  flz: .84, hand: .70, schwanz: 15.8, schwanzbreit: 1.15, stufe: -.045, beine: [164, 122, 86],
  farben: { ruecken: [112, 103, 64], ruecken2: [102, 94, 58], buerzel: [128, 122, 66], scheitel: [102, 94, 56], wange: [174, 160, 106], ohr: [136, 124, 80],
    kehle: [226, 214, 150], kinn: [232, 226, 192], brust: [208, 193, 132], bauch: [236, 234, 216], flanke: [184, 168, 114], flanke2: [172, 156, 106], steiss: [228, 220, 172], hose: [170, 154, 100],
    strich: [70, 60, 34], streif: [224, 208, 130], lidring: [232, 222, 150] },
  feder: { dunkel: [72, 64, 42], deck: [112, 104, 56], saum: [152, 148, 66], unter: [204, 196, 152], schirm: [138, 128, 80], schwanz: [108, 102, 60], kante: .62 },
  vh: { lied: "floete", schwanzzucken: 2, fluegelzucken: 1 }
});
