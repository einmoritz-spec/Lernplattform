/* Knutt */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Knutt", laenge_cm: 24, spannweite_cm: 50, ...ufer({ id: "knutt", kleid, typ: "wat", vh: { pick: { takt: .36, n: 8, tief: .6, stiche: 2 }, gang: { schritt: 4.5, dauer: .22 } } }) });
