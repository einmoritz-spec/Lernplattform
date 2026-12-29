const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .86, kopf: [15, 15.2, 3.5], schnabel: .95, fluegel: { flanke: kleid ? .35 : 0.5, schulterfedern: 1.6 } }));
