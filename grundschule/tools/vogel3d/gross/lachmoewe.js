/* Zierlich; dazu eine Kapuze mit glatter Kante statt herabhängender Fransen und dunkle Flügelspitzen */
const G = require("./_moewen-schreitvoegel.js");
module.exports = (alt, kleid, X) => { const g = G.moewe(alt, kleid, X, { hals: .93 });
  return { ...g, schwinge: G.unten((gr, i, n, seite) => { if (seite === "u" && gr === "HS" && i > 2) return { c: t => t > .9 ? "#2b2c2f" : "#a4a9ad" }; if (seite !== "u" && gr === "HS" && n !== 7) return { c: t => t > (i < 8 ? .80 : 2) ? "#1f2023" : i < 4 ? "#e4e5e5" : "#b4bbc0" }; if (seite !== "u" && gr === "HD") return { c: i < 3 ? "#cdd1d4" : "#aab2b7" }; return alt.schwinge(gr, i, n, seite); }),
    ...(kleid ? {} : { farbe(p) { const k = p.s > .74 && alt.kapuze(p.kx, p.ky, p.w); if (k && k !== "#d9d5cd" && p.ky < -.82 - p.kx * .1) return { c: "#e6e8ea", b: .36, l: 1 }; const r = g.farbe.call(this, p); return k && k !== "#d9d5cd" ? { ...r, l: .6, b: .3, heb: 0 } : r; } }) }; };
