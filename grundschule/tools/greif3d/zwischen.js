/* Mehr Zwischenbilder für weichere Bewegungen: node zwischen.js <id> [w6=4 t0=5 …]   Danach node blatt.js <id>, das malt sie.
   Trägt nur die Namen <Bild>~<i> in bilder/voegel/index.json ein, weniger als vorhanden werden es nie. Ohne Angabe die Werte für Schwimmvögel:
   Umdrehen auf dem Wasser (w6, w7, w8), Abtauchen (t0, t1) und Gründeln (g0, g1). */
"use strict";
const path = require("path"), { aendereIndex } = require("./sperre.js"), [id, ...wahl] = process.argv.slice(2), SOLL = wahl.length ? Object.fromEntries(wahl.map(w => w.split("=")).map(([z, n]) => [z, +n])) : { w6: 4, w7: 4, w8: 3, t0: 6, t1: 5, g0: 5, g1: 6 };
aendereIndex(path.join(__dirname, "../../bilder/voegel/index.json"), I => { const f = I[id]?.f; if (!f) throw Error("kein Eintrag " + id); for (const z in SOLL) if (f[z] && I[id].v[z]) for (let i = 1; i <= SOLL[z]; i++) f[z + "~" + i] ||= [0, 0, 1, 1, 0, 0]; return I; });
