const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#dedcd8", "#e6e4e0", "#ecebe7");
  return E.form(alt, X, { typ: "tauch", m: .72, hoch: 1.02, lang: .95, tief: 1.3, heck: 1.8, spatel: .85, kopf: [10.9, 12, 3.4], schnabel: .9, schnabelort: [.84, -.30], schwanz: { winkel: -12, bogen: .5 }, ...(erpel ? { schwinge, fluegel: { schulterfedern: 1.3 } } : {}), d3: { schlag: 8, wesen: E.WESEN.meerente },
    /* großer runder Fleck an der Halsseite */ feder: (c, p) => { if (erpel && p.s > .62) { const d = Math.hypot((p.kx + .42) / .50, (p.ky + .72) / .62); if (d < 1) return { c: d < .8 ? "#33261f" : "#4d3b31", l: .8, b: .6 }; } return c; } });
};
