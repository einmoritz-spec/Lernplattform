const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#141517", (t, q) => q > .3 ? "#121316" : "#f0efeb", "#f3f2ee");
  /* zwei feine schwarze Linien an der Brustseite: schmale Bänder, die der Haut folgen, denn einzelne Federn zerfallen dort in Kleckse */
  const zusatz = v => { for (const [x0, y0, y1, br] of [[7.3, 7.7, 1.2, .42], [4.7, 7.7, 3.0, .34]]) for (const s of [1, -1]) v.feder(y0 - y1, br * 2, 26, 2, (t, q) => { const y = y0 + (y1 - y0) * t, x = x0 - (y - 5) * .16 + .5 * Math.sin(t * 3) + q * br * .5 * (1 + .25 * Math.sin(t * 37)), h = E.haut(v, x, y, s, .42); return { p: h.p, n: h.n }; }, () => F("#17181b"), { glanz: .2 }, 2.6, 2); };
  return E.form(alt, X, { schlag: 9, ...(erpel ? { zusatz } : {}), typ: "saeger", m: .68, hoch: 1.16, lang: .95, tief: .7, weich: .3, zart: .5, kopf: [10.9, 12, 3.3], schnabel: .92, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.15 } } : {}), d3: { wesen: E.WESEN.saeger },
    /* Körper weiß, Schwarz nur schmal auf dem Rücken, zwei feine schwarze Linien an der Brustseite, runde Augenmaske */ feder: (c, p, w) => { if (!erpel) return c; const x = p.x / .68, y = p.y; if (p.s > .72 && p.kx > .05) { const d = Math.hypot((p.kx - .68) / .46, (p.ky - .06) / .37), q = w(c); if (d < 1) return { c: "#121317", glanz: .4, l: .6, b: .6 }; return Math.max(...q) < .4 ? { c: "#f2f1ed", l: .9 } : c; } if (p.s > .62) return c;
      if (x < -13) return c; if (p.v < .84) { const g = x < 2 && p.v < .35; return { c: g ? "#dcdcda" : "#f2f1ed", l: 1.1, b: .5, ...(g ? { muster: ["#c9cacb", 7, 9] } : {}) }; } return c; } });
};
