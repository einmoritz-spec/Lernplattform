/* Rotschenkel */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Rotschenkel", laenge_cm: 27, spannweite_cm: 62, mcm: 1, ...ufer({ id: "rotschenkel", kleid, typ: "wat", saat: 1, vh: { wippen: { knicks: 1, takt: 1.1, g: 1.6 }, pick: { tief: .8 } } }) });
