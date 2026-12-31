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
  farben: { ruecken: [116, 106, 62], ruecken2: [106, 97, 56], buerzel: [136, 132, 62], scheitel: [106, 100, 54], wange: [180, 166, 100], ohr: [142, 130, 76],
    kehle: [232, 220, 154], kinn: [240, 234, 196], brust: [218, 202, 138], bauch: [236, 234, 216], flanke: [196, 180, 116], flanke2: [184, 170, 110], steiss: [238, 232, 180], hose: [170, 154, 100],
    strich: [70, 60, 34], streif: [236, 220, 128], lidring: [232, 222, 150] },
  feder: { dunkel: [72, 64, 42], deck: [112, 104, 56], saum: [152, 148, 66], unter: [204, 196, 152], schirm: [144, 134, 76], schwanz: [112, 108, 58], kante: .50 }
});
