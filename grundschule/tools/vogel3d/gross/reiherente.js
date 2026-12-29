const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { typ: "tauch", m: .72, kopf: [11.2, 13.2, 3.55], schnabel: .92, d3: { schlag: 7, wesen: E.WESEN.tauchente } }));
