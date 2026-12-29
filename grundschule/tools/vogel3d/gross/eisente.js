/* Eisente: taucht tief; die langen Spieße des Erpels bleiben */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.d3(alt, { schlag: 8, wesen: T.WESEN.meerente }) });
