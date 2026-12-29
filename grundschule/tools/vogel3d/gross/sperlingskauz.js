"use strict";
const { eule } = require("./_greife-eulen.js");
/* Kleine gelbe Augen, streng; Flug spechtartig in Wellen */
module.exports = (alt, kleid, H) => eule(alt, H, { wesen: { gewichte: { kopfwippen: 1.4, schwanzwackeln: 2, schlafen: .8, rufen: 1.4 } }, oben: .50, neig: .28, gross: 1.05, feder: .7, vor: .22 });
