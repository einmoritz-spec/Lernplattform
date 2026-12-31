/* Flussregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Flussregenpfeifer", laenge_cm: 15.5, spannweite_cm: 34, ...ufer({ id: "flussregenpfeifer", kleid, typ: "wat", vh: { flink: 1.7, wippen: { knicks: 1, takt: 1.2, g: 1.2 }, pick: { n: 1 }, gang: { schritt: 5.5, dauer: .13, ruck: .1, max: 14 } } }) });
