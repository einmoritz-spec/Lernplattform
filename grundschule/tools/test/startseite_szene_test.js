/* Lebendige Startseite (js/szene*.js): Tageszeit, Jahreszeit, Feste, Schalter, Zusammenspiel mit der Hintergrundwahl.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/startseite_szene_test.js [Ordner für Bilder] */
const { chromium } = require("./lebendig.js");
const B = "http://localhost:8765/grundschule/index.html", BILDER = process.argv[2];
let schlecht = 0;
const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch();
  const neu = async (zeit, { viewport = { width: 1440, height: 900 }, vorher = {}, ...mehr } = {}) => {
    const c = await b.newContext({ viewport, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", deviceScaleFactor: BILDER ? 2 : 1, ...mehr }), p = await c.newPage();
    p.setDefaultTimeout(9000); p.on("pageerror", e => ok("Skriptfehler", false, e.message));
    if (zeit) await p.clock.setFixedTime(new Date(zeit));
    await p.addInitScript(v => { if (sessionStorage.da) return; sessionStorage.da = 1; Object.entries(v).forEach(([k, x]) => localStorage.setItem(k, JSON.stringify(x))); }, vorher);
    await p.goto(B + "#/"); await p.waitForSelector(".st-seite"); await p.waitForTimeout(1200); return p;
  };
  const bild = async (p, n) => { if (BILDER) await p.screenshot({ path: `${BILDER}/${n}.png` }); };
  const da = p => p.evaluate(() => ({ himmel: !!document.querySelector("#szHimmel"), schlicht: !!document.querySelector("#szHimmel.schlicht"), sz: document.body.classList.contains("sz"), hg: document.body.classList.contains("hg"), kappen: document.querySelectorAll(".sz-kappe").length, feste: document.querySelectorAll(".sz-fest").length, kw: document.querySelector(".st-kw,.st-kopf p")?.textContent, quer: document.documentElement.scrollWidth > innerWidth }));
  const auf = async p => { await p.evaluate(() => Portal.einstellungen()); await p.waitForSelector("#ewStart [data-szk]"); };
  const klick = async (p, s) => { await p.click("#ewStart " + s); await p.waitForTimeout(250); };
  const zu = p => p.keyboard.press("Escape");

  await Promise.all([async () => {
  /* 1. Winter und Fest */
  let p = await neu("2026-12-20T16:20:00+01:00"), d = await da(p);
  ok("Szene ist von Anfang an da", d.himmel && d.sz && d.hg && !d.schlicht, d); ok("Schnee auf den Symbolen", d.kappen > 6, d.kappen); ok("vier Kerzen", await p.locator(".kerze").count() === 4); ok("Name über dem Datum", d.kw === "4. Advent", d.kw); await bild(p, "advent");
  await p.locator('[data-sz="kerze1"]').click(); ok("Kerze geht aus", await p.locator(".flamme").count() === 3);
  await auf(p); await bild(p, "einstellungen");
  /* 2. Schalter einzeln */
  await klick(p, '[data-szf="advent"]'); d = await da(p); ok("Fest einzeln aus", !(await p.locator(".kerze").count()) && d.kw !== "4. Advent", d); ok("Einstellungen bleiben offen", await p.isVisible("#faecher"));
  await klick(p, '[data-szk="feste"]'); d = await da(p); ok("Feste aus", d.kw === "" && !d.feste, d);
  await klick(p, '[data-szk="spiel"]'); d = await da(p); ok("Bewegung aus", d.kappen === 0 && await p.evaluate(() => document.body.classList.contains("sz-ruhe")), d);
  await klick(p, '[data-szk="zeit"]'); ok("Tageszeit aus: heller Mittag", await p.evaluate(() => !document.body.classList.contains("sz-nacht") && Szene.zustand().jahr === "winter"));
  await klick(p, '[data-szk="jahr"]'); d = await da(p); ok("alles aus: schlichte Seite", !d.himmel && !d.sz && !d.hg, d);
  await zu(p); await bild(p, "alles-aus"); await p.reload(); await p.waitForSelector(".st-seite"); await p.waitForTimeout(500); d = await da(p); ok("bleibt nach dem Neuladen aus", !d.himmel && !d.hg, d);
  await auf(p); await klick(p, '[data-szk="feste"]'); await klick(p, '[data-szf="advent"]'); d = await da(p); ok("nur Feste: ohne Landschaft", d.schlicht && !d.hg && await p.locator(".kerze").count() === 4, d); await zu(p); await bild(p, "nur-feste");
  /* 3. Hintergrundwahl */
  await p.evaluate(() => GSHg.auf()); await p.click('[data-bg="ohne"]'); await p.waitForTimeout(300); d = await da(p); ok("Kachel Landschaft schaltet ein", d.sz && !d.schlicht && await p.locator(".hg-land.an").count() === 1, d); await bild(p, "hintergrundwahl");
  await p.click('[data-bg="lagune"]'); await p.waitForTimeout(300); d = await da(p); ok("eigener Verlauf geht vor", !d.himmel && !d.sz && d.hg && !d.kappen && !d.feste, d);
  await p.click('[data-bg="nichts"]'); await p.waitForTimeout(300); d = await da(p); ok("Kachel Ohne ist schlicht", !d.himmel && !d.hg, d);
  await p.click("[data-zu]"); await auf(p); await klick(p, "[data-szland]"); d = await da(p); ok("Landschaft zeigen in den Einstellungen", d.sz, d); await zu(p);
  /* 4. Weggehen und zurück */
  await p.evaluate(() => { location.hash = "#/mathe"; }); await p.waitForFunction(() => !document.body.classList.contains("startseite")); await p.waitForTimeout(400); d = await da(p); ok("andere Seiten bleiben frei", !d.himmel && !d.sz && !d.hg && !d.kappen && !d.feste && !(await p.$("#szVorn")), d); await bild(p, "fach");
  await p.evaluate(() => { location.hash = "#/"; }); await p.waitForSelector(".st-seite"); await p.waitForTimeout(500); ok("zurück ist sie wieder da", (await da(p)).sz); await p.context().close();

  }, async () => {
  /* 5. Ostern: alle Eier, Ferien nach Bundesland */
  let p;
  for (const [n, viewport] of [["computer", { width: 1440, height: 900 }], ["handy", { width: 390, height: 844 }]]) {
    p = await neu("2027-03-25T10:30:00+01:00", { viewport, hasTouch: n === "handy" }); await bild(p, "ostern-" + n); ok(n + ": nichts ragt hinaus", !(await da(p)).quer);
    for (let i = 0; i < 6; i++) { /* sichtbare Stelle suchen: die Eier stecken hinter den Symbolen */
      const k = await p.evaluate(i => { const e = document.querySelector(`[data-sz="ei${i}"]`); if (!e) return null; const b = e.getBoundingClientRect(); for (let y = b.top + 1; y < b.bottom; y += 2) for (let x = b.left + 1; x < b.right; x += 2) if (document.elementFromPoint(x, y)?.closest("[data-sz]") === e) return [x, y]; return null; }, i);
      if (k) { const n0 = await p.locator(".sz-fest.ei").count(); await p.mouse.click(...k); await p.waitForFunction(n => document.querySelectorAll(".sz-fest.ei").length < n, n0, { timeout: 3000 }).catch(() => { }); } }
    await p.waitForFunction(() => !document.querySelector(".sz-fest.ei") && document.querySelector("#szSag")?.textContent.startsWith("Alle sechs"), null, { timeout: 5000 }).catch(() => { }); ok(n + ": sechs Eier gefunden", !(await p.locator(".sz-fest.ei").count()) && (await p.textContent("#szSag")).startsWith("Alle sechs"), await p.locator(".sz-fest.ei").count()); await p.context().close();
  }
  const ferien = async (land, tag) => { const p = await neu(tag, { vorher: { "gsp.land": land } }); await p.waitForTimeout(400); const r = (await da(p)).kw; if (land === "th") await bild(p, "sommerferien"); await p.context().close(); return r; };
  const kal = require("../../daten/kalender.json").laender, erster = l => kal[l].ferien.find(x => /sommer/i.test(x[2]) && x[0].startsWith("2027"))[0];
  const [th, he] = await Promise.all([ferien("th", erster("TH") + "T12:00:00+02:00"), ferien("he", erster("TH") + "T12:00:00+02:00")]);
  ok("Sommerferien nach Bundesland", th === "Sommerferien" && ((he === "Sommerferien") === (Math.abs(new Date(erster("TH")) - new Date(erster("HE"))) <= 3 * 864e5)), [th, he, erster("TH"), erster("HE")]);

  }, async () => {
  /* 6. Widgets, dunkler Modus, Handy, wenig Bewegung */
  let p, d; p = await neu("2027-01-19T21:00:00+01:00", { vorher: { "gsp.start": { w: [{ id: "schnell", g: "S" }, { id: "idee", g: "M" }], weiter: 1 } } }); await p.waitForTimeout(800); d = await da(p); ok("Widgets: Schnee und Nacht", d.kappen === 4 && await p.evaluate(() => document.body.classList.contains("sz-nacht")), d); await bild(p, "widgets-nacht");
  await p.click("#stAnpassen"); await p.waitForTimeout(300); await p.click('.st-wi:has([data-w="merk"])'); await p.waitForTimeout(500); ok("neues Widget bekommt Schnee", await p.locator('.stw[data-id="merk"] .sz-kappe').count() === 1, await da(p)); await p.context().close();
  p = await neu("2027-10-13T18:25:00+02:00", { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, vorher: { "gsp.dunkel": 1 } }); ok("Handy: nichts ragt hinaus", !(await da(p)).quer); await bild(p, "handy-herbst");
  await p.evaluate(() => { window.mal = 0; const a = Szene.zustand(); window.vor = a; dispatchEvent(new Event("resize")); }); await p.waitForTimeout(300); ok("Adressleiste löst kein Neuzeichnen aus", await p.evaluate(() => Szene.zustand() === window.vor)); await p.context().close();
  p = await neu("2026-12-20T12:00:00+01:00"); { const m = await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), s = r(".st-such"), h = r(".st-ohne h1"), k = [...document.querySelectorAll(".kerze")].map(e => e.getBoundingClientRect()); return { text: document.querySelector(".st-such").textContent.trim(), name: document.querySelector(".st-such").getAttribute("aria-label"), unter: s.top - h.bottom, frei: k.every(b => b.top > h.bottom || b.left > h.right || b.right < h.left), steht: k.every(b => Math.abs(b.bottom - r(".st-akt").top) < 4) }; }); ok("Kerzen stehen auf der Karte", m.steht, m); ok("Suche: ohne Text, unter dem Datum, Kerzen verdecken nichts", !m.text && m.name === "Suchen" && m.unter >= 0 && m.unter < 60 && m.frei, m); await p.click(".st-such"); ok("Suche öffnet sich", await p.locator("input:focus").count() === 1); await p.context().close(); }
  /* Schnelle, schräge Mausbewegung räumt nur, was sie berührt */
  p = await neu("2027-01-19T12:00:00+01:00"); { await p.waitForSelector("#szHimmel.da"); const f = q => p.locator(q).first().boundingBox(), s = await f(".st-such"), a = await p.locator(".st-app img.sym-h").nth(0).boundingBox(), z = await p.locator(".st-app img.sym-h").nth(6).boundingBox(), m = () => p.evaluate(() => Szene.schnee().map(h => h.reduce((x, y) => x + y, 0)));
    await p.mouse.move(z.x + 60, s.y - 60); await p.waitForTimeout(300); const vor = await m(); await p.mouse.move(a.x + 20, a.y + 2); await p.waitForTimeout(500); const nach = await m(), leer = nach.slice(2).filter((x, i) => x < vor[i + 2] * .7).length; ok("schnelle Maus räumt nur Berührtes", leer === 0, [vor, nach].map(l => l.map(Math.round))); await p.context().close(); }
  /* Suche gleitet aus der Glasleiste heraus und wieder zurück; Schnee fällt, wenn ein Fach aufgeht */
  for (const handy of [false, true]) { p = await neu("2027-01-19T12:00:00+01:00", handy ? { vorher: { "gsp.szene": { ort: "see" } }, viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } : { vorher: { "gsp.szene": { ort: "see" } } }); await p.waitForSelector("#szHimmel.da"); const n = handy ? "Handy" : "Computer";
    await p.evaluate(() => { const r = q => document.querySelector(q).getBoundingClientRect(), v = r(".st-such"), b0 = r("body").width; document.addEventListener("click", () => { const a = document.querySelector(".such-feld").getAnimations()[0]; if (!a) return; a.pause(); a.currentTime = 0; const s = r(".such-feld"), b1 = r("body").width; a.play(); window.start = { dx: Math.abs(s.left - v.left), dy: Math.abs(s.top - v.top), breite: b1 - b0 }; }, { once: true }); }); await p.locator(".st-such")[handy ? "tap" : "click"](); const m = await p.evaluate(() => window.start);
    ok(n + ": Suche startet genau an der Glasleiste, nichts springt", m && m.dx < 1.5 && m.dy < 1.5 && !m.breite, m); ok(n + ": Schnee der Suche fällt", await p.evaluate(() => Math.max(...Szene.schnee()[0]) < .8)); await p.waitForTimeout(600); ok(n + ": Suche offen, Feld aktiv", await p.locator("#suchEingabe:focus").count() === 1);
    await p.keyboard.press("Escape"); await p.locator("#suche").waitFor({ state: "hidden", timeout: 5000 }).catch(() => { }); ok(n + ": Suche wieder zu, Glasleiste da", await p.locator("#suche").isHidden() && await p.locator(".st-such").isVisible());
    await p.locator(".st-app").first()[handy ? "tap" : "click"](); await p.waitForTimeout(60); ok(n + ": Schnee fällt vom Fach, bevor es aufgeht", await p.locator(".sz-fall").count() === 1 && /#\/$/.test(p.url())); await p.waitForFunction(() => /fach|mathe/.test(location.hash), null, { timeout: 3000 }).catch(() => { }); ok(n + ": Fach geht auf", !/#\/$/.test(p.url()), p.url());
    const summen = () => p.evaluate(() => Szene.schnee().map(h => h.reduce((a, b) => a + b, 0))); for (const wie of ["zurück", "neu geladen"]) { if (wie === "zurück") await p.goBack(); else await p.reload(); await p.waitForSelector("#szHimmel.da"); await p.waitForFunction(() => Szene.schnee().length > 6); await p.waitForTimeout(700); const l = await summen(); ok(n + ": gefallener Schnee ist " + wie + " noch weg, anderer liegt noch", l[1] < l[2] * .2 && l[2] > 50, l.map(Math.round)); } await p.context().close(); }
  /* Schnee wegschieben: vorn türmt er sich auf, der Rest bleibt liegen, nichts wird geöffnet */
  for (const finger of [false, true]) { p = await neu("2027-01-19T12:00:00+01:00", { viewport: { width: 390, height: 844 }, hasTouch: finger, isMobile: finger }); await p.waitForSelector("#szHimmel.da"); await p.waitForTimeout(400); const n = finger ? "Finger" : "Maus", s = () => p.evaluate(() => Szene.schnee()[0]), summe = l => l.reduce((a, b) => a + b, 0);
    const k = await p.locator(".st-such").boundingBox(), y = k.y + 2, vor = await s(), cdp = await p.context().newCDPSession(p), ruehr = (type, x) => finger ? cdp.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] }) : type === "touchEnd" ? null : p.mouse.move(x, y);
    await ruehr("touchStart", k.x + 60); for (let i = 1; i <= 12; i++) { await ruehr("touchMove", k.x + 60 + i * 10); await p.waitForTimeout(20); } await ruehr("touchEnd"); await p.waitForTimeout(500); const nach = await s();
    ok(n + " schiebt Schnee: Spur frei, davor ein Haufen", Math.max(...nach.slice(40, 75)) < 1.5 && Math.max(...nach) > Math.max(...vor) * 1.3, [Math.max(...nach.slice(40, 75)), Math.max(...nach), Math.max(...vor)]);
    ok(n + ": das meiste bleibt liegen", summe(nach) > summe(vor) * .7, [summe(vor), summe(nach)]); ok(n + ": öffnet nichts", !(await p.locator(".overlay:visible").count()) && /#\/$/.test(p.url())); await p.context().close(); }
  /* Handy: Landschaft als Bild oben, Inhalt auf ruhiger Fläche, kein Rand unter der Statusleiste, Aufbau in kurzen Stücken */
  for (const [width, height] of [[360, 640], [390, 844], [430, 932]]) { p = await neu("2026-12-29T12:00:00+01:00", { viewport: { width, height }, hasTouch: true, isMobile: true }); await p.waitForSelector("#szHimmel.da"); const n = `Handy ${width}`;
    const m = () => p.evaluate(() => ({ held: document.body.classList.contains("sz-held"), quer: document.documentElement.scrollWidth > innerWidth, see: Szene.zustand().hoch, app: document.querySelector(".st-app img").getBoundingClientRect().top + scrollY, thema: document.querySelector('meta[name="theme-color"]').content, glas: getComputedStyle(document.querySelector(".st-such")).backdropFilter }));
    const o = await m(); ok(n + ": Fächer liegen unter der Landschaft", o.held && !o.quer && o.app >= o.see - 30, o); ok(n + ": kein Milchglas", o.glas === "none", o.glas);
    const blau = await p.evaluate(() => [...document.querySelectorAll(".st-seite a,.st-seite button")].filter(e => { const s = getComputedStyle(e); return s.webkitTapHighlightColor !== "rgba(0, 0, 0, 0)" || s.userSelect !== "none"; }).length); ok(n + ": keine blaue Fläche beim Antippen", blau === 0, blau);
    /* Vögel und Pfähle scrollen mit der Landschaft, noch bevor ein neues Bild gerechnet ist. Die Ebene macht die Seite nicht länger */
    await p.addStyleTag({ content: ".st-seite{margin-bottom:300px}" }); /* ohne Widgets passt sonst alles auf einen Blick */
    const e = await p.evaluate(() => { const q = s => document.querySelector("#szHimmel>" + s), lang = () => document.documentElement.scrollHeight, ab = () => q(".sz-ti").getBoundingClientRect().top - q(".sz-la").getBoundingClientRect().top, vor = ab(); scrollTo(0, 120); const y = scrollY, nach = ab(); scrollTo(0, 0); const mit = lang(); q(".sz-ti").style.display = "none"; const ohne = lang(); q(".sz-ti").style.display = ""; return { y, vor, nach, mit, ohne }; }); ok(n + ": Vögel bleiben beim Scrollen in der Landschaft", e.y > 0 && e.vor === 0 && e.nach === 0 && e.mit === e.ohne, e);
    await p.evaluate(() => scrollTo(0, 500)); await p.waitForTimeout(200); const u = await m(); ok(n + ": Statusleiste folgt der Seite", u.thema !== o.thema || await p.evaluate(() => scrollY < 200), [o.thema, u.thema]); await p.context().close(); }
  /* Handy: Schnellzugriffe als schwebende Pille, alles ohne Scrollen zu erreichen, Kerzen stehen darauf */
  for (const [width, height] of [[360, 640], [360, 740], [412, 780], [430, 932]]) { p = await neu("2026-12-20T12:00:00+01:00", { viewport: { width, height }, hasTouch: true, isMobile: true, vorher: { "gsp.szene": { ort: "see" } } }); await p.waitForSelector("#szHimmel.da"); const n = `Pille ${width}×${height}`;
    const m = await p.evaluate(() => { const a = document.querySelector(".st-akt").getBoundingClientRect(), k = [...document.querySelectorAll(".kerze")].map(e => e.getBoundingClientRect()), apps = Math.max(...[...document.querySelectorAll(".st-app")].map(e => e.getBoundingClientRect().bottom)); return { rollt: document.documentElement.scrollHeight - innerHeight, unten: innerHeight - a.bottom, luft: a.top - apps, eng: [...document.querySelectorAll(".st-akt>a,.st-akt>button")].filter(e => e.scrollWidth > e.clientWidth || e.offsetHeight < 44).length, namen: [...document.querySelectorAll(".st-akt>a,.st-akt>button")].map(e => e.innerText.trim()).join(), kerzen: k.every(b => b.left >= a.left + 20 && Math.abs(b.bottom - a.top) < 6 && b.top >= apps - 4), zahl: k.length }; });
    ok(n + ": ohne Scrollen, unter den Fächern", m.rollt <= 0 && m.unten >= 10 && m.unten <= 40 && m.luft >= 0, m); ok(n + ": vier Knöpfe mit kurzem Wort", !m.eng && m.namen === "Neues Blatt,Tafel,Planen,Widgets", m); ok(n + ": Kerzen stehen auf der Pille", m.kerzen && (height < 700 || m.zahl === 4), m);
    const g = await p.evaluate(() => { const a = s => (/([\d.]+)\)$/.exec(s) || [])[1], k = getComputedStyle(document.querySelector(".st-app img:not([src*=dunkel])")), l = getComputedStyle(document.querySelector(".st-akt")); return { kachel: k.backgroundColor, frei: [...document.querySelectorAll(".st-app img")].every(i => /-frei/.test(i.src)), leiste: l.backgroundColor, verlauf: l.backgroundImage }; });
    ok(n + ": keine zweite Lupe im Kopf", !(await p.isVisible("#kSuche")) && await p.isVisible(".st-such"));
    ok(n + ": Fächer und Leiste aus Glas", /\/ 0\.\d+\)|, 0\.\d+\)/.test(g.kachel) && g.frei && g.leiste === "rgba(0, 0, 0, 0)" && /gradient/.test(g.verlauf), g); if (height > 700 && height < 800) ok(n + ": Fächer enden knapp über der Leiste", m.luft < 56, m);
    await p.locator("#stAnpassen").tap(); await p.waitForTimeout(300); ok(n + ": Widgets geht auf", await p.locator(".st-schub,.st-wi").count() > 0); await p.context().close(); }
  p = await neu("2027-01-19T11:00:00+01:00", { reducedMotion: "reduce" }); ok("wenig Bewegung wird geachtet", await p.evaluate(() => !Szene.bewegt() && document.getAnimations().filter(a => /^sz-/.test(a.animationName)).length === 0)); await p.context().close();
  p = await neu("2027-07-07T21:35:00+02:00"); ok("Tempo je Neuzeichnen", await p.evaluate(() => { const t = performance.now(); Szene.zeichne(); return performance.now() - t; }) < 400); await bild(p, "sommerabend"); await p.context().close();
  }].map(f => f()));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
