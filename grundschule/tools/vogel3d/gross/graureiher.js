/* Angelegter Flügel ruhig blaugrau: dunkel nur Schwingen unten und hinten, vorn der schwarze Schulterfleck (kommt vom Körper) */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => {
  const f = G.unterlegt(alt, alt.fluegel, "#7f8a93", .12);
  return { ...G.reiher(), fluegel: { schulterfedern: .75 },
    farbe(p) { const r = f.call(this, p); return r.c && typeof r.c === "string" && /#3a4048|#59616a/i.test(r.c) || p.s < .54 && p.v < -.2 && p.z > 3 ? { c: "#cfd0cd", b: .3, l: 1.2 } : r; },
    schwinge(g, i, n, seite) { if (seite !== "u") { if (g === "AS") return { c: "#737d85", saum: ["#7f8990", .05] }; if (g === "KD" && n === 32) return { c: i % 3 ? "#949da4" : "#9ca5ab" }; if (g === "HD") return { c: "#6a737b" }; } return alt.schwinge(g, i, n, seite); } };
};
