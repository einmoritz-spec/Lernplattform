/* Kiebitz */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Kiebitz", laenge_cm: 30, spannweite_cm: 77, ...ufer({ id: "kiebitz", kleid, typ: "wat", vh: { schlag: 2.9, schlagAbflug: 3.6, pick: { n: 2 }, gang: { schritt: 6, dauer: .18, max: 9 } } }) });
