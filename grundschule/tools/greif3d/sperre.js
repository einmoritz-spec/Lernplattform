/* Gemeinsame index.json sicher ändern, auch wenn mehrere Arten gleichzeitig gebaut werden: Sperre als Ordner neben der Datei (mkdir ist unteilbar),
   geschrieben wird in eine neue Datei und dann umbenannt. aendereIndex(datei, alt => neu) */
"use strict";
const fs = require("fs");
const warte = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
function aendereIndex(datei, tu) {
  const sperre = datei + ".sperre", ab = Date.now();
  for (;;) {
    try { fs.mkdirSync(sperre); break; } catch (e) {
      if (e.code !== "EEXIST") throw e;
      try { if (Date.now() - fs.statSync(sperre).mtimeMs > 60000) { fs.rmdirSync(sperre); continue; } } catch { continue; } /* liegengeblieben */
      if (Date.now() - ab > 90000) throw Error("Sperre bleibt: " + sperre); warte(100);
    }
  }
  try { const alt = fs.existsSync(datei) ? JSON.parse(fs.readFileSync(datei)) : {}, neu = tu(alt), tmp = datei + "." + process.pid; fs.writeFileSync(tmp, JSON.stringify(neu)); fs.renameSync(tmp, datei); return neu; }
  finally { fs.rmdirSync(sperre); }
}
module.exports = { aendereIndex };
