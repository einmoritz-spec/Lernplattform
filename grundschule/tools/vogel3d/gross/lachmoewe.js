/* Zierlich; Kapuze mit glatter Kante, darin ein sauberer weißer Lidring, dunkle Flügelspitzen */
const G = require("./_moewen-schreitvoegel.js");
module.exports = (alt, kleid, X) => { alt = G.roh(alt); const g = G.moewe(alt, kleid, X, { hals: .93 }), nahAuge = p => Math.hypot(p.kx - alt.auge.ort[0], p.ky - alt.auge.ort[1]) < alt.auge.r * 2.6;
  return { ...g, auge: { ...g.auge, ...(kleid ? {} : { ring: "#eceae6" }) },
    schwinge: G.unten((gr, i, n, seite) => {
      if (gr === "HS" && seite === "u" && i > 2) return { c: t => t > .9 ? "#2b2c2f" : "#a4a9ad" };
      if (gr === "HS" && seite !== "u" && n !== 7) return { c: t => t > (i < 8 ? .80 : 2) ? "#1f2023" : i < 4 ? "#e4e5e5" : "#b4bbc0" };
      if (gr === "HD" && seite !== "u") return { c: i < 3 ? "#cdd1d4" : "#aab2b7" };
      return alt.schwinge(gr, i, n, seite); }),
    ...(kleid ? {} : { farbe(p) {
      const k = p.s > .74 && alt.kapuze(p.kx, p.ky, p.w); if (!k) return g.farbe.call(this, p);
      if (p.ky < -.82 - p.kx * .1) return { c: "#e6e8ea", b: .36, l: 1 };
      return { c: k === "#d9d5cd" ? "#3f2b23" : k, l: nahAuge(p) ? .32 : .6, b: .3, heb: 0 }; } }) }; };
