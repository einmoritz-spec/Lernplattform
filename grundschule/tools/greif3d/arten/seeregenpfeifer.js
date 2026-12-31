/* Seeregenpfeifer */
"use strict";
const ufer = require("./_ufer.js");
/* Rücken und Flügel in einem Ton, dunkle Kanten am Band kurz; Kopf groß und rund, Schnabel kurz */
const braun = ([r, g, b]) => r > g && g > b && r - b > 22 && r - b < 100 && g > r * .72 && .3 * r + .59 * g + .11 * b > 65 && .3 * r + .59 * g + .11 * b < 205;
module.exports = kleid => {
  const RUECKEN = [164, 143, 118], TON = "#a48f76", HELL = "#c4b49e";
  const m = { name: "Seeregenpfeifer", laenge_cm: 16, spannweite_cm: 34, ...ufer({ id: "seeregenpfeifer", kleid, typ: "wat", vh: { flink: 1.7, pick: { n: 1 }, gang: { schritt: 5.5, dauer: .11, max: 16 } },
    alt: A => { const k = A.kette.length - 1; A.kette[k][2] *= 1.1; A.kette[k - 1][2] *= 1.070; for (const i of [2, 3, 4]) A.kette[i][2] *= 1.07; A.schnabel.laenge *= 0.9; for (const z of A.schnabel.form) if (z[0] < .5) { z[1] *= 1.3; z[2] *= 1.45; z[3] *= 1.25; } },
    federgross: .62, auge: .92, tiefe: 1.2, armruhe: TON, mundwinkel: .1, lippe: [48, 38, 34], rachen: [70, 45, 42], zunge: [80, 52, 50], ringbreit: .45,
    farbe: (w, f) => { if (f.c[0] > 120 && f.c[1] < f.c[0] * .72) return { c: [f.c[0] * .8, f.c[1] * .9, f.c[2] * 1.05], typ: 0, randb: 0, franse: .4 }; return braun(f.c) ? { c: RUECKEN, typ: 0, randb: 0, franse: .5 } : { franse: .1, breit: .26 }; },
    feder: (g, i, n, seite) => { if (seite === "o" && g === "AS") return { c: t => t < (.55) ? "#d4d1c9" : "#2d2a28" }; return seite === "o" && /^(SF|KD|MD|GD|TF)$/.test(g) ? { c: TON, saum: g === "GD" ? ["#eeebe2", .1] : g === "TF" ? [HELL, .05] : null } : null; } }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
