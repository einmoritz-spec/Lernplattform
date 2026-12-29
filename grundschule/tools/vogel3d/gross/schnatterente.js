const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .89, kopf: [14.8, 17.5, 3.65], schnabel: .9, fluegel: { flanke: kleid ? .35 : 0.42, schulterfedern: 1.6 } }));
