const G = require("./_gaense-taucher.js");
/* weißes Gesicht, schwarz bis zur Brust, silbergrauer Rücken mit schwarz-weißen Bändern */
module.exports = (alt, kleid, X) => { const { M } = X, band = { c: t => t > .84 ? "#e6e6e2" : t > .60 ? "#222326" : "#8f979d" }; return G.gans(alt, X, { m: .80, hals: .88, kopf: 1.08, dick: 1.04, d3: { schlag: 4.3 },
  farbe(p) { const { X: x, Y: y, s, v, ky, kx, w } = p;
    if (s > .82 && kx > .45 && Math.abs(ky - .18) < .16) return { c: "#1c1b1d", b: .4, l: .8 };
    if (s > .82 && kx > -.45 - Math.max(0, .1 - ky) * .1 && ky < .82 - Math.max(0, -kx) * .8 && ky > -1.05) return { c: M("#efece0", "#e6e2d2", w), b: .4, l: .9 };
    if (s > .5 || x > 9.5 + w * .5 - (y - 17) * .10) return { c: M("#1b1a1d", "#272629", w), glanz: .35, b: .36, l: 1.2 };
    if (G.heck(p)) return { c: M("#efede8", "#e2e0da", w), l: .9 };
    if (v > .45) return { c: t => t > .8 ? "#d8d9d8" : t > .5 ? "#2a2b2e" : "#6b7177" };
    const b = G.auf(-.1, .7, Math.sin(x * 1.25 + (y - 17) * .35)); return { c: M("#e2e1dd", "#aeb0b0", b * .55), b: .6 }; },
  schwinge(g, i, n, seite) { if (seite === "u") return { c: g === "HS" || g === "AS" ? "#77797b" : g === "ST" ? "#1d1c1e" : "#b9bcbd" };
    return g === "HS" ? { c: "#26262a", saum: ["#55575b", .1] } : g === "AS" ? { c: "#2b2c30", saum: ["#8d9196", .14] } : g === "ST" ? { c: "#1d1c1e" } : g === "HD" ? { c: "#7d8489" } : { ...band, saum: g === "TF" ? ["#c9cccc", .14] : ["#d9dad8", .1] }; },
}); };
