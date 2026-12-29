const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { typ: "tauch", m: .78, hoch: 1.04, lang: 0.95, ruecken: .8, kopf: [11.9, 14.2, 3.65], schnabel: .92, d3: { schlag: 7, wesen: E.WESEN.tauchente }, feder: (c, p, w) => { if (p.s > .7 && !kleid) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = X.V.mul(q, 1.5); } return c; } }));
