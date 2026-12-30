const G = require("./_gaense-taucher.js");
module.exports = (alt, kleid, X) => { const { M } = X; return G.gans(alt, X, { d3: { schlag: 3.6 },
  farbe(p) { const { X: x, Y: y, z, s, v, ky, kx, w } = p;
    if (s > .84) return kx > 1.25 ? { c: "#c9b8a2", l: .7 } : { c: M("#8d8175", "#7a6e62", w * .5 + G.auf(0, .9, ky) * .5), b: .36, heb: .02, l: 1.4 };
    /* Hals mit den Längsfurchen der Graugans */
    if (s > .58) { const f = Math.sin(Math.atan2(z, p.x - 16) * 11 + (y - 30) * .10), t = G.auf(.62, .72, s) * .65; return { c: M(M("#a2968a", "#83776a", G.auf(.58, .85, s) * .7 + w * .2), "#5f544a", G.auf(.15, .7, f) * t), b: .30, heb: .02, l: 1.5 }; }
    if (G.heck(p)) return { c: M("#ece9e2", "#dedad1", w), l: .9 };
    if (v > .45 && x < 11) return { c: M("#6b5f54", "#766a5e", w), saum: ["#a89c8e", .16] };
    /* Flanke: helle Querwellen auf Braungrau */
    if (x < 6) { const b = G.auf(-.1, .7, Math.sin(x * 1.25 + (y - 17) * .35)); return { c: M("#786b5f", "#c9c0b3", b * .45 * G.auf(8, 0, x)), saum: ["#cfc6b9", .14], b: .6, l: 1 }; }
    return { c: M("#aba195", "#9d9287", w), b: .5 }; },
  schwinge: G.schuppen(X, { c: "#5b4f45", c2: "#675a4f", saum: "#cdc3b5", vorn: "#a3a6a7", unten: "#c2c2bf", schwanz: { c: (t, q) => t > .82 || Math.abs(q) > .75 ? "#f0ede6" : "#5a5048" } }),
}); };
