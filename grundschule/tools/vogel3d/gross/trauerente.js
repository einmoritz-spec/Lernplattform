const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  return E.form(alt, X, { schlag: 8.5, typ: "tauch", m: .82, hoch: 1.04, lang: .95, tief: .5, heck: 2.5, kopf: [12.7, 14.8, 3.75], schnabel: .92, d3: { wesen: E.WESEN.meerente } });
};
