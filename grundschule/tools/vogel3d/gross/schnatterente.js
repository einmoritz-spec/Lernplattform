const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  const schwinge = E.schulter(alt, X, "#6f665d", "#857463", "#8f7a64");
  return E.form(alt, X, { weib: !!kleid, m: .89, hoch: 1.03, heck: 1.2, zart: .5, rumpffeder: kleid ? 1.25 : .7, kopf: [14.8, 17.5, 3.65], schnabel: .9, ...(erpel ? { schwinge } : {}), fluegel: { flanke: .4, schulterfedern: 1.7 } });
};
