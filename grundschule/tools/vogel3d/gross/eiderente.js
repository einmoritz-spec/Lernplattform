const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  return E.form(alt, X, { schlag: 7, typ: "tauch", m: 1.1, hoch: .96, lang: 1.08, tief: .8, brust: .6, spatel: .85, kopf: [18.2, 18.1, 4.9], schnabel: 1, schnabelhoch: 1.4, schnabelort: [1.10, -.10], schulterfedern: 1.6, plus: [[21.2, 18.4, 0, 3.7, 2.4, 2.3, 2]], d3: { wesen: E.WESEN.meerente },
    /* weißer Fleck am Heck */ feder: (c, p) => { if (erpel && p.s < .3) { const d = Math.hypot((p.x + 17.6) / 2.6, (p.y - 3.4) / 2.6); if (d < 1) return { c: "#f1efea", l: .8, b: .7 }; } return c; } });
};
