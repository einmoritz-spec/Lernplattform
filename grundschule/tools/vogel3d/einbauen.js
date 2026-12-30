/* Gebackene Vögel in die App übernehmen: node einbauen.js   (vorher node form.js alle)   oder nur einzelne: node einbauen.js teichrohrsaenger …
   daten/<id>.bin wird gepackt zu bilder/voegel/3d/<id>.v3d, dazu index.json mit Stempel je Datei und das Federbild. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const von = path.join(__dirname, "daten"), nach = path.join(__dirname, "../../bilder/voegel/3d"); fs.mkdirSync(nach, { recursive: true });
const nur = process.argv.slice(2), alt = path.join(nach, "index.json");
const st = b => crypto.createHash("sha1").update(b).digest("hex").slice(0, 8), I = { federn: "", voegel: {} }; let summe = 0; if (nur.length) Object.assign(I, JSON.parse(fs.readFileSync(alt)));
const lege = (z, b) => { summe += b.length; if (!fs.existsSync(z) || !fs.readFileSync(z).equals(b)) fs.writeFileSync(z, b); };
for (const f of fs.readdirSync(von).filter(f => f.endsWith(".bin") && (!nur.length || nur.includes(f.slice(0, -4)))).sort()) { const b = fs.readFileSync(path.join(von, f)), id = f.slice(0, -4); I.voegel[id] = st(b); lege(path.join(nach, id + ".v3d"), zlib.gzipSync(b, { level: 9 })); }
if (nur.length) I.voegel = Object.fromEntries(Object.entries(I.voegel).sort(([a], [b]) => a + ".bin" < b + ".bin" ? -1 : 1)); else for (const f of fs.readdirSync(nach)) if (f.endsWith(".v3d") && !I.voegel[f.slice(0, -4)]) fs.unlinkSync(path.join(nach, f));
{ const b = fs.readFileSync(path.join(__dirname, "federn.webp")); I.federn = st(b); lege(path.join(nach, "federn.webp"), b); }
fs.writeFileSync(path.join(nach, "index.json"), JSON.stringify(I)); console.log(Object.keys(I.voegel).length, "Vögel,", (summe / 1048576).toFixed(1), "MB");
