/* Lurche für den Fluss: Liste, leichte Modelle, Kommen und Gehen. Aufruf: node startseite_lurche_test.js */
"use strict";
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "../.."), lade = f => (0, eval)(fs.readFileSync(path.join(W, "js", f + ".js"), "utf8")); let fehler = 0;
const ok = (g, t, x) => { if (!g) fehler++; console.log((g ? "ok     " : "FEHLER ") + t, g ? "" : JSON.stringify(x ?? "")); };
globalThis.window = globalThis; ["saeuger3d-knochen", "lurch3d-knochen", "lurch3d", "lurch3d-frosch", "lurch3d-leben", "fluss-lurche"].forEach(lade);
const L = FlussLurche.LISTE, kopf = id => { const b = fs.readFileSync(path.join(W, "modelle/lurche", id + ".bin")); return { art: JSON.parse(b.subarray(4, 4 + b.readUInt32LE(0))), n: b.length }; };
ok(L.every(z => fs.existsSync(path.join(W, "modelle/lurche", z[0] + ".bin"))), "jede Art hat ein leichtes Modell"); ok(L.every(z => kopf(z[0]).n < 6e5 && kopf(z[0]).art.nD <= 42000), "Modelle bleiben leicht");
ok(L.every(z => z[3].monate.length === 12), "zwölf Monate je Art"); ok(L.filter(z => /larve|laich|quappe|molch-|bergmolch$|-ei/.test(z[0])).every(z => z[2] === "bucht" && z[3].nass), "Larven, Laich, Quappen und Molche nur in der Bucht");
ok(!FlussLurche.jetzt(12, "tag").length && !FlussLurche.jetzt(1, "nacht").length, "im Dezember und Januar ist niemand da"); const g = (m, z, r) => FlussLurche.jetzt(m, z, r).find(([a]) => a[0] === "feuersalamander")?.[1] || 0; ok(g(5, "nacht") > g(5, "tag") * 10 && g(5, "tag", true) > g(5, "tag") * 5, "Feuersalamander kommt nachts und bei Regen");
for (const [id, wasser] of [["feuersalamander", false], ["bergmolch", true], ["quappe", true], ["grasfrosch", false]]) { const { art } = kopf(id), l = Lurch3D.leben(4, { art, geruest: Lurch3D.geruest(art), wasser, raum: { x: [-8, 8], z: [-3, 3] } }); l.nach(30, 2); let t = 0; while (l.unterwegs && t < 180) { l.weiter(1 / 30); t += 1 / 30; } ok(!l.unterwegs, `${id} kommt am Ziel an (${t.toFixed(0)} s)`, l.ort); }
console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
