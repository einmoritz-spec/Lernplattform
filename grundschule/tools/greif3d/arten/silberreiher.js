/* Silberreiher */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Silberreiher", laenge_cm: 95, spannweite_cm: 155, ...ufer({ id: "silberreiher", kleid, typ: "reiher", vh: { lauern: { g: 2.6 } } }) });
