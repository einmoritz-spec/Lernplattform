/* Fenster „Vogelstimmen“ (js/artenstimmen.js) mit nachgestellten Fotos, Tönen und GBIF-Antworten, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/artenstimmen_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const n = 8000 * 5, TON = Buffer.alloc(44 + n, 128); TON.write("RIFF", 0); TON.writeUInt32LE(36 + n, 4); TON.write("WAVEfmt ", 8); TON.writeUInt32LE(16, 16); TON.writeUInt16LE(1, 20); TON.writeUInt16LE(1, 22);
TON.writeUInt32LE(8000, 24); TON.writeUInt32LE(8000, 28); TON.writeUInt16LE(1, 32); TON.writeUInt16LE(8, 34); TON.write("data", 36); TON.writeUInt32LE(n, 40);
const CC = "http://creativecommons.org/licenses/";
const ton = (nr, mehr = {}, m = {}) => ({ catalogNumber: "XC" + nr, behavior: "song", ...mehr, media: [{ type: "Sound", format: "audio/mpeg", description: "20 s", creator: "Wer " + nr, license: CC + "by-nc-sa/4.0/", identifier: `https://xeno-canto.org/sounds/uploaded/X/XC${nr}.mp3`, ...m }] });
const foto = (nr, mehr = {}, m = {}) => ({ references: "https://www.inaturalist.org/observations/" + nr, ...mehr, media: [{ type: "StillImage", rightsHolder: "Foto " + nr, license: CC + "by/4.0/", identifier: `https://inaturalist-open-data.s3.amazonaws.com/photos/${nr}/original.jpg`, ...m }] });
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const seite = async weg => {
    const c = await b.newContext({ viewport: { width: 1280, height: 860 }, serviceWorkers: "block" }), p = await c.newPage(); let kaputt = false;
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route("https://inaturalist-open-data.s3.amazonaws.com/**", r => r.fulfill({ contentType: "image/png", body: BILD }));
    await c.route("https://xeno-canto.org/**", r => r.request().url().includes("XCweg") ? r.fulfill({ status: 404 }) : r.fulfill({ contentType: "audio/wav", body: TON }));
    await c.route("https://api.gbif.org/**", r => {
      const u = new URL(r.request().url()), kopf = { "Access-Control-Allow-Origin": "*" }; if (kaputt) return r.fulfill({ status: 503, headers: kopf });
      const q = u.searchParams.get("q"), json = results => r.fulfill({ headers: kopf, json: { results } });
      if (u.pathname.endsWith("/match")) return r.fulfill({ headers: kopf, json: { usageKey: 77 } });
      if (u.pathname.endsWith("/species/search")) return json(q === "Wiedehopf" ? [{ key: 77, canonicalName: "Upupa epops", vernacularNames: [{ language: "deu", vernacularName: "Wiedehopf" }] }] : q === "Boese" ? [1, 2].map(k => ({ key: k, canonicalName: "X" + k, vernacularNames: [{ language: "deu", vernacularName: "Boese<img src=x onerror=window.boese=1>" + k }] })) : []);
      if (u.searchParams.get("mediaType") === "Sound") return json([ton(1), ton(2, { behavior: "call" }), ton(3, {}, { format: "audio/vnd.wave" }), ton(4, {}, { license: "" }), ton(5, {}, { identifier: "https://xeno-canto.org/sounds/uploaded/X/XCweg.mp3" }), ton(6, {}, { identifier: "https://boese.example/a.mp3" })]);
      return json([foto(1), foto(2), foto(3, { vitality: "dead" }), foto(4, {}, { license: CC + "by-nc/4.0/" }), foto(5)]);
    });
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    return Object.assign(p, { stoeren: x => kaputt = x });
  };
  const F = "#artenstimmen ", ruhe = p => p.evaluate(() => new Promise(r => setTimeout(r, 350)));
  const sucht = async (p, q) => { await p.fill(F + ".pfo-suche input", q); await p.press(F + ".pfo-suche input", "Enter"); await ruhe(p); };
  const teil1 = (async () => {
    const p = await seite("sachunterricht/voegel"); await p.click(".pfo-knopf[data-stimmen]"); await p.waitForSelector(F + ".ast-k");
    pruefe("alle Vögel, jeder mit Foto und Abspielknopf", await p.locator(".ast-k").count() === 55 && await p.locator(".ast-spiel").count() === 55 && await p.locator(F + ".pfo-raster img").count() === 55);
    await p.locator(".ast-spiel svg").first().click(); await ruhe(p); pruefe("Karte spielt, ohne die Großansicht zu öffnen", await p.getAttribute(".ast-spiel", "data-an") === "true" && await p.isHidden(F + ".pfo-gross"));
    await p.locator(".ast-spiel svg").nth(1).click(); await ruhe(p); pruefe("nur ein Ton zur gleichen Zeit", await p.locator('.ast-spiel[data-an="true"]').count() === 1);
    await p.click('[data-g="greif"]'); pruefe("Lebensraum filtert, Ton hört auf", await p.locator(".ast-k").count() === 6 && await p.locator('[data-an="true"]').count() === 0);
    await p.fill(F + ".pfo-suche input", "gruen"); await p.fill(F + ".pfo-suche input", "grün"); pruefe("Tippen filtert die Liste", (await p.locator(F + ".pfo-k b").allTextContents()).join() === "Grünfink,Grünspecht");
    await p.locator(".pfo-k", { hasText: "Grünspecht" }).click(); await p.locator('.ast-ton [data-ton]').first().click(); await p.waitForFunction(() => /^0:0[1-4] \//.test(document.querySelector(".ast-ton.an .ast-zeit")?.textContent), null, { timeout: 6000 });
    pruefe("Großansicht spielt mit laufender Zeit", true);
    const alt = await p.getAttribute(F + ".pfo-buehne img", "src"); await p.locator(".ast-toene h4").first().click(); await p.keyboard.press("ArrowRight"); await ruhe(p); pruefe("Pfeiltaste blättert durch die Fotos", alt !== await p.getAttribute(F + ".pfo-buehne img", "src"));
    await p.keyboard.press("Escape"); pruefe("Esc führt zur Übersicht, Ton hört auf", await p.isHidden(F + ".pfo-gross") && await p.locator('[data-an="true"]').count() === 0);
    await p.keyboard.press("Escape"); pruefe("Esc schließt das Fenster, Thema bleibt", await p.isHidden("#artenstimmen") && /voegel/.test(p.url()));
    await p.click(".pfo-knopf[data-stimmen]"); await p.waitForSelector(F + ".ast-k"); await p.goBack(); await ruhe(p); pruefe("Zurück schließt das Fenster, Thema bleibt", await p.isHidden("#artenstimmen") && /voegel/.test(p.url()));
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/voegel"); await p.click(".pfo-knopf[data-stimmen]"); await p.waitForSelector(F + ".ast-k");
    await sucht(p, "Wiedehopf"); await p.waitForSelector(F + ".ast-ton");
    pruefe("anderer Vogel: nur brauchbare Aufnahmen", (await p.locator(".ast-wer a").allTextContents()).sort().join() === "Wer 1,Wer 2,Wer 5");
    pruefe("anderer Vogel: keine toten Tiere, nur freie Fotos", await p.locator(F + ".pfo-streifen button").count() === 3);
    await p.locator(".ast-ton", { hasText: "Wer 5" }).locator("[data-ton]").click(); await p.waitForSelector(".ast-ton.fehlt"); pruefe("kaputte Aufnahme wird gemeldet", true);
    await sucht(p, "Boese"); pruefe("fremder Text bleibt Text", await p.locator(".ast-k").count() === 2 && !(await p.evaluate(() => window.boese)));
    await sucht(p, "Gibtsnicht"); pruefe("nichts gefunden: Hinweis", /Gibtsnicht/.test(await p.textContent(F + ".pfo-leer")));
    p.stoeren(true); await sucht(p, "Papagei"); await p.waitForSelector("[data-nochmal]"); p.stoeren(false); await p.click("[data-nochmal]"); await ruhe(p); pruefe("Störung: noch einmal versuchen", /Papagei/.test(await p.textContent(F + ".pfo-leer")));
  })();
  const teil3 = (async () => {
    const p = await seite("sachunterricht/wasservoegel"); await p.click(".pfo-knopf[data-stimmen]"); await p.waitForSelector(F + ".ast-k"); pruefe("Wasservögel: Gruppe ist gewählt", await p.getAttribute('[data-g="wasser"]', "aria-pressed") === "true"); await p.keyboard.press("Escape");
    await p.locator(".arb-k", { hasText: "Stockente" }).first().click(); await p.click(".arb-fotos-knopf[data-stimmen]"); await p.waitForSelector(F + ".ast-ton"); pruefe("Steckbrief öffnet den Vogel", await p.textContent(F + ".pfo-seite h3") === "Stockente"); await p.keyboard.press("Escape"); await p.keyboard.press("Escape");
    const l = await p.evaluate(async () => { const da = new Set((await (await fetch("daten/index.json")).json()).map(t => t.fach + "/" + t.id)); return Object.values(Artenstimmen.SAMMLUNG).flatMap(s => Object.keys(s.themen)).filter(k => !da.has(k)); });
    pruefe("alle Themen der Liste gibt es " + l, !l.length);
    const d = await p.evaluate(async () => (await (await fetch("daten/arten/voegel.json")).json()));
    const gr = new Set(d.gruppen.map(g => g[0])), schlecht = d.arten.filter(a => a.fotos.length < 3 || a.toene.length < 3 || !a.g.length || a.g.some(g => !gr.has(g)) || a.fotos.some(f => !f.w || !/^CC(0| BY 4\.0)$/.test(f.l) || !f.o) || a.toene.some(t => !t.w || !/^CC/.test(t.l) || !t.o || !t.u.startsWith("https://xeno-canto.org/sounds/"))).map(a => a.name);
    pruefe("Daten: jedes Foto und jeder Ton mit Urheber, Lizenz und Original " + schlecht, !schlecht.length);
  })();
  const teil4 = (async () => {
    const p = await seite("sachunterricht/wald"); pruefe("Wald: beide Knöpfe nebeneinander", await p.locator('.abschnitt[data-key="sachinfo"]>h2 .pfo-knopf').count() === 2);
    const q = await seite("sachunterricht/magnetismus"); pruefe("kein Knopf bei Magnetismus", await q.locator("[data-stimmen]").count() === 0);
  })();
  await Promise.all([teil1, teil2, teil3, teil4]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
