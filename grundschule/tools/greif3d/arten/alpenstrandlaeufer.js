/* Alpenstrandläufer */
"use strict";
const ufer = require("./_ufer.js");
/* Decken graubraun wie der Rücken mit schmalem Saum; im Prachtkleid Schultern und Schirmfedern rostbraun mit schwarzer Mitte */
module.exports = kleid => {
  const w = kleid === "winter", DECK = w ? "#8e857a" : "#86705a", SAUM = w ? "#aaa296" : "#a9967e";
  const m = { name: "Alpenstrandläufer", laenge_cm: 19, spannweite_cm: 40, ...ufer({ id: "alpenstrandlaeufer", kleid, typ: "wat", vh: { flink: 1.6, pick: { takt: .32, n: 9, tief: .6, stiche: 2 }, gang: { schritt: 4.2, dauer: .19 } },
    tiefe: 1.2, armruhe: DECK, alt: A => { A.fluegel.schulterfedern = .85; },
    feder: (g, i, n, seite) => { if (seite === "o" && g === "AS") return { c: t => t < (.45) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; if (!w && (g === "SF" || g === "TF")) return { c: "#8c5836", muster: ["#221810", 4, .32], saum: ["#b39270", .05] }; return { c: DECK, saum: [SAUM, .05] }; } }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
