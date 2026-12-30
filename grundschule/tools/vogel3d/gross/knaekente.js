const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#5d5046", E.streif("#2b2a2c", "#d9d9d6", .5), E.streif("#3a4048", "#eceae4", .42));
  return E.form(alt, X, { schlag: 9, weib: !!kleid, m: .67, hoch: .94, lang: 1.02, heck: .8, zart: .25, kopf: [11.5, 13.7, 2.95], schnabel: .95, hals: [2.4, 2.35], ...(erpel ? { schwinge } : {}), fluegel: { flanke: .5, schulterfedern: 1.15 } });
};
