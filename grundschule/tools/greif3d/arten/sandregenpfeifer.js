/* Sandregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Sandregenpfeifer", laenge_cm: 18, spannweite_cm: 38, ...ufer({ id: "sandregenpfeifer", kleid, typ: "wat", vh: { flink: 1.6, pick: { n: 1 }, gang: { schritt: 5.5, dauer: .13, max: 14 } } }) });
