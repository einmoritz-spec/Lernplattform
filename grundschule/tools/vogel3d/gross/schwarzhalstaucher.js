/* Lappentaucher: Schwimmlappen, taucht, gründelt nie */
const T = require("./_tauchvoegel.js");
module.exports = (alt, kleid, X) => ({ kette: alt.kette.map((p, i) => i === 0 ? [p[0] + .5, p[1] - 1.0, p[2] * .62, p[3]] : i === 1 ? [p[0], p[1] - .3, p[2] * .86, p[3]] : p), schwinge: T.flaum(alt, X, "#55504c", .65), fluegel: T.versteckt(alt), ...T.d3(alt, { lappen: 1, wesen: T.WESEN.taucher }) });
