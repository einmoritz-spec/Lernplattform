/* Steinwälzer */
"use strict";
const ufer = require("./_ufer.js");
module.exports = kleid => ({ name: "Steinwälzer", laenge_cm: 23, spannweite_cm: 49, ...ufer({ id: "steinwaelzer", kleid, typ: "wat", vh: { pick: { takt: .4, n: 5, winkel: -.8 }, gang: { schritt: 4.5, dauer: .22 } } }) });
