/* Sanderling */
"use strict";
const ufer = require("./_ufer.js");
/* Winter: hellgrau mit dunklem Flügelbug; Pracht: rostbraun gedämpft, Flecken nicht hart */
module.exports = kleid => {
  const w = kleid === "winter", DECK = w ? "#b0b2b0" : "#73523c", SAUM = w ? "#cccdca" : "#ae9176";
  return { name: "Sanderling", laenge_cm: 20, spannweite_cm: 41, ...ufer({ id: "sanderling", kleid, typ: "wat", hinterzehe: 0, vh: { flink: 1.7, pick: { takt: .3, n: 6, tief: .5 }, gang: { schritt: 4.6, dauer: .10, max: 18, g: 7 } },
    tiefe: 1.2,
    farbe: (q, f) => { if (w) return {}; const d = ([r, g, b]) => r > 110 && g < r * .75 && b < g ? [r * .84, g * .92, b * 1.08] : [r, g, b], c = d(f.c); return f.mc ? { c, mc: d(f.mc).map((e, i) => e * .55 + c[i] * .45) } : { c }; },
    feder: (g, i, n, seite) => { if (seite === "o" && (g === "AS" || g === "HS" && i > 5)) return { c: t => t < (g === "AS" ? .5 : .3) ? "#d4d1c9" : "#2d2a28" }; if (seite !== "o" || !/^(SF|KD|MD|GD|TF)$/.test(g)) return null; if (w && g === "KD" && i % 8 < 1) return { c: "#5a5b5f" }; if (!w && (g === "SF" || g === "TF")) return { c: "#6a4632", muster: ["#2a1c14", 1, .26], saum: ["#b89474", .05] }; return { c: DECK, saum: [SAUM, .05] }; } }) };
};
