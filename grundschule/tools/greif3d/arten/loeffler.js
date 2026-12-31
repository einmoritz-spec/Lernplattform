/* Löffler */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Löffler", laenge_cm: 86, spannweite_cm: 125, ...ufer({ id: "loeffler", kleid, typ: "storch", vh: { schlag: 2.6, pick: { winkel: -1.0, saebeln: .6, takt: .7, n: 7, g: 5 } } }) });
