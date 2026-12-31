/* Kranich */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Kranich", laenge_cm: 115, spannweite_cm: 210, ...ufer({ id: "kranich", kleid, typ: "storch", vh: { rufen: { offen: .3, n: 4 } } }) });
