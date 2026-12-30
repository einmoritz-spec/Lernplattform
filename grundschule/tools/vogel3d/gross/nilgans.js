const G = require("./_gaense-taucher.js");
/* sandbraun, Augenmaske, dunkler Brustfleck, weißes Flügelfeld (angelegt nur als Streif zu sehen) */
module.exports = (alt, kleid, X) => { const { M } = X, br = (i, a = "#7b5a42", b = "#8b6a52") => G.schuppe(M(a, b, i % 3 / 2), "#a3846b", .14, .88); return G.gans(alt, X, { m: .86, hals: 1.02, dick: .92, kopf: .98, auge: 1.15,
  farbe(p) { const { X: x, Y: y, s, v, ky, kx, w } = p;
    if (s > .84) { const a = Math.hypot((kx - .36) / .56, (ky - .18) / .46); if (a < 1) return { c: M("#5b3020", "#6b3d2a", w), l: .8 }; if (kx > .95) return { c: "#7a5140", l: .7 }; return { c: M("#d3c3ab", "#c2ad92", G.auf(.1, .9, ky) * .8 + w * .2), b: .36, l: 1.2 }; }
    if (s > .58 && s < .65 + w * .012) return { c: M("#7a5238", "#8a6146", w), l: 1.1 };
    if (s > .58) return { c: M("#cbbba3", "#b8a68c", w * .4 + G.auf(0, .7, v) * .6), b: .32, l: 1.3 };
    if (Math.hypot((x - 15.4) / 3.2, (y - 23) / 2.7) < .9 + .25 * p.r) return { c: M("#5d3423", "#6d4230", w) };
    if (x < -14 - (y - 18) * .5) return { c: M("#c89f70", "#b98f5e", w), l: .9 };
    if (v > .45 && x < 11) return { c: M("#75563f", "#866650", w), saum: ["#94765f", .14] };
    return { c: M("#c3b49e", "#b3a38d", w), muster: ["#96856f", 7, 9], b: .55 }; },
  schwinge(g, i, n, seite) { const hell = "#f5f0e1"; if (seite === "u") return { c: g === "HS" || g === "AS" || g === "ST" ? "#2b2a2c" : "#e2e0da" };
    return g === "HS" || g === "ST" ? { c: "#1d1c1e" } : g === "AS" ? { c: t => t > .3 ? "#28543f" : "#d9d6cf", glanz: .9 } : g === "HD" ? { c: hell } : g === "GD" ? br(i, "#7a4e34", "#86583d") : g === "TF" ? br(i, "#7a4a30", "#8a583c") : g === "MD" && i < 6 || g === "KD" && i % 8 < 4 ? { c: hell } : br(i); },
  d3: { schlag: 4.5 },
}); };
