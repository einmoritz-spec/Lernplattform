/* Strandpieper: Körper und Zeichnung aus wiesenpieper.js, etwas größer und dunkler: rauchig olivbraun und verwaschen, Unterseite schmutzig gelblich mit breiten dichten Strichen,
   nur schwacher Überaugenstreif, heller Augenring, längerer dunkler Schnabel, dunkle Beine, graue statt weißer Schwanzaußenfedern */
"use strict";
const { pieper } = require("./wiesenpieper.js");
module.exports = kleid => pieper({ name: "Strandpieper", laenge: 16.5, spann: 25, bezug: 16, saat: 36, schwanz: 17,
  ruecken: [[88, 80, 60], [102, 92, 70]], streif: [50, 42, 30], rueckstreif: .55, kopf: [[92, 86, 68], [106, 100, 80]], ohr: [76, 68, 52],
  brust: [[186, 174, 132], [200, 188, 146]], kehle: [[212, 204, 170], [224, 216, 184]], bauch: [[206, 196, 160], [216, 208, 174]], flanke: [[146, 130, 96], [164, 148, 112]], steiss: [[178, 168, 138], [160, 150, 120]],
  dunkel: [66, 54, 38], strich: .82, breite: .23, ueber: [186, 176, 142], uebers: .8, ring: [190, 182, 152], bart: .7, hautfarbe: [.34, .28, .16],
  oben: [[52, 42, 36], [34, 30, 28]], unten: [[150, 112, 76], [46, 38, 32]], schnabel: { lang: 4.7, hoch: .66, tief: .52, dick: .56, first: 1.5, haken: .11 },
  bein: [92, 62, 48], krallfarbe: [52, 40, 32], kralle: [1.9, 1.6],
  SW: ".018,.014,.009", DK: ".036,.028,.018", SAUM: ".125,.105,.055", SCHIRM: ".19,.16,.095", BINDE: ".30,.27,.17", RU: ".095,.080,.042", AUSSEN: ".25,.24,.20" }, kleid);
