/* Weißstorch */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Weißstorch", laenge_cm: 102, spannweite_cm: 200, ...ufer({ id: "weissstorch", kleid, typ: "storch", vh: { klappern: { g: 1.6 }, rufen: { stumm: 1 } }, gewichte: { rufen: 0 } }) });
