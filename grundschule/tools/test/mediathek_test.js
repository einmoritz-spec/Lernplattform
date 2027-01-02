/* Mediathek (js/mediathek.js): ein Bereich für alles auf der Themenseite, mit nachgestellten Fotos, Tönen und Klexikon-Artikeln, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/mediathek_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const n = 8000 * 5, TON = Buffer.alloc(44 + n, 128); TON.write("RIFF", 0); TON.writeUInt32LE(36 + n, 4); TON.write("WAVEfmt ", 8); TON.writeUInt32LE(16, 16); TON.writeUInt16LE(1, 20); TON.writeUInt16LE(1, 22);
TON.writeUInt32LE(8000, 24); TON.writeUInt32LE(8000, 28); TON.writeUInt16LE(1, 32); TON.writeUInt16LE(8, 34); TON.write("data", 36); TON.writeUInt32LE(n, 40);
const artikel = t => ({ parse: { title: t, text: `<div class="mw-parser-output"><p><b>${t}</b> steht im Wald. <a href="/wiki/Tiere">Tiere</a> sind viele.</p></div>` } });
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const seite = async (weg, { groesse = { width: 1280, height: 860 } } = {}) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => { const u = r.request().url(); if (/klexikon\.zum\.de.*action=parse/.test(u)) return r.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, json: artikel(new URL(u).searchParams.get("page")) }); return /inaturalist-open-data|wikimedia/.test(u) ? r.fulfill({ contentType: "image/png", headers: { "Access-Control-Allow-Origin": "*" }, body: BILD }) : /sounds/.test(u) ? r.fulfill({ contentType: "audio/wav", body: TON }) : r.abort(); });
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 }); return p;
  };
  const N = "#medPlatz ", arten = async p => (await p.locator(N + "[data-med]").allTextContents()).join(), offen = p => p.locator(N + ".med-flaeche:not([hidden])").evaluateAll(l => l.map(x => x.id).join()), ruhe = p => p.waitForTimeout(400);
  const hin = async p => { await p.locator(N).scrollIntoViewIfNeeded(); await p.waitForSelector(".med-k"); };
  const sucht = async (p, q) => { await p.fill(".med-suche input", q); await p.press(".med-suche input", "Enter"); await p.waitForSelector("#med-alles .med-k, #med-alles .pfo-leer"); await ruhe(p); };
  const wer = async p => { await p.waitForSelector(".artv .artv-reiter button"); return (await p.textContent(".artv h2")).trim().replace(/^(der|die|das) /, ""); };   // die eine Ansicht (js/steckbriefschau.js)
  const karte = (p, t) => p.locator(".med-k", { has: p.locator(`b:text-is("${t}")`) });
  const teil1 = (async () => {
    const p = await seite("sachunterricht/wald");
    pruefe("Wald: ein Bereich, „Alles“ offen, lädt erst beim Hinscrollen", await p.locator('.abschnitt[data-key="mediathek"]').count() === 1 && await offen(p) === "med-alles" && await p.locator(".med-k").count() === 0);
    await hin(p); const teile = await p.locator(".med-k").evaluateAll(l => [...new Set(l.flatMap(k => [...k.querySelectorAll("[data-teil]")].map(x => x.textContent)))]);
    pruefe("„Alles“ mischt Fotos, Bilder, Klexikon und Wörter", ["Foto", "Bild", "Klexikon", "Wort"].every(x => teile.includes(x)));
    await p.click("#med-alles .pfo-mehr");   // mit Pilzen und Spuren steht das Reh nicht mehr unter den ersten Karten
    pruefe("gleiche Sache, eine Karte: Reh mit Foto, Klexikon, Spur und Bild", (await karte(p, "Reh").locator(".med-teile button").allTextContents()).join() === "Foto,Klexikon,Spur,Bild");
    await karte(p, "Reh").locator("[data-ton]").click(); await p.waitForSelector(".med-ton.an"); pruefe("Stimme spielt auf der Karte", await p.locator(".med-ton.an").count() === 1 && await offen(p) === "med-alles");
    await karte(p, "Reh").locator("[data-blatt]").click(); await p.waitForSelector(".med-k .pfo-plus.an"); pruefe("Foto liegt mit Quelle auf dem Blatt", await p.evaluate(() => { const b = ABSpeicher.aktuell().bs.at(-1); return b.src.startsWith("data:") && !!b.bq.w; }));
    await karte(p, "Waldameise").locator("[data-blatt]").click(); await p.waitForFunction(() => document.querySelectorAll(".med-k .pfo-plus.an").length === 2); pruefe("Bild der App liegt mit seinem Pfad auf dem Blatt", await p.evaluate(() => /^bilder\/.*\.webp$/.test(ABSpeicher.aktuell().bs.at(-1).src)));
    { const kn = karte(p, "Waldameise").locator(".bild-kn"), sicht = () => kn.evaluate(k => getComputedStyle(k).opacity); await p.mouse.move(1, 1); await p.waitForTimeout(300); const vorher = await sicht();
      await karte(p, "Waldameise").locator(".pfo-bild").hover(); await p.waitForTimeout(300); pruefe("mit der Maus erscheinen Tafel und Blatt erst über dem Bild", vorher === "0" && await sicht() === "1"); }
    pruefe("Tafel und Blatt sitzen oben rechts auf dem Bild", await karte(p, "Waldameise").evaluate(k => { const b = k.querySelector(".pfo-bild").getBoundingClientRect(), l = [...k.querySelectorAll(".bild-kn button")].map(x => x.getBoundingClientRect()); return l.length === 2 && l.every(r => r.top - b.top === 8 && r.left > b.left && r.bottom < b.bottom) && b.right - l[1].right === 8; }));
    await karte(p, "Reh").locator(".pfo-k").click(); pruefe("Karte öffnet die eine Ansicht bei den Fotos, Ton hört auf", await wer(p) === "Reh" && (await p.textContent(".artv [data-satz].an")).replace("Mehr Bilder", "Fotos") === "Fotos" + await p.locator(".artv-daumen button").count() && await p.locator(".med-ton.an, .artv .an[data-ton]").count() === 0 && await offen(p) === "med-alles");
    const reiter = await p.locator(".artv-reiter button").allTextContents(); pruefe("Stimmen, Klexikon und Unterricht stehen in derselben Ansicht, Spuren links: " + reiter, ["Stimmen", "Klexikon", "Im Unterricht"].every(x => reiter.includes(x)) && await p.locator('.artv [data-satz="spuren"]').count() === 1);
    await p.click('.artv [data-reiter="klexikon"]'); await p.waitForSelector(".artv .kx-text"); pruefe("Klexikon-Artikel steht neben dem Foto", await p.textContent(".artv .kx-artikel h3") === "Reh" && await p.isVisible(".artv-buehne figure img") && await p.locator(".overlay:not([hidden])").count() === 0);
    await p.click(".artv .kx-text a"); await p.waitForFunction(() => document.querySelector(".artv .kx-artikel h3")?.textContent === "Tiere"); await p.click(".artv [data-zurueck]"); await p.waitForFunction(() => document.querySelector(".artv .kx-artikel h3")?.textContent === "Reh");
    pruefe("Verweis im Artikel und zurück", true); await p.keyboard.press("Escape"); await p.waitForSelector(".artv", { state: "detached" }); pruefe("Esc schließt, die Mediathek steht wie vorher", await offen(p) === "med-alles" && await karte(p, "Reh").isVisible());
  })();
  const teil7 = (async () => {
    const p = await seite("sachunterricht/wald"); await hin(p); await p.click("#med-alles .pfo-mehr"); await karte(p, "Reh").locator("[data-tafel]").click(); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe("von der Karte an die Tafel, mit Nachweis", /CC/.test(await p.textContent(".kw-bi-nachweis")));
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/wald"); await hin(p);
    await sucht(p, "specht"); const l = await p.locator(".med-k b").allTextContents(); pruefe("Suche findet in allem: " + l, l.includes("Buntspecht") && l.some(x => /Specht/i.test(x)) && l.length >= 3);
    await p.click('[data-med="voegel"]'); await p.waitForFunction(() => document.querySelectorAll("#med-voegel .ast-k").length === 3); pruefe("Knopf „Vögel“ übernimmt das Suchwort", true);
    await p.click('[data-med="bilder"]'); await p.waitForSelector("#med-alles .med-k"); pruefe("Bilder: nur Treffer unter den Bildern", (await p.locator(".med-k .med-teile").allTextContents()).every(x => x === "Bild"));
    await p.fill(".med-suche input", ""); await p.waitForSelector("#med-bilder .bviewer"); pruefe("ohne Suchwort wieder der Betrachter mit Tafel und Arbeitsblatt", await p.locator("#med-bilder .bild-kn button").count() === 2);
    await p.click('[data-med="alles"]'); await sucht(p, "Quatschwort"); pruefe("nichts gefunden: Hinweis", /Quatschwort/.test(await p.textContent("#med-alles")));
    await sucht(p, "<img src=x onerror=window.boese=1>"); pruefe("Suchwort bleibt Text", !(await p.evaluate(() => window.boese)));
    await p.fill(".med-suche input", ""); await ruhe(p); await p.focus('[data-med="alles"]'); await p.keyboard.press("End"); await ruhe(p); pruefe("Tastatur: Ende-Taste öffnet den letzten Knopf", await offen(p) === "med-wortschatz" && await p.evaluate(() => document.activeElement.dataset.med) === "wortschatz");
    await p.reload(); await p.waitForSelector(N + "[data-med]"); pruefe("gewählter Knopf bleibt gemerkt", await offen(p) === "med-wortschatz");
  })();
  const teil3 = (async () => {
    const p = await seite("sachunterricht/tiere-winter"); pruefe("Spuren bei Tiere im Winter vorn", /^Alles,Spuren,Tiere/.test(await arten(p)));
    await hin(p); await p.click('[data-med="spuren"]'); await p.waitForSelector("#med-spuren .pfo-k"); const name = await p.textContent("#med-spuren .pfo-k b"); await p.locator("#med-spuren .pfo-k").first().click();
    pruefe("Spur öffnet dasselbe Tier bei den Spuren: " + name, await wer(p) === name && /^Spuren/.test(await p.textContent(".artv [data-satz].an")) && (await p.textContent(".artv-unter b")).length > 3);
    await p.click('.artv [data-satz="fotos"]'); await p.waitForSelector(".artv-buehne figure img:not([data-netz])"); pruefe("von der Spur zum Tier mit einem Tipp", /^(Fotos|Mehr Bilder)/.test(await p.textContent(".artv [data-satz].an")) && await p.isVisible(".artv-buehne figure img"));
  })();
  const teil4 = (async () => {
    const p = await seite("sachunterricht/wald?abschnitt=klexikon"); await p.waitForSelector("#med-klexikon .kx-k"); pruefe("Link auf einen früheren Abschnitt öffnet ihn in der Mediathek", await offen(p) === "med-klexikon");
    await p.waitForTimeout(600); await p.click("#med-klexikon .kx-k >> text=Reh"); await p.waitForSelector("#med-klexikon .kx-tiere button"); await p.click("#med-klexikon .kx-tiere button"); await p.waitForSelector(".artv-buehne figure img"); pruefe("vom Artikel zu Fotos und Stimmen", await wer(p) === "Reh" && await p.locator(".artv :is(.artv-ruf, .artv-ton)").count() > 0);
  })();
  const teil5 = (async () => {
    for (const [name, groesse] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const p = await seite("sachunterricht/wald", { groesse }); await hin(p); let gut = true;
      const pr = () => p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll("#medPlatz .med-flaeche:not([hidden]) :is(.pfo, .med-k, .pfo-gross, .bviewer, .wbm, .ast-lex)")].every(x => x.getBoundingClientRect().right <= innerWidth + 1));
      for (const id of await p.locator("[data-med]").evaluateAll(l => l.map(x => x.dataset.med))) { await p.click(`[data-med="${id}"]`); await ruhe(p); gut &&= await pr(); }
      pruefe(name + ": in keiner Ansicht ragt etwas heraus, Knöpfe groß genug", gut && await p.locator("[data-med]").evaluateAll(l => l.every(x => x.offsetHeight >= 44)));
    }
  })();
  /* jede Themenseite: baut ohne Fehler, jede Sammlung liefert Karten mit Titel und Ziel. Pflanzen von Botanikus gibt es nur freigeschaltet */
  const teil6 = (async () => {
    const p = await seite("sachunterricht/wald"); const f = await p.evaluate(async () => {
      const aus = [], index = await (await fetch("daten/index.json")).json();
      for (const x of index) { const k = x.fach + "/" + x.id, t = await (await fetch(`daten/themen/${k}.json`)).json(), l = Mediathek.fuer(k, t);
        for (const s of l) { const c = await s.karten(k, "", t).catch(e => aus.push(k + " " + s.id + " " + e) && []); if (c.some(z => !z.titel || !z.o || !(z.bild || z.text || s.id === "wortschatz"))) aus.push(k + " " + s.id + ": " + c.filter(z => !z.titel || !z.o || !(z.bild || z.text)).map(z => z.titel).slice(0, 3)); if (!c.length && s.id !== "pflanzen") aus.push(k + " " + s.id + " leer"); } }
      return aus; });
    pruefe("alle Themen: jede Sammlung liefert brauchbare Karten " + f.slice(0, 12).join(" | ") + (f.length > 12 ? " … " + f.length : ""), !f.length);
  })();
  await Promise.all([teil1, teil2, teil3, teil4, teil5, teil6, teil7]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
