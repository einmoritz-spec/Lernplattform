/* Filme (js/filme.js) auf der Themenseite, als Fenster, im Arbeitsblatt und im Tafeltool (js/klasse/film.js, js/klasse/thema.js).
   Ohne Netz: Wikimedia ist mit film_test.webm (Testbild, 30 Sekunden) nachgestellt.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/filme_test.js */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", CLIP = fs.readFileSync(path.join(__dirname, "film_test.webm"));
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch();
  const seite = async (ziel, { groesse = { width: 1280, height: 860 }, kaputt = false, handy = false } = {}) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block", hasTouch: handy, isMobile: handy }), p = await c.newPage(); p.zustand = { kaputt, abrufe: [] };
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route(/^https:\/\/upload\.wikimedia\.org\//, r => {
      p.zustand.abrufe.push(r.request().url()); const kopf = { "Access-Control-Allow-Origin": "*", "Accept-Ranges": "bytes" };
      if (p.zustand.kaputt) return r.fulfill({ status: 404, headers: kopf });
      const m = /bytes=(\d+)-(\d*)/.exec(r.request().headers().range || ""), a = m ? +m[1] : 0, z = m && m[2] ? Math.min(+m[2], CLIP.length - 1) : CLIP.length - 1;
      r.fulfill({ status: m ? 206 : 200, contentType: "video/webm", body: CLIP.subarray(a, z + 1), headers: { ...kopf, ...(m ? { "Content-Range": `bytes ${a}-${z}/${CLIP.length}` } : {}) } });
    });
    await p.goto(BASIS + ziel); return p;
  };
  const thema = async (weg, o) => { const p = await seite("#/thema/" + weg, o); await p.waitForSelector("#medPlatz [data-med]", { timeout: 30000 }); await p.click('#medPlatz [data-med="filme"]'); await p.locator("#med-filme").scrollIntoViewIfNeeded(); await p.waitForSelector(EIN + ".pfo-raster:not(.lade) .pfo-k"); return p; };
  const EIN = "#med-filme .pfo.ein ", FEN = "#filmfenster:not([hidden]) ";
  const auf = async (p, vor) => { await p.click(vor + ".pfo-k"); await p.waitForFunction(v => document.querySelector(v + "video")?.readyState >= 2, vor); };
  const stelle = (p, s, sel) => p.evaluate(([x, q]) => new Promise(ok => { const v = document.querySelector(q); v.pause(); v.addEventListener("seeked", ok, { once: true }); v.currentTime = x; }), [s, sel]);
  const blatt = p => p.evaluate(() => (ABSpeicher.aktuell()?.bs || []).filter(x => x.typ === "bild"));

  const teil1 = (async () => {
    const p = await thema("sachunterricht/insekten-bienen");
    pruefe("Knopf in der Mediathek, kein eigener Abschnitt", await p.locator('.abschnitt[data-key="filme"]').count() === 0 && await p.locator(EIN + ".pfo-k").count() >= 2);
    pruefe("ohne Klick lädt nichts von Wikimedia", !p.zustand.abrufe.some(u => u.includes(".webm")));
    pruefe("Vorschaubilder sind da", await p.evaluate(async s => { const l = [...document.querySelectorAll(s)]; await Promise.all(l.map(i => { i.loading = "eager"; return i.decode(); })); return l.every(i => i.naturalWidth === 640); }, EIN + ".pfo-bild img"));
    await auf(p, EIN); pruefe("Film öffnet sich, startet nicht von allein", await p.evaluate(s => document.querySelector(s).paused, EIN + "video"));
    pruefe("Quelle und Lizenz stehen dabei", /ZDF.*CC BY/.test(await p.textContent(EIN + ".fil-quelle")));
    await p.click(EIN + ".fil-text summary"); await p.waitForFunction(s => document.querySelector(s)?.textContent.length > 200, EIN + ".fil-text div");
    pruefe("gesprochener Text ohne Zeitmarken, mit Herkunft", !/-->|NOTE|WEBVTT/.test(await p.textContent(EIN + ".fil-text div")) && /mitgeschrieben|Wikimedia Commons/.test(await p.textContent(EIN + ".fil-text small")));
    await stelle(p, 7, EIN + "video"); await p.click(EIN + '[data-bild="blatt"]'); await p.waitForSelector(EIN + ".fil-meldung a"); let l = await blatt(p);
    pruefe("Standbild liegt eingebettet auf dem Blatt", l.length === 1 && l[0].src.startsWith("data:image/jpeg") && Math.abs(l[0].ratio - 9 / 16) < .01);
    pruefe("Quelle kommt mit aufs Blatt", await p.evaluate(() => { const x = ABSpeicher.aktuell().bs.find(y => y.typ === "bild"), t = AB.bq.text(AB.bq.quelle(x, x.src)); return /Standbild aus/.test(t) && /CC BY/.test(t); }));
    await p.click(EIN + '[data-bild="blatt"]'); await p.waitForSelector(EIN + ".fil-meldung a"); pruefe("dieselbe Stelle nicht doppelt", (await blatt(p)).length === 1);
    await stelle(p, 12, EIN + "video"); await p.click(EIN + '[data-bild="blatt"]'); await p.waitForFunction(() => ABSpeicher.aktuell().bs.filter(x => x.typ === "bild").length === 2); pruefe("andere Stelle: zweites Bild", true);
    await p.click(EIN + ".pfo-zurueck"); pruefe("zurück zur Übersicht", await p.isVisible(EIN + ".pfo-raster") && !await p.locator(EIN + "video").count());
    await auf(p, EIN); await stelle(p, 9, EIN + "video"); await p.click(EIN + "[data-tafel]");
    await p.waitForFunction(() => document.querySelector(".kw-film video")?.readyState >= 2 && Math.abs(document.querySelector(".kw-film video").currentTime - 9) < .6);
    pruefe("Film an der Tafel, an derselben Stelle", /klasse\/film/.test(p.url()));
    await p.keyboard.press("Space"); await p.waitForSelector(".kw-film.laeuft"); await p.keyboard.press("Space"); await p.waitForSelector(".kw-film:not(.laeuft)"); pruefe("Leertaste startet und hält an", true);
    const t0 = await p.evaluate(() => document.querySelector(".kw-film video").currentTime); await p.keyboard.press("ArrowRight"); await p.waitForFunction(t => document.querySelector(".kw-film video").currentTime > t + 4, t0); pruefe("Pfeiltaste springt vor", true);
    await p.click('.kw-film [data-t="ut"]'); pruefe("Untertitel lassen sich einschalten", await p.evaluate(() => document.querySelector(".kw-film video").textTracks[0].mode === "showing"));
    const r = await p.evaluate(() => { const x = document.querySelector(".kw-bi-rahmen").getBoundingClientRect(); return x.width / x.height; }); pruefe("Rahmen im Format 16:9", Math.abs(r - 16 / 9) < .02);
    await p.click('.kw-film [data-t="bild"]'); await p.waitForFunction(() => /klasse\/bild/.test(location.hash) && document.querySelector(".kw-bi-rahmen img")?.naturalWidth > 0);
    pruefe("Standbild an der Tafel, mit Nachweis", /Standbild aus.*CC BY/.test(await p.textContent(".kw-bi-nachweis")));
    await p.context().close();
  })();

  const teil2 = (async () => {
    const p = await seite("#/klasse/film"); await p.waitForSelector('[data-t="suchen"]'); await p.click('[data-t="suchen"]'); await p.waitForSelector(FEN + ".pfo-raster:not(.lade)");
    const n = await p.locator(FEN + ".pfo-k").count(); pruefe("Tafelkarte: Fenster mit allen Filmen", n > 30);
    await p.fill(FEN + "input", "wind"); pruefe("Suche grenzt ein", await p.locator(FEN + ".pfo-k").count() < 6 && (await p.locator(FEN + ".pfo-k b").allTextContents()).includes("Wie entsteht Wind?"));
    await p.fill(FEN + "input", "xyzxyz"); pruefe("nichts gefunden: Hinweis", /Kein Film/.test(await p.textContent(FEN + ".pfo-leer")));
    await p.click(FEN + '.pfo-chips button:has-text("Tiere")'); pruefe("Bereich grenzt ein", await p.locator(FEN + ".pfo-k").count() < n);
    await p.click(FEN + ".pfo-k"); await p.waitForFunction(() => document.querySelector(".kw-film video")?.readyState >= 2); pruefe("ausgewählter Film steht an der Tafel", await p.locator("#filmfenster:not([hidden])").count() === 0);
    await p.click('.kw-film [data-t="wahl"]'); await p.waitForSelector(".kw-bi-kachel"); pruefe("zuletzt gezeigte Filme zur Wahl", await p.locator(".kw-bi-kachel").count() === 1);
    await p.evaluate(() => { location.hash = "#/klasse/thema"; }); await p.click('[data-k="sachunterricht/wetter"]'); await p.click('.kw-th-reiter button:has-text("Filme")'); await p.click(".kw-th-filme button");
    await p.waitForFunction(() => document.querySelector(".kw-th-einbett .kw-film video")?.readyState >= 2); pruefe("Tafelkarte „Thema“: Reiter Filme, Film läuft eingebettet", true);
    await p.click('.kw-film [data-t="wahl"]'); await p.waitForSelector(".kw-th-filme"); pruefe("„Anderer Film“ führt zu den Filmen des Themas", true);
    await p.click(".kw-th-filme button"); await p.waitForSelector(".kw-film video"); await p.click(".kw-th-zur-schwebe"); await p.waitForSelector(".kw-th-filme"); pruefe("Zurück-Knopf ebenso", true);
    await p.context().close();
  })();

  const teil3 = (async () => {
    const p = await thema("sachunterricht/wetter", { kaputt: true }); await p.click(EIN + ".pfo-k"); await p.waitForSelector(EIN + ".fil-fehlt"); pruefe("Film nicht erreichbar: Hinweis", true);
    p.zustand.kaputt = false; await p.click(EIN + ".fil-fehlt button"); await p.waitForFunction(v => document.querySelector(v + "video")?.readyState >= 2, EIN); pruefe("noch einmal versuchen klappt", true);
    p.zustand.kaputt = true; await p.evaluate(() => { location.hash = "#/klasse/film"; }); await p.waitForSelector('[data-t="suchen"]'); await p.click('[data-t="suchen"]'); await p.click(FEN + ".pfo-k"); await p.waitForSelector('.kw-film.kaputt [data-t="neu"]'); pruefe("Tafel: Hinweis statt leerer Fläche", true);
    p.zustand.kaputt = false; await p.click('[data-t="neu"]'); await p.waitForFunction(() => document.querySelector(".kw-film video")?.readyState >= 2); pruefe("Tafel: noch einmal versuchen klappt", true);
    await p.evaluate(() => { window.__b = Filme.waehlen(); }); await p.waitForSelector(FEN + ".pfo-k"); await auf(p, FEN); await p.click(FEN + '[data-bild="nimm"]');
    pruefe("Standbild beim Bildeinfügen", await p.evaluate(async () => { const f = await window.__b, x = await Fremdbild.alsBild(f); return /^terrax:/.test(f.id) && x.src.startsWith("data:image/jpeg"); }));
    await p.evaluate(() => { window.__b = Filme.waehlen(); }); await p.waitForSelector(FEN + ".pfo-k"); await p.keyboard.press("Escape"); pruefe("Esc bricht ab", await p.evaluate(async () => await window.__b === null));
    await p.context().close();
  })();

  const teil4 = (async () => {
    for (const [name, groesse] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const p = await thema("sachunterricht/demokratie", { groesse, handy: true });
      const quer = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      const a = await quer(); await auf(p, EIN); pruefe(name + ": nichts läuft über den Rand", a <= 0 && await quer() <= 0);
      pruefe(name + ": Knöpfe groß genug", await p.evaluate(s => [...document.querySelectorAll(s)].every(k => !k.offsetParent || k.offsetHeight >= 38), EIN + "button.knopf"));
      await p.context().close();
    }
  })();

  const teil5 = (async () => {
    const p = await seite("#/thema/sachunterricht/insekten-bienen"); await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.waitForSelector(".med-film");
    const k = p.locator(".med-k", { has: p.locator(".med-film") }).first(), t = await k.locator(".pfo-k b").textContent(); pruefe("„Alles“: Filmkarte mit Länge und Abspielzeichen", /^\d:\d\d$/.test(await k.locator("small").textContent()));
    await k.locator("[data-blatt]").click(); await p.waitForSelector(".med-k .pfo-plus.an"); pruefe("Bild aus dem Film liegt mit Quelle auf dem Blatt", /Standbild aus/.test((await blatt(p)).at(-1).bq.w));
    await k.locator(".pfo-k").click(); await p.waitForFunction(v => document.querySelector(v + "video")?.readyState >= 2, EIN); pruefe("Karte öffnet genau diesen Film", await p.textContent(EIN + "h3") === t);
    await p.evaluate(v => document.querySelector(v + "video").play(), EIN); await p.evaluate(v => { window.__v = document.querySelector(v + "video"); }, EIN); await p.click('[data-med="alles"]'); pruefe("Wechsel hält den Film an", await p.evaluate(() => __v.paused));
    await p.click('[data-med="filme"]'); await p.click('[data-med="filme"]'); await p.waitForSelector(EIN + ".pfo-raster:not(.lade) .pfo-k"); await auf(p, EIN); pruefe("neu aufgebaut: ein Klick, ein Film", await p.locator(EIN + "video").count() === 1);
    await p.fill(".med-suche input", "katze"); await p.press(".med-suche input", "Enter"); await p.waitForFunction(() => { const l = [...document.querySelectorAll("#med-alles .med-k")]; return l.length && l.every(x => x.querySelector(".med-film")); }); pruefe("Suche findet Filme auch aus anderen Themen", true);
    await p.click("#med-alles .pfo-k"); await p.waitForSelector(EIN + "video"); pruefe("Treffer öffnet den Film", /Katze/i.test(await p.textContent(EIN + "h3")));
    await p.context().close();
  })();
  const erg = await Promise.allSettled([teil1, teil2, teil3, teil4, teil5]); erg.forEach((e, i) => e.status === "rejected" && pruefe(`Teil ${i + 1}: ${e.reason}`, false));
  await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
