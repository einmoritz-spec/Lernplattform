/* Zwergseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
/* Die äußeren drei Handschwingen schwärzlich, sonst hellgrau */
const G = "#aeb6bc", D = "#5d636b";
const hand = (i, t, x, u) => { if (i < 3) return t > .2 || x > .2 ? u ? "#666c74" : "#41464e" : G; return u ? (t > .9 ? "#8b9198" : "#e6e8e8") : t > .93 ? "#8b9198" : G; };
/* Schwanz: tief gegabelt, die äußerste Feder ein dünner Spieß */
const schwanz = (i, t, x) => (i === 5 && x > .1 ? "#8b9197" : t > .7 && i === 5 ? "#c3c8cb" : "#e4e6e4");
module.exports = kleid => ({ name: "Zwergseeschwalbe", laenge_cm: 23, spannweite_cm: 52, ...ufer({ id: "zwergseeschwalbe", kleid, typ: "seeschwalbe", glsl: { rund: [.65, .28, .42, .45, .24, .40] }, vh: { schlag: 4.6 },
  alt: A => { A.offen.breite *= .8; A.offen.tiefe *= .9; A.schwanz.breite *= .6; const L = A.schwanz.laengen; A.schwanz.laengen = L.map((l, i) => i === 5 ? l : l - (l - L[0]) * .25);  }, faecher: 30,
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : g === "ST" ? { c: (t, x) => schwanz(i, t, x) } : null }) });
