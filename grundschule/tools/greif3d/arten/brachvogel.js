/* Großer Brachvogel */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Großer Brachvogel", laenge_cm: 55, spannweite_cm: 95, ...ufer({ id: "brachvogel", kleid, typ: "wat", vh: { schlag: 3.4, segeln: .3, pick: { takt: .8, tief: 2.4, stiche: 2 }, gang: { schritt: 9, dauer: .5 } } }) });
