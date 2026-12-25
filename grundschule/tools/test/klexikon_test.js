/* Klexikon (js/klexikon.js, js/klasse/klexikon.js) auf der Themenseite, im Arbeitsblatt und an der Tafel, mit nachgestellter Schnittstelle, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/klexikon_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const satz = n => Array.from({ length: n }, (_, i) => `Dies ist der Satz mit der Nummer ${i + 1} im Text.`).join(" ");
const fig = (n, t, eigen) => `<figure typeof="mw:File/Thumb"><a href="/wiki/Datei:${n}"><img class="mw-file-element" src="${eigen ? "/images/a/ab/" + n : `https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/${n}/330px-${n}?utm_source=x`}" data-file-width="2000" data-file-height="1500"></a><figcaption>${t}</figcaption></figure>`;
const html = t => `<div class="mw-parser-output">${fig("Eins.jpg", "Ein Tier")}<p><b>${t}</b> sind <a href="/wiki/Tiere">Tiere</a> auf 5 m<sup>2</sup>. <img src=x onerror="window.boese=1">${satz(3)}</p><p>${satz(4)}</p>
  <h2><span class="mw-headline">Wie leben sie?</span></h2><p>${satz(24)}</p><ul><li>Punkt A</li><li>Punkt B</li></ul>${fig("Eigen.jpg", "Vom Klexikon", true)}
  <ul class="gallery"><li class="gallerybox"><div class="thumb"><a href="/wiki/Datei:Zwei.jpg"><img src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cd/Zwei.jpg/330px-Zwei.jpg" data-file-width="900" data-file-height="600"></a></div><div class="gallerytext">Noch eins</div></li></ul>
  <table class="klexibox"><tr><td>Kasten</td></tr></table><hr><p>Spendenhinweis</p></div>`;
(async () => {
  const b = await chromium.launch(); let weg = false;
  const seite = async (hash, groesse = { width: 1366, height: 800 }, einst) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage(); p.setDefaultTimeout(20000);
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route(/^https:\/\/(upload|commons)\.wikimedia\.org\//, r => r.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, contentType: "image/png", body: BILD }));
    await c.route("https://klexikon.zum.de/**", r => {
      const u = new URL(r.request().url()), q = u.searchParams, kopf = { "Access-Control-Allow-Origin": "*" }; if (weg) return r.abort();
      if (!u.pathname.endsWith("api.php")) return r.fulfill({ contentType: "image/png", body: BILD });
      if (q.get("action") === "parse") return r.fulfill({ headers: kopf, json: q.get("page") === "Weg" ? { error: { code: "missingtitle" } } : { parse: { title: q.get("page"), text: html(q.get("page")) } } });
      if (q.get("prop") === "imageinfo") return r.fulfill({ headers: kopf, json: { query: { pages: q.get("titles").split("|").map(title => ({ title, imageinfo: [{ url: "https://upload.wikimedia.org/wikipedia/commons/a/ab/X.jpg?utm=1", descriptionurl: "https://commons.wikimedia.org/wiki/File:X.jpg", extmetadata: { Artist: { value: "<a href='x'>Kim Foto</a>" }, LicenseShortName: { value: "CC BY 4.0" } } }] })) } } });
      const s = q.get("gpssearch") || q.get("gsrsearch"), l = s === "Nichts" ? [] : ["Artikelübersicht Tiere", "Etwas über " + s, s];
      r.fulfill({ headers: kopf, json: { query: { pages: l.map((title, index) => ({ title, index, extract: "Ein Satz.", pageimage: "X.jpg" })) } } });
    });
    if (einst) await c.addInitScript(e => { if (!localStorage.getItem("gsp.klassenwerkzeuge")) localStorage.setItem("gsp.klassenwerkzeuge", JSON.stringify({ aktiv: "a", klassen: [{ id: "a", name: "3a", kinder: [], spalten: [], regeln: [], weg: { datum: "", ids: [] }, gezogen: [], verlauf: [], teams: [], einst: e }] })); }, einst);
    await p.goto(BASIS + hash); return p;
  };
  const thema = async () => { const p = await seite("#/thema/sachunterricht/insekten-bienen"); await p.waitForSelector("#medPlatz"); await p.locator("#medPlatz").scrollIntoViewIfNeeded(); await p.click('[data-med="klexikon"]'); await p.waitForSelector(".kx-k"); return p; };
  const teile = [async () => {
    const p = await thema();
    pruefe("Kacheln mit Satz und Bild, erst 8", await p.locator(".kx-k").count() === 8 && (await p.textContent(".kx-satz")).length > 20);
    await p.click(".kx .pfo-mehr"); await p.waitForFunction(() => document.querySelectorAll(".kx-k").length === Klexikon.artikelZu("sachunterricht/insekten-bienen").length); pruefe("alle Artikel zeigen", true);
    await p.click(".kx-k >> nth=0"); await p.waitForSelector(".kx-artikel");
    const t = await p.textContent(".kx-artikel"); pruefe("ohne Kasten und Fußteil, Hochzahl bleibt", !/Kasten|Spendenhinweis/.test(t) && t.includes("5 m²"));
    pruefe("fremdes HTML läuft nicht", !(await p.evaluate(() => window.boese)));
    pruefe("drei Bilder, das vom Klexikon ohne Übernahme", await p.locator(".kx-bild").count() === 3 && await p.locator(".kx-bild [data-bb]").count() === 2);
    await p.waitForSelector(".kx-bild small a"); pruefe("Urheber und Lizenz am Bild", (await p.textContent(".kx-bild small")).includes("Kim Foto, CC BY 4.0"));
    await p.click(".kx-text a"); await p.waitForFunction(() => document.querySelector(".kx-artikel h3")?.textContent === "Tiere"); pruefe("Verweis öffnet Artikel, Zurück nennt den vorigen", (await p.textContent("[data-zurueck]")).includes("Insekten"));
    await p.keyboard.press("Escape"); await p.waitForFunction(() => document.querySelector(".kx-artikel h3")?.textContent === "Insekten"); pruefe("Esc geht einen Schritt zurück, Thema bleibt", /insekten-bienen/.test(p.url()));
    await p.click("[data-waehlen]"); pruefe("Einleitung ist vorgewählt", await p.locator(".kx-teil.an").count() === 2);
    await p.click('.kx-teil[data-t="1.1"]'); await p.click("[data-legen]"); await p.waitForSelector(".pfo-drauf");
    const d = await p.evaluate(() => ABSpeicher.aktuell().bs.at(-1)); pruefe("Text liegt mit Quelle auf dem Blatt", d.typ === "text" && d.text.startsWith("**Insekten**") && d.text.includes("**Wie leben sie?**\n– Punkt A") && d.herkunft === "klexikon.zum.de, „Insekten“ (Auszug), CC BY-SA 4.0");
    await p.click(".kx-bild [data-bb]"); await p.waitForSelector(".kx-bild .pfo-plus.an"); const f = await p.evaluate(() => ABSpeicher.aktuell().bs.at(-1)); pruefe("Bild liegt eingebettet mit Quelle auf dem Blatt", f.typ === "bild" && f.src.startsWith("data:") && f.bq.w === "Kim Foto");
    await p.click('.kx-ab[data-tafel="1"]'); await p.waitForSelector(".kw-kx-seite"); pruefe("Abschnitt an der Tafel", await p.textContent(".kw-kx-seite h2") === "Wie leben sie?");
    await p.reload(); await p.waitForSelector(".kw-kx-seite"); pruefe("bleibt nach dem Neuladen stehen", await p.textContent(".kw-kx-seite h2") === "Wie leben sie?");
  }, async () => {
    const p = await thema(), such = async q => { await p.fill(".med-suche input", q); await p.press(".med-suche input", "Enter"); await p.waitForFunction(([b, q]) => document.querySelector(b + " .pfo-suche input")?.value === q && !document.querySelector(b + " .lade"), ["#med-klexikon", q]); };
    await such("Wolf"); await p.waitForSelector(".kx-zeile"); pruefe("Suche: genauer Name vorn, Übersichtsseiten fehlen", (await p.locator(".kx-k b").allTextContents()).join() === "Wolf,Etwas über Wolf");
    pruefe("Bild der Suche ohne Anhängsel", (await p.getAttribute(".kx-k >> nth=1 >> img", "src")).endsWith("/a/ab/X.jpg/330px-X.jpg"));
    await such("Nichts"); await p.waitForSelector(".kx .pfo-leer"); pruefe("nichts gefunden: Hinweis", true);
    await p.click("[data-thema]"); await p.waitForFunction(() => document.querySelectorAll(".kx-k").length === 8);
    weg = true; await p.click(".kx-k"); await p.waitForSelector("[data-nochmal]"); weg = false; await p.click("[data-nochmal]"); await p.waitForSelector(".kx-artikel"); pruefe("nach einer Störung noch einmal versuchen", true);
  }];
  for (const t of teile) await t();
  /* Tafelkarte: alles passt ins Feld, in jeder Größe und Anordnung */
  await Promise.all([[1366, 768], [1920, 1080], [800, 1280], [390, 844]].map(async ([width, height]) => {
    const e = { klexikon: { titel: "Insekten", seite: 0 }, klexikon2: { titel: "Bienen", seite: 1 } };
    const p = await seite("#/klasse/klexikon", { width, height }, e); await p.waitForSelector(".kw-kx-seite"); let gut = true, n = 0;
    const N = +(await p.textContent(".kw-bl-stand")).split("/")[1];
    for (let i = 0; i < N; i++) {
      await p.waitForTimeout(150);
      gut &&= await p.evaluate(() => { const s = document.querySelector(".kw-kx-seite"), t = s.querySelector(".kw-kx-text"), r = s.getBoundingClientRect(); return r.bottom <= innerHeight && r.right <= innerWidth && (!t || t.scrollHeight <= t.clientHeight + 1 && parseFloat(t.style.fontSize) >= 15) && [...s.children].every(x => x.getBoundingClientRect().bottom <= r.bottom + 1); });
      n++; await p.keyboard.press("ArrowRight");
    }
    pruefe(`Tafelkarte ${width}×${height}: ${n} Seiten, Text passt und bleibt lesbar`, gut && n > 3);
  }));
  await b.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
