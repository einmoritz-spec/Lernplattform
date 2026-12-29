"use strict";
const { greif } = require("./_greife-eulen.js");
/* Sichelflügel, schnell und wendig, Kopfwippen beim Peilen */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .8, gross: 1.04, vor: .13, oben: .62, braue: false, wesen: { gleiten: .4, vform: .05, gewichte: { kopfwippen: 1.8 } } });
