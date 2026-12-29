/* Reihenfolge der Artdateien: erst allgemein.js, dann grundformen.js, danach alphabetisch. Steht oben in einer Datei „braucht: id id“, kommen diese Dateien vorher */
const fs = require("fs"), path = require("path"), ORT = path.join(__dirname, "arten");
function dateien(wahl) {
  const alle = fs.readdirSync(ORT).filter(f => f.endsWith(".js")).sort(), aus = ["allgemein.js", "grundformen.js"];
  const nimm = f => { if (aus.includes(f) || !alle.includes(f)) return; const m = /braucht: ([a-z0-9 -]+)/.exec(fs.readFileSync(path.join(ORT, f), "utf8").slice(0, 400)); if (m) m[1].trim().split(/\s+/).forEach(b => nimm(b + ".js")); aus.push(f); };
  (wahl ? wahl.flatMap(id => [id + ".js", id.split("-")[0] + ".js"]) : alle).forEach(nimm); return aus.map(f => path.join(ORT, f));
}
module.exports = { dateien };
