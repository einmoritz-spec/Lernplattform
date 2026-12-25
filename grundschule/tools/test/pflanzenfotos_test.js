/* Fenster „Pflanzenfotos“ (js/pflanzenfotos.js) mit nachgestelltem Worker, ohne Netz.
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
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route("https://botanikus.de/**", r => r.fulfill({ contentType: "image/png", body: BILD }));
    await c.route(SERVER + "/**", r => {
      const u = new URL(r.request().url()), kopf = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization" };
      if (r.request().method() === "OPTIONS") return r.fulfill({ status: 204, headers: kopf });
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
  const sucht = async (p, q) => { await p.fill(".pfo-suche input", q); await p.press(".pfo-suche input", "Enter"); await p.waitForSelector(".pfo-raster:not(.lade), .pfo-leer"); };
  const teil1 = (async () => {
    const p = await seite(true); await p.click(".pfo-knopf"); await p.waitForSelector(".pfo-buehne");
    pruefe("eine Pflanze: gleich groß, alle Fotos daneben", await p.locator(".pfo-streifen button").count() === 5 && await p.locator(".pfo-zurueck").count() === 0);
    await p.locator(".pfo-suche input").blur(); await p.keyboard.press("ArrowRight"); pruefe("Pfeiltaste blättert", await p.textContent(".pfo-nr") === "2 / 5");
    await p.click(".pfo-pf.l"); await p.click(".pfo-pf.l"); pruefe("blättert im Kreis", await p.textContent(".pfo-nr") === "5 / 5");
    pruefe("Themenreiter wechselt dabei nicht", await p.getAttribute("#themaReiter a.aktiv", "data-g") === "sachanalyse");
    await p.click('.pfo-chips button:has-text("Krokus")'); await p.waitForSelector('.pfo-raster:not(.lade) .pfo-k[data-i="1"]');
    pruefe("gesuchter Name steht vorn", await p.textContent(".pfo-k b") === "Krokus");
    await p.click(".pfo-k"); await p.waitForSelector(".pfo-zurueck"); await p.keyboard.press("Escape"); pruefe("Esc schließt erst die Großansicht", await p.isVisible(".pfo-raster") && await p.isHidden(".pfo-gross"));
    await sucht(p, "Hasenklee"); pruefe("findet Hasenklee als Hasen-Klee", await p.textContent(".pfo-k b") === "Hasen-Klee" && anfragen.includes("Hasenklee"));
    pruefe("fremder Text bleibt Text", !(await p.evaluate(() => window.boese)));
    await sucht(p, "Gibtsnicht"); pruefe("nichts gefunden: Hinweis und Link", /searchterm%5D=Gibtsnicht/.test(await p.getAttribute(".pfo-leer a", "href")));
    await p.click('.pfo-chips button:has-text("Winterling")'); await p.waitForSelector("[data-nochmal]"); pruefe("Fehler: noch einmal versuchen", true);
    await sucht(p, "Viele"); await p.click(".pfo-mehr"); await p.waitForFunction(() => document.querySelectorAll(".pfo-k").length === 4);
    pruefe("weitere Seite angehängt, Knopf danach weg", await p.locator(".pfo-mehr").count() === 0);
    await p.keyboard.press("Escape"); pruefe("Esc schließt das Fenster, Thema bleibt", await p.isHidden("#pflanzenfotos") && /fruehblueher/.test(p.url()));
    await p.click(".pfo-knopf"); await p.waitForSelector(".pfo-buehne"); await p.goBack(); await p.waitForTimeout(300);
    pruefe("Zurück schließt das Fenster, Thema bleibt", await p.isHidden("#pflanzenfotos") && /fruehblueher/.test(p.url()));
  })();
  const teil2 = (async () => {
    const p = await seite(false); await p.click(".pfo-knopf"); await p.waitForSelector(".pfo-leer");
    pruefe("ohne Freischaltung: Link zu Botanikus mit Suchwort", /searchterm%5D=Galanthus\+nivalis/.test(await p.getAttribute(".pfo-leer a", "href")));
  })();
  const teil3 = (async () => {
    const p = await seite(true, "schulgarten/obst-beeren?art="); await p.locator(".arb-k", { hasText: "Himbeere" }).first().click(); await p.click("[data-fotos]"); await p.waitForSelector("#pflanzenfotos:not([hidden]) .pfo-leer");
    pruefe("Steckbrief sucht den botanischen Namen", anfragen.includes("Rubus idaeus") && await p.inputValue(".pfo-suche input") === "Himbeere");
  })();
  const teil4 = (async () => {
    const p = await seite(true, "sachunterricht/voegel"); pruefe("kein Knopf bei Vögeln", await p.locator(".pfo-knopf").count() === 0);
    await p.locator(".arb-k").first().click(); pruefe("kein Fotos-Knopf bei Tieren", await p.locator("[data-fotos]").count() === 0);
    const l = await p.evaluate(async () => { const da = new Set((await (await fetch("daten/index.json")).json()).map(t => t.fach + "/" + t.id)); return Object.keys(Pflanzenfotos.THEMEN).filter(k => !da.has(k) || Pflanzenfotos.vorschlaege(k).some(v => v.length !== 2)); });
    pruefe("alle Themen der Liste gibt es " + l, !l.length);
  })();
  await Promise.all([teil1, teil2, teil3, teil4]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
