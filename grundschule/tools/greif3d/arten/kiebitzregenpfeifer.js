/* Kiebitzregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Kiebitzregenpfeifer", laenge_cm: 28, spannweite_cm: 62, ...ufer({ id: "kiebitzregenpfeifer", kleid, typ: "wat", vh: { schlag: 4.2, pick: { n: 1 }, gang: { schritt: 7, dauer: .17, max: 10 } } }) });
