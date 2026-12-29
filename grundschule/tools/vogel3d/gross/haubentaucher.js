/* Lappentaucher: Schwimmlappen, taucht, gründelt nie */
const T = require("./_tauchvoegel.js");
module.exports = (alt, kleid, X) => ({ schwinge: T.flaum(alt, X, "#6c5444"), fluegel: T.versteckt(alt), ...T.d3(alt, { lappen: 1, wesen: { gewichte: { ...T.WESEN.taucher.gewichte, balz: 1.2 } } }) });
