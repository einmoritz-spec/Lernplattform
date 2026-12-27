/* Kleine Schwächen der Bausteine (27.12.2026): Buchstabensalat mit gleichmäßigem Raster, lesbare Beschriftungen,
   verständliche Aufgabenstellung beim Wortfeld.
   Aufruf: node grundschule/tools/test/lesbar_test.js [URL]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/#/arbeitsblatt";
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info ? " (" + JSON.stringify(info) + ")" : "")); };
(async () => {
  const br = await chromium.launch(), p = await (await br.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block" })).newPage();
  p.on("pageerror", e => ok("Skriptfehler", false, e.message));
  await p.goto(URL_); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(800);
  const erg = await p.evaluate(async () => {
    const aus = [], ok = (was, ja, info) => aus.push([was, !!ja, info]), PT = AB.PT, doc = (a => typeof a === "function" ? a() : a)(ABSpeicher.aktuell);
    const neu = (typ, o) => { const def = AB.B[typ], d = { id: "x", typ, ...def.neu(), ...o }; def.gen?.(d); return d; };
    const male = (d, w = 180, loes = false) => AB.B[d.typ].render(d, { ...AB.ctxBaustein(AB.ctxBasis(doc), d, w), loes });
    const dom = svg => new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`, "text/html");
    const zahl = (e, k) => parseFloat(e.getAttribute(k));
    /* Schriftgröße in Punkt je Textstück */
    const texte = svg => [...dom(svg).querySelectorAll("text")].map(t => ({ t: t.textContent.trim(), pt: zahl(t, "font-size") / PT })).filter(x => x.t);
    const listen = ["Schule, Tafel, Pause, Freund, Hefte, Stifte", "Ei, Schmetterling, Hund, Regenwurm, Kuh, Eichhörnchen, Maus, Igel, Blaumeise", "Schmetterling", "Oma, Donaudampfschifffahrt"];
    for (const woerter of listen) for (const w of [180, 86, 55]) for (const sp of ["0", "1", "2", "3", "4"]) for (const purzel of ["buchstaben", "silben"]) for (const kaertchen of [true, false]) {
      const name = `Salat ${woerter.slice(0, 20)} ${w} mm, ${sp} je Zeile, ${purzel}, Kärtchen ${kaertchen}`, r = male(neu("buchstabensalat", { woerter, sp, purzel, kaertchen }), w), m = dom(r.svg);
      if (/NaN|undefined/.test(r.svg)) { ok(name + ": gezeichnet", false); continue; }
      const gr = new Set(texte(r.svg).map(x => x.pt.toFixed(1))); ok(name + ": alle Buchstaben gleich groß", gr.size === 1, [...gr]);
      const felder = [...m.querySelectorAll("rect[data-item]")].map(e => ({ x: zahl(e, "x"), b: zahl(e, "width"), y: zahl(e, "y") }));
      ok(name + ": jedes Wort einmal", felder.length === woerter.split(",").length);
      const karten = [...m.querySelectorAll("rect:not([data-item])")].filter(e => !e.closest("g")).map(e => zahl(e, "x") + zahl(e, "width"));
      if (kaertchen && !(w === 55 && /Donau|Schmett/.test(woerter))) ok(name + ": passt in die Breite", Math.max(...karten) <= w + .1, Math.max(...karten));
      for (const y of new Set(felder.map(f => f.y))) { const z = felder.filter(f => f.y === y).sort((a, b) => a.x - b.x); ok(name + ": nichts überdeckt sich", z.every((f, i) => !i || f.x >= z[i - 1].x + z[i - 1].b) && z.at(-1).x + z.at(-1).b <= w + .1); }
    }
    { const g = texte(male(neu("buchstabensalat", { woerter: "Schule, Tafel, Freund, Schmetterling, Hefte, Stifte, Maus" })).svg)[0].pt; ok("Salat: Auto verkleinert höchstens wenig", g >= AB.ctxBasis(doc).size * .88 - .1, g); }
    /* Beschriftungen (Quellenangaben dürfen klein sein) */
    const klein = (d, min, w) => texte(male(d, w).svg).filter(x => x.pt < min - .05);
    for (const felder of ["6", "10", "12"]) for (const farbig of [true, false]) {
      for (const groesse of ["ganz", "halb"]) ok(`Naturschatzkiste ${groesse} ${felder}: Farbnamen lesbar`, !klein(neu("waldspiel", { groesse, felder, farbig }), 8).length, klein(neu("waldspiel", { groesse, felder, farbig }), 8).slice(0, 3));
      const k = klein(neu("waldspiel", { groesse: "viertel", felder, farbig }), 6); ok(`Naturschatzkiste viertel ${felder}`, !k.length, k.slice(0, 3));
    }
    for (const modus of ["vogel", "gebaeude", "serie"]) { const l = texte(male(neu("scheinwirklich", { modus, gleich: true, mehr: true })).svg).filter(x => /^(Auf dem Schein|In Wirklichkeit|Europa-Serie|Neue Serie|Wo |Wie |Wer |Was |Das ist|Vorderseite|Größe)/.test(x.t) && x.t !== "Europa-Serie:"); ok(`Schein und Wirklichkeit ${modus}: Beschriftungen`, l.length > 3 && l.every(x => x.pt >= 9), l); }
    ok("Lesespur: „Start“ lesbar", texte(male(neu("lesespur", {})).svg).some(x => x.t === "Start" && x.pt >= 9));
    { const l = texte(male(neu("kraeuter", { modus: "spiralebild", items: ["Schnittlauch", "Majoran"] })).svg).filter(x => /[a-zß]{4}/.test(x.t)); ok("Kräuterspirale: Namen lesbar", l.every(x => x.pt >= 7.7), l.filter(x => x.pt < 7.7));
      const ks = [...dom(male(neu("kraeuter", { modus: "spiralebild", items: ["Schnittlauch", "Majoran"] })).svg).querySelectorAll('rect[width="6.4"]')].map(e => [zahl(e, "x"), zahl(e, "y")]); ok("Kräuterspirale: Kreise überdecken sich nicht", ks.length === 2 && Math.hypot(ks[0][0] - ks[1][0], ks[0][1] - ks[1][1]) > 6.8, ks); }
    /* Wortfeld */
    const a = neu("wortfeld", {}), b = neu("wortfeld", { vorgeben: true }), alt = neu("wortfeld", { anw: "Finde Wörter, die besser passen." }), eigen = neu("wortfeld", { anw: "Sammelt Wörter.", anwEigen: true });
    ok("Wortfeld nennt das Wort in der Mitte", /Wort in der Mitte/.test(a.anw) && /Wort in der Mitte/.test(b.anw) && a.anw !== b.anw, [a.anw, b.anw]); ok("Alte Standard-Aufgabe wird ersetzt", alt.anw === a.anw); ok("Eigene Aufgabe bleibt", eigen.anw === "Sammelt Wörter.");
    await AB.sprachDatenLaden(); const fehlt = [a.anw, b.anw].flatMap(s => AB.SPRACHEN.filter(([c]) => c && c !== "de" && !AB.uebersetze(s, c)?.voll).map(([c]) => c + ": " + s)); ok("Wortfeld in allen Sprachen", !fehlt.length, fehlt.slice(0, 5));
    return aus;
  });
  for (const e of erg) ok(...e);
  await br.close(); console.log(`${gut} gut, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
