/* Pfuhlschnepfe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Pfuhlschnepfe", laenge_cm: 38, spannweite_cm: 73, ...ufer({ id: "pfuhlschnepfe", kleid, typ: "wat", vh: { schlag: 4.2, pick: { winkel: -1.3, takt: .8, n: 6, tief: 3, stiche: 3 }, gang: { schritt: 8, dauer: .42 } } }) });
