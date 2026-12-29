const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .95, hoch: .92, kopf: [16.2, 21.4, 3.5], hals: [2.9, 2.5], schnabel: .92, fluegel: { flanke: kleid ? .35 : 0.5, schulterfedern: 1.6 } }));
