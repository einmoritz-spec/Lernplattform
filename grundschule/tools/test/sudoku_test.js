/* Baustein „Sudoku“: Jedes Rätsel hat genau eine Lösung, passt zur Stufe und bleibt stehen, wenn sich nur Hilfen ändern;
   Felder auf dem Blatt anklicken, eigene Rätsel, Fehler finden, Übersetzungen, kaputte Blätter.
   Aufruf: node grundschule/tools/test/sudoku_test.js [URL]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/#/arbeitsblatt";
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info ? " (" + JSON.stringify(info) + ")" : "")); };
(async () => {
  const br = await chromium.launch(), p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block" })).newPage(); p.setDefaultTimeout(8000);
  p.on("pageerror", e => ok("Skriptfehler", false, e.message));
  await p.goto(URL_); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(800);
  /* ---------- Rätsel ---------- */
  const erg = await p.evaluate(async () => {
    const aus = [], T = AB.sudoku, ok = (was, ja, info) => aus.push([was, !!ja, info]), def = AB.B.sudoku, neu = o => { const d = { id: "x", typ: "sudoku", ...def.neu(), ...o }; def.gen(d); return d; };
    const gueltig = (n, l) => [...T.EINHEIT[n].reihen, ...T.EINHEIT[n].bloecke].every(u => new Set(u.map(i => l[i])).size === n);
    for (const n of [4, 6, 9]) {
      const mittel = {};
      for (const s of ["leicht", "mittel", "schwer"]) {
        const [art, mind, zuLeicht] = T.STUFE[n][s], N = n === 9 ? 40 : 150; let summe = 0, max = 0, nichtSchwer = 0;
        for (let i = 0; i < N; i++) {
          const t = performance.now(), r = T.raetsel(n, s, i % 2 && n < 9); max = Math.max(max, performance.now() - t); const da = r.vor.filter(Boolean).length; summe += da;
          if (!gueltig(n, r.l) || T.suche(n, r.vor).z !== 1 || !T.gehtAuf(n, r.vor, art) || r.vor.some((v, q) => v && v !== r.l[q])) { ok(`${n} ${s}: eindeutig und lösbar`, false, r.vor.join("")); break; }
          if (zuLeicht && T.gehtAuf(n, r.vor, zuLeicht)) nichtSchwer++;
          if (r.vor[r.st] || r.st < 0 || r.kr.some(q => r.vor[q])) ok("Hilfen liegen auf leeren Feldern", false);
        }
        mittel[s] = summe / N; ok(`${n} ${s}: verlangt das Vorgehen der Stufe`, nichtSchwer === 0, nichtSchwer); ok(`${n} ${s}: schnell genug`, max < 1500, max);
      }
      ok(`${n}: weniger Vorgaben je Stufe`, mittel.leicht > mittel.mittel && mittel.mittel > mittel.schwer, mittel); aus.push([`Vorgaben ${n} × ${n}: ` + Object.values(mittel).map(x => x.toFixed(1)).join(" / "), null]);
      for (const s of ["leicht", "mittel", "schwer"]) for (let i = 0; i < 40; i++) {
        const r = T.mitFehlern(n, s), f = Object.keys(r.f).map(Number), E = T.EINHEIT[n], dreifach = r.vor.map((v, q) => [...E.reihen, ...E.bloecke].filter(u => u.includes(q) && u.some(j => j !== q && r.vor[j] === v)).length === 3);
        if (!gueltig(n, r.l) || f.some(q => r.vor[q] === r.l[q]) || r.vor.some((v, q) => dreifach[q] !== f.includes(q))) { ok(`Fehler ${n} ${s} eindeutig`, false); break; }
      }
    }
    /* Nachrechnen: 4 × 4 mit k Fehlern lässt sich mit k Änderungen nur auf eine Weise richtigstellen (alle 288 Gitter) */
    const alle = []; { const f = Array(16).fill(0), E = [...T.EINHEIT[4].reihen, ...T.EINHEIT[4].bloecke]; const rek = i => { if (i === 16) { alle.push([...f]); return; } for (let v = 1; v < 5; v++) { if (E.some(u => u.includes(i) && u.some(j => j < i && f[j] === v))) continue; f[i] = v; rek(i + 1); f[i] = 0; } }; rek(0); }
    ok("288 Gitter", alle.length === 288, alle.length);
    for (const s of ["leicht", "mittel", "schwer"]) for (let i = 0; i < 60; i++) { const r = T.mitFehlern(4, s), k = Object.keys(r.f).length, nah = alle.filter(l => l.filter((v, q) => v !== r.vor[q]).length <= k); if (nah.length !== 1) { ok("Fehler 4 × 4: nur eine Richtigstellung", false, [s, r.vor]); break; } }
    for (const n of [4, 6]) ok(`Lösungswörter ${n}: lauter verschiedene Buchstaben`, T.WOERTER[n].every(w => w.length === n && new Set(w).size === n), T.WOERTER[n]);
    /* ---------- Einstellungen ---------- */
    const v = d => JSON.stringify(d.items.map(it => it.vor)), um = (d, o) => { Object.assign(d, o); def.gen(d); return d; };
    const d = neu({ n: 2 }), v0 = v(d); um(d, { start: true, kontrolle: true, karten: true }); ok("Hilfen lassen das Rätsel stehen", v(d) === v0); ok("Aufgabenstellung nennt Stern, Kreise und Karten", /Stern/.test(d.anw) && /Kreisen/.test(d.anw) && /Schneide/.test(d.anw), d.anw);
    um(d, { inhalt: "formen" }); ok("Andere Zeichen, gleiches Rätsel", v(d) === v0 && /Form /.test(d.anw) && !/Kreisen/.test(d.anw), d.anw); um(d, { n: 3 }); ok("Mehr Rätsel kommen dazu", v(d).startsWith(v0.slice(0, -1)) && d.items.length === 3); def.gen(d); ok("Neu würfeln ändert", v(d).slice(0, 60) !== v0.slice(0, 60));
    const e = neu({ inhalt: "wort", feld: "6", wort: "Garten" }); ok("Eigenes Lösungswort", e.items.every(it => it.w === "GARTEN")); um(e, { wort: "ANNA" }); ok("Unpassendes Wort wird ersetzt", e.items.every(it => T.WOERTER[6].includes(it.w)));
    const eigen = neu({ anw: "Knobelt zu zweit.", anwEigen: true }); um(eigen, { inhalt: "farben" }); ok("Eigene Aufgabenstellung bleibt", eigen.anw === "Knobelt zu zweit.", eigen.anw);
    for (const g of ["4", "6", "9"]) { const q = neu({ feld: g, eigenAn: true }); ok(`Eigenes Rätsel ${g}: Beispiel geht auf`, q.items.length === 1 && !q.eigenWarn.length && !q.eigenFehl.length, [q.eigenWarn, q.eigenFehl]); }
    const mehr = neu({ eigenAn: true, eigSu: "1 . . .\n. . . .\n. . . .\n. . . ." }), falsch = neu({ eigenAn: true, eigSu: "1 1 . .\n. . . .\n. . . .\n. . . 7" }); ok("Eigene Rätsel: mehrere Lösungen gemeldet", /mehrere/.test(mehr.eigenWarn.join())); ok("Eigene Rätsel: falsche Zeile gemeldet, Blatt bleibt heil", falsch.eigenFehl.length === 1 && falsch.items.length === 1);
    /* ---------- Zeichnen: jede Kombination, volle und halbe Breite ---------- */
    const doc = (a => typeof a === "function" ? a() : a)(ABSpeicher.aktuell), male = (b, w, loes, D = doc) => AB.rendere(b, { ...AB.ctxBaustein(AB.ctxBasis(D), b, w), loes }, 1);
    for (const modus of ["loesen", "fehler", "leer"]) for (const feld of ["4", "6", "9"]) for (const inhalt of ["zahlen", "formen", "farben", "bilder", "wort"]) for (const w of [180, 86, 55]) for (const gr of ["k", "g"]) {
      const b = neu({ modus, feld, inhalt, gr, regel: true, tipp: true, start: true, kontrolle: true, karten: true, steigend: true, frage: true, n: 3 });
      try { const r = male(b, w, false), l = male(b, w, true); if (/NaN|undefined|null/.test(r.svg + l.svg)) throw Error("undefined"); if (Math.abs(r.h - l.h) > .01) throw Error("Lösung anders hoch"); if (modus !== "leer" && r.svg === l.svg) throw Error("keine Lösung"); } catch (x) { ok(`Zeichnen ${modus} ${feld} ${inhalt} ${w}`, false, x.message); }
    }
    /* ---------- kaputte Blätter ---------- */
    for (const items of [null, [], [{}], [{ l: [1], vor: [] }], [{ l: Array(16).fill(9), vor: Array(16).fill(0), z: 0, kr: [] }], "x"]) { const b = neu({}); b.items = items; try { male(b, 180, false); ok("Kaputtes Blatt wird neu gewürfelt", b.items.length > 0); } catch (x) { ok("Kaputtes Blatt", false, x.message); } }
    /* ---------- Sprachen ---------- */
    await AB.sprachDatenLaden(); const saetze = [...T.SAETZE, "Welches Feld hast du zuerst gefunden? Erkläre.", "Zeile", "Spalte", "Block", "Zahlen:", "Formen:", "Farben:", "Bilder:", "Lösung", "Rätsel", "Falsche Felder:", "Summe der Kreise:"], fehlt = saetze.flatMap(s => AB.SPRACHEN.filter(([c]) => !AB.uebersetze(s, c)?.voll).map(([c]) => c + ": " + s));
    ok("Alle Sätze in allen Sprachen", !fehlt.length, fehlt.slice(0, 5));
    return aus;
  });
  for (const [was, ja, info] of erg) ja === null ? console.log(was) : ok(was, ja, info);
  /* ---------- Bedienung im Editor ---------- */
  await p.evaluate(() => { const o = { bubbles: true, cancelable: true, button: 0, pointerId: 1, pointerType: "mouse", clientX: 50, clientY: 50 }, e = [...document.querySelectorAll("#abBib .ab-bib-el")].find(x => x.dataset.typ === "sudoku"); e.dispatchEvent(new PointerEvent("pointerdown", o)); document.dispatchEvent(new PointerEvent("pointerup", o)); }); await p.waitForTimeout(500);
  const B = () => p.evaluate(() => { const a = ABSpeicher.aktuell; return (typeof a === "function" ? a() : a).bs.find(b => b.typ === "sudoku"); });
  const zone = async (q, i) => p.locator(".ab-bs[data-id] .ab-zone.klick").nth(q * 16 + i);
  let b = await B(); ok("Baustein steht in der Liste", !!b); const leer = b.items[0].vor.indexOf(0);
  await (await zone(0, leer)).click(); await p.waitForTimeout(300); b = await B(); ok("Klick gibt ein Feld vor", b.items[0].vor[leer] === b.items[0].l[leer]);
  await (await zone(0, leer)).click(); await p.waitForTimeout(300); b = await B(); ok("Zweiter Klick leert es wieder", b.items[0].vor[leer] === 0);
  /* so lange leeren, bis es nicht mehr geht: Das Rätsel bleibt eindeutig */
  for (let i = 0; i < 16; i++) if ((await B()).items[0].vor[i]) { await (await zone(0, i)).click(); await p.waitForTimeout(60); }
  ok("Leeren hält das Rätsel eindeutig", await p.evaluate(v => AB.sudoku.suche(4, v).z === 1, (await B()).items[0].vor)); ok("Hinweis, wenn ein Feld bleiben muss", await p.locator(".ab-meldung", { hasText: "mehrere Lösungen" }).count() > 0);
  await p.mouse.click(700, 860); await p.waitForTimeout(200); await p.evaluate(() => { document.querySelector(".ab-bs.gewaehlt") && document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true })); }); await p.waitForTimeout(200);
  if (!await p.locator(".ab-bs.gewaehlt").count()) { const vor = JSON.stringify((await B()).items); await (await zone(1, 0)).click(); await p.waitForTimeout(300); ok("Erster Klick wählt nur aus", JSON.stringify((await B()).items) === vor); } else ok("Auswahl aufheben", false);
  await br.close(); console.log(`${gut} bestanden, ${fehler} fehlgeschlagen`); process.exit(fehler ? 1 : 0);
})();
