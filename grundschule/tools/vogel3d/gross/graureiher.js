/* Angelegter Flügel ruhig blaugrau in einem Ton, dunkel nur die Schwingen hinten, vorn der schwarze Schulterfleck (kommt vom Körper) */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => {
  const f = G.unterlegt(alt, alt.fluegel, "#8b959c", .12);
  return { ...G.reiher(), fluegel: { schulterfedern: 1.1 }, auge: { r: .25 }, schwanz: G.kurzschwanz(alt),
    farbe: G.weiss(function (p) { const r = f.call(this, p); return r.c && typeof r.c === "string" && /#3a4048|#59616a/i.test(r.c) || p.s < .54 && p.v < -.2 && p.z > 3 ? { c: "#cfd0cd", b: .3, l: 1.2 } : r; }, true),
    schwinge(g, i, n, seite) { if (seite !== "u") { if (g === "HS") return { c: t => t < .5 ? "#87919a" : "#333a43", glanz: .3 }; if (g === "AS") return { c: "#8f99a0", saum: ["#98a2a9", .05] }; if (g === "TF" || g === "GD" || g === "MD" || g === "SF") return { c: i % 3 ? "#8f99a0" : "#98a1a8", saum: ["#a9b2b8", .06] }; if (g === "KD") return n === 32 ? { c: i % 3 ? "#949da4" : "#9ca5ab" } : alt.schwinge(g, i, n, seite); if (g === "HD") return { c: "#7f8992" }; } return alt.schwinge(g, i, n, seite); } };
};
