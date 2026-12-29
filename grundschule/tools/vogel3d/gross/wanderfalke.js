"use strict";
const { greif } = require("./_greife-eulen.js");
/* Kräftiger Falke: flache, harte Schläge, kurze Gleitstrecken */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .8, gross: 1.05, vor: .13, oben: .60, braue: false, wesen: { gleiten: .4, vform: .06, gewichte: { kopfwippen: 1.8 } } });
