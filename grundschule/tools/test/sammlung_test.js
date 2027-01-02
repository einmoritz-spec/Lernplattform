/* Sammlung (js/sammlung.js): Antippen auf der Startseite, Namensschild, Speichern, Menü, Seite und Großansicht, mit einer nachgestellten Quelle.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/sammlung_test.js [Ordner für Bilder] */
const { chromium, webkit } = require("./lebendig.js");
const B = "http://localhost:8765/grundschule/index.html", BILDER = process.argv[2];
/* 10 Sekunden Stille als WAV */
const STILLE = (() => { const n = 80000, b = Buffer.alloc(44 + n, 128); b.write("RIFF", 0); b.writeUInt32LE(36 + n, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(8000, 24); b.writeUInt32LE(8000, 28); b.writeUInt16LE(1, 32); b.writeUInt16LE(8, 34); b.write("data", 36); b.writeUInt32LE(n, 40); return b; })();
let schlecht = 0;
const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok    " : "FEHLER", n, b ? "" : JSON.stringify(x)); };
/* Quelle zum Prüfen: eine Ente bei (120, 330), ein Spatz vor der Suche */
const QUELLE = () => addEventListener("DOMContentLoaded", () => {
  if (!window.Sammlung) return;
  window.__reagiert = []; const mal = farbe => (c, id, f) => { const x = c.getContext("2d"), b = c.width, h = c.height; x.fillStyle = f === "w" ? "#8a6a4a" : farbe; x.beginPath(); x.ellipse(b / 2, h / 2, b * .3, h * .18, 0, 0, 7); x.fill(); };
  const VOGEL = { stockente: { n: "Stockente", l: "Anas platyrhynchos", m: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cm: 58, f: [["m", "Männchen"], ["w", "Weibchen"]], kl: [["schlicht", "m", "000001221000"]] }, haussperling: { n: "Haussperling", l: "Passer domesticus", m: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], cm: 15, f: [] }, rauchschwalbe: { n: "Rauchschwalbe", l: "Hirundo rustica", m: [4, 5, 6, 7, 8, 9], cm: 18, f: [] }, bergfink: { n: "Bergfink", l: "Fringilla montifringilla", m: [10, 11, 12, 1, 2, 3], cm: 15, f: [] } };
  const PFLANZE = { schneegloeckchen: { n: "Schneeglöckchen", l: "Galanthus nivalis", t: [1.25, 3.20], h: 20, m: [5, 9] }, klatschmohn: { n: "Klatschmohn", l: "Papaver rhoeas", t: [5.15, 7.31], h: 80 } };
  Sammlung.quelle("vogel", { ART: VOGEL, portraet: mal("#2f6b4f"), getippt: id => __reagiert.push(id), treffer: (x, y, r) => {
    const s = document.querySelector(".st-such")?.getBoundingClientRect(), l = [{ id: "stockente", f: window.__kleid || "m", x: 120, y: 318, u: 342, mx: 120, my: 330, w: 14 }]; if (s) l.push({ id: "haussperling", x: s.left + 60, y: s.top - 16, mx: s.left + 60, my: s.top - 2, w: 9, vorn: true });
    return l.map(v => ({ ...v, d: Math.max(0, Math.hypot(x - v.mx, y - v.my) - v.w) })).filter(v => v.d <= r).sort((a, b) => a.d - b.d)[0] || null; } });
  Sammlung.quelle("pflanze", { ART: PFLANZE, portraet: mal("#d64a3a"), treffer: () => null });
});
(async () => {
  const b = await chromium.launch();
  await Promise.all([["handy", { width: 360, height: 740 }, true], ["computer", { width: 1440, height: 900 }, false]].map(async ([name, viewport, touch]) => {
    const c = await b.newContext({ viewport, hasTouch: touch, isMobile: touch, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", deviceScaleFactor: BILDER ? 2 : 1 }), p = await c.newPage();
    const t = (n, j, x) => ok(name + ": " + n, j, x), tipp = (x, y) => touch ? p.touchscreen.tap(x, y) : p.mouse.click(x, y), funde = () => p.evaluate(() => JSON.parse(localStorage.getItem("gsp.funde") || "{}")), bild = async n => { if (BILDER) await p.screenshot({ path: `${BILDER}/${n}-${name}.png` }); };
    p.setDefaultTimeout(9000); p.on("pageerror", e => t("Skriptfehler", false, e.message)); await p.clock.setFixedTime(new Date("2026-12-29T12:00:00+01:00"));
    /* Fotos und Töne kommen von fremden Seiten, hier Ersatz */
    await p.route(/inaturalist-open-data/, r => r.fulfill({ contentType: "image/svg+xml", body: '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="200"><rect width="300" height="200" fill="#7a9"/></svg>' })); await p.route(/xeno-canto\.org/, r => r.fulfill({ contentType: "audio/wav", body: STILLE }));
    await p.addInitScript(() => { window.__toene = []; const A = window.Audio; window.Audio = function (...a) { const x = new A(...a); __toene.push(x); return x; }; });
    await p.addInitScript(() => { if (!localStorage.getItem("gsp.szene")) localStorage.setItem("gsp.szene", JSON.stringify({ ort: "see" })); }); await p.addInitScript(QUELLE); await p.goto(B + "#/"); await p.waitForSelector(".st-such"); await p.waitForTimeout(1200);
    /* Antippen */
    await (touch ? tipp(250, 390) : tipp(60, 200)); await p.waitForTimeout(150); t("daneben getippt: nichts", !Object.keys(await funde()).length && !await p.locator("#smSchild").count());
    await tipp(touch ? 146 : 122, 336); await p.waitForSelector("#smSchild.an"); await p.waitForTimeout(350); await bild("schild");
    let f = await funde(); t("Ente gemerkt, mit Kleid", f["vogel:stockente"]?.e === "2026-12-29" && f["vogel:stockente"].f[0] === "m", f); t("Schild nennt Namen und „Neu“", /Stockente.*Neu/.test(await p.textContent("#smSchild"))); t("die Ente reagiert", (await p.evaluate(() => __reagiert)).length === 1);
    const s = await p.locator("#smSchild").boundingBox(); t("Schild liegt ganz im Bild", s.x >= 0 && s.y >= 0 && s.x + s.width <= viewport.width && s.height >= 44, s);
    const farbe = await p.evaluate(() => ["body", "#haupt", ".st-app", ".st-such", "h1", ".st-seite"].map(q => { const e = document.querySelector(q), k = getComputedStyle(e); return [q, k.webkitTapHighlightColor, q === "body" ? "none" : k.userSelect]; }));
    t("keine blaue Fläche, kein markierter Text", farbe.every(x => x[1] === "rgba(0, 0, 0, 0)" && x[2] === "none"), farbe);
    if (!touch) { await p.mouse.dblclick(400, 150); await p.keyboard.up("Shift"); t("Doppelklick markiert nichts", !await p.evaluate(() => String(getSelection()))); await p.mouse.move(120, 330); await p.waitForTimeout(150); t("Zeiger zeigt die Hand", await p.evaluate(() => document.documentElement.classList.contains("sm-hand"))); }
    await p.evaluate(() => { window.__kleid = "w"; }); await tipp(120, 330); await p.waitForTimeout(400); f = await funde(); t("Weibchen kommt dazu, der Tag zählt einmal", f["vogel:stockente"].n === 1 && f["vogel:stockente"].f.join() === "m,w", f); t("Schild sagt Weibchen", /Weibchen/.test(await p.textContent("#smSchild")));
    /* Vogel auf der Suche */
    const u = await p.locator(".st-such").boundingBox(); await tipp(u.x + 60, u.y + 3); await p.waitForTimeout(450); t("Vogel auf der Suche: Fund statt Suche", (await funde())["vogel:haussperling"] && !await p.evaluate(() => [...document.querySelectorAll(".overlay")].some(o => !o.hidden)));
    await tipp(u.x + u.width - 60, u.y + 28); await p.waitForTimeout(500); t("daneben geht die Suche auf", await p.evaluate(() => [...document.querySelectorAll(".overlay")].some(o => !o.hidden))); await p.keyboard.press("Escape"); await p.waitForTimeout(300); await p.evaluate(() => document.querySelectorAll(".overlay").forEach(o => { o.hidden = true; }));
    /* Menü */
    await p.click("#kMenue"); await p.waitForTimeout(300); await bild("menue"); const m = await p.evaluate(() => { const e = document.querySelector("#gsMenue"), k = document.querySelector("#kSammlung"); return { rollt: e.scrollHeight - e.clientHeight, unten: e.getBoundingClientRect().bottom, zahl: document.querySelector("#sammZahl").hidden ? "" : "neu", eng: k.scrollWidth > k.clientWidth || k.querySelector('svg').getBoundingClientRect().width < 18 }; });
    t("Menü passt ohne Rollen, Punkt für neue Funde", m.rollt <= 1 && m.unten <= viewport.height && m.zahl === "neu" && !m.eng, m);
    await p.click("#kSammlung"); await p.waitForSelector(".sm-k canvas.da"); await p.waitForTimeout(400); await bild("seite");
    t("zwei entdeckt, zwei Umrisse", await p.locator("a.sm-k").count() === 2 && await p.locator(".sm-k.zu").count() === 2); t("Umriss verrät den Namen nicht", !/Bergfink|Rauchschwalbe/.test(await p.textContent(".sm"))); t("Zeiten stimmen", /Oktober bis März/.test(await p.textContent(".sm")) && /April bis September/.test(await p.textContent(".sm")));
    t("nichts ragt seitlich heraus", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); t("Punkt im Menü ist weg", await p.evaluate(() => document.querySelector("#sammZahl").hidden));
    /* Großansicht */
    await p.evaluate(() => { window.__lauf = []; const t0 = performance.now(); (function f() { const b = document.querySelector(".sm-gross.an .sm-blatt"); if (b) __lauf.push([b.getBoundingClientRect().top, b.offsetHeight, +getComputedStyle(b.querySelector("canvas")).opacity, +getComputedStyle(b).opacity]); if (performance.now() - t0 < 1500) requestAnimationFrame(f); })(); });
    await p.click('a.sm-k[href$="stockente"]'); await p.waitForSelector(".sm-gross .sm-ton"); await p.waitForTimeout(1600); await bild("gross");
    const lauf = await p.evaluate(() => __lauf); t("Fenster fährt hoch, nur aufwärts, Höhe und Bild stehen dabei fest", lauf.length > 4 && lauf[0][0] > lauf.at(-1)[0] + (touch ? 100 : 5) && lauf.every((x, i) => !i || x[0] <= lauf[i - 1][0] + .5) && new Set(lauf.map(x => x[1])).size === 1 && lauf.every(x => x[2] === 1) && lauf.at(-1)[3] === 1, lauf); t("Adresse bleibt", p.url().endsWith("#/sammlung"), p.url());
    await p.click('[data-kleid="w"]'); t("Kleid wechselt", await p.getAttribute(".sm-gross canvas", "data-f") === "w"); await p.click('[data-kleid="m-schlicht"]'); t("Sommerkleid des Männchens wählbar, Auswahl ragt nicht heraus", await p.getAttribute(".sm-gross canvas", "data-f") === "m-schlicht" && /Männchen im Sommer/.test(await p.textContent(".sm-bild")) && await p.evaluate(() => { const w = document.querySelector(".sm-bild .sm-wahl").getBoundingClientRect(), k = document.querySelector(".sm-bild").getBoundingClientRect(); return w.left >= k.left && w.right <= k.right; })); 
    /* Stimme und echte Fotos */
    const h0 = await p.evaluate(() => document.querySelector(".sm-blatt").offsetHeight), quelle = () => p.textContent(".sm-nach"), rollt = await p.evaluate(() => { const b = document.querySelector(".sm-blatt"); return b.scrollHeight - b.clientHeight; });
    t("drei echte Fotos und ein Knopf für die Stimme, alles ohne Rollen", await p.locator(".sm-klein").count() === 3 && rollt <= 1, rollt); t("ohne Antippen keine Quellenzeile", await quelle() === "");
    await p.click('[data-foto="1"]'); await p.waitForSelector(".sm-foto.an img.da"); t("Foto liegt über dem Bild, mit Urheber und Lizenz", /^Foto: .+, iNaturalist, CC/.test(await quelle()), await quelle()); await p.waitForTimeout(300); await bild("foto");
    await p.click(".sm-ton"); await p.waitForSelector(".sm-ton.an"); t("Stimme spielt, mit Quelle", /xeno-canto, CC/.test(await quelle()), await quelle()); await p.click(".sm-ton"); await p.waitForSelector(".sm-ton:not(.an)"); t("noch einmal hält an, die Quelle des Fotos steht wieder da", /^Foto/.test(await quelle()));
    await p.click(".sm-foto"); await p.waitForTimeout(400); t("Foto antippen nimmt es weg", !await p.locator(".sm-foto").count() && await quelle() === ""); t("nichts verrutscht dabei", await p.evaluate(() => document.querySelector(".sm-blatt").offsetHeight) === h0);
    await p.click(".sm-ton"); await p.waitForSelector(".sm-ton.an"); await p.keyboard.press("Escape"); t("beim Schließen ist es still", await p.evaluate(() => !window.__toene.some(a => !a.paused))); t("beim Schließen fährt es hinaus statt zu verschwinden", await p.locator(".sm-gross[inert]").count() === 1); await p.waitForTimeout(500); t("Esc schließt", !await p.locator(".sm-gross").count());
    await p.click('a.sm-k[href$="stockente"]'); await p.waitForSelector(".sm-gross"); await p.goBack().catch(() => { }); await p.waitForTimeout(500); t("Zurück schließt nur das Fenster", !await p.locator(".sm-gross").count() && /sammlung/.test(p.url()), p.url());
    await p.click('.sm-wahl a[href$="pflanze"]'); await p.waitForFunction(() => /Tippe auf der Startseite/.test(document.querySelector(".sm")?.textContent), null, { timeout: 5000 }).catch(() => { }); t("Pflanzen noch leer, mit Hinweis", /Tippe auf der Startseite eine Pflanze/.test(await p.textContent(".sm")) && /Januar bis März/.test(await p.textContent(".sm")), await p.textContent(".sm")); await bild("leer");
    /* anderer Tag, Schild führt in die Sammlung */
    await p.clock.setFixedTime(new Date("2026-12-30T12:00:00+01:00")); await p.goto(B + "#/"); await p.waitForSelector(".st-such"); await p.waitForTimeout(900); await tipp(120, 330); await p.waitForSelector("#smSchild.an"); t("nächster Tag zählt", (await funde())["vogel:stockente"].n === 2);
    await p.click("#smSchild"); await p.waitForSelector(".sm-gross"); t("Schild öffnet die Art", /Entdeckt am 29\. Dezember 2026, seitdem an einem weiteren Tag/.test(await p.textContent(".sm-gross")), await p.textContent(".sm-gross")); await p.click(".sm-zu"); t("danach steht die Sammlung da", p.url().endsWith("#/sammlung/vogel") && await p.locator(".sm").count() === 1, p.url());
    await p.evaluate(() => GSD.setzeDunkel(true)); await p.waitForTimeout(300); await bild("dunkel"); await c.close();
  }));
  /* ohne Quelle kein Eintrag im Menü */
  const c = await b.newContext({ serviceWorkers: "block" }), p = await c.newPage(); await p.goto(B + "#/mathe"); await p.waitForSelector("#haupt h2, #haupt h1"); ok("Eintrag steht im Menü, obwohl die Landschaft nicht geladen ist", await p.evaluate(() => !document.querySelector("#kSammlung").hidden && !window.SzVoegel && !window.Nah));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
