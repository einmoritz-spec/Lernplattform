/* Säger: jagt tauchend, zügig schwimmend */
const T = require("./_tauchvoegel.js");
module.exports = alt => ({ ...T.heck(alt, 6, 1.2), ...T.d3(alt, { wesen: T.WESEN.saeger }) });
