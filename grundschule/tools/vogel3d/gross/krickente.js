const E = require("./_enten.js");
module.exports = (alt, kleid, X) => {
  const { V, F, M } = X, erpel = !kleid;
  return E.form(alt, X, { schlag: 9, weib: !!kleid, m: .64, hoch: 1.05, lang: .93, heck: 1, zart: .25, kopf: [9.9, 12.7, 2.95], schnabel: .95, fluegel: { flanke: .5, schulterfedern: 1.15 }, feder: (c, p, w) => { if (erpel && p.s > .7) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = V.mul(q, 1.45); } return c; } });
};
