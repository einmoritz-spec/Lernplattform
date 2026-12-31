/* Austernfischer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Austernfischer", laenge_cm: 43, spannweite_cm: 83, ...ufer({ id: "austernfischer", kleid, typ: "wat", vh: { schlag: 4.2, pick: { tief: 1.2, n: 5 } } }) });
