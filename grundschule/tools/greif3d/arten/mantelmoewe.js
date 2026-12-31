/* Mantelmöwe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Mantelmöwe", laenge_cm: 68, spannweite_cm: 160, ...ufer({ id: "mantelmoewe", kleid, typ: "moewe", vh: { schlag: 2.4, rufen: { jauchzen: 1, offen: .45 } } }) });
