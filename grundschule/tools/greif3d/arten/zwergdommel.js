/* Zwergdommel */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Zwergdommel", laenge_cm: 35, spannweite_cm: 55, ...ufer({ id: "zwergdommel", kleid, typ: "reiher", vh: { schlag: 4, lauern: { g: 3.4 }, pfahl: { g: 3 }, gang: { schritt: 7, dauer: .7 } } }) });
