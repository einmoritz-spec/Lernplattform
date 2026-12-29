const E = require("./_enten.js");
module.exports = (alt, kleid, X) => (E.form(alt, X, { weib: !!kleid, m: .86, hoch: 0.94, lang: 0.97, tief: .5, brust: .8, heck: .8, spatel: 1.75, kopf: [14.7, 15.2, 3.5], schnabel: .95, fluegel: { flanke: .5, schulterfedern: 1.6 } }));
