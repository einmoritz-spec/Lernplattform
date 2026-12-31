/* Knutt */
"use strict";
const ufer = require("./_ufer.js");
/* Decken im Ton des Rückens, Säume nur schmal; im Prachtkleid Schultern dunkel mit Rost */
module.exports = kleid => {
  const p = kleid === "pracht", DECK = p ? "#7b7066" : "#8f8d86", SAUM = p ? "#a99a86" : "#b2b0a8";
  return { name: "Knutt", laenge_cm: 24, spannweite_cm: 50, ...ufer({ id: "knutt", kleid, typ: "wat", vh: { pick: { takt: .36, n: 8, tief: .6, stiche: 2 }, gang: { schritt: 4.5, dauer: .22 } },
    tiefe: 1.2,
    alt: A => { A.fluegel.schulterfedern = .8; A.fluegel.schirm = .7; },
    farbe: (w, f) => { const d = ([r, g, b]) => p && r > 110 && g < r * .72 && b < g ? [r * .84, g * .95, b * 1.1] : [r, g, b]; return { c: d(f.c), randb: w.x < -3.5 && w.v > 0 ? 0 : Math.min(f.randb || 0, .12) }; },
    feder: (g, i, n, seite) => { if (seite === "o" && (g === "AS" || g === "HS" && i > 5)) return { c: t => t < (g === "AS" ? .35 : .3) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; if (p && (g === "SF" || g === "TF")) return { c: "#4c3d32", muster: ["#a9744e", 3, 1], saum: ["#b39a80", .05] }; return { c: DECK, saum: [SAUM, .05] }; } }) };
};
