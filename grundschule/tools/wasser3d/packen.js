/* Vorschau in eine einzige Datei: node packen.js <ziel.html> */
"use strict"; const fs = require("fs"), path = require("path"); fs.writeFileSync(process.argv[2], fs.readFileSync(path.join(__dirname, "vorschau.html"), "utf8").replace(/<script src="([^"]+)"><\/script>/g, (_, q) => `<script>\n${fs.readFileSync(path.join(__dirname, q), "utf8")}</script>\n`));
