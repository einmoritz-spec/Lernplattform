const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .83, lang: 1.02, heck: .5, brust: .3, kopf: [13.8, 17, 3.8], schnabel: .85, fluegel: { flanke: .5, schulterfedern: 1.6 }, feder: (c, p, w) => { if (p.s > .7 && !kleid) { delete c.muster; const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = X.V.mul(q, 1.6); } return c; } }));
