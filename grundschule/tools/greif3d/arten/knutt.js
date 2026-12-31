/* Knutt */
"use strict";
const ufer = require("./_ufer.js");
/* Decken im Ton des Rückens, Säume nur schmal; im Prachtkleid Schultern dunkel mit Rost */
module.exports = kleid => {
  const p = kleid === "pracht", DECK = p ? "#7b7066" : "#8f8d86", SAUM = p ? "#a99a86" : "#b2b0a8";
  const m = { name: "Knutt", laenge_cm: 24, spannweite_cm: 50, ...ufer({ id: "knutt", kleid, typ: "wat", vh: { pick: { takt: .36, n: 8, tief: .6, stiche: 2 }, gang: { schritt: 4.5, dauer: .22 } },
    tiefe: 1.2, armruhe: p ? "#4e3f34" : DECK, oberschwanz: p ? "#4e3f34" : undefined,
    alt: A => { A.fluegel.schulterfedern = .8; A.fluegel.schirm = .7; },
    farbe: (w, f) => { const d = ([r, g, b]) => p && r > 110 && g < r * .72 && b < g ? [r * .84, g * .95, b * 1.1] : [r, g, b]; if (p && w.kopf < .3 && w.u > 1 && w.v > .4) return { c: [80, 64, 53], rand: [154, 106, 70], randb: .14, typ: 0 }; return { c: d(f.c), randb: w.x < -3.5 && w.v > 0 ? 0 : Math.min(f.randb || 0, .12) }; },
    feder: (g, i, n, seite) => { if (seite === "o" && g === "AS") return { c: t => t < (.35) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; if (p) return { c: "#4e3f34", muster: ["#2a1e17", 1, .2], saum: ["#9a6a46", .07] }; return { c: DECK, saum: [SAUM, .05] }; } }) };
  /* Brustputzen: Kopf etwas weiter vorn und weniger steil, sonst steckt er im Gefieder */
  const b = m.vh.putz.brust; b.hv += 2.2; b.hh += .6; b.kn += .45; b.kd = -.2;
  return m;
};
