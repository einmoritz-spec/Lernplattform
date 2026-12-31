/* Bergpieper: Körper und Zeichnung aus wiesenpieper.js, etwas größer, dunkle Beine. Prachtkleid: Kopf grau mit kräftigem hellem Überaugenstreif, Rücken graubraun und schwach gestreift,
   Kehle und Brust zart rosa und fast ungestreift. Winter: oben braun, unten weißlich mit kräftigen Strichen, Bartstreif */
"use strict";
const { pieper } = require("./wiesenpieper.js");
const COMMON = { name: "Bergpieper", laenge: 16.5, spann: 25, bezug: 16, bein: [70, 54, 46], krallfarbe: [46, 38, 34], kralle: [1.9, 1.7], schwanz: 17.5, schnabel: { lang: 4.2, hoch: .62, tief: .5, dick: .54, first: 1.45, haken: .1 } };
const PRACHT = { ...COMMON, saat: 35, lied: "strophe",
  ruecken: [[118, 104, 88], [134, 118, 100]], streif: [84, 72, 62], rueckstreif: .4, kopf: [[116, 116, 120], [132, 132, 136]], ohr: [94, 94, 100],
  brust: [[232, 176, 156], [240, 190, 170]], kehle: [[236, 192, 172], [242, 206, 188]], bauch: [[236, 230, 220], [244, 240, 232]], flanke: [[218, 184, 168], [228, 196, 180]], steiss: [[236, 232, 224], [224, 218, 208]],
  dunkel: [86, 70, 62], strich: .35, breite: .11, ueber: [240, 232, 216], ring: [226, 220, 208], bart: 0, hautfarbe: [.62, .36, .29],
  oben: [[44, 38, 38], [30, 28, 28]], unten: [[96, 76, 64], [42, 36, 34]],
  SW: ".022,.017,.012", DK: ".050,.038,.028", SAUM: ".20,.165,.115", SCHIRM: ".33,.28,.20", BINDE: ".60,.56,.48", RU: ".17,.135,.095", AUSSEN: ".82,.82,.80" };
const WINTER = { ...COMMON, saat: 35,
  ruecken: [[108, 92, 68], [124, 106, 80]], streif: [56, 44, 32], rueckstreif: .55, kopf: [[108, 94, 70], [124, 108, 82]], ohr: [90, 76, 56],
  brust: [[226, 218, 198], [236, 230, 212]], kehle: [[238, 234, 222], [246, 242, 232]], bauch: [[236, 232, 220], [244, 240, 230]], flanke: [[192, 172, 140], [206, 188, 156]], steiss: [[232, 228, 216], [218, 210, 194]],
  dunkel: [64, 50, 38], strich: .75, breite: .15, ueber: [228, 220, 196], ring: [214, 208, 192], bart: .85,
  oben: [[58, 48, 42], [40, 34, 30]], unten: [[176, 132, 92], [56, 44, 36]],
  SW: ".022,.016,.010", DK: ".048,.035,.022", SAUM: ".19,.145,.080", SCHIRM: ".30,.24,.14", BINDE: ".56,.50,.36", RU: ".150,.112,.062", AUSSEN: ".82,.81,.77" };
module.exports = kleid => pieper(kleid === "winter" ? WINTER : PRACHT, kleid);
