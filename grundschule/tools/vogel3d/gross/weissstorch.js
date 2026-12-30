/* Weiß oben und vorn, schwarz als schräges Band am Unterrand bis zur Spitze: Schwingen und Schirmfedern schwarz, Decken und lange Schulterfedern weiß */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => { const W = alt.fluegel, w = i => ({ c: i % 3 ? "#ebeae6" : "#e6e5e1", saum: ["#d6d6d4", .06] });
  return G.flacher(alt, 14, { ...G.storch(), fluegel: { schulterfedern: 1.15 }, schwanz: G.kurzschwanz(alt, .72),
    farbe: G.weiss(function (p) { const [u, v] = G.imFluegel(W, p.x, p.y); if (p.s < .6 && u > .34 && u < 1.05 && v > -.02 && v < .62 - .2 * (u < .5) && Math.abs(p.z) > W.hoehe * .1) return { c: "#1d1e22", b: .3, l: .8, heb: 0 }; return alt.farbe.call(this, p); }, true),
    schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); if (g === "AS" || g === "TF") return { c: "#222328", glanz: .4 }; if (g === "GD" || g === "MD" || g === "KD" || g === "SF") return w(i); return alt.schwinge(g, i, n, seite); } }); };
