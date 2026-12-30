const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#141517", (t, q) => q > .35 ? "#121316" : "#f0efeb", (t, q) => q > .62 ? "#121316" : "#f3f2ee");
  return E.form(alt, X, { typ: "tauch", m: .78, hoch: .95, lang: 1.04, tief: .8, spatel: .8, kopf: [12.6, 13.2, 4.05], schnabel: .9, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.15 } } : {}), d3: { schlag: 8, wesen: E.WESEN.tauchente },
    /* Wangenfleck: glattes Oval, vom Schnabel gelöst */ feder: (c, p, w) => { if (erpel && p.s > .72 && p.kx > .2 && p.ky < .1) { const d = Math.hypot((p.kx - .60) / .21, (p.ky + .36) / .27); if (d < 1) return { c: "#f4f3ef", l: .45, b: .75, heb: 0 }; const q = w(c); if (Math.min(...q) > .45) return { c: "#12201b", glanz: .6, l: .8, b: .6 }; } return c; } });
};
