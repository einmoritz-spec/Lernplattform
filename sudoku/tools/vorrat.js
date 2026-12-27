/* Erzeugt den Rätselvorrat js/vorrat.js. Aufruf im Repo: node sudoku/tools/vorrat.js   (ein bis zwei Minuten, nutzt alle Prozessorkerne)
   Die Stufe hängt daran, welches Vorgehen ein Rätsel wirklich verlangt (TECHNIK in js/kern.js), nicht an der Zahl der vorgegebenen Felder.
   Jedes Rätsel hat genau eine Lösung und geht mit den Schlüssen des Kerns ohne Raten auf. Beim Spielen wird es zusätzlich verwandelt
   (Zahlen, Zeilen, Spalten, Blöcke getauscht), aus jedem Eintrag werden so sehr viele verschiedene. */
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads"), os = require("os"), fs = require("fs"), path = require("path");
const K = require("../js/kern.js");

/* anzahl · da: Felder, die mindestens stehen bleiben · mit: Stufe des Lösens, die beim Leeren reichen muss (sonst nur: eine Lösung) · passt */
const summe = (b, stufe) => Object.entries(b.schritte).reduce((a, [t, n]) => a + (K.TECHNIK[t].stufe === stufe ? n : 0), 0);
const PLAN = {
  "4-1": { anzahl: 40, da: [8, 9], mit: 1, passt: b => !b.schritte.platzBlock },
  "4-2": { anzahl: 60, da: [6, 6], mit: 1, passt: b => b.stufe === 1 },
  "4-3": { anzahl: 60, da: [4, 4], mit: 1, passt: b => b.schritte.platzBlock >= 3 },
  "6-1": { anzahl: 100, da: [18, 20], mit: 1, passt: b => b.stufe === 1 },
  "6-2": { anzahl: 120, da: [11, 14], mit: 2, passt: b => summe(b, 2) >= 2 },
  "6-3": { anzahl: 120, da: [0, 0], passt: b => b.stufe === 3 },
  "9-1": { anzahl: 200, da: [38, 42], mit: 1, passt: b => b.stufe === 1 },
  "9-2": { anzahl: 200, da: [30, 34], mit: 2, passt: b => b.stufe === 2 && summe(b, 2) >= 3 },
  "9-3": { anzahl: 200, da: [0, 0], passt: b => b.stufe === 3 && summe(b, 3) >= 2 },
  "9-4": { anzahl: 120, da: [0, 0], passt: b => b.stufe === 4 },
  "9-5": { anzahl: 200, da: [0, 0], passt: b => b.stufe === 5 },
  "9-6": { anzahl: 200, da: [0, 0], passt: b => b.stufe === 6 && b.schritte.kette >= 2 && b.schritte.kette <= 8 },
};
function versuch(n, p) {
  const l = K.loese(Array(n * n).fill(0), 1, Math.random).loesung, f = [...l], ziel = p.da[0] + Math.floor(Math.random() * (p.da[1] - p.da[0] + 1)); let da = f.length;
  for (const i of K.mischen([...f.keys()])) { if (da <= ziel) break; f[i] = 0; if (p.mit ? K.bewerte(f, p.mit).geloest : K.loese(f).anzahl === 1) da--; else f[i] = l[i]; }
  return da >= ziel && da <= (p.da[1] || 99) ? f : null;
}
if (!isMainThread) {
  /* erst die Stufen mit eigenem Plan, dann gemeinsam die schweren: jedes zufällige Rätsel kommt in die Stufe, zu der es passt */
  let offen = new Set(workerData); parentPort.on("message", o => { offen = new Set(o); if (!offen.size) process.exit(); });
  const runde = () => {
    for (const s of offen) {
      const n = +s[0], p = PLAN[s], f = versuch(n, p); if (!f) continue; const b = K.bewerte(f); if (!b.geloest) continue;
      for (const q of p.da[1] ? [s] : [...offen].filter(q => q[0] === s[0] && !PLAN[q].da[1])) if (PLAN[q].passt(b)) parentPort.postMessage([q, K.kurz(f)]);
      if (!p.da[1] && n === 9) break;
    }
    setImmediate(runde);
  };
  runde();
} else {
  const da = Object.fromEntries(Object.keys(PLAN).map(s => [s, new Set()])), offen = () => Object.keys(PLAN).filter(s => da[s].size < PLAN[s].anzahl), T = Date.now();
  const arbeiter = Array.from({ length: Math.max(1, os.cpus().length) }, () => new Worker(__filename, { workerData: offen() }));
  const fertig = () => {
    const z = Object.entries(da).map(([s, l]) => `  "${s}": "${[...l].join(" ")}"`);
    fs.writeFileSync(path.join(__dirname, "../js/vorrat.js"), `/* Rätselvorrat, erzeugt von tools/vorrat.js. „Größe-Stufe“ → Rätsel in kurzer Schreibweise (SudokuKern.lang) */\n(function (raum, v) { if (typeof module === "object" && module.exports) module.exports = v; else raum.SudokuVorrat = v; })(typeof self !== "undefined" ? self : this, {\n${z.join(",\n")}\n});\n`);
    console.log("fertig nach", Math.round((Date.now() - T) / 1000), "s"); process.exit();
  };
  for (const a of arbeiter) a.on("message", ([s, t]) => {
    if (da[s].size >= PLAN[s].anzahl) return; da[s].add(t);
    if (da[s].size === PLAN[s].anzahl) { const o = offen(); console.log(s, "voll, offen:", o.join(" ")); for (const x of arbeiter) x.postMessage(o); if (!o.length) fertig(); }
  });
}
