/* Weißstorch */
"use strict";
const ufer = require("./_ufer.js");
/* ruhige Grenze: Schwingen, Schirmfedern und große Decken einheitlich schwarz, darüber geschlossen weiß */
const feder = (g, i, n, seite) => seite === "o" ? /^(AS|TF|GD|HD)$/.test(g) ? { c: i % 2 ? "#1d1e22" : "#202126" } : /^(MD|KD|SF)$/.test(g) ? { c: i % 2 ? "#e9e8e4" : "#e6e5e1" } : null : null;
module.exports = kleid => ({ name: "Weißstorch", laenge_cm: 102, spannweite_cm: 200, ...ufer({ id: "weissstorch", kleid, typ: "storch", feder, vh: { schlaf: { hh: -2.6 }, klappern: { g: 1.6 }, rufen: { stumm: 1 } }, gewichte: { rufen: 0 } }) });
