const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  return E.form(alt, X, { typ: "tauch", m: .72, hoch: 1.02, lang: .92, spatel: 1.1, kopf: [10.4, 13.2, 3.55], schnabel: .92, d3: { schlag: 7, wesen: E.WESEN.tauchente },
    /* Kopf fast schwarz, nur ein Hauch Violett */ feder: (c, p, w) => { if (erpel && p.s > .66) c.c = V.mix(w(c), F("#121118"), .62); return c; } });
};
