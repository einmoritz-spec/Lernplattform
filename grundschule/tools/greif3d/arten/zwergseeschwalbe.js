/* Zwergseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Zwergseeschwalbe", laenge_cm: 23, spannweite_cm: 52, ...ufer({ id: "zwergseeschwalbe", kleid, typ: "seeschwalbe", vh: { schlag: 4.6 } }) });
