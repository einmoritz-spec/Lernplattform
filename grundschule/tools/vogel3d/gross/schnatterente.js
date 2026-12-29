const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .89, hoch: 1.03, heck: 1.2, kopf: [14.8, 17.5, 3.65], schnabel: .9, fluegel: { flanke: .5, schulterfedern: 1.6 } }));
