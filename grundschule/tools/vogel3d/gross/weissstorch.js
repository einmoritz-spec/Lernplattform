/* Saubere Grenze: vorn weiß, hinten schwarz. Kurze Schulterfedern, damit kein Weiß über die Schwingen lappt */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => ({ ...G.storch(), fluegel: { schulterfedern: .3 }, farbe: G.unterlegt(alt, alt.fluegel, "#1d1e22", .36),
  schwinge(g, i, n, seite) { if (seite !== "u" && g === "AS") return { c: "#222328", glanz: .4 }; const f = alt.schwinge(g, i, n, seite); return seite !== "u" && g === "GD" ? { ...f, c: t => t < .5 ? "#e8e6e0" : f.c, saum: undefined } : f; } });
