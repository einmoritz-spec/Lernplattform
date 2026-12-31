/* Strandpieper: Körper und Zeichnung aus wiesenpieper.js, etwas größer und dunkler: rauchig olivbraun und verwaschen, Unterseite schmutzig gelblich mit breiten dichten Strichen,
   nur schwacher Überaugenstreif, heller Augenring, längerer dunkler Schnabel, dunkle Beine, graue statt weißer Schwanzaußenfedern */
"use strict";
const { pieper } = require("./wiesenpieper.js");
module.exports = kleid => pieper({ name: "Strandpieper", laenge: 16.5, spann: 25, bezug: 16, saat: 36, schwanz: 17,
  ruecken: [[70, 68, 52], [84, 80, 62]], streif: [46, 42, 32], rueckstreif: .45, kopf: [[76, 74, 62], [90, 87, 73]], ohr: [62, 58, 46],
  brust: [[152, 144, 112], [166, 158, 124]], kehle: [[186, 180, 154], [198, 192, 168]], bauch: [[172, 165, 134], [184, 177, 148]], flanke: [[112, 104, 80], [128, 118, 92]], steiss: [[142, 135, 112], [126, 119, 98]],
  dunkel: [60, 54, 40], strich: .7, breite: .21, ueber: [186, 176, 142], uebers: .8, ring: [190, 182, 152], bart: .7, hautfarbe: [.22, .19, .11],
  oben: [[52, 42, 36], [34, 30, 28]], unten: [[150, 112, 76], [46, 38, 32]], schnabel: { lang: 4.7, hoch: .66, tief: .52, dick: .56, first: 1.5, haken: .11 },
  bein: [92, 62, 48], krallfarbe: [52, 40, 32], kralle: [1.9, 1.6],
  SW: ".018,.014,.009", DK: ".036,.028,.018", SAUM: ".095,.085,.050", SCHIRM: ".19,.16,.095", BINDE: ".30,.27,.17", RU: ".070,.064,.038", AUSSEN: ".25,.24,.20" }, kleid);
