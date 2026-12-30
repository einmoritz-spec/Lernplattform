/* Gebackene Säugetiere in die App übernehmen: node einbauen.js   (vorher node form.js <id> ...)
   daten/<id>.bin wird gepackt zu bilder/tiere/3d/<id>.s3d, dazu index.json mit Stempel je Datei. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const von = path.join(__dirname, "daten"), nach = path.join(__dirname, "../../bilder/tiere/3d"); fs.mkdirSync(nach, { recursive: true });
const I = { tiere: {} }; let summe = 0;
for (const f of fs.readdirSync(path.join(__dirname, "arten")).sort()) { const id = f.slice(0, -3), q = path.join(von, id + ".bin"); if (!fs.existsSync(q)) { console.log("nicht gebacken:", id); continue; } const b = fs.readFileSync(q), z = zlib.gzipSync(b, { level: 9 }), ziel = path.join(nach, id + ".s3d"); I.tiere[id] = crypto.createHash("sha1").update(b).digest("hex").slice(0, 8); summe += z.length; if (!fs.existsSync(ziel) || !fs.readFileSync(ziel).equals(z)) fs.writeFileSync(ziel, z); }
for (const f of fs.readdirSync(nach)) if (f.endsWith(".s3d") && !I.tiere[f.slice(0, -4)]) fs.unlinkSync(path.join(nach, f));
fs.writeFileSync(path.join(nach, "index.json"), JSON.stringify(I)); console.log(Object.keys(I.tiere).length, "Säugetiere,", (summe / 1048576).toFixed(1), "MB");
