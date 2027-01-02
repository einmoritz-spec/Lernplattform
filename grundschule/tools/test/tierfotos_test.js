/* Tierfotos und Tierstimmen (js/artenstimmen.js, daten/arten/tiere.json) auf der Themenseite, aufs Arbeitsblatt und an die Tafel, mit nachgestellten Fotos und Tönen, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/tierfotos_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const n = 8000 * 5, TON = Buffer.alloc(44 + n, 128); TON.write("RIFF", 0); TON.writeUInt32LE(36 + n, 4); TON.write("WAVEfmt ", 8); TON.writeUInt32LE(16, 16); TON.writeUInt16LE(1, 20); TON.writeUInt16LE(1, 22);
TON.writeUInt32LE(8000, 24); TON.writeUInt32LE(8000, 28); TON.writeUInt16LE(1, 32); TON.writeUInt16LE(8, 34); TON.write("data", 36); TON.writeUInt32LE(n, 40);
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  let gbif = 0;
  const seite = async (weg, groesse = { width: 1280, height: 860 }) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route("https://inaturalist-open-data.s3.amazonaws.com/**", r => r.fulfill({ contentType: "image/png", headers: { "Access-Control-Allow-Origin": "*" }, body: BILD }));
    await c.route("https://static.inaturalist.org/**", r => r.fulfill({ contentType: "audio/wav", body: TON }));
    await c.route("https://api.gbif.org/**", r => { gbif++; return r.fulfill({ status: 503 }); });
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    return p;
  };
  const E = '#med-tiere ', F = "#artenstimmen ", ruhe = p => p.waitForTimeout(350);
  const hin = async p => { await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.click('[data-med="tiere"]'); await p.waitForSelector(E + ".ast-k"); };
  const teil1 = (async () => {
    const p = await seite("sachunterricht/haustiere"); await hin(p);
    const d = await p.evaluate(async () => (await (await fetch("daten/arten/tiere.json")).json()));
    const gr = new Set(d.gruppen.map(g => g[0])), schlecht = d.arten.filter(a => a.fotos.length < 2 || !a.g.length || a.g.some(g => !gr.has(g)) || a.fotos.some(f => !f.w || !/^CC(0| BY 4\.0)$/.test(f.l) || !f.o)
      || a.toene.some(t => !t.w || !t.art || !(t.s > 0) || !/^CC/.test(t.l) || !t.o.startsWith("https://www.inaturalist.org/") || !t.u.startsWith("https://static.inaturalist.org/sounds/"))).map(a => a.name);
    pruefe("Daten: jedes Foto und jeder Ton mit Urheber, Lizenz und Original " + schlecht, !schlecht.length);
    const leer = await p.evaluate(d => Object.entries(Artenstimmen.SAMMLUNG.tiere.themen).filter(([, l]) => l && !l.split(",").every(g => d.arten.some(a => a.g.includes(g)))).map(x => x[0]), d); pruefe("jedes Thema öffnet eine gefüllte Gruppe " + leer, !leer.length);
    pruefe("Haustiere: Gruppe ist gewählt, nur Haus- und Hoftiere", await p.getAttribute(E + '[data-g="haustiere"]', "aria-pressed") === "true" && await p.locator(E + ".pfo-chips button").nth(1).getAttribute("data-g") === "haustiere" && await p.locator(E + ".ast-k").count() === d.arten.filter(a => a.g.includes("haustiere")).length);
    await p.locator(E + ".pfo-k", { hasText: "Meerschweinchen" }).click(); await p.waitForSelector(".artv-reiter button", { state: "attached" }); await p.waitForSelector(".artv figure img");
    pruefe("Tier ohne Aufnahme: kein leerer Tonteil", await p.locator('.artv-ruf, .artv [data-reiter="stimmen"]').count() === 0); await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" });
    await p.fill(".med-suche input", "Elefant"); await p.press(".med-suche input", "Enter"); await p.waitForSelector(E + ".pfo-leer");
    pruefe("nicht in der Sammlung: Hinweis, keine Suche im Netz", /Elefant/.test(await p.textContent(E + ".pfo-leer")) && gbif === 0);
    await p.click(E + ".pfo-leer [data-g]"); pruefe("von dort zu allen Tieren", await p.locator(E + ".ast-k").count() >= 12);
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/amphibien"); await hin(p);
    await p.locator(E + ".pfo-k", { hasText: "Laubfrosch" }).click(); await p.click('.artv [data-reiter="stimmen"]');
    pruefe("Aufnahme mit Link zum Original bei iNaturalist", /inaturalist\.org/.test(await p.getAttribute(".artv-ton small a", "href")));
    await p.locator(".artv-ton [data-ton]").first().click(); await p.waitForFunction(() => /^0:0[1-4] \//.test(document.querySelector(".artv-ton.an .artv-zeit")?.textContent), null, { timeout: 6000 }); pruefe("Aufnahme spielt", true);
    await p.hover(".artv figure"); await p.click(".artv figure [data-nimm]"); await p.waitForSelector(".artv figure .pfo-plus.an"); const l = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bild"));
    pruefe("aufs Blatt, mit Quelle", l.length === 1 && l[0].src.startsWith("data:image/") && l[0].bq.a === "netz" && !!l[0].bq.w && /^CC/.test(l[0].bq.l) && l[0].bq.u.includes("inaturalist"));
    await p.click(".artv figure [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("an die Tafel: Foto, Name, Nachweis, Aufnahme", await p.textContent(".kw-bi-titel") === "Laubfrosch" && /CC.*inaturalist\.org/.test(await p.textContent(".kw-bi-nachweis")) && /CC.*inaturalist\.org/.test(await p.getAttribute('[data-t="ton"]', "data-tip")));
    await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="artenstimmen-tiere"]'); await p.waitForSelector(F + ".ast-k");
    await p.locator(F + ".pfo-k", { hasText: "Igel" }).first().click(); await p.click(F + ".pfo-haupt"); await p.waitForFunction(() => document.querySelector(".kw-bi-titel")?.textContent === "Igel"); pruefe("im Tafeltool ausgesucht", await p.isHidden("#artenstimmen"));
  })();
  const teil3 = (async () => {
    const p = await seite("sachunterricht/amphibien"); await p.locator(".arb-k", { hasText: "Grasfrosch" }).first().click(); await p.waitForSelector('.artv [data-satz="fotos"]');
    pruefe("Steckbrief hat Fotos und Stimmen dabei", /Grasfrosch/.test(await p.textContent(".artv h2")) && await p.locator(".artv-ruf").count() > 0);
    const q = await seite("sachunterricht/magnetismus"); pruefe("nichts bei Magnetismus", await q.locator("#medPlatz [data-med=tiere]").count() === 0);
  })();
  const teil4 = (async () => {
    for (const [name, g] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const p = await seite("sachunterricht/wald", g); await hin(p); await p.locator(E + ".pfo-k").first().click(); await p.waitForSelector(".artv-buehne figure img");
      pruefe(name + ": nichts ragt aus dem Kasten", await p.evaluate(() => { const w = document.querySelector(".artv"); return document.documentElement.scrollWidth <= innerWidth && [...w.querySelectorAll("figure, .artv-saetze, .artv-tun button, .artv-rufe")].every(x => x.getBoundingClientRect().right <= innerWidth); }));
    }
  })();
  await Promise.all([teil1, teil2, teil3, teil4]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
