/* Meerente: taucht nach Muscheln */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.heck(alt, 9, 1.3), ...T.d3(alt, { wesen: T.WESEN.meerente }) });
