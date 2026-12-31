/* daten/<id>.bin in die App übernehmen: node einbauen.js <id>   (vorher node form.js <id>)
   Gepackt als bilder/voegel/3d/<id>.b3d, der Stempel steht in index.json unter „eigen“. Die bisherige <id>.v3d bleibt für ältere Fassungen der App liegen. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), A = require("./arten.js"), { aendereIndex } = require("./sperre.js"), ZIEL = path.join(__dirname, "../../bilder/voegel/3d");
const id = A.kennung(process.argv.slice(2)), b = fs.readFileSync(A.datei(id)), p = zlib.gzipSync(b, { level: 9 }), z = path.join(ZIEL, "index.json");
if (!JSON.parse(fs.readFileSync(z)).voegel[id]) { console.error("In index.json gibt es keinen Vogel " + id); process.exit(1); }
fs.writeFileSync(path.join(ZIEL, id + ".b3d"), p);
const I = aendereIndex(z, I => { I.eigen = { ...I.eigen, [id]: require("crypto").createHash("sha1").update(b).digest("hex").slice(0, 8) }; return I; });
console.log(id, Math.round(p.length / 1024), "KB", I.eigen[id]);
