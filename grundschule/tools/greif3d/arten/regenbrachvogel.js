/* Regenbrachvogel */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Regenbrachvogel", laenge_cm: 42, spannweite_cm: 79, ...ufer({ id: "regenbrachvogel", kleid, typ: "wat", vh: { schlag: 4, pick: { takt: .7, tief: 1.8, stiche: 2 }, gang: { schritt: 8, dauer: .42 } } }) });
