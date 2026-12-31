/* Küstenseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen gleichmäßig hellgrau, unten durchscheinend weiß mit scharfem, schmalem schwarzem Hinterrand */
const G = "#aab2b9", D = "#5d636b";
const hand = (i, t, x, u) => { if (u) return i < 7 && t > .9 || i === 0 && x > .65 && t > .3 ? "#3c4047" : "#e6e8e8"; if (i === 0 && x > .35) return "#4a5058"; return t > .92 && i < 7 ? D : x < -.6 ? "#d8dcde" : G; };
/* Schwanz: tief gegabelt, die äußerste Feder ein dünner Spieß */
const schwanz = (i, t, x) => (i === 5 && x > .1 ? "#8b9197" : t > .7 && i === 5 ? "#c3c8cb" : "#e4e6e4");
module.exports = kleid => ({ name: "Küstenseeschwalbe", laenge_cm: 36, spannweite_cm: 80, ...ufer({ id: "kuestenseeschwalbe", kleid, typ: "seeschwalbe", glsl: { rund: [.65, .28, .42, .45, .24, .40] },
  alt: A => { A.offen.breite *= .8; A.offen.tiefe *= .9; A.schwanz.breite *= .6; const L = A.schwanz.laengen; A.schwanz.laengen = L.map((l, i) => i === 5 ? l : l - (l - L[0]) * .25);  }, faecher: 30,
  /* Unterseite zart grau, darüber bleibt der weiße Wangenstreif */
  farbe: w => kleid === "" && w.kopf < .3 && w.u > 1.3 && w.u < 5.8 && w.v < .4 ? { c: [198, 203, 209], typ: 0, randb: 0 } : {},
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : g === "ST" ? { c: (t, x) => schwanz(i, t, x) } : null }) });
