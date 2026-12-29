"use strict";
const { greif } = require("./_greife-eulen.js");
/* Goldener Nacken, dunkel aber lesbar; segelt mit leicht angehobenen Flügeln, Blick unter starkem Wulst */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .4, gross: 1.25, vor: .18, iris: "#9a6a2a", deck: .3, braue: "#2e1f14", wesen: { vform: .14, gleiten: .6, gewichte: { kopfwippen: 0 } } });
