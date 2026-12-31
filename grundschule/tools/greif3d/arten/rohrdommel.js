/* Rohrdommel */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Rohrdommel", laenge_cm: 75, spannweite_cm: 130, ...ufer({ id: "rohrdommel", kleid, typ: "reiher", vh: { schlag: 2.4, lauern: { g: 2 }, pfahl: { g: 3 }, dommeln: { g: 1 }, gang: { schritt: 9, dauer: 1.2 } } }) });
