const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .67, kopf: [11.3, 13.7, 2.95], schnabel: .95, hals: [2.4, 2.35], fluegel: { flanke: kleid ? .35 : 0.5, schulterfedern: 1.6 } }));
