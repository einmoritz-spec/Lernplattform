/* Prüft das Verhalten aller gebackenen großen Vögel ohne Bild: jede Bewegung läuft 12 s, kein Wert darf ungültig werden, nach dem Flug steht der Vogel wieder am Platz.
   node gross-test.js   (vorher node gross.js alle) */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm"), D = path.join(__dirname, "daten"); for (const f of ["vogel3d.js", "vogel3d-leben.js", "vogel3d-gross.js"]) vm.runInThisContext(fs.readFileSync(path.join(__dirname, "../../js", f), "utf8"));
let n = 0, schlecht = 0; for (const f of fs.readdirSync(D).filter(f => f.endsWith(".bin"))) { const b = fs.readFileSync(path.join(D, f)), art = JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0))); if (!art.gross) continue; n++;
  for (const t of Vogel3D.leben(1, { art }).taten) { const L = Vogel3D.leben(5, { art, still: true }), m = []; L.tu(t); for (let i = 0; i < 360; i++) { L.weiter(1 / 30); if (!m.length) for (const [k, x] of Object.entries(L.H)) if (JSON.stringify(x)?.includes("null") && x !== null) m.push(k); } if (t === "fliegen" && L.fliegt) for (let i = 0; i < 900 && L.fliegt; i++) L.weiter(1 / 30); if (t === "fliegen" && !L.dauerflug && (L.fliegt || Math.hypot(L.H.x, L.H.z) > .6)) m.push("nicht gelandet"); if (m.length) { schlecht++; console.log(f, t, m.join(" ")); } } }
console.log(n, "Vögel geprüft,", schlecht, "Fehler"); process.exit(schlecht ? 1 : 0);
