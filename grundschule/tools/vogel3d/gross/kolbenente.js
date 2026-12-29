/* Kolbenente: taucht und gründelt, anders als die anderen Tauchenten */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ gruendelt: true, ...T.heck(alt), ...T.d3(alt, { schlag: 6.5, wesen: { gewichte: { gruendeln: 2.5, tauchen: 2.5, picken: .6 } } }) });
