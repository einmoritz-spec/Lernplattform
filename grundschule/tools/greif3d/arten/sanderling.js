/* Sanderling */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Sanderling", laenge_cm: 20, spannweite_cm: 41, ...ufer({ id: "sanderling", kleid, typ: "wat", hinterzehe: 0, vh: { flink: 1.7, pick: { takt: .3, n: 6, tief: .5 }, gang: { schritt: 4.6, dauer: .10, max: 18, g: 7 } } }) });
