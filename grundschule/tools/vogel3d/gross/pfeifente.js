const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .83, kopf: [13.6, 17, 3.8], schnabel: .85, fluegel: { flanke: kleid ? .35 : 0.4, schulterfedern: 1.6 }, feder: (c, p, w) => { if (p.s > .7 && !kleid) { delete c.muster; const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = X.V.mul(q, 1.6); } return c; } }));
