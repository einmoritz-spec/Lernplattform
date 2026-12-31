/* daten/bussard.bin in die App übernehmen: node einbauen.js   (vorher node form.js)
   Gepackt als bilder/voegel/3d/maeusebussard.b3d, der Stempel steht in index.json unter „eigen“. Das bisherige maeusebussard.v3d bleibt für ältere Fassungen der App liegen. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), ZIEL = path.join(__dirname, "../../bilder/voegel/3d"), b = fs.readFileSync(path.join(__dirname, "daten/bussard.bin")), z = path.join(ZIEL, "index.json"), I = JSON.parse(fs.readFileSync(z)), p = zlib.gzipSync(b, { level: 9 });
fs.writeFileSync(path.join(ZIEL, "maeusebussard.b3d"), p); I.eigen = { ...I.eigen, maeusebussard: require("crypto").createHash("sha1").update(b).digest("hex").slice(0, 8) }; fs.writeFileSync(z, JSON.stringify(I)); console.log(Math.round(p.length / 1024), "KB", I.eigen);
