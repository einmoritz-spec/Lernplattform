"use strict";
const { greif } = require("./_greife-eulen.js");
/* Kräftiger Wulst, weißer Überaugenstreif der Werkstatt bleibt; Flug: Schläge und Gleiten */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .75, gross: 1.12, braue: false, wesen: { gleiten: .45, vform: .08, gewichte: { kopfwippen: .6 } } });
