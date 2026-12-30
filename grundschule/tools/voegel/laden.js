/* Reihenfolge der Artdateien: erst allgemein.js, grundformen.js und _kleid.js, danach alphabetisch. Steht oben in einer Datei „braucht: id id“, kommen diese Dateien vorher */
const fs = require("fs"), path = require("path"), ORT = path.join(__dirname, "arten");
function dateien(wahl) {
  const alle = fs.readdirSync(ORT).filter(f => f.endsWith(".js")).sort((a, b) => a.replace(".js", "") < b.replace(".js", "") ? -1 : 1), aus = ["allgemein.js", "grundformen.js", "_kleid.js"];
  const nimm = f => { if (aus.includes(f) || !alle.includes(f)) return; const m = /braucht: ([a-z0-9_ -]+)/.exec(fs.readFileSync(path.join(ORT, f), "utf8").slice(0, 400)); if (m) m[1].trim().split(/\s+/).forEach(b => nimm(b + ".js")); aus.push(f); };
  (wahl ? wahl.flatMap(id => { const [a, ...r] = id.split("-"); return [a + ".js", ...r.map((_, i) => [a, ...r.slice(0, i + 1)].join("_") + ".js"), id + ".js"]; }) : alle).forEach(nimm); return [...aus.map(f => path.join(ORT, f)), path.join(__dirname, "schlank.js"), path.join(__dirname, "schlank_an.js")];
}
module.exports = { dateien };
