/* Weltraumbilder (js/weltraum.js) auf der Themenseite, im Arbeitsblatt und an der Tafel, mit nachgestellter NASA-Suche und nachgestelltem Worker, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/weltraum_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", SERVER = "http://localhost:8799";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const eintrag = (id, mehr = {}, host = "https://images-assets.nasa.gov") => ({
  data: [{ nasa_id: id, title: "Title " + id, description: "Text " + id, center: "JPL", ...mehr }],
  links: [["orig", 5000], ["large", 1920], ["medium", 1280], ["small", 640]].map(([g, b]) => ({ href: `${host}/image/${id}/${id}~${g}.jpg`, render: "image", width: b, height: b * .7 })),
});
const ANTWORT = {
  "lunar eclipse": [eintrag("gut", { secondary_creator: "NASA/Test" }), eintrag("ohne"), eintrag("ingalls", { photographer: "Bill Ingalls" }), eintrag("esa", { secondary_creator: "ESA/Rosetta" }), eintrag("cc", { description: "Lizenz CC BY-NC-SA 3.0" }),
    eintrag("copy", { description: "Copyright 2015 Jemand" }), eintrag("fremd", {}, "https://boese.example"), eintrag("boese", { title: "<img src=x onerror=window.boese=1>Titel", description: "&lt;img src=x onerror=window.boese=1&gt;" })],
};
(async () => {
  const b = await chromium.launch(), gesucht = [], geholt = [];
  const seite = async (frei, weg = "sachunterricht/sonnensystem", groesse = { width: 1280, height: 860 }) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route("https://images-assets.nasa.gov/**", r => r.fulfill({ contentType: "image/png", body: BILD }));
    await c.route("https://images-api.nasa.gov/**", r => {
      const u = new URL(r.request().url()), q = u.searchParams.get("q"), s = +u.searchParams.get("page"); gesucht.push(q);
      if (q === "kaputt") return r.fulfill({ status: 500, headers: { "Access-Control-Allow-Origin": "*" } });
      const viele = q === "eclipse", l = viele ? [eintrag("e" + s)] : ANTWORT[q] || [];
      r.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, json: { collection: { items: l, metadata: { total_hits: viele ? 30 : l.length } } } });
    });
    await c.route(SERVER + "/**", r => {
      const u = new URL(r.request().url()), kopf = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization" };
      if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: kopf });
      if (!u.pathname.endsWith("/nasa/bild")) return r.fulfill({ status: 404, headers: kopf });
      const a = u.searchParams.get("u"); geholt.push(a); return a.includes("ohne") ? r.fulfill({ status: 502, headers: kopf }) : r.fulfill({ headers: kopf, contentType: "image/png", body: BILD });
    });
    await c.addInitScript(([f, s]) => { localStorage.setItem("lernplattform:hefte-server", s); if (f) localStorage.setItem("lernplattform:hefte", "test"); }, [frei, SERVER]);
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    return p;
  };
  const EIN = '#med-weltraum .pfo.ein ', FEN = "#weltraumbilder:not([hidden]) ";
  const hin = async p => { await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.click('[data-med="weltraum"]'); await p.waitForSelector(EIN + ".pfo-k[data-i]"); };
  const sucht = async (p, q, wo) => { if (!wo) { await p.fill(".med-suche input", q); await p.press(".med-suche input", "Enter"); await p.waitForFunction(([b, q]) => document.querySelector(b + " .pfo-suche input")?.value === q && !document.querySelector(b + " .lade"), ["#med-weltraum", q]); return; } await p.fill(wo + ".pfo-suche input", q); await p.press(wo + ".pfo-suche input", "Enter"); await p.waitForFunction(() => !document.querySelector(".wr .lade")); };
  const karte = (p, t) => p.locator(".wr .pfo-karte", { hasText: t }).first();
  const blatt = p => p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bild"));
  const teil1 = (async () => {
    const p = await seite(false); pruefe("lädt erst beim Hinscrollen", await p.locator(".wr .pfo-chips button").count() === 0);
    await hin(p);
    pruefe("steht in der Mediathek", await p.locator('.abschnitt[data-key="mediathek"] #med-weltraum .pfo').count() === 1);
    pruefe("Auswahl steht gleich da", await p.locator(".wr .pfo-k").count() >= 3);
    const luecken = await p.evaluate(async () => { const d = await (await fetch("daten/weltraum.json")).json(), f = []; for (const [g, n] of d.gruppen) if (d.bilder.filter(b => b.g.includes(g)).length < 2) f.push(n); for (const b of d.bilder) { if (!b.w || !b.t || !b.x) f.push(b.n); if (!(await fetch(kleinBild(d.ordner + b.n + ".webp"), { method: "HEAD" })).ok) f.push("Vorschau " + b.n); } return f; });
    pruefe("jede Gruppe hat Bilder, jedes Bild Titel, Text, Urheber und Vorschau " + luecken, !luecken.length);
    await p.click('.wr .pfo-chips button:has-text("Mars")'); await karte(p, "Mars").locator(".pfo-k").click();
    const t1 = await p.textContent(".pfo-nr"); await p.hover(".pfo-buehne"); await p.keyboard.press("ArrowRight"); pruefe("Pfeiltaste blättert", t1.startsWith("1 /") && (await p.textContent(".pfo-nr")).startsWith("2 /"));
    pruefe("Themenreiter wechselt dabei nicht", await p.getAttribute("#themaReiter a.aktiv", "data-g") === "sachanalyse");
    await p.click(".pfo-pf.l"); await p.click(".pfo-buehne [data-nimm]"); await p.waitForSelector(".pfo-buehne .an"); const [l] = await blatt(p);
    pruefe("Bild liegt ohne Freischaltung eingebettet auf dem Arbeitsblatt", l.src.startsWith("data:image/") && l.ratio > .2);
    pruefe("Quelle kommt mit", await p.evaluate(() => { const b = ABSpeicher.aktuell().bs.find(x => x.typ === "bild"); return AB.bq.text(AB.bq.quelle(b, b.src)); }) === "NASA/JPL/USGS, images.nasa.gov" && l.bq.u === "https://images.nasa.gov/details/PIA00407");
    await p.keyboard.press("Escape"); pruefe("Esc schließt die Großansicht, Thema bleibt", await p.isHidden(".pfo-gross") && /sonnensystem/.test(p.url()));
    pruefe("Haken in der Übersicht", await karte(p, "Mars").locator(".pfo-plus.an").count() === 1);
    await sucht(p, "Saturnringe"); pruefe("zusammengesetztes Wort: Auswahl und Übersetzung", /Saturn/.test(await p.textContent(".wr .pfo-k b")) && gesucht.includes("saturn rings"));
    await sucht(p, "Quatschwort"); pruefe("Suche ohne Treffer zeigt Hinweis und Link", await p.locator(".wr .pfo-leer a").count() === 1);
    await sucht(p, "Mondfinsternisse"); pruefe("deutsche Suche: Auswahl zuerst, Suchwort übersetzt", /finsternis/i.test(await p.textContent(".wr .pfo-k b")) && gesucht.includes("lunar eclipse"));
    const namen = await p.locator(".wr-live .pfo-k b").allTextContents(); pruefe("fremde Rechte aussortiert: " + namen, namen.join() === "Title gut,Title ohne,Title ingalls,Titel");
    pruefe("fremder Text bleibt Text", !(await p.evaluate(() => window.boese)));
    pruefe("ohne Freischaltung kein Arbeitsblatt-Knopf an Bildern aus der Suche", await p.locator(".wr-live [data-nimm]").count() === 0 && await p.locator(".wr-live [data-tafel]").count() === 4);
    await karte(p, "Title ingalls").locator(".pfo-k").click(); pruefe("Hinweis in der Großansicht, Urheber genannt", await p.isVisible(".wr-hin") && /NASA\/Bill Ingalls/.test(await p.textContent(".pfo-seite")));
    await p.click(".pfo-buehne [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img"); pruefe("ohne Freischaltung trotzdem an die Tafel, mit Nachweis", await p.getAttribute(".kw-bi-rahmen img", "src") === "https://images-assets.nasa.gov/image/ingalls/ingalls~large.jpg" && await p.textContent(".kw-bi-nachweis") === "NASA/Bill Ingalls, images.nasa.gov");
  })();
  const teil2 = (async () => {
    const p = await seite(true); await hin(p); await p.click('.wr .pfo-chips button:has-text("Finsternisse")'); const vor = await p.locator(".wr .pfo-k").count();
    await p.click(".wr [data-live]"); await karte(p, "Title e1").waitFor(); await p.click(".wr [data-live]"); await karte(p, "Title e2").waitFor();
    pruefe("Mehr bei der NASA: hängt Seiten an, Knopf danach weg", await p.locator(".wr .pfo-k").count() === vor + 2 && await p.locator(".wr [data-live]").count() === 0);
    await sucht(p, "Mondfinsternis"); await karte(p, "Title gut").locator("[data-nimm]").click(); await karte(p, "Title gut").locator(".an").waitFor();
    pruefe("Bild aus der Suche über den Worker aufs Blatt, passende Größe", (await blatt(p))[0].src.startsWith("data:image/") && geholt.includes("https://images-assets.nasa.gov/image/gut/gut~large.jpg"));
    await karte(p, "Title ohne").locator("[data-nimm]").click(); await p.waitForSelector('.pfo-plus[data-tip^="Hat nicht"]'); pruefe("Fehler beim Holen: Blatt unverändert, Knopf frei", (await blatt(p)).length === 1 && await karte(p, "Title ohne").locator("[data-nimm]").isEnabled());
    await sucht(p, "kaputt"); pruefe("Suche gestört: noch einmal versuchen", await p.locator(".wr .pfo-leer [data-live]").count() === 1);
    const w = await p.evaluate(() => ["Schwarze Löcher", "Bilder von der Milchstraße", "Raketenstarts", "Apollo 11", "Astronautinnen", "Städte bei Nacht"].map(Weltraum.aufEnglisch));
    pruefe("Übersetzung: " + w, w.join() === "black hole,milky way,rocket launch,apollo 11,woman astronaut,cities night");
  })();
  const teil3 = (async () => {
    const p = await seite(false); await hin(p); await p.click('.wr .pfo-chips button:has-text("Saturn")'); const t = await p.textContent(".wr .pfo-k b"); await p.locator(".wr [data-tafel]").first().click(); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("aus der Übersicht an die Tafel, mit Nachweis", await p.textContent(".kw-bi-titel") === t && /^NASA.*images\.nasa\.gov$/.test(await p.textContent(".kw-bi-nachweis")));
    await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="weltraum"]'); await p.waitForSelector(FEN + ".pfo-k[data-i]");
    pruefe("im Tafeltool ohne Freischaltung nur die Auswahl", await p.locator(FEN + "[data-live]").count() === 0 && await p.locator(FEN + "[data-tafel]").count() === 0);
    await p.click(FEN + '.pfo-chips button:has-text("Jupiter")'); const j = await p.textContent(FEN + ".pfo-k b"); await p.click(FEN + "[data-nimm]"); await p.waitForFunction(j => document.querySelector(".kw-bi-titel")?.textContent === j, j);
    pruefe("im Tafeltool ausgesucht", await p.isHidden("#weltraumbilder") && await p.isVisible(".kw-bi-nachweis"));
  })();
  const teil4 = (async () => {
    const p = await seite(true, "sachunterricht/voegel"); pruefe("nichts bei anderen Themen", await p.locator("#med-weltraum").count() === 0);
    await p.evaluate(async () => { await Portal.blattKern(); const d = ABSpeicher.aktuell(); d.bs.push(AB.vorschlagBaustein({ typ: "bild", d: {} })); ABSpeicher.speichere(d); location.hash = "#/arbeitsblatt"; });
    await p.waitForSelector('[data-bildwahl="src"]', { state: "attached", timeout: 30000 }); await p.locator('[data-bildwahl="src"]').first().click({ force: true });
    if (!await p.waitForSelector('.bb-ordner[data-k="db"]', { timeout: 4000 }).catch(() => null)) { await p.locator('[data-a="galerie"]').first().click(); await p.waitForSelector('.bb-ordner[data-k="db"]'); }
    await p.click('.bb-ordner[data-k="db"]'); await p.click('.bb-ordner[data-k="db-weltraum"]');
    await p.click('[data-mehr="db-weltraum"]'); await p.waitForSelector(FEN + ".pfo-k[data-i]"); await p.click(FEN + ".pfo-titel"); await p.keyboard.press("Delete"); pruefe("Entf löscht nicht den Baustein dahinter", (await blatt(p)).length === 1);
    await p.click(FEN + ".pfo-k"); pruefe("Editor: Knopf heißt Einfügen", await p.textContent(FEN + ".pfo-haupt") === "Einfügen");
    await p.click(FEN + ".pfo-haupt"); await p.waitForFunction(() => ABSpeicher.aktuell().bs[0].src); const [x] = await blatt(p);
    pruefe("Editor: Bild mit Quelle im gewählten Baustein", x.bq?.a === "netz" && x.src.startsWith("data:image/") && await p.isHidden("#weltraumbilder"));
  })();
  const teil5 = (async () => {
    const p = await seite(true, "sachunterricht/sonnensystem", { width: 390, height: 844 }); await p.click('.pfo-hin:has-text("Mediathek")'); await hin(p);
    pruefe("Handy: Knopf bei Sachinfo führt zu den Bildern", await p.locator("#med-weltraum").evaluate(async e => { await new Promise(r => setTimeout(r, 1200)); return e.getBoundingClientRect().top < innerHeight; }));
    await p.click(".wr .pfo-k"); pruefe("Handy: nichts ragt aus dem Kasten", await p.evaluate(() => { const r = document.querySelector(".pfo.ein").getBoundingClientRect().right; return document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll(".pfo-buehne, .pfo-pf.r, .pfo-tun .knopf")].every(x => x.getBoundingClientRect().right <= r + 1); }));
  })();
  await Promise.all([teil1, teil2, teil3, teil4, teil5]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
