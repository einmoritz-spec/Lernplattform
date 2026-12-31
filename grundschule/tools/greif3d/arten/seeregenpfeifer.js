/* Seeregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Seeregenpfeifer", laenge_cm: 16, spannweite_cm: 34, ...ufer({ id: "seeregenpfeifer", kleid, typ: "wat", vh: { flink: 1.7, pick: { n: 1 }, gang: { schritt: 5.5, dauer: .11, max: 16 } } }) });
