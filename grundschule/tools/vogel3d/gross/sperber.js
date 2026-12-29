"use strict";
const { greif } = require("./_greife-eulen.js");
/* Stechender Blick; Flug: ein paar schnelle Schläge, dann gleiten */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .7, gross: 1.08, braue: false, wesen: { gleiten: .45, vform: .08, gewichte: { kopfwippen: 1.2 } } });
