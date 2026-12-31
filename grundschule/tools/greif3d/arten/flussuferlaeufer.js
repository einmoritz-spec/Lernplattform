/* Flussuferläufer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Flussuferläufer", laenge_cm: 20, spannweite_cm: 38, ...ufer({ id: "flussuferlaeufer", kleid, typ: "wat", vh: { flink: 1.5, wippen: { takt: 2.1, weit: .12, g: 6 }, gang: { schritt: 4.5, dauer: .20 } } }) });
