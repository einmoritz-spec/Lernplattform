const G = require("./_gaense-taucher.js");
/* rostorange Halbgans mit hellem Kopf, Männchen mit schmalem schwarzem Halsring */
module.exports = (alt, kleid, X) => { const { M } = X, ro = i => ({ c: M("#ad6630", "#bd7a43", i % 3 / 2), saum: ["#d09a66", .16] }); return G.gans(alt, X, { m: .82, hals: .95, kopf: 1.16, dick: 1.02, auge: 1.15,
  farbe(p) { const { X: x, Y: y, s, v, ky, kx, w } = p;
    if (s > .80) return { c: M(M("#dcc09a", "#cfa87c", w * .4 + G.auf(.2, -1.2, kx) * .6), "#e9d9c2", G.auf(.0, .7, kx) * G.auf(-.8, .1, ky)), b: .38, l: 1.2 };
    if (kleid !== "w" && s > .672 && s < .690) return { c: "#1c1b1c", l: .8 };
    if (s > .55) return { c: M("#b96f35", "#cfa071", G.auf(.60, .82, s) * .9 + w * .1), b: .36, l: 1.2 };
    if (x < -19) return { c: M("#1b1b1c", "#262626", w) };
    return { c: M("#a9632f", "#b9733c", w), saum: ["#c8894f", .10], b: .55 }; },
  schwinge(g, i, n, seite) { if (seite === "u") return alt.schwinge(g, i, n, seite); const hell = "#f5f0e1"; return g === "HS" || g === "ST" ? { c: "#19191b" } : g === "AS" ? { c: t => t < .3 ? "#dcd9d2" : "#1f5a44", glanz: .9 } : g === "HD" || g === "MD" && i < 4 || g === "KD" && i % 8 < 3 ? { c: hell } : ro(i); },
  d3: { schlag: 5, auge: { vor: .2 }, wesen: { gewichte: { picken: 2.4 } } },
}); };
