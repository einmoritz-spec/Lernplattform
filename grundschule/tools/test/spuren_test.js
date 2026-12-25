/* Tierspuren (daten/arten/spuren.json, js/artenstimmen.js) auf der Themenseite, aufs Arbeitsblatt und an die Tafel, mit nachgestellten Fotos, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/spuren_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
(async () => {
  const b = await chromium.launch();
  const seite = async (weg, groesse = { width: 1280, height: 860 }) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => /inaturalist-open-data/.test(r.request().url()) ? r.fulfill({ contentType: "image/png", headers: { "Access-Control-Allow-Origin": "*" }, body: BILD }) : r.abort());
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 }); return p;
  };
  const S = "#nat-spuren ", F = "#artenstimmen ";
  const hin = async p => { await p.locator("#naturPlatz").scrollIntoViewIfNeeded(); if (await p.locator('[data-nat="spuren"]').count()) await p.click('[data-nat="spuren"]'); await p.waitForSelector(S + ".ast-k"); };
  const teil1 = (async () => {
    const p = await seite("sachunterricht/tiere-winter"); await hin(p);
    const d = await p.evaluate(async () => (await fetch("daten/arten/spuren.json")).json()), gr = new Set(d.gruppen.map(g => g[0])), ids = d.arten.flatMap(a => a.fotos.map(f => f.id));
    const schlecht = d.arten.filter(a => !a.fotos.length || a.g.some(g => !gr.has(g)) || a.fotos.some(f => !f.was || !f.w || !/^CC(0| BY 4\.0)$/.test(f.l) || !/^https:\/\/www\.inaturalist\.org\/observations\/\d+$/.test(f.o) || !f.g.length || f.g.some(g => !a.g.includes(g)))).map(a => a.name);
    pruefe("Daten: jedes Foto mit Aufschrift, Gruppe, Urheber, Lizenz und Original " + schlecht, !schlecht.length && new Set(ids).size === ids.length);
    pruefe("jede Gruppe ist gefüllt, jedes Thema öffnet eine", d.gruppen.every(g => d.arten.some(a => a.g.includes(g[0]))) && await p.evaluate(g => Object.values(Artenstimmen.SAMMLUNG.spuren.themen).every(x => !x || g.includes(x)), [...gr]));
    const fremd = await p.evaluate(async l => { const n = []; for (const s of ["tiere", "voegel"]) n.push(...(await (await fetch(`daten/arten/${s}.json`)).json()).arten); return l.filter(a => n.some(x => x.name === a.name && x.latein !== a.latein)).map(a => a.name); }, d.arten); pruefe("gleiches Tier, gleicher lateinischer Name " + fremd, !fremd.length);
    pruefe("Winter: nur Spuren im Schnee auf den Kacheln", (await p.locator(S + ".was").allTextContents()).every(t => /Schnee|Kot|See|Baum/.test(t)) && await p.getAttribute(S + '[data-g="schnee"]', "aria-pressed") === "true");
    await p.click(S + '[data-g="federn"]'); pruefe("Gruppe Federn zeigt Federn", (await p.locator(S + ".was").allTextContents()).every(t => /[Ff]eder/.test(t)));
    await p.locator(S + ".pfo-k", { hasText: "Buntspecht" }).click(); pruefe("und die Großansicht beginnt damit", await p.textContent(S + ".ast-foto b") === "Feder");
    await p.click(S + ".pfo-zurueck"); await p.fill(S + ".pfo-suche input", "gewölle"); await p.waitForTimeout(200);
    pruefe("Suche findet, was zu sehen ist", await p.locator(S + ".ast-k").count() === 3 && (await p.locator(S + ".was").allTextContents()).every(t => /Gewölle/.test(t)));
    await p.fill(S + ".pfo-suche input", "biber"); await p.waitForTimeout(200); await p.click(S + ".pfo-plus"); await p.waitForSelector(S + ".pfo-plus.an");
    const l = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(x => x.typ === "bild")); pruefe("Kachel aufs Blatt, mit Quelle", l.length === 1 && l[0].src.startsWith("data:image/") && l[0].bq.u.includes("inaturalist") && !!l[0].bq.w && /^CC/.test(l[0].bq.l));
    await p.click(S + ".pfo-k"); await p.click(S + "[data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("an die Tafel: Tier, Spur und Nachweis", /^Biber: ./.test(await p.textContent(".kw-bi-titel")) && /CC.*inaturalist\.org/.test(await p.textContent(".kw-bi-nachweis")));
    await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="artenstimmen-spuren"]'); await p.waitForSelector(F + ".ast-k");
    await p.locator(F + ".pfo-k", { hasText: "Dachs" }).first().click(); await p.click(F + ".pfo-haupt"); await p.waitForFunction(() => /^Dachs: /.test(document.querySelector(".kw-bi-titel")?.textContent)); pruefe("im Tafeltool ausgesucht", await p.isHidden("#artenstimmen"));
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/voegel"); await hin(p); await p.locator(S + ".pfo-k", { hasText: "Eichelhäher" }).click(); await p.click(S + '[data-paar="voegel"]'); await p.waitForSelector("#nat-voegel .pfo-seite h3");
    pruefe("von der Feder zum Vogel", await p.textContent("#nat-voegel .pfo-seite h3") === "Eichelhäher"); await p.click('#nat-voegel [data-paar="spuren"]'); await p.waitForFunction(() => document.querySelector("#nat-spuren .pfo-seite h3")?.textContent === "Eichelhäher"); pruefe("und zurück", true);
  })();
  const teil3 = (async () => {
    for (const [name, g] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const p = await seite("sachunterricht/saeugetiere-am-wasser", g); await hin(p); await p.locator(S + ".pfo-k", { hasText: "Nutria" }).click(); await p.click(S + '[data-b="2"]').catch(() => {}); await p.waitForSelector(S + ".ast-foto b");
      pruefe(name + ": nichts ragt aus dem Kasten", await p.evaluate(() => { const w = document.querySelector("#nat-spuren .pfo.ein"), r = w.getBoundingClientRect().right; return r <= innerWidth && [...w.querySelectorAll(".pfo-buehne, .pfo-tun .knopf, .ast-foto, .ast-foto button")].every(x => x.getBoundingClientRect().right <= r + 1); }));
    }
  })();
  await Promise.all([teil1, teil2, teil3]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
