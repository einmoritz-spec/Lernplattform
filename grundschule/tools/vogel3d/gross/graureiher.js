/* Flügel in einem ruhigen Blaugrau ohne Felder, dunkel nur die Schwingenspitzen hinten; am Bug der schwarze Schulterfleck als schmaler Tropfen, der weich in die helle Brust läuft */
const G = require("./_moewen-schreitvoegel.js");
module.exports = alt => {
  const W = alt.fluegel, grau = i => ({ c: i % 2 ? "#8f999f" : "#929ca2", saum: ["#9da7ad", .05] });
  return G.flacher(alt, 13, { ...G.reiher(alt), fluegel: { schulterfedern: 1.1 }, auge: { r: .22 }, schwanz: G.kurzschwanz(alt),
    farbe: G.weiss(function (p) {
      const [u, v] = G.imFluegel(W, p.x, p.y), r = (p.w - .5) * .04;
      if (p.s < .56 && p.z > 1.6) { const a = p.x - 8.1 - (p.y - 54) * .28, b = p.y - 53.6; if (a * a / 2.2 + b * b / 24 < 1 + (p.w - .5) * .5) return { c: p.w > .5 ? "#262c34" : "#2d343c", b: .3, l: 1 }; }
      if (p.s < .6 && u > .02 + r && u < 1.05 && v > -.10 + r && Math.abs(p.z) > W.hoehe * .1) return { c: p.w > .5 ? "#8f999f" : "#929ca2", b: .34, l: .9, heb: 0 };
      if (p.s < .54 && p.v < -.2 && p.z > 3) return { c: "#cfd0cd", b: .3, l: 1.2 };
      return alt.farbe.call(this, p); }, true),
    schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); if (g === "HS") return { c: t => t < .62 ? "#8a949b" : "#3b424b", glanz: .3 }; if (g === "ST") return alt.schwinge(g, i, n, seite); return grau(i); } });
};
