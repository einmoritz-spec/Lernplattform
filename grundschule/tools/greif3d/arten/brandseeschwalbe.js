/* Brandseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Brandseeschwalbe", laenge_cm: 40, spannweite_cm: 100, ...ufer({ id: "brandseeschwalbe", kleid, typ: "seeschwalbe" }) });
