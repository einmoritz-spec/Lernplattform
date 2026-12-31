/* Schwarzstorch */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Schwarzstorch", laenge_cm: 97, spannweite_cm: 190, ...ufer({ id: "schwarzstorch", kleid, typ: "storch", vh: { klappern: { g: .4 } } }) });
