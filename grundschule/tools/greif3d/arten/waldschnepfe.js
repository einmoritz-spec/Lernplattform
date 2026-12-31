/* Waldschnepfe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Waldschnepfe", laenge_cm: 35, spannweite_cm: 58, ...ufer({ id: "waldschnepfe", kleid, typ: "wat", vh: { schlag: 4, flink: 1, wippen: { takt: 1.1, weit: .05, g: 2 }, pick: { winkel: -1.35, takt: .8, n: 5, tief: 2.4, stiche: 2 }, gang: { schritt: 4, dauer: .5, g: 1.2 } } }) });
