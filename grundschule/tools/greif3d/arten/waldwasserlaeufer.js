/* Waldwasserläufer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Waldwasserläufer", laenge_cm: 22, spannweite_cm: 44, ...ufer({ id: "waldwasserlaeufer", kleid, typ: "wat", vh: { wippen: { takt: 1.7, weit: .09, g: 3 }, gang: { schritt: 5, dauer: .24 } } }) });
