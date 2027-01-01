/* Laufbilder anlegen: node laufen.js <id> …   Danach je Art node form.js <id> und node blatt.js <id>, das malt sie.
   Trägt nur lf0 bis lf11 in bilder/voegel/index.json ein. Für Arten, die schreiten und nicht hüpfen (Krähen, Star, Lerchen, Pieper, Stelzen, Tauben, Gänse). */
"use strict";
const path = require("path"), { aendereIndex } = require("./sperre.js");
aendereIndex(path.join(process.env.ZIEL || path.join(__dirname, "../../bilder/voegel"), "index.json"), I => { for (const id of process.argv.slice(2)) { if (!I[id]) throw Error("kein Eintrag " + id); for (let i = 0; i < 12; i++) I[id].f["lf" + i] ||= [0, 0, 1, 1, 0, 0]; } return I; });
