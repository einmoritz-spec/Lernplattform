/* Alpenstrandläufer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Alpenstrandläufer", laenge_cm: 19, spannweite_cm: 40, ...ufer({ id: "alpenstrandlaeufer", kleid, typ: "wat", vh: { flink: 1.6, pick: { takt: .32, n: 9, tief: .6, stiche: 2 }, gang: { schritt: 4.2, dauer: .19 } } }) });
