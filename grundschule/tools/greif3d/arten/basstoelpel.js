/* Basstölpel */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Basstölpel", laenge_cm: 92, spannweite_cm: 175, ...ufer({ id: "basstoelpel", kleid, typ: "moewe", vh: { schlag: 2.4, segeln: 1, pick: { g: .4 } } }) });
