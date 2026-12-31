/* Waldbaumläufer: Gestalt wie der Gartenbaumläufer (dort `bau`), aber wärmer rostbraun und heller gestrichelt, breiter weißer Überaugenstreif bis zum Schnabel,
   reinweiße Kehle und Unterseite, rostiger Bürzel */
"use strict";
const G = require("./gartenbaumlaeufer.js");
module.exports = kleid => ({ name: "Waldbaumläufer", laenge_cm: 12.5, spannweite_cm: 19.5, mcm: 1.28,
  ...G.bau({ saat: 42, BR: [138, 98, 62], BR2: [168, 118, 72], DU: [72, 52, 36], HE: [232, 224, 206], BI: [212, 180, 128], binde: [204, 170, 116], WEISS: [234, 234, 230], weiss2: [220, 220, 216], FL: [190, 176, 152], BUERZEL: [176, 114, 62],
    steiss: [212, 196, 166], schwanz: [112, 78, 52], saum: [148, 104, 68], ohr: [126, 96, 70], ring: [132, 104, 80], streif: [[1.6, .25], [.2, .80], [-.8, .84], [-2.4, .32]], streiff: [240, 238, 230], breit: .34, vorn: .85, fleck: .52, strichw: 1.55, kopfhell: .28 }, kleid) });
