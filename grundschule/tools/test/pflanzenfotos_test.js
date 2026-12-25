/* Pflanzenfotos (js/pflanzenfotos.js) auf der Themenseite, als Fenster und im Arbeitsblatt, mit nachgestelltem Worker, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/pflanzenfotos_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", SERVER = "http://localhost:8799";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const foto = n => ({ klein: `https://botanikus.de/fileadmin/k${n}.jpg`, gross: `https://botanikus.de/fileadmin/g${n}.jpg` });
const pflanze = (name, latein, n) => ({ name, latein, familie: "Testgewächse", bilder: Array.from({ length: n }, (_, i) => foto(latein.replace(/\W/g, "") + i)) });
const ANTWORT = {
  "Galanthus nivalis": [pflanze("Schneeglöckchen, Kleines Schneeglöckchen", "Galanthus nivalis", 5)],
  "Crocus": [pflanze("Echter Safran", "Crocus sativus", 1), pflanze("Krokus", "Crocus", 3)],
  "Hasen-Klee": [pflanze("Hasen-Klee", "Trifolium arvense", 1), pflanze("<img src=x onerror=window.boese=1>", "Test", 1)],
};
(async () => {
  const b = await chromium.launch(), anfragen = [];
  const seite = async (frei, weg = "sachunterricht/fruehblueher", groesse = { width: 1280, height: 860 }) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route("**/js/klexikon.js", r => r.abort());   // nutzt denselben Rahmen, hat einen eigenen Test (klexikon_test.js)
    await c.route("https://botanikus.de/**", r => r.fulfill({ contentType: "image/png", body: BILD }));
    await c.route(SERVER + "/**", r => {
      const u = new URL(r.request().url()), kopf = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization" };
      if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: kopf });
      if (u.pathname.endsWith("/pflanzenfotos/bild")) { const a = u.searchParams.get("u"); anfragen.push(a); return a.includes("gCrocussativus") ? r.fulfill({ status: 502, headers: kopf }) : r.fulfill({ headers: kopf, contentType: "image/png", body: BILD }); }
      if (!u.pathname.endsWith("/pflanzenfotos")) return r.fulfill({ status: 404, headers: kopf });
      const q = u.searchParams.get("q"), s = +u.searchParams.get("seite"); anfragen.push(q);
      if (q === "Eranthis") return r.fulfill({ status: 502, headers: kopf, json: { fehler: "x" } });
      const viele = q === "Viele";
      r.fulfill({ headers: kopf, json: { q, seite: s, seiten: viele ? 2 : 1, treffer: viele ? [1, 2].map(i => pflanze(`Art ${s}.${i}`, "Species " + s + i, 1)) : ANTWORT[q] || [] } });
    });
    await c.addInitScript(([f, s]) => { localStorage.setItem("lernplattform:hefte-server", s); if (f) localStorage.setItem("lernplattform:hefte", "test"); }, [frei, SERVER]);
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    return p;
  };
  const sucht = async (p, q) => { await p.fill(".med-suche input", q); await p.press(".med-suche input", "Enter"); await p.waitForFunction(([b, q]) => document.querySelector(b + " .pfo-suche input")?.value === q && !document.querySelector(b + " .lade"), ["#med-pflanzen", q]); };
  const EIN = '#med-pflanzen .pfo.ein ', FEN = "#pflanzenfotos:not([hidden]) ";
  const hin = async p => { await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.click('[data-med="pflanzen"]'); };
  const blatt = p => p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bild"));
  const teil1 = (async () => {
    const p = await seite(true); pruefe("lädt erst beim Hinscrollen", await p.locator(".pfo-chips button").count() === 0);
    await hin(p); await p.waitForSelector(EIN + ".pfo-buehne");
    pruefe("steht in der Mediathek, eigener Eintrag in der Seitenleiste", await p.evaluate(() => { const a = document.querySelector('.abschnitt[data-key="mediathek"]'); return a.contains(document.querySelector("#med-pflanzen")) && !!document.querySelector(`#leiste [data-ziel="${a.id}"]`); }));
    pruefe("eine Pflanze: gleich groß, alle Fotos dabei", await p.locator(".pfo-streifen button").count() === 5 && await p.locator(".pfo-zurueck").count() === 0);
    await p.hover(".pfo-buehne"); await p.keyboard.press("ArrowRight"); pruefe("Pfeiltaste blättert", await p.textContent(".pfo-nr") === "2 / 5");
    await p.click(".pfo-pf.l"); await p.click(".pfo-pf.l"); pruefe("blättert im Kreis", await p.textContent(".pfo-nr") === "5 / 5");
    pruefe("Themenreiter wechselt dabei nicht", await p.getAttribute("#themaReiter a.aktiv", "data-g") === "sachanalyse");
    await p.click(".pfo-haupt"); await p.waitForSelector(".pfo-drauf"); let l = await blatt(p);
    pruefe("Foto liegt eingebettet auf dem Arbeitsblatt", l.length === 1 && l[0].src.startsWith("data:image/") && l[0].ratio === 1);
    pruefe("Quelle kommt mit", await p.evaluate(() => { const b = ABSpeicher.aktuell().bs.find(x => x.typ === "bild"); return AB.bq.text(AB.bq.quelle(b, b.src)); }) === "Uwe Lochstampfer, botanikus.de" && l[0].bq.u.endsWith("nivalis4.jpg"));
    await p.click(".pfo-pf.r"); pruefe("anderes Foto: Knopf wieder frei", await p.isVisible(".pfo-haupt"));
    await p.click(".pfo-pf.l"); pruefe("dasselbe Foto: Haken bleibt", await p.isVisible(".pfo-drauf"));
    await p.click('.pfo-chips button:has-text("Krokus")'); await p.waitForSelector('.pfo-raster:not(.lade) .pfo-k[data-i="1"]');
    pruefe("gesuchter Name steht vorn", await p.textContent("#med-pflanzen .pfo-k b") === "Krokus");
    await p.click('#med-pflanzen .pfo-plus[data-nimm="0"]'); await p.waitForSelector("#med-pflanzen .pfo-plus.an"); pruefe("direkt aus der Übersicht aufs Blatt", (await blatt(p)).length === 2);
    await p.click('#med-pflanzen .pfo-plus[data-nimm="1"]'); await p.waitForSelector('#med-pflanzen .pfo-plus[data-tip^="Hat nicht"]'); pruefe("Fehler beim Holen: Knopf bleibt nutzbar, Blatt unverändert", (await blatt(p)).length === 2 && await p.isEnabled('#med-pflanzen .pfo-plus[data-nimm="1"]'));
    await p.click("#med-pflanzen .pfo-k"); await p.waitForSelector("#med-pflanzen .pfo-zurueck"); await p.keyboard.press("Escape"); pruefe("Esc schließt die Großansicht, Thema bleibt", await p.isVisible("#med-pflanzen .pfo-raster") && await p.isHidden("#med-pflanzen .pfo-gross") && /fruehblueher/.test(p.url()));
    await sucht(p, "Hasenklee"); pruefe("findet Hasenklee als Hasen-Klee", await p.textContent("#med-pflanzen .pfo-k b") === "Hasen-Klee" && anfragen.includes("Hasenklee"));
    pruefe("fremder Text bleibt Text", !(await p.evaluate(() => window.boese)));
    await sucht(p, "Gibtsnicht"); pruefe("nichts gefunden: Hinweis und Link", /searchterm%5D=Gibtsnicht/.test(await p.getAttribute("#med-pflanzen .pfo-leer a", "href")));
    await p.click('.pfo-chips button:has-text("Winterling")'); await p.waitForSelector("[data-nochmal]"); pruefe("Fehler: noch einmal versuchen", true);
    await sucht(p, "Viele"); await p.click("#med-pflanzen .pfo-mehr"); await p.waitForFunction(() => document.querySelectorAll("#med-pflanzen .pfo-k").length === 4);
    pruefe("weitere Seite angehängt, Knopf danach weg", await p.locator("#med-pflanzen .pfo-mehr").count() === 0);
  })();
  const teil2 = (async () => {
    const p = await seite(false); await hin(p); await p.waitForSelector(EIN + ".pfo-leer");
    pruefe("ohne Freischaltung: Link zu Botanikus mit Suchwort", /searchterm%5D=Galanthus\+nivalis/.test(await p.getAttribute(".pfo-leer a", "href")));
  })();
  const teil3 = (async () => {
    const p = await seite(true, "schulgarten/obst-beeren?art="); await p.locator(".arb-k", { hasText: "Himbeere" }).first().click(); await p.click("[data-fotos]"); await p.waitForSelector(FEN + ".pfo-leer");
    pruefe("Steckbrief sucht den botanischen Namen", anfragen.includes("Rubus idaeus") && await p.inputValue(FEN + ".pfo-suche input") === "Himbeere");
    await p.keyboard.press("Escape"); pruefe("Esc schließt das Fenster, Thema bleibt", await p.isHidden("#pflanzenfotos") && /obst-beeren/.test(p.url()));
    await p.click("[data-fotos]"); await p.waitForSelector(FEN + ".pfo-leer"); await p.goBack(); await p.waitForTimeout(300);
    pruefe("Zurück schließt das Fenster, Thema bleibt", await p.isHidden("#pflanzenfotos") && /obst-beeren/.test(p.url()));
  })();
  const teil4 = (async () => {
    const p = await seite(true, "sachunterricht/voegel"); pruefe("nichts bei Vögeln", await p.locator("#med-pflanzen").count() === 0);
    await p.locator(".arb-k").first().click(); pruefe("kein Fotos-Knopf bei Tieren", await p.locator("[data-fotos]").count() === 0);
    const l = await p.evaluate(async () => { const da = new Set((await (await fetch("daten/index.json")).json()).map(t => t.fach + "/" + t.id)); return Object.keys(Pflanzenfotos.THEMEN).filter(k => !da.has(k) || Pflanzenfotos.vorschlaege(k).some(v => v.length !== 2)); });
    pruefe("alle Themen der Liste gibt es " + l, !l.length);
  })();
  const teil5 = (async () => {
    const p = await seite(true, "sachunterricht/saison-region"); pruefe("Thema ohne Bilder bekommt den Abschnitt", await p.locator('.abschnitt[data-key="mediathek"] #med-pflanzen').count() === 1);
    /* Bild einfügen im Arbeitsblatt */
    await p.evaluate(async () => { await Portal.blattKern(); const d = ABSpeicher.aktuell(); d.bs.push(AB.vorschlagBaustein({ typ: "bild", d: {} })); ABSpeicher.speichere(d); location.hash = "#/arbeitsblatt"; });
    await p.waitForSelector('[data-bildwahl="src"]', { state: "attached", timeout: 30000 }); await p.locator('[data-bildwahl="src"]').first().click({ force: true });
    if (!await p.waitForSelector('[data-fremd="pflanzenfotos"]', { timeout: 4000 }).catch(() => null)) { await p.locator('[data-a="galerie"]').first().click(); await p.waitForSelector('[data-fremd="pflanzenfotos"]'); }
    await p.click('[data-fremd="pflanzenfotos"]'); await p.waitForSelector(FEN + ".pfo-haupt"); pruefe("Editor: Knopf heißt Einfügen", await p.textContent(FEN + ".pfo-haupt") === "Einfügen");
    await p.click(FEN + ".pfo-titel"); await p.keyboard.press("Delete"); pruefe("Entf löscht nicht den Baustein dahinter", (await blatt(p)).length === 1);
    await p.click(FEN + ".pfo-haupt"); await p.waitForFunction(() => ABSpeicher.aktuell().bs[0].src); const [b] = await blatt(p);
    pruefe("Editor: Foto mit Quelle im gewählten Baustein", b.bq?.a === "netz" && b.src.startsWith("data:image/") && await p.isHidden("#pflanzenfotos"));
  })();
  const teil6 = (async () => {
    const p = await seite(true, "sachunterricht/fruehblueher", { width: 390, height: 844 }); await p.click(".pfo-hin"); await hin(p); await p.waitForSelector(EIN + ".pfo-haupt");
    pruefe("Handy: Knopf bei Sachinfo führt zu den Fotos", await p.locator("#med-pflanzen").evaluate(async e => { await new Promise(r => setTimeout(r, 900)); return e.getBoundingClientRect().top < innerHeight; }));
    pruefe("Handy: nichts ragt aus dem Kasten", await p.evaluate(() => { const r = document.querySelector(".pfo.ein").getBoundingClientRect().right; return [...document.querySelectorAll(".pfo-buehne, .pfo-pf.r, .pfo-tun .knopf, .pfo-streifen")].every(x => x.getBoundingClientRect().right <= r + 1); }));
  })();
  const teil7 = (async () => {
    const p = await seite(true); await hin(p); await p.click(EIN + ".pfo-tafel"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("An die Tafel: Tafeltool zeigt das Foto mit Nachweis", /#\/klasse\/bild/.test(p.url()) && await p.textContent(".kw-bi-nachweis") === "Uwe Lochstampfer, botanikus.de" && await p.textContent(".kw-bi-titel") === "Schneeglöckchen");
    pruefe("Foto liegt in der Bildablage, nicht als Adresse", await p.evaluate(() => TafelBild.liste()[0].src.startsWith("idb:f")));
    await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="pflanzenfotos"]'); await p.waitForSelector(FEN + ".pfo-haupt");
    await p.click(FEN + '.pfo-chips button:has-text("Krokus")'); await p.click(FEN + '.pfo-plus[data-nimm="0"]'); await p.waitForFunction(() => document.querySelector(".kw-bi-titel")?.textContent === "Krokus");
    pruefe("Im Tafeltool ausgesucht: Nachweis und Zuletzt-Liste stimmen", await p.isVisible(".kw-bi-nachweis") && await p.evaluate(() => TafelBild.liste().length === 2 && TafelBild.liste()[0].bq.a === "netz"));
    await p.evaluate(() => { TafelBild.senden({ src: "bilder/x.webp", titel: "App-Bild" }); });
    pruefe("Nachweis hängt nicht am nächsten Bild", await p.evaluate(() => KL.einst("bild", {}).bq === null));
    await p.evaluate(async () => { window.Audio = class { constructor(s) { this.src = s; this.paused = true; window.klang = this; } play() { this.paused = false; this.onplay(); return Promise.resolve(); } pause() { this.paused = true; this.onpause(); } }; const b = { ...TafelBild.liste().find(x => x.titel === "Krokus"), ton: { src: "https://botanikus.de/t.mp3", bq: { a: "netz", w: "Test", l: "CC BY 4.0", u: "https://xeno-canto.org/1" } } }; location.hash = "#/"; await new Promise(r => setTimeout(r, 300)); TafelBild.senden(b); });
    await p.click('[data-t="ton"]'); pruefe("Aufnahme zum Bild: abspielen mit Nachweis", await p.evaluate(() => !klang.paused) && /Test, CC BY 4.0, xeno-canto.org/.test(await p.getAttribute('[data-t="ton"]', "data-tip")));
    await p.click('[data-t="ton"]'); pruefe("noch einmal tippen hält an", await p.evaluate(() => klang.paused));
  })();
  await Promise.all([teil1, teil2, teil3, teil4, teil5, teil6, teil7]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
