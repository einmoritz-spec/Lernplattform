/* Brandseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
/* Sehr helle Flügel, nur die äußeren Handschwingen dunkelgrau; struppiger Schopf im Nacken, schwarzer Schnabel mit gelber Spitze */
const G = "#c4cacd", D = "#5d636b";
const hand = (i, t, x, u) => { if (u) return i < 4 && t > .82 + .02 * i ? "#737981" : "#e8eae9"; if (i < 4) return i === 0 && x > .3 || t > .55 + .08 * i ? "#80878f" : G; return t > .92 ? "#a4abb1" : G; };
/* Schwanz: tief gegabelt, die äußerste Feder ein dünner Spieß */
const schwanz = (i, t, x) => (i === 5 && x > .1 ? "#aab0b5" : "#e8eae8");
module.exports = kleid => ({ name: "Brandseeschwalbe", laenge_cm: 40, spannweite_cm: 100, ...ufer({ id: "brandseeschwalbe", kleid, typ: "seeschwalbe",
  schmuck: [...[[-.5, .55, 194, 3.4], [-.54, .42, 202, 3.6], [-.42, .68, 186, 3.0], [-.52, .3, 210, 2.8]].map(([x, y, winkel, lang], k) => ({ x, y, z: .06 + .08 * k, winkel, lang, breit: .13, auf: .08, c: [28, 28, 31] }))], schnabelfarbe: (t, h) => t > .84 ? [232, 205, 84] : [30, 29, 31],
  alt: A => { A.offen.breite *= .8; A.offen.tiefe *= .9; A.schwanz.breite *= .6; const L = A.schwanz.laengen; A.schwanz.laengen = L.map((l, i) => i === 5 ? l : l - (l - L[0]) * .25);  }, faecher: 30,
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : g === "ST" ? { c: (t, x) => schwanz(i, t, x) } : null }) });
