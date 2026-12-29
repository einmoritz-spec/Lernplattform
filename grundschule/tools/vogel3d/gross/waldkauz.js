"use strict";
const { eule } = require("./_greife-eulen.js");
/* Augen frei und wach, Ringe im Schleier weicher. Eulen sitzen still: viel Blinzeln und Kopfdrehen, kein Gehen */
module.exports = (alt, kleid, H) => eule(alt, H, { wesen: { gewichte: { kopfwippen: .3, blinzeln: 4, schlafen: 2.2 } }, oben: .52, neig: .10, gross: .94, vor: .20, matt: .35, hell: "#b9a68a" });
