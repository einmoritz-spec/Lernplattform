/* Vorschau zum Weitergeben: node vorschau.js <id> <ordner>   legt index.html, die Skripte und <id>.json in den Ordner (vorher node form.js <id>) */
"use strict";
const fs = require("fs"), path = require("path"), A = require("./arten.js"), arg = process.argv.slice(2), id = A.kennung(arg), ziel = arg[0];
if (!ziel) { console.error("Ordner fehlt: node vorschau.js " + id + " <ordner>"); process.exit(1); }
fs.mkdirSync(ziel, { recursive: true });
for (const f of ["buehne.js", "../../js/greif3d.js", "../../js/greif3d-leben.js"]) fs.copyFileSync(path.join(__dirname, f), path.join(ziel, path.basename(f)));
fs.writeFileSync(path.join(ziel, id + ".json"), JSON.stringify([fs.readFileSync(A.datei(id)).toString("base64")]));
const h = fs.readFileSync(path.join(__dirname, "vorschau.html"), "utf8").replaceAll('src="../../js/', 'src="').replace('<script src="greif3d.js">', `<script>window.ART=${JSON.stringify(id)}</script><script src="greif3d.js">`);
fs.writeFileSync(path.join(ziel, "index.html"), h); console.log(path.join(ziel, "index.html"));
