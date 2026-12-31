/* Küstenseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Küstenseeschwalbe", laenge_cm: 36, spannweite_cm: 80, ...ufer({ id: "kuestenseeschwalbe", kleid, typ: "seeschwalbe" }) });
