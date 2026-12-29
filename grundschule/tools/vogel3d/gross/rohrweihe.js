"use strict";
const { greif } = require("./_greife-eulen.js");
/* Weihe: Gaukelflug mit deutlich angehobenen Flügeln (V) */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .45, gross: 1.15, braue: false, wesen: { vform: .36, gleiten: .6, gewichte: { kopfwippen: 0 } } });
