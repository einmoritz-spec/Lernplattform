/* Bekassine */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Bekassine", laenge_cm: 26, spannweite_cm: 46, ...ufer({ id: "bekassine", kleid, typ: "wat", vh: { pick: { winkel: -1.35, takt: .7, n: 8, tief: 2.6, stiche: 3 }, gang: { schritt: 4, dauer: .36, g: .8 } } }) });
