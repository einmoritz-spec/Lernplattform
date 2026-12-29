"use strict";
const { greif } = require("./_greife-eulen.js");
/* Dunkel, aber nicht schwarz; Segelflug mit flachen, eher hängenden Händen */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .35, iris: "#8d6a45", braue: false, wesen: { vform: .04, gewichte: { kopfwippen: 0 } } });
