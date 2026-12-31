/* Flussregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
/* Rücken und Flügel in einem Ton, dunkle Kanten am Band kurz; Kopf groß und rund, Schnabel kurz */
const braun = ([r, g, b]) => r > g && g > b && r - b > 22 && r - b < 100 && g > r * .72 && .3 * r + .59 * g + .11 * b > 65 && .3 * r + .59 * g + .11 * b < 205;
module.exports = kleid => {
  const RUECKEN = [150, 126, 100], TON = "#967e64", HELL = "#b29e84";
  const m = { name: "Flussregenpfeifer", laenge_cm: 15.5, spannweite_cm: 34, ...ufer({ id: "flussregenpfeifer", kleid, typ: "wat", vh: { flink: 1.7, wippen: { knicks: 1, takt: 1.2, g: 1.2 }, pick: { n: 1 }, gang: { schritt: 5.5, dauer: .13, ruck: .1, max: 14 } },
    alt: A => { const k = A.kette.length - 1; A.kette[k][2] *= 1.14; A.kette[k - 1][2] *= 1.098; for (const i of [2, 3, 4]) A.kette[i][2] *= 1.07; A.schnabel.laenge *= 0.95; for (const z of A.schnabel.form) if (z[0] < .5) { z[1] *= 1.3; z[2] *= 1.45; z[3] *= 1.25; } },
    federgross: .62, auge: 1.02, tiefe: 1.2, armruhe: TON, mundwinkel: .1, lippe: [48, 38, 34], rachen: [70, 45, 42], zunge: [80, 52, 50], ringbreit: .38, ringaussen: [34, 30, 26],
    farbe: (w, f) => { if (w.kopf > .5 && f.c[0] > 150 && f.c[1] > 115 && f.c[2] < f.c[0] * .45) return { c: [30, 27, 24], typ: 0, randb: 0, franse: .1, breit: .26 }; return braun(f.c) ? { c: RUECKEN, typ: 0, randb: 0, franse: .5 } : { franse: .1, breit: .26 }; },
    feder: (g, i, n, seite) => seite === "o" && /^(SF|KD|MD|GD|TF)$/.test(g) ? { c: TON, saum: g === "GD" ? [HELL, .05] : g === "TF" ? [HELL, .05] : null } : null }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
