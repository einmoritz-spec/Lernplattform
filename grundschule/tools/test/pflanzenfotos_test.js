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
    await c.route(/^https:\/\/(inaturalist-open-data\.s3\.amazonaws\.com|bs\.plantnet\.org)\//, r => r.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, contentType: "image/png", body: BILD }));
    await c.route(SERVER + "/**", r => {
      const u = new URL(r.request().url()), kopf = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization" };
      if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: kopf });
      if (/\/(pflanzenfotos|plantnet)\/bild$/.test(u.pathname)) { const a = u.searchParams.get("u"); anfragen.push(a); return a.includes("gCrocussativus") ? r.fulfill({ status: 502, headers: kopf }) : r.fulfill({ headers: kopf, contentType: "image/png", body: BILD }); }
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
    await p.click(".pfo-buehne [data-nimm]"); await p.waitForSelector(".pfo-buehne .an"); let l = await blatt(p);
    pruefe("Foto liegt eingebettet auf dem Arbeitsblatt", l.length === 1 && l[0].src.startsWith("data:image/") && l[0].ratio === 1);
    pruefe("Quelle kommt mit", await p.evaluate(() => { const b = ABSpeicher.aktuell().bs.find(x => x.typ === "bild"); return AB.bq.text(AB.bq.quelle(b, b.src)); }) === "Uwe Lochstampfer, botanikus.de" && l[0].bq.u.endsWith("nivalis4.jpg"));
    await p.click(".pfo-pf.r"); pruefe("anderes Foto: Knopf wieder frei", await p.isVisible(".pfo-buehne [data-nimm]:not(.an)"));
    await p.click(".pfo-pf.l"); pruefe("dasselbe Foto: Haken bleibt", await p.isVisible(".pfo-buehne .an"));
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
    const p = await seite(true, "schulgarten/obst-beeren?art="); await p.locator(".arb-k", { hasText: "Himbeere" }).first().click(); await p.click(".artv [data-fotos]"); await p.waitForSelector(FEN + ".pfo-was");
    pruefe("Steckbrief zeigt die ausgesuchten Fotos zuerst", !anfragen.includes("Rubus idaeus") && await p.inputValue(FEN + ".pfo-suche input") === "Himbeere" && await p.textContent(FEN + "h3") === "Himbeere");
    await p.click(FEN + ".pfo-mehrbot"); await p.waitForSelector(FEN + ".pfo-leer"); pruefe("Mehr bei Botanikus sucht den botanischen Namen", anfragen.includes("Rubus idaeus"));
    await p.keyboard.press("Escape"); pruefe("Esc schließt das Fenster, Thema bleibt", await p.isHidden("#pflanzenfotos") && /obst-beeren/.test(p.url()));
    await p.click("[data-fotos]"); await p.waitForSelector(FEN + ".pfo-was"); await p.goBack(); await p.waitForTimeout(300);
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
    if (!await p.waitForSelector('.bb-ordner[data-k="db"]', { timeout: 4000 }).catch(() => null)) { await p.locator('[data-a="galerie"]').first().click(); await p.waitForSelector('.bb-ordner[data-k="db"]'); }
    await p.click('.bb-ordner[data-k="db"]'); await p.click('.bb-ordner[data-k="db-pflanzen"]');
    await p.click('[data-mehr="db-pflanzen"]'); await p.click(FEN + '.pfo-chips button:has-text("Schneeglöckchen")'); await p.waitForSelector(FEN + ".pfo-haupt"); pruefe("Editor: Knopf heißt Einfügen", await p.textContent(FEN + ".pfo-haupt") === "Einfügen");
    await p.click(FEN + ".pfo-titel"); await p.keyboard.press("Delete"); pruefe("Entf löscht nicht den Baustein dahinter", (await blatt(p)).length === 1);
    await p.click(FEN + ".pfo-haupt"); await p.waitForFunction(() => ABSpeicher.aktuell().bs[0].src); const [b] = await blatt(p);
    pruefe("Editor: Foto mit Quelle im gewählten Baustein", b.bq?.a === "netz" && b.src.startsWith("data:image/") && await p.isHidden("#pflanzenfotos"));
  })();
  const teil6 = (async () => {
    const p = await seite(true, "sachunterricht/fruehblueher", { width: 390, height: 844 }); await p.click(".pfo-hin"); await hin(p); await p.waitForSelector(EIN + ".pfo-buehne [data-nimm]");
    pruefe("Handy: Knopf bei Sachinfo führt zu den Fotos", await p.locator("#med-pflanzen").evaluate(async e => { await new Promise(r => setTimeout(r, 900)); return e.getBoundingClientRect().top < innerHeight; }));
    pruefe("Handy: nichts ragt aus dem Kasten", await p.evaluate(() => { const r = document.querySelector(".pfo.ein").getBoundingClientRect().right; return [...document.querySelectorAll(".pfo-buehne, .pfo-pf.r, .pfo-tun .knopf, .pfo-streifen")].every(x => x.getBoundingClientRect().right <= r + 1); }));
  })();
  const teil7 = (async () => {
    const p = await seite(true); await hin(p); await p.click(EIN + ".pfo-buehne [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("An die Tafel: Tafeltool zeigt das Foto mit Nachweis", /#\/klasse\/bild/.test(p.url()) && await p.textContent(".kw-bi-nachweis") === "Uwe Lochstampfer, botanikus.de" && await p.textContent(".kw-bi-titel") === "Schneeglöckchen");
    pruefe("Foto liegt in der Bildablage, nicht als Adresse", await p.evaluate(() => TafelBild.liste()[0].src.startsWith("idb:f")));
    await p.click('[data-t="wahl"]'); await p.click('.kw-bi-quellen [data-fremd="pflanzenfotos"]'); await p.waitForSelector(FEN + ".pfo-teile");
    await p.click(FEN + '.pfo-chips button:has-text("Krokus")'); await p.waitForFunction(() => document.querySelector("#pflanzenfotos .pfo-raster:not(.lade) .pfo-k b")?.textContent === "Krokus"); await p.click(FEN + '.pfo-plus[data-nimm="0"]'); await p.waitForFunction(() => document.querySelector(".kw-bi-titel")?.textContent === "Krokus");
    pruefe("Im Tafeltool ausgesucht: Nachweis und Zuletzt-Liste stimmen", await p.isVisible(".kw-bi-nachweis") && await p.evaluate(() => TafelBild.liste().length === 2 && TafelBild.liste()[0].bq.a === "netz"));
    await p.evaluate(() => { TafelBild.senden({ src: "bilder/x.webp", titel: "App-Bild" }); });
    pruefe("Nachweis hängt nicht am nächsten Bild", await p.evaluate(() => KL.einst("bild", {}).bq === null));
    await p.evaluate(async () => { window.Audio = class { constructor(s) { this.src = s; this.paused = true; window.klang = this; } play() { this.paused = false; this.onplay(); return Promise.resolve(); } pause() { this.paused = true; this.onpause(); } }; const b = { ...TafelBild.liste().find(x => x.titel === "Krokus"), ton: { src: "https://botanikus.de/t.mp3", bq: { a: "netz", w: "Test", l: "CC BY 4.0", u: "https://xeno-canto.org/1" } } }; location.hash = "#/"; await new Promise(r => setTimeout(r, 300)); TafelBild.senden(b); });
    await p.click('[data-t="ton"]'); pruefe("Aufnahme zum Bild: abspielen mit Nachweis", await p.evaluate(() => !klang.paused) && /Test, CC BY 4.0, xeno-canto.org/.test(await p.getAttribute('[data-t="ton"]', "data-tip")));
    await p.click('[data-t="ton"]'); pruefe("noch einmal tippen hält an", await p.evaluate(() => klang.paused));
  })();
  /* Bäume, Obst und Gemüse nach Teilen (daten/arten/pflanzen.json) */
  const teil8 = (async () => {
    const p = await seite(true, "sachunterricht/baeume"); await hin(p); await p.waitForSelector(EIN + ".pfo-teile");
    const d = await p.evaluate(async () => { const { arten } = await (await fetch("daten/arten/pflanzen.json")).json(), f = arten.flatMap(a => a.fotos.map(x => [a.name, x])), id = x => x.b || x.id || x.p;
      return { schlecht: f.filter(([, x]) => !(x.b ? /^Bilder\/[^?#]+\.(jpe?g|png)$/i.test(x.b) && !x.b.includes("..") : (x.id ? /^\d+\.\w+$/ : /^[0-9a-f]{40}$/).test(id(x)) && x.w && (x.id ? /^CC(0| BY \d\.\d)$/ : /^CC BY-SA/).test(x.l) && /^https:\/\//.test(x.o))).map(([n, x]) => n + " " + id(x)), doppelt: f.length - new Set(f.map(([, x]) => id(x))).size, ohneLatein: arten.filter(a => !a.latein || !a.g.length).length, rinde: arten.filter(a => a.g.includes("baum") && a.fotos.some(x => x.t === "rinde")).length }; });
    pruefe("Daten: Quelle und Lizenz je Foto, nichts doppelt " + JSON.stringify(d), !d.schlecht.length && !d.doppelt && !d.ohneLatein);
    pruefe("Übersicht zeigt 12 Bäume, dann alle", await p.locator(EIN + ".pfo-k").count() === 12); await p.click(EIN + "[data-alle]"); await p.waitForFunction(() => document.querySelectorAll(".pfo.ein .pfo-k").length > 20);
    await p.click(EIN + '[data-teil="rinde"]'); await p.waitForSelector(EIN + '[data-teil="rinde"].an'); pruefe("Teil Rinde: nur Bäume mit Rindenfoto", await p.locator(EIN + ".pfo-k").count() === d.rinde);
    await p.click(EIN + ".pfo-k"); await p.waitForSelector(EIN + ".pfo-was b"); pruefe("Großansicht beginnt beim gewählten Teil, Fotos je Teil sortiert", /Rinde/.test(await p.textContent(EIN + ".pfo-was b")) && await p.locator(EIN + ".pfo-gruppen h4").count() > 2);
    await p.click(EIN + ".pfo-buehne [data-nimm]"); await p.waitForSelector(EIN + ".pfo-buehne .an"); pruefe("Pl@ntNet-Rinde kommt über den Worker aufs Blatt, mit Quelle", anfragen.some(x => x.startsWith("https://bs.plantnet.org/image/o/")) && await p.evaluate(() => /CC BY-SA, identify\.plantnet\.org/.test(AB.bq.text(ABSpeicher.aktuell().bs.at(-1).bq))));
    await p.keyboard.press("Escape"); pruefe("Zurück bleibt bei Rinde", await p.isVisible(EIN + '[data-teil="rinde"].an'));
    await p.click(EIN + '[data-teil="frucht"]'); await p.waitForSelector(EIN + '[data-teil="frucht"].an'); await p.click(EIN + '.pfo-plus[data-nimm="0"]'); await p.waitForSelector(EIN + ".pfo-plus.an");
    pruefe("aus der Übersicht kommt das gezeigte Foto aufs Blatt", await p.evaluate(async () => { const a = (await (await fetch("daten/arten/pflanzen.json")).json()).arten[0], f = a.fotos.find(x => x.t === "frucht"); return ABSpeicher.aktuell().bs.at(-1).bq.u.endsWith(f.b || f.o); }));
    await sucht(p, "Kastanie"); pruefe("Suche findet zuerst ausgesuchte, auch über andere Namen", await p.textContent(EIN + ".pfo-k b") === "Rosskastanie" && await p.isVisible(EIN + ".pfo-mehr[data-live]"));
    await p.click('.pfo-chips button:has-text("Sträucher")'); await p.waitForSelector(EIN + '.pfo-teile'); pruefe("Sträucher ohne Rinde und Knospe", await p.locator(EIN + '[data-teil="rinde"]').count() === 0);
    await p.evaluate(() => { location.hash = "#/thema/werken/holz-baum-brett"; }); await p.waitForFunction(() => /Holz|Brett/.test(document.querySelector("h1")?.textContent)); await hin(p); await p.waitForSelector(EIN + ".pfo-teile"); pruefe("Holz, Baum, Brett öffnet die Rinde", await p.isVisible(EIN + '[data-teil="rinde"].an'));
  })();
  const teil10 = (async () => {
    const p = await seite(true, "sachunterricht/baeume"); await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.waitForSelector(".med-k");
    const erste = await p.locator(".med-k b").allTextContents(); pruefe("„Alles“ bei Bäume beginnt mit der Rotbuche: " + erste.slice(0, 4), erste[0] === "Rotbuche"); await p.click(".med-k .pfo-k"); await p.waitForSelector(EIN + ".pfo-was b");
    pruefe("Karte öffnet genau diese Pflanze", await p.textContent(EIN + "h3") === "Rotbuche" && await p.locator(EIN + ".pfo-zurueck").count() === 0);
    await p.click('[data-med="alles"]'); await p.fill(".med-suche input", "Eiche"); await p.press(".med-suche input", "Enter"); await p.waitForSelector('#med-alles .med-k b:text-is("Stieleiche")');
    pruefe("gemeinsame Suche findet die ausgesuchten Bäume", await p.locator('#med-alles .med-k b:text-is("Traubeneiche")').count() === 1);
    pruefe("Karten auch für Pflanzen, die erst bei Botanikus gesucht werden", (await p.evaluate(() => Pflanzenfotos.karten("sachunterricht/fruehblueher", ""))).some(x => x.titel === "Krokus") && (await p.evaluate(() => Pflanzenfotos.karten("", "Hasenklee"))).some(x => x.titel === "Hasen-Klee"));
    const k = await p.evaluate(() => Pflanzenfotos.karten("werken/holz-baum-brett", "")); pruefe("Holz, Baum, Brett: Karten zeigen Rinde", k.length > 20 && k.every(x => x.art === "Rinde" && x.o.genau.teil === "rinde"));
  })();
  const teil9 = (async () => {
    const p = await seite(false, "sachunterricht/obst-gemuese"); await hin(p); await p.waitForSelector(EIN + ".pfo-teile"); await p.evaluate(() => 0);
    pruefe("ohne Freischaltung nur freie Fotos", await p.locator(EIN + '.pfo-k img[src*="botanikus"]').count() === 0 && await p.locator(EIN + ".pfo-k img").count() > 5 && await p.isVisible(EIN + ".pfo-hinweis"));
  })();
  await Promise.all([teil1, teil2, teil3, teil4, teil5, teil6, teil7, teil8, teil9, teil10]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
