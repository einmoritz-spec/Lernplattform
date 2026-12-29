const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { typ: "tauch", m: .69, lang: 0.93, heck: 2, kopf: [10.4, 13, 3.35], schnabel: .92, d3: { schlag: 7, wesen: E.WESEN.tauchente }, feder: (c, p, w) => { if (p.s > .7 && !kleid) { const q = w(c); if (q[0] > q[1] * 1.25 && q[0] > q[2] * 1.25) c.c = X.V.mul(q, 1.25); } return c; } }));
