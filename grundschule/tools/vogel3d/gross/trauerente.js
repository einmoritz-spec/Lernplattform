const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  return E.form(alt, X, { schlag: 8.5, typ: "tauch", m: .82, hoch: 1.04, lang: .95, tief: .5, heck: 2.5, kopf: [12.7, 14.8, 3.75], schnabel: .92,
    /* runder Kopf: der spitze Scheitel der Schellenten-Vorlage sitzt tiefer und breiter */ plus0: alt.plus.map((p, i) => i ? p : [p[0] + .3, p[1] - 1.1, p[2], p[3] * 1.2, p[4] * .95, p[5] * 1.2, p[6]]),
    d3: { wesen: E.WESEN.meerente } });
};
