/* Filme als Video-QR-Code auf dem Arbeitsblatt (js/filme.js, js/fremdbild.js, js/blatt/bausteine-qr.js, editor.js) und die Filmseite f/ dahinter. Wikimedia ist mit film_test.webm nachgestellt.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/video_qr_test.js
   BILDER=/ordner/ legt Bilder zum Ansehen ab */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", CLIP = fs.readFileSync(path.join(__dirname, "film_test.webm")), BILDER = process.env.BILDER;
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch();
  const seite = async (adresse, o = {}) => {
    const c = await b.newContext({ viewport: { width: 1366, height: 900 }, serviceWorkers: "block", deviceScaleFactor: BILDER ? 2 : 1, ...o }), p = await c.newPage(); p.kaputt = false;
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route(u => u.protocol === "https:", r => {
      const kopf = { "Access-Control-Allow-Origin": "*", "Accept-Ranges": "bytes" }; if (!/upload\.wikimedia/.test(r.request().url()) || p.kaputt) return r.fulfill({ status: 404, headers: kopf });
      const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ""), a = m ? +m[1] : 0, z = m && m[2] ? Math.min(+m[2], CLIP.length - 1) : CLIP.length - 1;
      r.fulfill({ status: m ? 206 : 200, contentType: "video/webm", body: CLIP.subarray(a, z + 1), headers: { ...kopf, ...(m ? { "Content-Range": `bytes ${a}-${z}/${CLIP.length}` } : {}) } });
    });
    await p.goto(adresse); return p;
  };
  const bild = (p, n) => BILDER && p.screenshot({ path: BILDER + n + ".png" });
  const qrs = p => p.evaluate(() => ABSpeicher.aktuell().bs.filter(x => x.typ === "qr").map(x => ({ url: x.url, sym: x.qrSym, unter: x.unter, g: x.groesse, frei: x.frei })));
  const thema = async weg => { const p = await seite(BASIS + "#/thema/" + weg); await p.waitForSelector("#medPlatz [data-med]", { timeout: 30000 }); await p.locator("#medPlatz").scrollIntoViewIfNeeded(); return p; };
  const code = '.ab-bs[data-typ="qr"]', lage = async (p, i = 0) => p.locator(code).nth(i).boundingBox();
  /* Blatt mit genau diesen Bausteinen öffnen; erst den Editor verlassen, sonst speichert er sein altes Blatt darüber */
  const blattMit = async (p, typ, d) => {
    await p.evaluate(() => { location.hash = "#/"; }); await p.waitForFunction(() => !document.querySelector(".ab-seite svg")); await p.waitForTimeout(500);
    await p.evaluate(([typ, d]) => { const x = ABSpeicher.aktuell(); x.bs = [AB.vorschlagBaustein({ typ, d })]; ABSpeicher.speichere(x); location.hash = "#/arbeitsblatt"; }, [typ, d]);
    await p.waitForSelector(`.ab-bs[data-typ="${typ}"]`, { timeout: 30000 }); await p.waitForTimeout(500);
  };
  const zieh = async (p, x, y) => { const r = await lage(p); await p.mouse.move(r.x + r.width / 2, r.y + 12); await p.mouse.down(); await p.mouse.move(x - 30, y - 30, { steps: 5 }); await p.mouse.move(x, y, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(400); };

  const teil1 = (async () => {
    const p = await thema("sachunterricht/insekten-bienen"); await p.waitForSelector(".med-film");
    const k = p.locator(".med-k", { has: p.locator(".med-film") }).first(); await k.locator("[data-blatt]").click(); await p.waitForSelector(".med-k .pfo-plus.an"); let l = await qrs(p);
    pruefe("Karte in „Alles“: ein Video-QR-Code, kein Bild", l.length === 1 && l[0].sym === "video" && /\/f\/#[a-z-]+$/.test(l[0].url) && l[0].unter.length > 5 && await p.evaluate(() => !ABSpeicher.aktuell().bs.some(x => x.typ === "bild")));
    await p.click('#medPlatz [data-med="filme"]'); const g = "#med-filme "; await p.locator(g + ".pfo-k").nth(1).click(); await p.click(g + '[data-qr="blatt"]'); await p.waitForSelector(g + '[data-qr="blatt"].an'); l = await qrs(p);
    pruefe("Knopf beim geöffneten Film: zweiter Code, liegt nicht auf dem ersten", l.length === 2 && (l[0].frei.x !== l[1].frei.x || l[0].frei.y !== l[1].frei.y)); await bild(p, "film-knopf");
    await p.click(g + '[data-qr="blatt"]'); await p.waitForSelector(".ab-seite svg", { timeout: 30000 }); await p.waitForTimeout(800); pruefe("noch ein Klick öffnet das Arbeitsblatt, nichts doppelt", (await qrs(p)).length === 2); await bild(p, "blatt");
    const s = await p.locator(".ab-seite").first().boundingBox();
    for (const [wo, fx, fy] of [["oben links", .2, .2], ["Mitte", .5, .5], ["unten rechts", .8, .7]]) {
      const x = s.x + s.width * fx, y = Math.min(860, s.y + s.height * fy); await zieh(p, x, y); const r = await lage(p); pruefe("frei verschiebbar: " + wo, Math.abs(r.x + r.width / 2 - x) < 25 && Math.abs(r.y + 12 - y) < 25);
    }
    await zieh(p, s.x + s.width / 2, s.y + 400); await bild(p, "verschoben"); let r = await lage(p); const vor = (await qrs(p))[0], e = await p.locator(code + " .ab-reck.ur").boundingBox();
    await p.mouse.move(e.x + e.width / 2, e.y + e.height / 2); await p.mouse.down(); await p.mouse.move(e.x + 50, e.y + 50, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(400); const nach = (await qrs(p))[0], r2 = await lage(p);
    pruefe("Ecke ziehen macht den Code größer, Mitte bleibt", nach.g > vor.g + 5 && Math.abs(r2.x + r2.width / 2 - r.x - r.width / 2) < 4);
    await p.keyboard.press("Control+z"); await p.waitForTimeout(300); pruefe("Rückgängig", (await qrs(p))[0].g === vor.g);
    await p.context().close();
  })();

  const teil2 = (async () => {
    const p = await seite(BASIS + "#/arbeitsblatt"); await p.waitForSelector(".ab-seite svg", { timeout: 30000 });
    /* volles Blatt: Der Code bekommt eine freie Stelle und der Text weicht ihm aus, bis man ihn verschiebt */
    const r = await p.evaluate(() => { const doc = ABSpeicher.aktuell(), t = (n) => AB.vorschlagBaustein({ typ: "text", d: { text: "Wort ".repeat(n) } }); const d = { ...doc, bs: Array.from({ length: 5 }, () => t(60)) }, q = AB.videoQr({ id: "honig", titel: "So entsteht Bienenhonig" }); AB.freierPlatz(d, q); d.bs.push(q);
      const stoert = () => { const L = AB.layout(d, { loes: false }), s = L.seiten.flatMap(x => x.stuecke.map(y => ({ ...y, nr: x.nr }))), c = s.find(x => x.b === q); return s.some(x => x.b !== q && x.nr === c.nr && x.h && x.x < c.x + c.w && x.x + x.w > c.x && x.y < c.y + c.h && x.y + x.h > c.y); };
      const a = stoert(); for (let i = 0; i < 25; i++) d.bs.push(t(60)); return [a, stoert(), AB.layout(d, { loes: false }).seiten.length]; });
    pruefe("neuer Code verdeckt nichts, auch wenn das Blatt weiterwächst", !r[0] && !r[1] && r[2] > 1);
    await blattMit(p, "bild", {});
    await p.click('.ab-bs[data-typ="bild"]'); await p.waitForSelector(".bb-box input[type=search], .bb-box input"); await p.locator(".bb-box input").first().fill("Bienenhonig"); await p.waitForSelector(".bb-film"); await bild(p, "bildbrowser");
    pruefe("Bildbrowser sagt vorher, dass ein QR-Code kommt", /QR-Code/.test(await p.locator(".bb-film").first().textContent())); await p.locator(".bb-bild", { has: p.locator(".bb-film") }).first().locator("img").click(); await p.waitForSelector(code); await p.waitForTimeout(400);
    const l = await qrs(p); pruefe("leeres Bild wird durch den Video-QR-Code ersetzt", l.length === 1 && /#honig$/.test(l[0].url) && await p.evaluate(() => ABSpeicher.aktuell().bs.length === 1)); await bild(p, "eingefuegt");
    await p.evaluate(() => { window.__f = Filme.waehlen({ blatt: true }); }); await p.click("#filmfenster .pfo-k"); await p.click('#filmfenster [data-qr="nimm"]'); pruefe("Filmfenster im Arbeitsblatt liefert den Film", await p.evaluate(async () => !!(await window.__f).video.id));
    await blattMit(p, "qr", { ziel: "link", url: "https://example.org", align: "links" });
    const s = await p.locator(".ab-seite").first().boundingBox(), q = await lage(p); await p.mouse.move(q.x + 30, q.y + 30); await p.mouse.down(); await p.mouse.move(s.x + s.width * .6, s.y + 420, { steps: 8 }); await p.mouse.up(); await p.waitForTimeout(400);
    const n = await lage(p); pruefe("auch ein gewöhnlicher QR-Code lässt sich frei verschieben", !!(await qrs(p))[0].frei && Math.abs(n.x + 30 - s.x - s.width * .6) < 25 && Math.abs(n.y + 30 - s.y - 420) < 25);
    await p.context().close();
  })();

  const teil3 = (async () => {
    for (const [n, o] of [["Handy", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }], ["Tablet", { viewport: { width: 1180, height: 820 }, hasTouch: true }]]) {
      const p = await seite(BASIS.replace("grundschule/", "f/#honig"), o); await p.waitForSelector(".los"); await bild(p, "filmseite-" + n);
      pruefe(n + ": Filmseite passt, Titel und Quelle da", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && document.querySelector(".buehne").getBoundingClientRect().bottom <= innerHeight && /Bienenhonig/.test(document.querySelector("h1").textContent) && /CC BY/.test(document.querySelector(".quelle").textContent)));
      await p.click(".los"); await p.waitForFunction(() => document.querySelector("video").currentTime > .2); pruefe(n + ": ein Tipp spielt den Film", true); await p.context().close();
    }
    const p = await seite(BASIS.replace("grundschule/", "f/#gibtsnicht")); await p.waitForSelector(".leer"); pruefe("unbekannter Film: Hinweis", true); p.kaputt = true;
    await p.evaluate(() => { location.hash = "#wind"; }); await p.waitForSelector(".fehlt button"); p.kaputt = false; await p.click(".fehlt button"); await p.waitForFunction(() => document.querySelector("video")?.readyState > 0); pruefe("nicht erreichbar: noch einmal versuchen klappt", true);
    await p.context().close();
  })();
  (await Promise.allSettled([teil1, teil2, teil3])).forEach((e, i) => e.status === "rejected" && pruefe(`Teil ${i + 1}: ${e.reason}`, false));
  await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
