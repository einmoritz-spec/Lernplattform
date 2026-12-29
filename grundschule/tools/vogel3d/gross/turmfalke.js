"use strict";
const { greif } = require("./_greife-eulen.js");
/* Falkenauge mit gelbem Ring, kurzer Wulst. Wippt mit dem Kopf beim Peilen; Schlagflug mit kurzen Gleitstrecken (Rütteln fehlt im gemeinsamen Verhalten) */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .7, gross: 1.04, vor: .14, oben: .62, braue: false, wesen: { gleiten: .3, vform: .08, gewichte: { kopfwippen: 2.5, schauen: 5, ruetteln: 2 } } });
