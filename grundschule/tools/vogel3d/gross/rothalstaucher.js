/* Lappentaucher: Schwimmlappen, taucht, gründelt nie */
const T = require("./_tauchvoegel.js");
module.exports = (alt, kleid, X) => ({ schwinge: T.flaum(alt, X, "#55473c"), fluegel: T.versteckt(alt), ...T.d3(alt, { lappen: 1, wesen: T.WESEN.taucher }) });
