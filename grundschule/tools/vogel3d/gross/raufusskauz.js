"use strict";
const { eule } = require("./_greife-eulen.js");
/* Erstaunter Blick: Augen weit, Lid flach */
module.exports = (alt, kleid, H) => eule(alt, H, { wesen: { gewichte: { kopfwippen: .6, schlafen: 2 } }, oben: .78, neig: -.05, feder: .7, gross: .98, vor: .22 });
