/* Heringsmöwe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Heringsmöwe", laenge_cm: 52, spannweite_cm: 135, ...ufer({ id: "heringsmoewe", kleid, typ: "moewe", vh: { schlag: 2.8, rufen: { jauchzen: 1, offen: .5 } } }) });
