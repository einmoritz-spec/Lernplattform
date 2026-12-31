/* Silbermöwe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen: grau am Ansatz, schwarz zur Spitze (außen mehr), kleiner weißer Rand; die zwei äußersten mit weißem Fleck vor der Spitze */
const hand = (i, t, x) => { const s = [.30, .36, .44, .54, .66, .80][i]; if (s === undefined) return t > .93 ? "#efefec" : "#a9b1b6"; if (t > .965 - .3 * Math.max(0, .02 - i * .002)) return "#efefec"; if (i < 2 && t > .84 - i * .01 && t < .915 && Math.abs(x) < .8) return "#e9e9e6"; return t > s + .05 * x ? "#23252a" : "#a4acb1"; };
module.exports = kleid => ({ name: "Silbermöwe", laenge_cm: 58, spannweite_cm: 140, mcm: 1, ...ufer({ id: "silbermoewe", kleid, typ: "moewe", vh: { rufen: { jauchzen: 1, offen: .5 } }, feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x) } : null }) });
