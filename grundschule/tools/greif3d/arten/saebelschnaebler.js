/* Säbelschnäbler */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Säbelschnäbler", laenge_cm: 44, spannweite_cm: 72, ...ufer({ id: "saebelschnaebler", kleid, typ: "wat", schwimmhaut: .5, vh: { schlag: 4, pick: { winkel: -.75, saebeln: .55, takt: .62, n: 7, g: 5 }, gang: { schritt: 9, dauer: .44 } } }) });
