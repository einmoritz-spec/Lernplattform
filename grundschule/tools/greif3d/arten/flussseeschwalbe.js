/* Flussseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Flussseeschwalbe", laenge_cm: 36, spannweite_cm: 80, mcm: 1, ...ufer({ id: "flussseeschwalbe", kleid, typ: "seeschwalbe" }) });
