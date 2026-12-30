const G = require("./_gaense-taucher.js");
/* langer schwarzer Hals, weißes Kinnband von der Kehle bis hinters Auge, helle Brust */
module.exports = (alt, kleid, X) => { const { M } = X; return G.gans(alt, X, { m: 1.08, hals: 1.28, dick: .95, kopf: 1.02, auge: 1.5, d3: { schlag: 3.6, auge: { vor: .2 } },
  farbe(p) { const { X: x, Y: y, s, v, ky, kx, w, r } = p;
    if (s > .84) { const a = (kx + .02 - ky * .22) / .72, b = (ky + .55) / 1.12; if (a * a + b * b < 1 + (r - .5) * .1 && !(kx > -.2 && ky > .08)) return { c: "#eceae3", b: .4, l: .9 }; }
    if (y > 31.5 + (x - 16) * .25 + w * .6 && s > .5) return { c: M("#1b1a1c", "#272628", w), glanz: .3, b: .3, heb: 0, l: s > .84 ? .6 : 1.4 };
    if (G.heck(p)) return { c: M("#ece9e2", "#dedad1", w), l: .9 };
    if (v > .45 && x < 10) return { c: M("#66574a", "#75665a", w), saum: ["#a39281", .16] };
    if (x > 9 || s > .5) return { c: M("#cfc4b4", "#bcb0a0", w * .5 + G.auf(15, 7, x) * .5), b: .5 };
    const b = G.auf(-.1, .7, Math.sin(x * 1.25 + (y - 17) * .35)); return { c: M("#8a7a69", "#c2b5a4", b * .6), saum: ["#c4b9aa", .12], b: .6 }; },
  schwinge: G.schuppen(X, { c: "#665546", c2: "#746253", saum: "#b7a591", vorn: "#6b5e52", schwanz: { c: "#232120" } }),
}); };
