/* Sammlung „Früher und heute“ (js/artenstimmen.js, tools/frueher.py): Zeitreihen auf der Themenseite, aufs Arbeitsblatt und an die Tafel, ohne fremde Server.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/frueher_test.js
   BILDER=<Ordner> legt dort Bildschirmfotos ab. */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "../../");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", ZIEL = process.env.BILDER;
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const D = JSON.parse(fs.readFileSync(W + "daten/arten/frueher.json")), jahr = s => +/\d{4}/.exec(s)[0], E = "#med-frueher ";
(async () => {
  const gr = new Set(D.gruppen.map(g => g[0])), alle = D.arten.flatMap(a => a.fotos);
  const schlecht = D.arten.filter(a => !a.x || !a.kx || a.g.some(g => !gr.has(g)) || !a.fotos.length || a.fotos.some((f, i) => !f.w || /undefined|Unknown|\[/.test(f.w) || !/^(CC0|CC BY(-SA)? \d\.\d.*|gemeinfrei)$/.test(f.l) || !f.o.startsWith("https://commons.wikimedia.org/") || !fs.existsSync(W + "bilder/" + f.n) || (i && jahr(f.was) < jahr(a.fotos[i - 1].was)))).map(a => a.name);
  pruefe(`jedes Thema mit Text, Klexikon, Urheber, Lizenz und Fotos vom ältesten zum neuesten ${schlecht}`, D.arten.length > 40 && !schlecht.length);
  const jahrFehlt = D.arten.filter(a => (a.x.match(/\b(19|20)\d\d\b/g) || []).some(j => !a.fotos.some(f => f.was.includes(j)))).map(a => a.name);
  pruefe(`Texte nennen nur Jahre, zu denen es ein Foto gibt ${jahrFehlt}`, !jahrFehlt.length);
  pruefe("keine Gruppe leer, nichts doppelt", [...gr].every(g => D.arten.some(a => a.g.includes(g))) && new Set(D.arten.map(a => a.latein)).size === D.arten.length && new Set(alle.map(f => f.n)).size === alle.length);
  const b = await chromium.launch();
  const seite = async (thema, viewport, dunkel) => {
    const c = await b.newContext({ viewport, serviceWorkers: "block", colorScheme: dunkel ? "dark" : "light", deviceScaleFactor: ZIEL ? 2 : 1 }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => r.abort());
    await p.goto(BASIS + "#/thema/sachunterricht/" + thema); await p.waitForSelector(".med", { timeout: 30000 });
    if (dunkel) await p.evaluate(() => document.documentElement.classList.add("gs-dunkel")); await p.click("[data-med=frueher]"); await p.evaluate(() => document.querySelector(".med").scrollIntoView()); await p.waitForSelector(E + ".ast-k"); return p;
  };
  const foto = async (p, name, s = ".med") => { if (ZIEL) { await p.waitForTimeout(800); await (s ? p.locator(s) : p).screenshot({ path: path.join(ZIEL, name + ".png") }); } };
  const oeffne = async (p, name) => { await p.fill(".med-suche input", name); await p.waitForTimeout(700); if (!await p.locator(E + ".ast-text").count()) await p.locator(E + ".pfo-k").filter({ has: p.locator("b", { hasText: new RegExp(`^${name}$`) }) }).click(); await p.waitForSelector(E + ".ast-folge"); };
  for (const [thema, g] of [["frueher-heute", ""], ["ortsgeschichte", "orte"], ["lebensgeschichte", "kindheit"], ["erfindungen", "technik"]]) {
    const p = await seite(thema, { width: 1280, height: 900 });
    pruefe(`${thema}: steht gleich nach „Alles“, richtige Gruppe offen`, await p.locator("[data-med]").nth(1).getAttribute("data-med") === "frueher" && await p.locator(E + ".pfo-chips .an").getAttribute("data-g") === g);
    pruefe(`${thema}: Bilder laden`, await p.waitForFunction(E => { const l = [...document.querySelectorAll(E + ".pfo-bild img")].slice(0, 4); return l.length && l.every(i => i.complete && i.naturalWidth > 20); }, E, { timeout: 8000 }).then(() => true, () => false));
    await foto(p, thema);
    if (thema === "frueher-heute") {
      const a = D.arten.find(a => a.name === "Wäsche waschen"); await oeffne(p, a.name);
      pruefe("Kachel und Großansicht zeigen die Jahre", (await p.textContent(E + ".pfo-gkopf")).includes(a.latein) && await p.locator(E + ".ast-folge li").count() === 3 && await p.locator(E + ".pfo-streifen").count() === 0);
      pruefe("Nachweis mit Bundesarchiv und Signatur", /Bundesarchiv, B 145 Bild-F\d+-\d+ \/ .+, CC BY-SA 3\.0 de/.test(await p.textContent(E + ".ast-foto"))); await foto(p, "waschen");
      await p.click(E + '[data-reihe="blatt"]'); await p.waitForSelector(E + ".ast-reihe .pfo-drauf");
      const [r] = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bildergeschichte"));
      pruefe("Zeitreihe aufs Blatt: Jahre als Wörter, eigene Anweisung, Quelle je Bild", r.wortspeicher === "1957, 1961, 2023" && /älteste/.test(r.anw) && r.bilder.every((x, i) => x.bq.w === a.fotos[i].w));
      await p.click(E + ".pfo-buehne [data-nimm]"); await p.waitForSelector(E + ".pfo-buehne .an");
      const [e] = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bild")); pruefe("einzelnes Foto aufs Blatt, mit Quelle", e.src.startsWith("data:image/") && e.bq.u === a.fotos[0].o);
      await p.click(E + '[data-reihe="tafel"]'); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
      pruefe("Zeitreihe an die Tafel, ältestes Bild zuerst, mit Nachweis", await p.textContent(".kw-bi-titel") === "Wäsche waschen: 1957" && /Bundesarchiv/.test(await p.textContent(".kw-bi-nachweis"))); await foto(p, "tafel", null);
      await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="artenstimmen-frueher"]'); await p.waitForSelector("#artenstimmen .ast-k"); pruefe("steht im Tafeltool zur Wahl", true); await foto(p, "tafel-wahl", null);
      if (ZIEL) { await p.goto(BASIS + "#/arbeitsblatt"); await p.waitForTimeout(2500); await foto(p, "blatt", null); }
    }
    await p.context().close();
  }
  for (const [g, w, h] of [["handy", 390, 844], ["tablet", 820, 1180]]) {
    const q = await seite("frueher-heute", { width: w, height: h }, g === "tablet"); await foto(q, g); await oeffne(q, "Telefonieren"); await foto(q, g + "-gross");
    pruefe(`${g}: nichts ragt aus dem Kasten`, await q.evaluate(E => { const k = document.querySelector(E + ".pfo.ein"), r = k.getBoundingClientRect().right; return r <= innerWidth && [...k.querySelectorAll(".pfo-buehne, .knopf, .ast-foto, .ast-text, .ast-folge li")].every(x => x.getBoundingClientRect().right <= r + 1); }, E));
    await q.context().close();
  }
  await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
