/* Pilze, Entwicklungsreihen und Strandtiere (js/artenstimmen.js, daten/arten/pilze.json und tiere.json), mit nachgestellten Fotos, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/pilze_entwicklung_test.js */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const lies = n => JSON.parse(fs.readFileSync(path.join(__dirname, `../../daten/arten/${n}.json`)));
const PILZE = lies("pilze"), TIERE = lies("tiere");

for (const [name, d] of [["Pilze", PILZE], ["Tiere", TIERE]]) {
  const gr = new Set(d.gruppen.map(g => g[0])), ids = d.arten.flatMap(a => a.fotos.map(f => f.id));
  const schlecht = d.arten.filter(a => !a.g.length || a.g.some(g => !gr.has(g)) || a.fotos.length < 2 || a.fotos.some(f => !f.w || !/^CC(0| BY 4\.0)$/.test(f.l) || !/^https:\/\/www\.inaturalist\.org\//.test(f.o))).map(a => a.name);
  pruefe(`${name}: jedes Foto mit Urheber, Lizenz und Original, jede Art in einer Gruppe ${schlecht}`, !schlecht.length);
  pruefe(`${name}: keine Art und kein Foto doppelt`, new Set(ids).size === ids.length && new Set(d.arten.map(a => a.latein)).size === d.arten.length);
  const leer = d.gruppen.filter(g => d.arten.filter(a => a.g.includes(g[0])).length < 3).map(g => g[1]); pruefe(`${name}: keine Gruppe mit weniger als drei Arten ${leer}`, !leer.length);
}
const R = TIERE.arten.filter(a => a.folge);
pruefe("Entwicklungsreihen: mindestens drei Fotos, Beschriftung wie am Foto, Gruppe stimmt", R.length > 9 && R.every(a => a.g.includes("entwicklung") && a.folge.filter(x => x[0] != null).length > 2 && a.folge.at(-1)[0] === 0
  && a.folge.every(([j, n]) => !j || a.fotos[j].was === n)) && TIERE.arten.every(a => a.folge || !a.g.includes("entwicklung")));
pruefe("giftige Pilze: Warnung und Gruppe passen zusammen", PILZE.arten.every(a => !!a.gift === a.g.includes("giftig")));
pruefe("nirgends steht „essbar“", !/essbar|speisepilz/i.test(JSON.stringify(PILZE)));

(async () => {
  const b = await chromium.launch();
  const seite = async (weg, groesse = { width: 1280, height: 860 }) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => /inaturalist-open-data/.test(r.request().url()) ? r.fulfill({ contentType: "image/png", headers: { "Access-Control-Allow-Origin": "*" }, body: BILD }) : r.abort());
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector("#medPlatz", { state: "attached", timeout: 30000 }); return p;
  };
  const hin = async (p, id) => { const r = p.locator(`[data-med="${id}"]`); if (await r.count()) await r.click(); await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.waitForSelector(`#med-${id} .ast-k`); };
  const T = "#med-tiere ", P = "#med-pilze ", chips = (p, w) => p.locator(w + ".pfo-chips button").evaluateAll(l => l.map(x => x.dataset.g));

  const teil1 = (async () => {
    const p = await seite("sachunterricht/wald"); pruefe("Wald: Pilze haben einen Knopf in der Mediathek", await p.locator('#medPlatz [data-med="pilze"]').count() === 1);
    await p.fill("#medPlatz .med-suche input", "Knollenblätter"); await p.waitForSelector("#med-alles .med-k:has-text(\"Grüner Knollen\")"); pruefe("gemeinsame Suche findet den Pilz und warnt", /Foto, tödlich giftig/.test(await p.locator("#med-alles .med-k", { hasText: "Grüner Knollen" }).first().textContent())); await p.fill("#medPlatz .med-suche input", ""); await p.waitForTimeout(500); await hin(p, "pilze");
    pruefe("Hinweis zu Speisepilzen steht da", /Nicht zum Bestimmen/.test(await p.textContent(P + ".ast-hinweis")) && await p.isVisible(P + ".ast-hinweis"));
    const k = p.locator(P + ".ast-k", { hasText: "Fliegenpilz" }); pruefe("Kachel warnt", await k.locator(".ast-gift").textContent() === "giftig");
    await k.locator(".pfo-k").click(); await p.waitForSelector(".artv-marken .giftig"); pruefe("die Ansicht warnt, Hinweis zu Speisepilzen steht dabei", await p.isVisible(".artv-marken .giftig") && /Nicht zum Bestimmen/.test(await p.textContent(".artv")));
    await p.hover(".artv figure"); await p.click(".artv figure [data-nimm]"); await p.waitForSelector(".artv figure .pfo-plus.an"); pruefe("Pilz aufs Blatt, mit Quelle", await p.evaluate(() => { const l = ABSpeicher.aktuell().bs; return l.length === 1 && /inaturalist/.test(l[0].bq.u); }));
    await p.click(".artv figure [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']"); pruefe("Pilz an die Tafel", await p.textContent(".kw-bi-titel") === "Fliegenpilz" && /CC.*inaturalist/.test(await p.textContent(".kw-bi-nachweis")));
    await p.click('[data-t="wahl"]'); pruefe("Pilze stehen im Tafeltool zur Wahl", await p.locator('.kw-bi-quellen [data-fremd="artenstimmen-pilze"]').count() === 1);
    const q = await seite("schulgarten/boden-kompost"); await hin(q, "pilze"); pruefe("Boden und Kompost: Zersetzer sind offen", await q.getAttribute(P + '[data-g="zersetzer"]', "aria-pressed") === "true");
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/insekten-bienen"); await hin(p, "tiere");
    pruefe("Insekten: Entwicklung steht gleich dahinter", (await chips(p, T)).slice(0, 3).join() === ",insekten,entwicklung");
    await p.click(T + '[data-g="entwicklung"]'); pruefe("Kachel nennt die Stadien", await p.locator(T + ".ast-k", { hasText: "Tagpfauenauge" }).locator(".ast-stadien").textContent() === "Eier, Raupe, Puppe, Falter");
    await p.locator(T + ".pfo-k", { hasText: "Tagpfauenauge" }).click(); await p.click('.artv [data-reiter="folge"]');
    await p.locator(".artv-folge button").nth(1).click(); pruefe("Stadium antippen zeigt das Foto", await p.textContent(".artv-unter b") === "Raupe");
    await p.click('.artv [data-reihe="blatt"]'); await p.waitForSelector('.artv-knoepfe a[href="#/arbeitsblatt"]');
    const x = await p.evaluate(() => { const [b, ...rest] = ABSpeicher.aktuell().bs; return { rest: rest.length, typ: b.typ, modus: b.modus, ws: b.wortspeicher, n: b.anzahl, reihe: b.reihe, q: b.bilder.map(f => f.bq?.u || "") }; });
    pruefe("Reihe aufs Blatt: ein Baustein zum Ordnen, jedes Bild mit eigener Quelle", !x.rest && x.typ === "bildergeschichte" && x.modus === "ordnen" && x.n === 4 && x.ws === "Eier, Falter, Puppe, Raupe" && new Set(x.q).size === 4 && x.q.every(u => /inaturalist/.test(u)));
    await p.click('.artv [data-reihe="tafel"]'); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']"); const titel = [await p.textContent(".kw-bi-titel")];
    for (let i = 0; i < 3; i++) { await p.click('[data-t="vor"]'); await p.waitForFunction(t => document.querySelector(".kw-bi-titel")?.textContent !== t, titel.at(-1)); titel.push(await p.textContent(".kw-bi-titel")); }
    pruefe("Reihe an die Tafel: Pfeile führen vom Ei zum Falter", titel.join() === "Eier,Raupe,Puppe,Falter".split(",").map(s => "Tagpfauenauge: " + s).join());
    const q = await seite("sachunterricht/amphibien"); await hin(q, "tiere"); await q.click(T + '[data-g="entwicklung"]'); await q.locator(T + ".pfo-k", { hasText: "Bergmolch" }).click(); await q.click('.artv [data-reiter="folge"]');
    pruefe("fehlendes Stadium wird benannt, nicht verschwiegen", /kein freies Foto\s*Eier/.test(await q.textContent(".artv-folge")));
  })();
  const teil3 = (async () => {
    const p = await seite("sachunterricht/meer-kueste"); await hin(p, "tiere"); pruefe("Meer: Muscheln, Krebse und Quallen stehen vorn", (await chips(p, T)).slice(0, 5).join() === ",meer,muscheln,krebse,quallen");
    await p.click(T + '[data-g="muscheln"]'); pruefe("Muscheln und Schnecken", await p.locator(T + ".ast-k", { hasText: "Miesmuschel" }).count() === 1);
    for (const [name, g] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const q = await seite("sachunterricht/insekten-bienen", g); await hin(q, "tiere"); await q.click(T + '[data-g="entwicklung"]'); await q.locator(T + ".pfo-k", { hasText: "Marienkäfer" }).click(); await q.click('.artv [data-reiter="folge"]');
      pruefe(name + ": Reihe und Knöpfe passen", await q.evaluate(() => { const w = document.querySelector(".artv"); return document.documentElement.scrollWidth <= innerWidth && [...w.querySelectorAll(".artv-folge li, .artv-knoepfe .knopf, .artv-folge b")].every(x => x.getBoundingClientRect().right <= innerWidth && x.scrollWidth <= x.clientWidth + 1); }));
    }
  })();
  await Promise.all([teil1, teil2, teil3]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
