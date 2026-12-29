const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { typ: "saeger", m: .88, kopf: [15.4, 15.2, 3.1], hals: [2.3, 2.1], schnabel: .95, d3: { wesen: E.WESEN.saeger } }));
