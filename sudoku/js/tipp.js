/* Tipps: macht aus einem Schluss des Kerns einen Satz, den man am Gitter nachvollziehen kann.
   Zwei Stufen: „wo“ sagt nur, wo man hinschauen soll, „text“ erklärt den Schluss. Dazu, was auf dem Gitter leuchtet:
     flaeche  Felder der Einheit      ziel   Felder, um die es geht     sperrt  gesetzte Zahlen, die andere Plätze ausschließen
     zeigen   Feld → Möglichkeiten (Bitmuster)   gut / weg   Set „Feld:Zahl“ hervorgehoben / gestrichen      pfad  Kette als [[Feld, Zahl], …] */
window.SudokuTipp = (() => {
"use strict";
const K = window.SudokuKern, k = (i, z) => i + ":" + z;
const DIESE = { zeile: "diese Zeile", spalte: "diese Spalte", block: "diesen Block" }, IN = { zeile: "dieser Zeile", spalte: "dieser Spalte", block: "diesem Block" }, DER = { zeile: "der Zeile", spalte: "der Spalte", block: "des Blocks" };
const und = l => l.length < 2 ? String(l[0] ?? "") : l.slice(0, -1).join(", ") + " und " + l[l.length - 1];
const ANZAHL = { 2: "zwei", 3: "drei", 4: "vier" };

/* Fehler zuerst: Auf einer falschen Zahl lässt sich nichts aufbauen */
function fehler(g, falsch) {
  return { art: "fehler", titel: "Hier stimmt etwas nicht", wo: falsch.length > 1 ? `${falsch.length} Zahlen im Gitter sind falsch.` : "Eine Zahl im Gitter ist falsch.",
    text: falsch.length > 1 ? "Diese Zahlen gehören nicht hierher. Lösche sie und schau noch einmal hin." : "Diese Zahl gehört nicht hierher. Lösche sie und schau noch einmal hin.",
    tun: "Löschen", falsch, vorher: {}, danach: { ziel: falsch } };
}

function aus(g, s) {
  const G = K.gitter(g.n), u = s.einheit[0], z = s.z[0], muster = [...new Set(s.muster.map(x => x[0]))], flaeche = [...new Set(s.einheit.flatMap(e => e.f))];
  const t = { art: s.t, titel: K.TECHNIK[s.t].name, schritt: s, tun: s.setzen ? "Eintragen" : "Notizen anpassen" };
  if (s.setzen) {
    const [i] = s.setzen;
    t.danach = { flaeche, ziel: [i], zeigen: { [i]: K.bit(z) }, gut: new Set([k(i, z)]) };
    if (s.t === "voll") { t.titel = "Nur noch ein Feld frei"; t.wo = `Schau dir ${DIESE[u.art]} an. Es fehlt nur noch eine Zahl.`; t.text = `In ${IN[u.art]} fehlt nur noch die ${z}.`; t.vorher = { flaeche }; }
    else if (s.t === "einzige") {
      const steht = new Set(G.nachbarn[i].map(j => g.f[j]).filter(Boolean)), alle = steht.size === g.n - 1;
      t.wo = "Schau dir dieses Feld an. Welche Zahlen können hier nicht stehen?"; t.vorher = { ziel: [i] };
      t.text = alle ? `Alle anderen Zahlen stehen schon in der Zeile, in der Spalte oder im Block. Übrig bleibt die ${z}.` : `Alle anderen Zahlen fallen hier weg, manche nur nach den Notizen. Übrig bleibt die ${z}.`;
      t.danach.sperrt = G.nachbarn[i].filter(j => g.f[j]);
    } else {
      /* welche gesetzten Zahlen die anderen Plätze ausschließen */
      const frei = u.f.filter(j => !g.f[j] && j !== i), sperrt = new Set(); let alle = true;
      for (const j of frei) { const w = G.nachbarn[j].filter(q => g.f[q] === z); if (!w.length) alle = false; else if (!w.some(q => sperrt.has(q))) sperrt.add(w[0]); }
      t.titel = `Nur ein Platz für die ${z}`; t.wo = `Schau dir ${DIESE[u.art]} an. Wo passt die ${z} hin?`; t.vorher = { flaeche, zahl: z };
      t.text = alle ? `In ${IN[u.art]} bleibt für die ${z} nur dieses Feld. Die anderen freien Felder haben die ${z} schon in der Zeile, in der Spalte oder im Block.` : `In ${IN[u.art]} bleibt für die ${z} nur dieses Feld. Die anderen Plätze sind schon ausgeschlossen, manche nur nach den Notizen.`;
      t.danach.sperrt = [...sperrt];
    }
    return t;
  }
  const weg = new Set(s.weg.map(x => k(...x))), gut = new Set(s.muster.map(x => k(...x))), zeigen = {}; for (const i of new Set([...muster, ...s.weg.map(x => x[0])])) zeigen[i] = s.kand[i];
  t.danach = { flaeche, ziel: muster, zeigen, gut, weg }; t.vorher = { flaeche };
  const rest = s.einheit.map(e => DER[e.art]);
  if (s.t === "blockReihe") {
    const v = s.einheit[1]; t.titel = `Die ${z} in Block und ${v.art === "spalte" || u.art === "spalte" ? "Spalte" : "Zeile"}`; t.vorher = { flaeche: u.f, zahl: z }; t.wo = `Wo kann in ${IN[u.art]} die ${z} stehen?`;
    t.text = `In ${IN[u.art]} liegen alle Plätze für die ${z} auch in ${IN[v.art]}. Im Rest ${DER[v.art]} fällt die ${z} deshalb weg.`;
  } else if (["paar", "drilling", "vierling"].includes(s.t)) {
    const n = ANZAHL[s.z.length]; t.wo = `In ${IN[u.art]} teilen sich ${n} Felder ${n} Zahlen. Findest du sie?`;
    t.text = `Diese ${n} Felder brauchen ${und(s.z)} für sich. In den anderen Feldern ${und(rest)} fallen diese Zahlen weg.`;
  } else if (["paarVersteckt", "drillingVersteckt"].includes(s.t)) {
    const n = ANZAHL[s.z.length]; t.wo = `In ${IN[u.art]} gibt es für ${n} Zahlen zusammen nur ${n} Felder. Findest du sie?`;
    t.text = `${und(s.z)} passen in ${IN[u.art]} nur in diese ${n} Felder. Andere Zahlen fallen dort weg.`;
  } else if (s.t === "xwing" || s.t === "schwertfisch") {
    const n = ANZAHL[s.einheit.length], z1 = u.art === "zeile"; t.wo = `Schau, wo die ${z} in diesen ${n} ${z1 ? "Zeilen" : "Spalten"} stehen kann.`; t.vorher.zahl = z;
    t.text = `In ${n} ${z1 ? "Zeilen" : "Spalten"} kann die ${z} nur in denselben ${n} ${z1 ? "Spalten" : "Zeilen"} stehen. Jede dieser ${z1 ? "Spalten" : "Zeilen"} bekommt ihre ${z} dort. In den übrigen Feldern dort fällt die ${z} weg.`;
  } else if (s.t === "xywing" || s.t === "xyzwing") {
    const m = s.mitte, [p, q] = s.arme, a = K.zahlen(s.kand[m]).filter(x => x !== z), zuP = a.find(x => s.kand[p] & K.bit(x)), zuQ = a.find(x => s.kand[q] & K.bit(x));
    t.danach.flaeche = []; t.danach.mitte = m; t.vorher = { ziel: [m] }; t.wo = "Was passiert, wenn du die Zahlen in diesem Feld nacheinander ausprobierst?";
    t.text = `Im umrandeten Feld: Ist es ${zuP}, steht im einen Nachbarfeld die ${z}. Ist es ${zuQ}, steht sie im anderen.${s.t === "xyzwing" ? ` Oder die ${z} steht im umrandeten Feld selbst.` : ""} Ein Feld, das ${s.t === "xyzwing" ? "alle drei" : "beide"} sieht, kann keine ${z} haben.`;
  } else {
    const [a, x] = s.pfad[0], [b, y] = s.pfad[s.pfad.length - 1]; t.danach.flaeche = []; t.danach.pfad = s.pfad; t.danach.ziel = [a, b]; t.danach.mitte = a; t.vorher = { ziel: [a], zahl: x };
    t.wo = `Was folgt, wenn in diesem Feld keine ${x} steht?`;
    t.text = `Folge den Pfeilen: Steht im umrandeten Feld keine ${x}, dann steht ${a === b ? "dort" : "am Ende"} die ${y}. Eines von beiden stimmt also immer. Was beidem widerspricht, fällt weg.`;
  }
  return t;
}

/* nächster Tipp zum Spiel. Schlüsse, die schon in den Notizen stehen, werden übersprungen */
function finde(g, falsch) {
  if (falsch.length) return fehler(g, falsch);
  const l = K.weg(g.f);
  if (!l) { const i = g.f.findIndex(v => !v), z = g.loes[i]; return i < 0 ? null : { art: "zahl", titel: "Eine Zahl verraten", wo: "Hier hilft nur langes Probieren.", text: `In dieses Feld gehört die ${z}.`, tun: "Eintragen", schritt: { setzen: [i, z] }, vorher: { ziel: [i] }, danach: { ziel: [i], zeigen: { [i]: K.bit(z) }, gut: new Set([k(i, z)]) } }; }
  return aus(g, l.find(s => s.setzen || s.weg.some(([i, z]) => !g.notiz[i] || g.notiz[i] & K.bit(z))));
}
/* was „Eintragen“ oder „Notizen anpassen“ ändert: Liste für SudokuStand.ziehe */
function notizen(g, s) {
  const weg = {}; for (const [i, z] of s.weg) weg[i] = (weg[i] || 0) | K.bit(z);
  return [...new Set([...s.muster, ...s.weg].map(x => x[0]))].map(i => [i, 0, (g.notiz[i] || s.kand[i]) & ~(weg[i] || 0)]);
}
return { finde, notizen };
})();
