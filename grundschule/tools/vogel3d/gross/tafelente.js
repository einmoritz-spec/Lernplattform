/* Tauchente: Schwanz flach, gründelt nicht */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.heck(alt), ...T.d3(alt, { schlag: 7, wesen: T.WESEN.tauchente }) });
