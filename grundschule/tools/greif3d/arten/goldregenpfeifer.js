/* Goldregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Goldregenpfeifer", laenge_cm: 27, spannweite_cm: 57, ...ufer({ id: "goldregenpfeifer", kleid, typ: "wat", vh: { schlag: 4.4, pick: { n: 1 }, gang: { schritt: 6.5, dauer: .15, max: 11 } } }) });
