/* Vorschau zum Veröffentlichen packen: node packen.js <zielordner> [id …]   ohne ids alle gebackenen Arten */
"use strict";
const fs = require("fs"), path = require("path"), H = __dirname, J = path.join(H, "../../js"), [ziel, ...ids] = process.argv.slice(2);
if (!ziel) { console.log("node packen.js <zielordner> [id …]"); process.exit(1); }
fs.mkdirSync(path.join(ziel, "daten"), { recursive: true });
const arten = (ids.length ? ids : fs.readdirSync(path.join(H, "daten")).filter(f => f.endsWith(".bin")).map(f => f.slice(0, -4))).map(id => { const b = fs.readFileSync(path.join(H, "daten", id + ".bin")); fs.writeFileSync(path.join(ziel, "daten", id + ".js"), `(window.SAEUGER_DATEN=window.SAEUGER_DATEN||{})[${JSON.stringify(id)}]="${b.toString("base64")}";\n`); return { id, name: (n => { const z = [[/-dunkel$/, "dunkel"], [/-jung$/, "Jungtier"], [/-winter$/, "Winterfell"]].find(x => x[0].test(id)); return z && !/\(|winter|kitz|kalb|frischling|welpe/i.test(n) ? `${n} (${z[1]})` : n; })(JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0))).name) }; });
fs.writeFileSync(path.join(ziel, "daten/liste.js"), `window.SAEUGER_LISTE=${JSON.stringify(arten)};\n`);
for (const f of ["saeuger3d-knochen.js", "saeuger3d.js", "saeuger3d-leben.js"]) fs.copyFileSync(path.join(J, f), path.join(ziel, f));
fs.copyFileSync(path.join(H, "buehne.js"), path.join(ziel, "buehne.js"));
fs.writeFileSync(path.join(ziel, "index.html"), fs.readFileSync(path.join(H, "vorschau.html"), "utf8").replace("<!doctype html>", "<!DOCTYPE html>").replace('<script src="saeuger3d-knochen.js">', '<script src="daten/liste.js"></script><script src="saeuger3d-knochen.js">'));
console.log(arten.map(a => a.name).join(", "));
