/* Sturmmöwe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Sturmmöwe", laenge_cm: 42, spannweite_cm: 115, ...ufer({ id: "sturmmoewe", kleid, typ: "moewe", vh: { schlag: 3 } }) });
