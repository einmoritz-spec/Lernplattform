const G = require("./_gaense-taucher.js");
/* klein und dunkel, weißer Halsfleck, leuchtend weißes Heck */
module.exports = (alt, kleid, X) => { const { M } = X; return G.gans(alt, X, { m: .72, hals: .82, kopf: 1.10, dick: 1.06, d3: { schlag: 4.6 },
  farbe(p) { const { X: x, Y: y, z, s, v, w } = p;
    const m = 38.2 * .82 + 5.4; /* Halsfleck: schmale Sichel an beiden Seiten */
    if (s > .6 && s < .86 && Math.abs(y - m - (Math.abs(p.Z) - 2) * .5) < .75 + w * .35 && v < .35 && Math.sin(y * 3.5 + p.Z * 4) > -.75) return { c: "#e9e7e2", b: .4, l: .7 };
    if (s > .5 || x > 10 + w * .6 - (y - 17) * .08) return { c: M("#1c1b1d", "#282729", w), b: .36, l: 1.2, glanz: .2 };
    if (G.heck(p, -11.5)) return { c: M("#f0eee9", "#e4e2dc", w), l: .9 };
    if (v > .45) return { c: M("#403c3a", "#4d4946", w), saum: ["#6b6561", .16] };
    const b = G.auf(-.1, .7, Math.sin(x * 1.25 + (y - 17) * .35)); return { c: M("#4b4643", "#a19b94", b * .65 * G.auf(9, 3, x)), b: .6 }; },
  schwinge: G.schuppen(X, { c: "#433f3c", c2: "#4e4a47", saum: "#7d7771", vorn: "#454140", hand: "#1f1d1d", schwanz: { c: "#1c1b1d" }, unten: "#55514e" }),
}); };
