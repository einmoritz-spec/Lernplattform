const G = require("./_gaense-taucher.js");
/* gedrungene Halbgans: schwarzgrüner Kopf, roter Schnabel (Prachtkleid mit Höcker), rostroter Gürtel, schwarzer Schulterstreif */
module.exports = (alt, kleid, X) => { const { M } = X; return G.gans(alt, X, { m: .80, hals: .78, kopf: 1.22, dick: 1.08, auge: 1.35, mehr: kleid === "schlicht" ? [] : [[5.0, 1.5, 0, 1.7, 1.9, 1.2, 1.2]],
  farbe(p) { const { X: x, Y: y, s, v, ky, kx, w } = p;
    if (kleid !== "schlicht" && Math.hypot((kx - 1.45) / .52, (ky - .40) / .62) < 1) return { c: "#c0343e", kahl: true, glanz: .4 };
    if (s > .8 && kx > .8 && ky > .45) return { c: "#122420", kahl: true, glanz: .3 };
    if (s > .66 + w * .01) return { ...(kx > .5 ? { heb: 0 } : {}), c: M(M("#0f1f1b", "#17382f", w), "#0c1114", G.auf(-.6, -1.6, ky)), glanz: .62, b: v < .45 ? .6 : .38, l: kx > .45 || v < .45 ? .5 : 1.1, ...(v < .45 ? { heb: 0 } : {}) };
    /* schwarzer Streif längs über den Bauch, im Flug von unten das Kennzeichen */ if (s < .62 && v < .4 && Math.abs(p.Z) < 2.3 + w * .5 && x > -14 && x < 13) return { c: M("#16191a", "#212524", w), l: .8 };
    const g = x - (y - 22) * .12; if (s < .62 && g > 5.5 - w * .6 && g < 14 + w * .5) return { c: M("#8a4d27", "#76401f", w), saum: ["#9b5e35", .07] };
    if (x < -15 - (y - 18) * .5 && v < .3) return { c: M("#c39a68", "#d3b489", w), l: .9 };
    return { c: M("#efede7", "#e4e1da", w), b: .55 }; },
  schwinge(g, i, n, seite) { const a = alt.schwinge(g, i, n, seite); if (seite === "u") return a; return g === "SF" ? i > 5 ? { c: "#17191a", glanz: .4 } : { c: "#f3eedf" } : g === "TF" ? { c: (t, q) => q > -.1 ? "#7a4022" : "#efeadb" } : g === "GD" || g === "MD" || g === "KD" ? { c: "#f6f1e2", saum: ["#ddd6c4", .12] } : g === "HD" ? { c: t => t > .88 ? "#1a1b1d" : "#f0ebdc" } : a; },
  d3: { schlag: 5.5, wesen: { gewichte: { gruendeln: 2, picken: 2.4 } } },
}); };
