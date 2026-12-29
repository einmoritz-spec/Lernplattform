/* Übersicht aller fertigen Arbeitsblätter (#/blaetter) und ihre Treffer in der Portal-Suche, am Computer und am Handy.
   Aufruf: node grundschule/tools/test/blaetter_uebersicht_test.js [URL]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const U = process.argv[2] || "http://localhost:8766/grundschule/";
const SPAETER = [...require("fs").readFileSync(__dirname + "/../../js/faecher.js", "utf8").matchAll(/^ {4}(\w+): \{.*spaeter: true/gm)].map(m => m[1]);   // anfangs ausgeschaltete Fächer
const V = Object.fromEntries(Object.entries(require("../../daten/arbeitsblaetter.json")).filter(([k]) => !SPAETER.includes(k.split("/")[0]))), ALLE = Object.values(V).flat().length;
let gut = 0, fehler = 0;
const ok = (was, ja, info = "") => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info !== "" ? " (" + info + ")" : "")); };

async function lauf(br, name, opt) {
  const p = await (await br.newContext({ ...opt, serviceWorkers: "block" })).newPage();
  p.on("pageerror", e => ok(name + ": Skriptfehler", false, e.message));
  const zahl = async () => parseInt(await p.textContent(".bu-zahl")) || 0, hash = () => p.evaluate(() => location.hash);
  const suche = async q => { await p.evaluate(() => { if (document.querySelector("#suche").hidden) document.querySelector("#kSuche").click(); }); await p.fill("#suchEingabe", q); };
  await p.goto(U); await p.click('a[href="#/blaetter"]'); await p.waitForSelector(".bu-k");
  ok(name + ": Kachel zeigt alle Blätter", await zahl() === ALLE, await zahl());
  await p.waitForSelector(".tb-bild[data-da] svg", { timeout: 30000 });
  ok(name + ": kein Querlauf", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  ok(name + ": eine Kachel je Thema, mit Bild", await p.evaluate(() => document.querySelectorAll(".bu-k").length) === Object.keys(V).length && await p.evaluate(() => [...document.querySelectorAll(".bu-k")].every(k => k.querySelector("img"))));
  ok(name + ": viele Kacheln auf einen Blick", await p.evaluate(() => new Set([...document.querySelectorAll(".bu-k")].slice(0, 8).map(k => k.getBoundingClientRect().top)).size) <= (name === "Handy" ? 3 : 1));
  /* Kachel zeigt die Blätter des Themas, Zurück führt zu den Kacheln */
  await p.click('.bu-k[href="#/blaetter/mathe/thema/geld"]'); await p.waitForSelector(".bu .tb-blatt");
  ok(name + ": Blätter des Themas", await zahl() === V["mathe/geld"].length, await zahl());
  await p.goBack(); await p.waitForSelector(".bu-k"); ok(name + ": Zurück zu den Kacheln", await hash() === "#/blaetter", await hash());
  /* Vorschau nur in der Nähe, auch nach einem weiten Sprung */
  await p.evaluate(() => scrollTo(0, document.body.scrollHeight / 2));
  await p.waitForFunction(() => [...document.querySelectorAll(".tb-bild[data-da]")].some(b => { const r = b.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; }), null, { timeout: 30000 });
  ok(name + ": nicht alle Vorschauen auf einmal", await p.evaluate(() => document.querySelectorAll(".tb-bild[data-da]").length) < 150);
  /* Fach, Bereich, Klasse */
  await p.goto(U + "#/blaetter/mathe"); await p.waitForSelector(".bu-bereiche a");
  const mathe = await zahl(); ok(name + ": Fach", mathe === Object.keys(V).filter(k => k.startsWith("mathe/")).flatMap(k => V[k]).length, mathe);
  await p.click('.bu-bereiche a[href="#/blaetter/mathe/groessen"], .bu-bereiche a:nth-child(3)'); await p.waitForFunction(n => parseInt(document.querySelector(".bu-zahl").textContent) < n, mathe);
  await p.click('#unterleiste [data-klasse="2"]'); await p.waitForFunction(() => document.querySelector('#unterleiste [data-klasse="2"].an') && document.querySelector(".bu-k"));
  ok(name + ": nur Klasse 2", await p.evaluate(() => [...document.querySelectorAll(".bu-k small span")].every(x => x.textContent === " · Kl. 2")));
  /* nichts gefunden: Ausweg über alle Fächer und Klassen */
  await p.fill(".bu-such input", "Adjektiv"); await p.waitForSelector("[data-weit]"); await p.click("[data-weit]");
  await p.waitForFunction(() => location.hash === "#/blaetter" && document.querySelector(".bu .tb-blatt"));
  ok(name + ": Ausweg behält die Suche", await p.inputValue(".bu-such input") === "Adjektiv" && await zahl() > 0);
  await p.fill(".bu-such input", "geld klasse 2"); await p.waitForFunction(() => { const l = [...document.querySelectorAll(".bu-kl")]; return l.length && l.every(x => x.textContent === "Klasse 2"); });
  ok(name + ": Thema zuerst", await p.textContent(".bu-g h3") === "Geld"); await p.fill(".bu-such input", "");
  /* Suche führt zum Blatt, Bearbeiten legt eine Kopie an, Zurück öffnet es nicht noch einmal */
  await suche("Vergleichs-Forscher"); await p.click('#suchTreffer a[href^="#/blaetter/"]'); await p.waitForSelector(".pb-gross svg", { timeout: 30000 });
  ok(name + ": Adresse des Blatts", await hash() === "#/blaetter/deutsch/adjektive/b1", await hash());
  ok(name + ": Kopf der Großansicht im Bild", await p.evaluate(() => { const r = document.querySelector(".pb-gross [data-zu]").getBoundingClientRect(); return r.width >= 34 && r.right <= innerWidth; }));
  await p.click(".pb-gross [data-bearbeiten]"); await p.waitForSelector("#abEditor", { timeout: 60000 }); await p.waitForTimeout(500);
  await p.evaluate(() => abSchliessen()); await p.waitForSelector(".bu .tb-blatt"); await p.waitForTimeout(1200);
  ok(name + ": Zurück zu den Blättern des Themas", await hash() === "#/blaetter/deutsch/adjektive/b1" && !await p.$(".pb-gross") && await zahl() === V["deutsch/adjektive"].length, await hash());
  ok(name + ": eigene Blätter gezählt", /\(1\)/.test(await p.textContent(".bu-kopf")));
  await suche("arbeitsblatt einmaleins"); await p.waitForFunction(() => /Fertige/.test(document.querySelector("#suchTreffer .su-gr")?.textContent || ""), null, { timeout: 5000 }).catch(() => ok(name + ": „Arbeitsblatt …“ zeigt Blätter zuerst", false));
  /* Weg aus dem Editor */
  await p.evaluate(() => { document.querySelector("#suche").hidden = true; location.hash = "#/arbeitsblatt/alle"; }); await p.waitForSelector("#abDatei:not([hidden])");
  if (await p.$('[data-dseite="menue"]')) await p.click('[data-dseite="menue"]');
  await p.click('[data-daktion="fertige"]'); await p.waitForSelector(".bu-k"); ok(name + ": Fertige Blätter aus dem Editor", await hash() === "#/blaetter");
  ok(name + ": unbekanntes Blatt zeigt die Übersicht", await p.goto(U + "#/blaetter/mathe/gibtsnicht/x").then(() => p.waitForSelector(".bu-k")).then(() => true, () => false));
}
(async () => {
  const br = await chromium.launch();
  await Promise.all([lauf(br, "Computer", { viewport: { width: 1440, height: 900 } }), lauf(br, "Handy", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })]
    .map(l => l.catch(e => ok("Ablauf", false, e.message))));
  await br.close(); console.log(`${gut} bestanden, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
