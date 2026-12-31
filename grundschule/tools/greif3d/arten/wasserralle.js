/* Wasserralle */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Wasserralle", laenge_cm: 25, spannweite_cm: 42, ...ufer({ id: "wasserralle", kleid, typ: "wat", vh: { schlag: 5.5, pick: { n: 4 }, gang: { schritt: 5.5, dauer: .28 } } }) });
