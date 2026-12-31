/* Lachmöwe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Lachmöwe", laenge_cm: 38, spannweite_cm: 100, ...ufer({ id: "lachmoewe", kleid, typ: "moewe", vh: { schlag: 3.3 } }) });
