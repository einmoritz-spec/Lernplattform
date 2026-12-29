/* Seetaucher: liegt tief, taucht lange, kein Gründeln */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.d3(alt, { schlag: 4.5, wesen: T.WESEN.taucher }) });
