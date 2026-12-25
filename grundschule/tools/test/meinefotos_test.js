/* „Meine Fotos“ im Bildbrowser (js/meinefotos.js): verbinden, suchen, filtern, einfügen, trennen. Der Worker ist nachgestellt, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/meinefotos_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", W = "http://localhost:8799";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const KOPF = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "Authorization, X-Verbindung" };
const V = "a".repeat(64), G = "b".repeat(64);
const foto = (id, name, bereich, gruppe, ort, zeit, kat) => ({ id, name, lat: "", auch: "", bereich, gruppe, ort, zeit, kat, klein: "k1.jpg", gross: "m1.jpg" });
const FOTOS = [foto("p1", "Amsel", "Vögel", "Drosseln", "Texel", "2025-05-03", [1]), foto("p2", "Amsel", "Vögel", "Drosseln", "Erfurt", "2024-11", [1]), foto("p3", "Säbelschnäbler", "Vögel", "Watvögel", "Texel", "2025-05-04", [0]), foto("p4", "Rotbuche", "Pflanzen", "Buchen", "Erfurt", "2024-10-01", [1]), foto("p5", "Landschaft", "Landschaften", "Landschaften", "", "", []), foto("p6", "<img src=x onerror=window.BOESE=1>", "Insekten", "Käfer", "Erfurt", "", [])];
(async () => {
  const b = await chromium.launch();
  const kontext = async (o = {}, frei = true) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 860 }, serviceWorkers: "block", ...o }), p = await c.newPage(), n = { liste: 0, status: 200, passwoerter: [] }; p.setDefaultTimeout(20000);
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route(/^https:\/\//, r => r.abort());
    await c.route(W + "/**", r => {
      const q = r.request(), u = new URL(q.url()), weg = u.pathname.replace("/grundschule/meinefotos", ""), h = q.headers();
      const j = (status, json) => r.fulfill({ status, headers: KOPF, json });
      if (q.method() === "OPTIONS") return r.fulfill({ status: 204, headers: KOPF });
      if (weg.startsWith("/bild/")) return u.searchParams.get("b") === G ? r.fulfill({ headers: KOPF, contentType: "image/png", body: BILD }) : j(403, {});
      if (weg === "/zugang") { const x = q.postData(); n.passwoerter.push(x); return x === "richtig" ? j(200, { verbindung: V, bild: G }) : j(403, { fehler: x === "GAST" ? "gast" : "falsch" }); }
      if (weg === "/trennen") { n.getrennt = h["x-verbindung"] === V; return j(200, { ok: 1 }); }
      if (!weg) { n.liste++; return n.status !== 200 ? j(n.status, { fehler: "getrennt" }) : h["x-verbindung"] === V ? j(200, { kat: ["Küste und Meer", "Wald"], fotos: FOTOS }) : j(403, {}); }
      return j(502, {});
    });
    await c.addInitScript(f => { localStorage.setItem("lernplattform:hefte-server", "http://localhost:8799"); if (f) localStorage.setItem("lernplattform:hefte", "test"); }, frei);
    await p.goto(BASIS + "#/thema/sachunterricht/voegel"); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    return [p, n];
  };
  const auf = async p => { await p.evaluate(() => { window.F = null; Bildbrowser.oeffnen({ waehlen: x => { window.F = x; }, fremd: f => { window.F = f; } }); }); await p.waitForSelector('.bb-ordner[data-k="db"]'); };
  const verbinde = async p => { await p.click('[data-fremd="meine"]'); await p.fill(".mf-box input", "richtig"); await p.keyboard.press("Enter"); await p.waitForSelector(".bb-nur .bb-bild"); };
  const namen = p => p.locator(".bb-bild figcaption b").allTextContents(), n1 = async p => (await namen(p)).length;
  const sieb = (p, id, w) => p.selectOption(`[data-sieb="${id}"]`, w);

  const teil1 = (async () => {
    const [p, n] = await kontext(); await auf(p); await p.click('[data-fremd="meine"]');
    await p.fill(".mf-box input", "falsch"); await p.keyboard.press("Enter"); await p.waitForFunction(() => /stimmt nicht/.test(document.querySelector(".mf-m").textContent)); pruefe("falsches Passwort wird gemeldet", true);
    await p.fill(".mf-box input", "GAST"); await p.keyboard.press("Enter"); await p.waitForFunction(() => /Gäste/.test(document.querySelector(".mf-m").textContent)); pruefe("der Gästecode reicht nicht", true);
    await p.fill(".mf-box input", "richtig"); await p.keyboard.press("Enter"); await p.waitForSelector(".bb-nur .bb-bild"); pruefe("verbunden: alle Fotos stehen da", await n1(p) === 6);
    pruefe("das Passwort bleibt nirgends liegen", !await p.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }).includes("richtig")));
    pruefe("Namen werden nicht als HTML gelesen", !await p.evaluate(() => window.BOESE));
    await sieb(p, "ort", "Texel"); pruefe("Filter Ort", (await namen(p)).join() === "Amsel,Säbelschnäbler");
    await sieb(p, "kat", "Wald"); pruefe("zwei Filter zusammen", (await namen(p)).join() === "Amsel");
    pruefe("Zahlen richten sich nach den übrigen Filtern", (await p.locator('[data-sieb="ort"] option').allTextContents()).join() === "Ort,Erfurt (2),Texel (1)");
    await p.click("[data-sieb-weg]"); pruefe("Zurücksetzen zeigt wieder alles", await n1(p) === 6);
    await p.fill(".bb-suche input", "Drosseln Mai"); await p.waitForFunction(() => document.querySelectorAll(".bb-bild").length === 1); pruefe("Suche nach Gruppe und Monat", (await namen(p)).join() === "Amsel");
    await p.locator(".bb-bild").click(); await p.waitForFunction(() => !document.querySelector(".bb-fenster")); pruefe("gewähltes Foto kommt an", await p.evaluate(async () => F?.titel === "Amsel" && F.bq.a === "eigen" && (await Fremdbild.alsBild(F)).src.startsWith("data:image/")));
    pruefe("nur einmal vom Server geholt", n.liste === 1);
  })();
  const teil2 = (async () => {
    const [p, n] = await kontext(); await auf(p); await verbinde(p); await p.keyboard.press("Escape"); pruefe("Esc schließt das Fenster", await p.locator(".bb-fenster").count() === 0);
    await auf(p); await p.waitForSelector('.bb-ordner[data-k="db-meine"]'); pruefe("eigener Ordner, kein Knopf mehr", await p.isHidden(".bb-fremd"));
    await p.fill(".bb-suche input", "Amsel"); await p.waitForSelector(".bb-bild"); pruefe("gemeinsame Suche: eigene Fotos zuerst", (await p.locator(".bb-ug").first().textContent()) === "Meine Fotos" && (await p.locator('[data-filter="meine"] i').textContent()) === "2" && await p.locator(".bb-ug").count() > 1);
    await p.click('[data-filter="meine"]'); pruefe("auf eigene eingrenzen, dann filtern", await n1(p) === 2 && await p.isVisible('[data-sieb="jahr"]')); await sieb(p, "jahr", "2024"); pruefe("Filter in der Suche", await n1(p) === 1);
    await p.click('[data-filter="db"]'); pruefe("Datenbanken ohne eigene Fotos", await n1(p) === 0 && await p.isHidden(".bb-sieb"));
    await p.click('[data-filter="meine"]'); await p.locator(".bb-bild").first().click(); await p.evaluate(() => Fremdbild.aufsBlatt(F));
    pruefe("Foto eingebettet auf dem Blatt, ohne Zugang darin", await p.evaluate(g => { const x = ABSpeicher.aktuell().bs.find(y => y.typ === "bild"); return x.src.startsWith("data:image/") && x.bq.a === "eigen" && !JSON.stringify(ABSpeicher.aktuell()).includes(g); }, G));
    pruefe("„Zuletzt verwendet“ enthält keinen Zugang", await p.evaluate(g => { const t = localStorage.getItem("gsp.bb.zuletzt"); return t.includes("natur.einmoritz") && !t.includes(g); }, G));
    await auf(p); await p.click('.bb-ordner[data-k="zuletzt"]'); pruefe("„Zuletzt verwendet“ zeigt das Foto", (await p.locator(".bb-bild img").first().getAttribute("src")).includes("/bild/p"));
    await p.click('.bb-ast[data-k="db-meine"]'); await p.click(".bb-trennen"); await p.waitForFunction(() => !document.querySelector(".bb-fenster")); pruefe("Trennen beendet die Verbindung", n.getrennt && await p.evaluate(() => !localStorage.getItem("lernplattform:meinefotos")));
    await auf(p); pruefe("danach steht wieder der Knopf da", /verbinden/.test(await p.textContent('[data-fremd="meine"]')));
  })();
  const teil3 = (async () => {
    const [p, n] = await kontext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true }); await auf(p); await verbinde(p);
    pruefe("Handy: nichts ragt heraus", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll(".bb-bild")].every(x => x.getBoundingClientRect().right <= innerWidth + 1)));
    n.status = 403; await p.reload(); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 }); await auf(p); await p.waitForFunction(() => /verbinden/.test(document.querySelector('[data-fremd="meine"]')?.textContent)); pruefe("Passwort geändert: neu verbinden, Rest geht weiter", true);
  })();
  const teil4 = (async () => {
    const [p, n] = await kontext(); await auf(p); await verbinde(p); n.status = 502; await p.reload(); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 }); await auf(p); await p.waitForSelector('[data-fremd="meine"]');
    pruefe("Foto-Website weg: Verbindung bleibt", (await p.textContent('[data-fremd="meine"]')) === "Meine Fotos"); await p.click('[data-fremd="meine"]'); await p.waitForSelector(".bb-nur .bb-leer"); pruefe("und es steht da, woran es liegt", /nicht erreichbar/.test(await p.textContent(".bb-nur .bb-leer")));
  })();
  const teil5 = (async () => {
    const [p] = await kontext({}, false); await auf(p); pruefe("ohne Freischaltung ist nichts davon zu sehen", await p.locator('[data-fremd="meine"], [data-k="db-meine"]').count() === 0);
  })();
  await Promise.all([teil1, teil2, teil3, teil4, teil5].map((t, i) => t.catch(e => pruefe("Teil " + (i + 1) + ": " + e.message.slice(0, 400), false)))); await b.close();
  console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
