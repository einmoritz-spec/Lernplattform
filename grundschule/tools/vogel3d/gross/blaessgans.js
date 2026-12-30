const G = require("./_gaense-taucher.js");
/* Weiße Blässe, schwarze Querbinden nur am Bauch */
module.exports = (alt, kleid, X) => { const { M } = X; return G.gans(alt, X, { m: .88, hals: .9, kopf: .97, auge: 1.5, d3: { schlag: 3.9, auge: { vor: .2 } },
  farbe(p) { const { X: x, Y: y, s, v, ky, kx, w } = p;
    if (s > .84) return kx > .78 - Math.max(0, ky) * .12 && ky < 1.0 ? { c: "#eceae4", b: .4, l: .8 } : { c: M("#6b5b4d", "#5d4e42", w * .5 + G.auf(0, .9, ky) * .5), b: .36, heb: .02, l: 1.3 };
    if (s > .58) return { c: M("#8d7f71", "#6d5e51", G.auf(.58, .85, s) * .8 + w * .2), b: .32, heb: .02, l: 1.4 };
    if (G.heck(p)) return { c: M("#ece9e2", "#dedad1", w), l: .9 };
    if (v > .45 && x < 11) return { c: M("#5b4e43", "#66584c", w), saum: ["#a1907f", .16] };
    const bi = G.auf(.35, .65, Math.sin(x * 1.15 + Math.sin(y * .7) * 1.2)) * G.auf(23, 20.4, y) * G.auf(-13, -10, x) * G.auf(10, 7, x);
    const f = x < 6 ? M("#7b6d60", "#a89b8c", G.auf(-.1, .7, Math.sin(x * 1.25 + (y - 17) * .35)) * .6) : M("#998b7d", "#8b7d6f", w);
    return { c: M(f, "#29231f", bi), saum: bi > .5 ? undefined : ["#b8ab9c", .10], b: .55 }; },
  schwinge: G.schuppen(X, { c: "#54483e", c2: "#605347", saum: "#b9aa99", vorn: "#85858a", schwanz: { c: (t, q) => t > .84 ? "#ece9e2" : "#4a423c" } }),
}); };
