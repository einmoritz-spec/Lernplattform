/* Prüft Vorrat, Löser und Tipps ohne Browser. Aufruf im Repo: node sudoku/tools/kern_test.js */
const path = require("path"), K = require("../js/kern.js"), V = require("../js/vorrat.js");
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const STUFE = { "4-1": 1, "4-2": 1, "4-3": 1, "6-1": 1, "6-2": 2, "6-3": 3, "9-1": 1, "9-2": 2, "9-3": 3, "9-4": 4, "9-5": 5, "9-6": 6 };
global.window = { SudokuKern: K }; require("../js/tipp.js"); const T = window.SudokuTipp;

for (const [k, stufe] of Object.entries(STUFE)) {
  const l = V[k].split(" "); let eindeutig = 0, passt = 0, gleich = 0;
  for (const t of l) {
    const f = K.lang(t); if (f.length === (+k[0]) ** 2 && K.kurz(f) === t && K.loese(f).anzahl === 1) eindeutig++;
    const b = K.bewerte(f); if (b.geloest && b.stufe === stufe) passt++;
    const g = K.verwandle(f), c = K.bewerte(g); if (K.loese(g).anzahl === 1 && c.geloest && c.stufe === stufe) gleich++;
  }
  pruefe(`${k}: ${l.length} Rätsel mit genau einer Lösung`, eindeutig === l.length); pruefe(`${k}: alle brauchen genau diese Stufe`, passt === l.length); pruefe(`${k}: verwandelt gleich schwer`, gleich === l.length);
}
/* Tipps: immer nur mit Tipps spielen. Jeder Schritt muss zur Lösung passen und am Ende steht sie da. Ab der Hälfte mit gestreuten eigenen Zahlen */
const arten = {}; let falsch = 0, haengt = 0, leer = 0, spiele = 0, texte = new Set();
for (const k of Object.keys(STUFE)) for (const [nr, t] of V[k].split(" ").slice(0, 40).entries()) {
  const vor = K.lang(t), loes = K.loese(vor).loesung, g = { n: +k[0], f: [...vor], notiz: vor.map(() => 0), loes }; spiele++;
  if (nr % 2) for (const i of K.mischen([...vor.keys()]).slice(0, vor.length / 6)) g.f[i] = loes[i];
  let r = 0; for (; r < 400 && !g.f.every(Boolean); r++) {
    const x = T.finde(g, []); if (!x) break; arten[x.art] = (arten[x.art] || 0) + 1; texte.add(x.text); if (!x.wo || !x.text || /undefined|NaN/.test(x.wo + x.text + x.titel)) leer++;
    if (x.schritt.setzen) { const [i, z] = x.schritt.setzen; if (loes[i] !== z) falsch++; g.f[i] = z; g.notiz[i] = 0; for (const j of K.gitter(g.n).nachbarn[i]) g.notiz[j] &= ~K.bit(z); }
    else for (const [i, , m] of T.notizen(g, x.schritt)) { if (!(m & K.bit(loes[i]))) falsch++; if (m === g.notiz[i] && !x.schritt.weg.some(([j]) => j !== i)) haengt++; g.notiz[i] = m; }
  }
  if (!g.f.every(Boolean)) haengt++;
}
pruefe(`Tipps: ${spiele} Rätsel nur mit Tipps gelöst`, !haengt); pruefe("Tipps: kein falscher Schluss", !falsch); pruefe("Tipps: jeder Tipp hat vollständige Sätze", !leer); pruefe("Tipps: keine Zahl nur verraten", !arten.zahl); console.log("       ", JSON.stringify(arten));
pruefe("Rätsel des Tages: gleicher Startwert, gleiches Rätsel", (() => { const f = K.lang(V["9-3"].split(" ")[0]), a = K.verwandle(f, K.zufallVon("2026-12-27")), b = K.verwandle(f, K.zufallVon("2026-12-27")), c = K.verwandle(f, K.zufallVon("2026-12-28")); return a.join() === b.join() && a.join() !== c.join(); })());
pruefe("kaputte Schreibweise wird abgelehnt", [K.lang("9zzz"), K.lang("<b>"), K.lang(""), K.lang("5o")].every(x => !x));
if (process.argv[2] === "texte") console.log([...texte].filter((x, i, l) => l.findIndex(y => y.replace(/\d/g, "") === x.replace(/\d/g, "")) === i).join("\n"));
console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
