/* Weiß oben und vorn, schwarz als schräges Band am Unterrand bis zur Spitze: Schwingen und Schirmfedern schwarz, Decken und lange Schulterfedern weiß */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => { alt = G.roh(alt); const w = i => ({ c: i % 3 ? "#ebeae6" : "#e6e5e1", saum: ["#d6d6d4", .06] });
  return G.flacher(alt, 14, { ...G.storch(), d3: { ...G.storch().d3, huelle: .09 }, fluegel: { schulterfedern: 1.15 }, schwanz: G.kurzschwanz(alt, .72),
    /* Rumpf auch unter dem Flügel weiß: ein schwarzer Fleck dort stand im Flug auf dem Rücken */ farbe: G.weiss(alt.farbe, true),
    schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); if (g === "AS" || g === "TF") return { c: "#222328", glanz: .4 }; if (g === "GD" || g === "MD" || g === "KD" || g === "SF") return w(i); return alt.schwinge(g, i, n, seite); } }); };
