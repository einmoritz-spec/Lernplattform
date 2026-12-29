"use strict";
const { eule } = require("./_greife-eulen.js");
/* Herzgesicht glatt und kurzfedrig, kleine schwarze Augen offen */
module.exports = (alt, kleid, H) => eule(alt, H, { wesen: { gewichte: { kopfwippen: 1.6, schlafen: 2 } }, oben: .46, neig: .12, feder: .62, gross: .90, vor: .17 });
