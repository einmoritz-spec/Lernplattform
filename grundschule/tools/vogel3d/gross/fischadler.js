"use strict";
const { greif } = require("./_greife-eulen.js");
/* Gelbes Auge im dunklen Augenstreif; Flügel im Bug gewinkelt, Hände hängen */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .75, gross: 1.15, braue: false, iris: "#f0c224", wesen: { vform: .1, gleiten: .45 } });
