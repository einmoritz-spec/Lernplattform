/* Graureiher */
"use strict";
const ufer = require("./_ufer.js");
/* Zierfedern: zwei lange schwarze am Hinterkopf, helle Lanzettfedern hängen am Halsansatz */
const schmuck = [{ x: -.55, y: .55, z: .16, winkel: 196, lang: 13, breit: .045, auf: -.1, c: [30, 33, 42] }, { x: -.5, y: .7, z: .06, winkel: 192, lang: 15, breit: .045, auf: -.1, c: [30, 33, 42] }];
module.exports = kleid => ({ name: "Graureiher", laenge_cm: 94, spannweite_cm: 185, mcm: 1, ...ufer({ id: "graureiher", kleid, typ: "reiher", schmuck, vh: { lauern: { g: 2.8 } } }) });
