/* Goldregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
/* Kopf groß und rund, Hals kurz; Bänder mit kurzen Federn, Decken dunkel mit Fleck an der Spitze statt breiter Säume */
module.exports = kleid => {
  const w = kleid === "winter", MITTE = w ? "#544838" : "#2e2718", FLECK = w ? "#c4a862" : "#d9b53e";
  /* kleine Randflecken in Reihen statt ein Fleck je Feder */
  const deck = { c: (t, x) => t > .25 && Math.abs(x) > .5 && t * 6 % 1 < .42 ? FLECK : MITTE };
  const m = { name: "Goldregenpfeifer", laenge_cm: 27, spannweite_cm: 57, ...ufer({ id: "goldregenpfeifer", kleid, typ: "wat", vh: { schlag: 4.4, pick: { n: 1 }, gang: { schritt: 6.5, dauer: .15, max: 11 } },
    alt: A => { A.fluegel.schulterfedern = .8; const k = A.kette.length - 1; A.kette[k][2] *= 1.18; A.kette[k - 1][2] *= 1.16; A.kette[k - 2][2] *= 1.06; A.kette[k][1] -= 1.3; A.kette[k - 1][1] -= .9; A.kette[k - 2][1] -= .3; A.schnabel.laenge *= .9; for (const z of A.schnabel.form) if (z[0] < .5) { z[1] *= 1.15; z[2] *= 1.25; z[3] *= 1.15; } },
    federgross: .64, auge: 1.08, tiefe: 1.2, armruhe: MITTE, mundwinkel: .1, lippe: [40, 34, 32], rachen: [60, 40, 38], zunge: [70, 45, 45], ringbreit: .5, hornglanz: .35,
    farbe: (w, f) => { if (w.x < -5 && w.v > 0) return { typ: 0, randb: 0 }; const y = .3 * f.c[0] + .59 * f.c[1] + .11 * f.c[2]; return y < 60 || y > 185 ? { franse: .1, breit: .26 } : w ? { c: f.c.map((e, i) => e * .65 + y * [1.04, 1, .92][i] * .35) } : {}; },
    feder: (g, i, n, seite) => seite === "o" && /^(SF|KD|MD|GD|TF)$/.test(g) ? deck : null }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
