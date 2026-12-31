/* Kiebitzregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
/* Kopf groß und rund, Hals kurz; Bänder mit kurzen Federn, Decken dunkel mit Fleck an der Spitze statt breiter Säume */
module.exports = kleid => {
  const w = kleid === "winter", MITTE = w ? "#77706a" : "#2b2927", FLECK = w ? "#d0cdc4" : "#e4e2da";
  /* kleine Randflecken in Reihen statt ein Fleck je Feder */
  const deck = { c: (t, x) => t > .25 && Math.abs(x) > .5 && t * 6 % 1 < .42 ? FLECK : MITTE };
  const m = { name: "Kiebitzregenpfeifer", laenge_cm: 28, spannweite_cm: 62, ...ufer({ id: "kiebitzregenpfeifer", kleid, typ: "wat", vh: { schlag: 4.2, pick: { n: 1 }, gang: { schritt: 7, dauer: .17, max: 10 } },
    alt: A => { const k = A.kette.length - 1; A.kette[k][2] *= 1.1; A.kette[k - 1][2] *= 1.07; A.kette[k][1] -= .6; A.kette[k - 1][1] -= .4; A.schnabel.laenge *= .93; for (const z of A.schnabel.form) if (z[0] < .5) { z[1] *= 1.1; z[2] *= 1.2; z[3] *= 1.1; } },
    federgross: .64, auge: 1.08, tiefe: 1.2, armruhe: MITTE, mundwinkel: .1, lippe: [40, 34, 32], rachen: [60, 40, 38], zunge: [70, 45, 45], ringbreit: .5, hornglanz: .35,
    farbe: (w, f) => { const y = .3 * f.c[0] + .59 * f.c[1] + .11 * f.c[2]; return y < 60 || y > 185 ? { franse: .1, breit: .26 } : {}; },
    feder: (g, i, n, seite) => { if (seite === "o" && g === "AS") return { c: t => t < (.55) ? "#d4d1c9" : "#2d2a28" }; return seite === "o" && /^(SF|KD|MD|GD|TF)$/.test(g) ? deck : null; } }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
