"use strict";
const { greif } = require("./_greife-eulen.js");
/* Heller als in der ersten Fassung; Segelflug im flachen V, wippt nicht */
module.exports = (alt, kleid, H) => greif(alt, H, { ton: .4, wulst: false, iris: "#96602a", wesen: { vform: .18, gewichte: { kopfwippen: 0 } } });
