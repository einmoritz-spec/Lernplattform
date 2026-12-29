"use strict";
const { greif } = require("./_greife-eulen.js");
/* Schwerer Segler, Brett-Flügel; Deckfedern unterschiedlich statt einer hellen Fläche */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .45, gross: 1.3, vor: .18, iris: "#e8cf72", deck: .35, braue: "#8a7256", wesen: { vform: .02, gleiten: .6, gewichte: { kopfwippen: 0, rufen: 1 } } });
