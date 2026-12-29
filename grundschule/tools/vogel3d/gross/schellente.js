/* Schellente: Tauchente, wirft beim Balzen den Kopf, flink */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.heck(alt), ...T.d3(alt, { schlag: 8, wesen: T.WESEN.tauchente }) });
