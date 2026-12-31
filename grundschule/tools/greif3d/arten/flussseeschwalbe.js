/* Flussseeschwalbe */
"use strict";
const ufer = require("./_ufer.js");
/* Handschwingen grau, die äußeren mit dunklem Keil; unten hell mit breitem dunklem Hinterrand an den Spitzen */
const G = "#a9b1b7", D = "#5d636b";
const hand = (i, t, x, u) => { if (u) return i < 6 && t > .80 + .012 * i || i === 0 && x > .55 && t > .3 ? D : "#dfe2e2"; if (i === 0 && x > .2) return "#42474f"; if (i >= 2 && i < 6) return t > .45 ? "#6f757d" : G; return t > .9 ? D : x < -.55 ? "#d5d9db" : G; };
/* Schwanz: tief gegabelt, die äußerste Feder ein dünner Spieß */
const schwanz = (i, t, x) => (i === 5 && x > .1 ? "#8b9197" : t > .7 && i === 5 ? "#c3c8cb" : "#e4e6e4");
module.exports = kleid => ({ name: "Flussseeschwalbe", laenge_cm: 36, spannweite_cm: 80, ...ufer({ id: "flussseeschwalbe", kleid, typ: "seeschwalbe", glsl: { rund: [.65, .28, .42, .45, .24, .40] },
  alt: A => { A.offen.breite *= .8; A.offen.tiefe *= .9; A.schwanz.breite *= .6; const L = A.schwanz.laengen; A.schwanz.laengen = L.map((l, i) => i === 5 ? l : l - (l - L[0]) * .25);  }, faecher: 30,
  feder: (g, i, n, seite) => g === "HS" ? { c: (t, x) => hand(i, t, x, seite === "u") } : g === "ST" ? { c: (t, x) => schwanz(i, t, x) } : null }) });
