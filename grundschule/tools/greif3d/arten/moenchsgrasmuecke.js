/* Mönchsgrasmücke. Gestalt aus zilpzalp.js (laub), aber kräftiger: größerer Kopf, stärkerer Schnabel, bleigraue Beine, gerade abgeschnittener Schwanz.
   Grau mit graubrauner Oberseite; die Kappe reicht bis zum oberen Augenrand, beim Männchen schwarz, beim Weibchen („-w“) rotbraun, dazu bräunlicheres Gefieder */
"use strict";
const { V, auf, mi } = require("../rechnen.js"), { laub } = require("./zilpzalp.js");
module.exports = kleid => {
  const w = kleid.startsWith("w");
  const KAPPE = w ? [116, 60, 30] : [24, 23, 27], KAPPE2 = w ? [96, 48, 26] : [34, 33, 38];
  const farben = w
    ? { ruecken: [118, 98, 68], ruecken2: [108, 90, 62], buerzel: [122, 104, 72], scheitel: [140, 122, 96], wange: [166, 150, 122], ohr: [144, 126, 100],
      kehle: [198, 186, 162], kinn: [206, 196, 176], brust: [178, 158, 122], bauch: [214, 202, 176], flanke: [162, 136, 96], flanke2: [150, 126, 90], steiss: [210, 196, 164], hose: [140, 120, 90] }
    : { ruecken: [102, 99, 91], ruecken2: [92, 90, 83], buerzel: [108, 107, 100], scheitel: [108, 110, 112], wange: [120, 124, 130], ohr: [112, 116, 122],
      kehle: [160, 163, 168], kinn: [174, 177, 180], brust: [138, 141, 144], bauch: [196, 197, 195], flanke: [142, 140, 130], flanke2: [132, 130, 122], steiss: [218, 218, 212], hose: [128, 126, 118] };
  return laub({
    name: "Mönchsgrasmücke", laenge_cm: 14,
    vh: { lied: "schwatz", flink: 2.4, picken_ast: .6 }, spannweite_cm: 22, saat: 47,
    kipp: 10, breit: .87, kopf: 1.2, kopfvor: -.3, tief: 2.9, lauf: .66, schenkel: 1.25, fuss: .88,
    schnabel: { lang: 3.9, hoch: .76, tief: .60, dick: .64, first: 1.7, haken: .2 }, horn: [72, 70, 74], spitz: [42, 40, 44],
    schnabelfarbe: (t, q, oben) => oben ? V.mi([92, 90, 94], [40, 38, 42], auf(.2, .7, t)) : V.mi([160, 158, 162], [76, 74, 78], auf(.55, .95, t)),
    lippe: [128, 110, 104], ring: w ? [110, 82, 62] : [84, 74, 72], ringaussen: w ? [150, 120, 94] : [110, 104, 102], lid: w ? [[.14, .07, .04], [.45, .35, .25]] : [[.06, .045, .045], [.40, .40, .40]],
    hautbauch: w ? [.45, .36, .24] : [.45, .46, .45],
    flz: .82, hand: .68, schwanz: 17, schwanzbreit: 1.35, stufe: .02, beine: [98, 104, 116],
    farben: { ...farben, strich: farben.wange, streif: farben.wange, lidring: w ? [218, 204, 180] : [214, 214, 210] }, strich: 0, streif: 0, lidring: .7,
    /* Kappe: Unterkante gerade auf Höhe des oberen Augenrands, hinten leicht angehoben bis in den Nacken */
    zeichne: (f, { x, y, r }) => {
      const kante = .50 + .10 * auf(-1.5, -3.5, x) - .06 * auf(1.0, 2.5, x);
      return y + (r - .5) * .12 > kante && x > -4.6 ? { ...f, c: V.mi(KAPPE, KAPPE2, auf(1.8, 3.0, y)), rand: KAPPE, kehle: 0, franse: .6, breit: .17 } : f;
    },
    feder: w
      ? { dunkel: [76, 62, 44], deck: [110, 90, 62], saum: [136, 112, 76], unter: [196, 180, 150], schirm: [134, 112, 80], schwanz: [106, 88, 62], kante: .58 }
      : { dunkel: [62, 61, 59], deck: [96, 94, 88], saum: [112, 109, 100], unter: [180, 180, 175], schirm: [108, 104, 94], schwanz: [84, 84, 82], kante: .58 }
  });
};
