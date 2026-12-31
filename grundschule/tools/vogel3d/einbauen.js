/* Gebackene Vögel in die App übernehmen: node einbauen.js   (vorher node form.js alle), nur einzelne: node einbauen.js turmfalke turmfalke-w
   daten/<id>.bin wird gepackt zu bilder/voegel/3d/<id>.v3d, dazu index.json mit Stempel je Datei und das Federbild. */
"use strict";
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const von = path.join(__dirname, "daten"), nach = path.join(__dirname, "../../bilder/voegel/3d"); fs.mkdirSync(nach, { recursive: true });
const st = b => crypto.createHash("sha1").update(b).digest("hex").slice(0, 8), nur = process.argv.slice(2), I = { federn: "", voegel: nur.length ? JSON.parse(fs.readFileSync(path.join(nach, "index.json"))).voegel : {} }; let summe = 0;
const lege = (z, b) => { summe += b.length; if (!fs.existsSync(z) || !fs.readFileSync(z).equals(b)) fs.writeFileSync(z, b); };
for (const f of fs.readdirSync(von).filter(f => f.endsWith(".bin") && (!nur.length || nur.includes(f.slice(0, -4)))).sort()) { const b = fs.readFileSync(path.join(von, f)), id = f.slice(0, -4); I.voegel[id] = st(b); lege(path.join(nach, id + ".v3d"), zlib.gzipSync(b, { level: 9 })); }
/* Arten mit eigenem Modell (tools/bussard3d) behalten */ try { const e = JSON.parse(fs.readFileSync(path.join(nach, "index.json"))).eigen; if (e) I.eigen = e; } catch { }
for (const f of fs.readdirSync(nach)) if (f.endsWith(".v3d") && !I.voegel[f.slice(0, -4)]) fs.unlinkSync(path.join(nach, f));
{ const b = fs.readFileSync(path.join(__dirname, "federn.webp")); I.federn = st(b); lege(path.join(nach, "federn.webp"), b); }
fs.writeFileSync(path.join(nach, "index.json"), JSON.stringify(I)); console.log(Object.keys(I.voegel).length, "Vögel,", (summe / 1048576).toFixed(1), "MB");
