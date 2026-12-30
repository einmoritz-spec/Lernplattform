/* Startseite: „Weiterarbeiten“ ist von Anfang an aus und lässt sich einschalten (Reihe unter der Suche, mit Widgets als Widget).
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/weiterarbeiten_test.js [Ordner für Bilder] */
const { chromium } = require("playwright");
const B = "http://localhost:8765/grundschule/index.html", BILDER = process.argv[2];
let schlecht = 0;
const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch();
  const neu = async (viewport = { width: 1360, height: 900 }, vorher = {}, mehr = {}) => {
    const c = await b.newContext({ viewport, serviceWorkers: "block", deviceScaleFactor: 2, ...mehr }), p = await c.newPage();
    p.setDefaultTimeout(8000); p.on("pageerror", e => ok("Skriptfehler", false, e.message));
    await p.goto(B + "#/"); await p.waitForSelector(".st-seite");
    if (Object.keys(vorher).length) { await p.evaluate(v => Object.entries(v).forEach(([k, x]) => localStorage.setItem(k, JSON.stringify(x))), vorher); await p.reload(); await p.waitForSelector(".st-seite"); }
    return p;
  };
  const reihe = p => p.$$eval("#stWeiter a", l => l.map(a => a.querySelector("b").textContent + "|" + a.querySelector("small").textContent));
  const start = async p => { await p.evaluate(() => { location.hash = "#/"; }); await p.waitForSelector(".st-seite"); await p.waitForTimeout(500); };
  const bild = async (p, n) => { if (BILDER) await p.screenshot({ path: `${BILDER}/${n}.png` }); };
  const std = 36e5, jetzt = Date.now();
  const leer = { titel: "", thema: "", klasse: "", datum: "", beginn: "08:00", dauer: 45, ziele: [""], bezug: null, phasen: [], vorlage: "standard", material: "", notizen: "", sachanalyse: "", lernvoraussetzungen: "", einheit: "", reflexion: { module: [], werte: {} }, kl: "", std: null, fach: "" };
  const plan = [{ ...leer, id: "p1", titel: "Wie entsteht Wind?", thema: "sachunterricht/wetter", datum: "2027-01-12", geaendert: jetzt - 26 * std }, { ...leer, id: "p2", titel: "Alte Stunde", geaendert: jetzt - 900 * std }];
  const blattAnlegen = (p, name, bs) => p.evaluate(async ([name, bs]) => { await ABSpeicher.init(); const d = ABSpeicher.leer(name); d.bs = bs; await ABSpeicher.neu(d); }, [name, bs]);

  /* 1. Noch nichts geöffnet: Startseite wie bisher */
  let p = await neu(); await p.waitForTimeout(400);
  ok("leer: Reihe bleibt weg", !(await p.isVisible("#stWeiter")));
  /* 2. Ein Thema ansehen genügt */
  await p.evaluate(() => { location.hash = "#/thema/sachunterricht/wetter"; }); await p.waitForFunction(() => localStorage.getItem("gsp.zuletztZeit")); await start(p);
  ok("von Anfang an aus", !(await p.isVisible("#stWeiter")));
  const schalter = async p => { await p.evaluate(() => Portal.einstellungen()); await p.click("#ewStart [data-szw]"); const an = await p.getAttribute("#ewStart [data-szw]", "aria-checked"); await p.reload(); await start(p); return an; };
  ok("Einstellungen: eingeschaltet", await schalter(p) === "true");
  let l = await reihe(p); ok("Thema erscheint mit Zeit", l.length === 1 && l[0].startsWith("Wetter") && l[0].endsWith("Thema · gerade eben"), l);
  ok("Planung wird dafür nicht geladen", await p.evaluate(() => typeof window.PL === "undefined"));
  ok("Einstellungen: wieder aus", await schalter(p) === "false" && !(await p.isVisible("#stWeiter")));
  await p.context().close();

  /* 3. Stunde, Blatt und Themen gemischt */
  const themen = { "gsp.start": { w: [], reihe: true, weiter: 2 }, "gsp.planungen": plan, "gsp.zuletzt": ["sachunterricht/wetter", "sachunterricht/magnetismus", "deutsch/fabel", "sachunterricht/strom", "sachunterricht/luft"], "gsp.zuletztZeit": { "sachunterricht/wetter": jetzt - .1 * std, "sachunterricht/magnetismus": jetzt - .2 * std, "sachunterricht/luft": jetzt - .3 * std, "sachunterricht/strom": jetzt - .4 * std } };
  const probe = async (name, groesse, mehr = {}, extra = {}) => {
    const p = await neu(groesse, { ...themen, ...extra }, mehr);
    await blattAnlegen(p, "Windräder bauen", [{ id: "a", typ: "text", html: "Baue ein Windrad." }]); await blattAnlegen(p, "Leeres Blatt", []); await start(p); await p.reload(); await p.waitForSelector("#stWeiter:not([hidden])"); await p.waitForTimeout(2500);
    ok(name + ": nichts ragt hinaus", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); await bild(p, name); return p;
  };
  p = await probe("computer", { width: 1360, height: 900 });
  l = await reihe(p); ok("vier Einträge", l.length === 4, l);
  ok("Stunde und Blatt bleiben trotz vieler Themen", l.some(x => x.startsWith("Wie entsteht Wind?")) && l.some(x => x.startsWith("Windräder")), l);
  ok("Neuestes zuerst", l[0].startsWith("Windräder") && l[3].startsWith("Wie entsteht"), l);
  ok("leere Blätter und Doppeltes fehlen", !l.some(x => x.startsWith("Leeres")) && new Set(l).size === 4, l);
  await p.click('#stWeiter a:has-text("Wie entsteht Wind?")'); await p.waitForSelector(".pl-ed"); ok("Antippen öffnet die Stunde", p.url().endsWith("#/gestalten/planung/p1"));
  /* 4. Erstes Widget: die Reihe zieht als Widget mit um */
  await start(p); await p.click("#stAnpassen"); await p.click('.st-wi:has([data-w="schnell"])'); await p.click("#stAnpassen"); await p.waitForSelector('.stw[data-id="weiter"] .stw-li a');
  const ids = () => p.$$eval(".stw", l => l.map(x => x.dataset.id).join());
  ok("mit Widgets: Weiterarbeiten dabei, Reihe weg", (await ids()) === "weiter,schnell" && !(await p.$("#stWeiter")), await ids()); await bild(p, "widgets");
  /* 5. Entfernen bleibt möglich und hält */
  await p.click("#stAnpassen"); await p.click('.stw[data-id="weiter"] [data-weg]'); await p.click("#stAnpassen"); await p.reload(); await p.waitForSelector(".stw"); await p.waitForFunction(() => !document.body.classList.contains("vb-schemen")); ok("entfernt bleibt entfernt", (await ids()) === "schnell", await ids());
  await p.click("#stAnpassen"); await p.click('.stw[data-id="schnell"] [data-weg]'); await p.click("#stAnpassen"); await p.waitForTimeout(600); ok("ohne Widgets bleibt es aus", !(await p.isVisible("#stWeiter")));
  await p.context().close();
  /* 6. Vorhandene Zusammenstellung bleibt, ungefragt Ergänztes geht einmal weg, vorhandenes Widget bleibt, wo es ist */
  p = await neu(undefined, { "gsp.start": { w: [{ id: "schnell", g: "S" }, { id: "idee", g: "M" }] } }); await p.waitForSelector(".stw"); ok("vorhandene Widgets: nichts ergänzt", (await ids()) === "schnell,idee", await ids()); await p.context().close();
  p = await neu(undefined, { "gsp.start": { w: [{ id: "weiter", g: "S" }, { id: "schnell", g: "S" }], weiter: 1 } }); await p.waitForSelector(".stw"); ok("ungefragt Ergänztes geht weg", (await ids()) === "schnell", await ids());
  await p.evaluate(() => Start.weiter(true)); await p.reload(); await p.waitForSelector(".stw"); ok("eingeschaltet bleibt es als Widget", (await ids()) === "schnell,weiter", await ids()); await p.context().close();
  p = await neu(undefined, { "gsp.start": { w: [{ id: "schnell", g: "S" }, { id: "weiter", g: "M" }] } }); await p.waitForSelector(".stw"); ok("vorhandenes Weiterarbeiten bleibt", (await ids()) === "schnell,weiter", await ids()); await p.context().close();

  /* 7. Tablet, Handy, dunkel, mit Hintergrund */
  await (await probe("tablet", { width: 820, height: 1180 })).context().close();
  p = await probe("handy", { width: 390, height: 844 }, { isMobile: true, hasTouch: true }); ok("Handy: drei Zeilen", (await p.$$eval("#stWeiter a", l => l.filter(a => a.offsetHeight).length)) === 3);
  ok("Handy: Stunde trotzdem dabei", (await reihe(p)).some(x => x.startsWith("Wie entsteht Wind?")), await reihe(p)); await p.context().close();
  await (await probe("dunkel", { width: 1360, height: 900 }, {}, { "gsp.dunkel": 1 })).context().close();
  const hg = { "gsp.hg": { hell: { bg: "lagune", glas: "frost", blur: 1, dunkler: 0 } } };
  await (await probe("hintergrund", { width: 1360, height: 900 }, {}, hg)).context().close();
  await (await probe("hintergrund-handy", { width: 390, height: 844 }, { isMobile: true, hasTouch: true }, hg)).context().close();
  await b.close(); process.exit(schlecht ? 1 : 0);
})().catch(e => { console.log("FEHLER", e.message); process.exit(1); });
