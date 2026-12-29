const G = require("./_gaense-taucher.js");
/* Seetaucher: lang und flach, Kopf und Schnabel leicht angehoben, dunkelgrauer Rücken mit feinen weißen Punkten */
module.exports = (alt, kleid, X) => ({
  kette: G.duenn(alt.kette, .86, 5, 8).map((p, i) => i === 0 ? [p[0] - 1, p[1] + .8, p[2], p[3]] : i < 3 ? [p[0], p[1] + .6, p[2], p[3]] : p),
  plus: [...alt.plus, ...G.mulde(6.1, -5, 5.6)],
  fluegel: { schulter: [8.4, 5.4], spitze: [-23, 7.4], hoehe: 7, flanke: .2, schulterfedern: 1.3, schirm: .82, ende: .15, bogen: .035 },
  farbe(p) { p = G.gerade(p, this.kette); const o = alt.farbe.call(this, p), { w, s, v, x, y } = p; if (s > .52) return o;
    if (v > .15 && y > 2.6) return { c: X.M("#4a4a4d", "#58585b", w), muster: ["#c4c3bf", 4, .045], b: .5 };
    return y > 1.4 && x < 5 ? { c: X.M("#a5a4a2", "#c4c2be", w) } : { c: X.M("#e6e4df", "#d9d7d2", w) }; },
  schwinge(g, i, n, seite) { return seite === "u" ? alt.schwinge(g, i, n, seite) : g === "HS" || g === "AS" ? { c: "#2c2b2d", saum: ["#4b4a4c", .1] } : g === "ST" ? { c: "#2c2b2d" } : { c: X.M("#454548", "#525255", i % 3 / 2), muster: ["#c4c3bf", 4, .05] }; },
  d3: { schlag: 4.5, wesen: { gewichte: G.TAUCHER } } });
