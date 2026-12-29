const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .64, kopf: [10.5, 12.7, 2.95], schnabel: .95, fluegel: { flanke: kleid ? .35 : 0.5, schulterfedern: 1.6 }, feder: (c, p, w) => { if (p.s > .7 && !kleid) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = X.V.mul(q, 1.45); } return c; } }));
