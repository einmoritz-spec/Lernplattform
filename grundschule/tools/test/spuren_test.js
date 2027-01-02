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
  const S = "#med-spuren ", F = "#artenstimmen ";
  const hin = async p => { await p.locator("#medPlatz").scrollIntoViewIfNeeded(); if (await p.locator('[data-med="spuren"]').count()) await p.click('[data-med="spuren"]'); await p.waitForSelector(S + ".ast-k"); };
  const teil1 = (async () => {
    const p = await seite("sachunterricht/tiere-winter"); await hin(p);
    const d = await p.evaluate(async () => (await fetch("daten/arten/spuren.json")).json()), gr = new Set(d.gruppen.map(g => g[0])), ids = d.arten.flatMap(a => a.fotos.map(f => f.id));
    const schlecht = d.arten.filter(a => !a.fotos.length || a.g.some(g => !gr.has(g)) || a.fotos.some(f => !f.was || !f.w || !/^CC(0| BY 4\.0)$/.test(f.l) || !/^https:\/\/www\.inaturalist\.org\/observations\/\d+$/.test(f.o) || !f.g.length || f.g.some(g => !a.g.includes(g)))).map(a => a.name);
    pruefe("Daten: jedes Foto mit Aufschrift, Gruppe, Urheber, Lizenz und Original " + schlecht, !schlecht.length && new Set(ids).size === ids.length);
    pruefe("jede Gruppe ist gefüllt, jedes Thema öffnet eine", d.gruppen.every(g => d.arten.some(a => a.g.includes(g[0]))) && await p.evaluate(g => Object.values(Artenstimmen.SAMMLUNG.spuren.themen).every(x => !x || g.includes(x)), [...gr]));
    const fremd = await p.evaluate(async l => { const n = []; for (const s of ["tiere", "voegel"]) n.push(...(await (await fetch(`daten/arten/${s}.json`)).json()).arten); return l.filter(a => n.some(x => x.name === a.name && x.latein !== a.latein)).map(a => a.name); }, d.arten); pruefe("gleiches Tier, gleicher lateinischer Name " + fremd, !fremd.length);
    pruefe("Winter: nur Spuren im Schnee auf den Kacheln", (await p.locator(S + ".was").allTextContents()).every(t => /Schnee|Kot|See|Baum/.test(t)) && await p.getAttribute(S + '[data-g="schnee"]', "aria-pressed") === "true");
    await p.click(S + '[data-g="federn"]'); pruefe("Gruppe Federn zeigt Federn", (await p.locator(S + ".was").allTextContents()).every(t => /[Ff]eder/.test(t)));
    await p.locator(S + ".pfo-k", { hasText: "Buntspecht" }).click(); await p.waitForSelector(".artv-reiter button", { state: "attached" }); await p.waitForSelector(".artv-unter b"); pruefe("und die Ansicht beginnt damit", await p.textContent(".artv-unter b") === "Feder");
    await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" }); await p.fill(".med-suche input", "gewölle"); await p.waitForTimeout(900);
    pruefe("Suche findet, was zu sehen ist", await p.locator(S + ".ast-k").count() === 3 && (await p.locator(S + ".was").allTextContents()).every(t => /Gewölle/.test(t)));
    await p.fill(".med-suche input", ""); await p.waitForTimeout(900); await p.click(S + '[data-g=""]'); const bk = p.locator(S + ".ast-k", { hasText: "Biber" }); await bk.locator("[data-nimm]").click(); await p.waitForSelector(S + ".pfo-plus.an");
    const l = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(x => x.typ === "bild")); pruefe("Kachel aufs Blatt, mit Quelle", l.length === 1 && l[0].src.startsWith("data:image/") && l[0].bq.u.includes("inaturalist") && !!l[0].bq.w && /^CC/.test(l[0].bq.l));
    await bk.locator(".pfo-k").click(); await p.waitForSelector(".artv figure [data-tafel]", { state: "attached" }); await p.hover(".artv figure"); await p.click(".artv figure [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("an die Tafel: Tier, Spur und Nachweis", /^Biber: ./.test(await p.textContent(".kw-bi-titel")) && /CC.*inaturalist\.org/.test(await p.textContent(".kw-bi-nachweis")));
    await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="artenstimmen-spuren"]'); await p.waitForSelector(F + ".ast-k");
    await p.locator(F + ".pfo-k", { hasText: "Dachs" }).first().click(); await p.click(F + ".pfo-haupt"); await p.waitForFunction(() => /^Dachs: /.test(document.querySelector(".kw-bi-titel")?.textContent)); pruefe("im Tafeltool ausgesucht", await p.isHidden("#artenstimmen"));
  })();
  const teil4 = (async () => {
    const p = await seite("sachunterricht/voegel"); await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.waitForSelector(".med-k"); await p.fill(".med-suche input", "gewölle"); const k = p.locator(".med-k", { has: p.locator('b:text-is("Waldkauz")') });
    await k.locator("[data-teil]", { hasText: "Spur" }).first().click(); await p.waitForSelector('.artv [data-satz="spuren"].an'); pruefe("Suche in „Alles“ führt zum passenden Foto", /Gewölle/.test(await p.textContent(".artv-unter b")));
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/voegel"); await hin(p); await p.locator(S + ".pfo-k", { hasText: "Eichelhäher" }).click(); await p.waitForSelector('.artv [data-satz="spuren"].an');
    await p.click('.artv [data-satz="fotos"]'); await p.waitForSelector(".artv :is(.artv-ruf, .artv-ton)"); pruefe("von der Feder zum Vogel, mit Stimmen", /Eichelhäher/.test(await p.textContent(".artv h2")) && await p.locator(".artv :is(.artv-ruf, .artv-ton)").count() > 0); await p.click('.artv [data-satz="spuren"]'); pruefe("und zurück", await p.isVisible(".artv-unter b"));
  })();
  const teil3 = (async () => {
    for (const [name, g] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const p = await seite("sachunterricht/saeugetiere-am-wasser", g); await hin(p); await p.locator(S + ".pfo-k", { hasText: "Nutria" }).click(); await p.waitForSelector(".artv-unter b"); await p.locator('.artv [data-bild="2"]').click({ timeout: 1500 }).catch(() => {});
      pruefe(name + ": nichts ragt aus dem Kasten", await p.evaluate(() => { const w = document.querySelector(".artv"); return document.documentElement.scrollWidth <= innerWidth && [...w.querySelectorAll("figure, .artv-saetze, .artv-unter, .artv-tun button")].every(x => x.getBoundingClientRect().right <= innerWidth); }));
    }
  })();
  await Promise.all([teil1, teil2, teil3, teil4]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
