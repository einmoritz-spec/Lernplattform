/* Referendariat: Fristen, Notenrechner (§ 27), Belege, Häkchen, Suche im Text, Übungsfragen, alte Adressen, kein Querscrollen.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/referendariat_test.js */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const B = "http://localhost:8765/grundschule/index.html", W = path.join(__dirname, "../..");
let schlecht = 0;
const ok = (was, ist, soll = true) => { const g = JSON.stringify(ist) === JSON.stringify(soll); if (!g) schlecht++; console.log(g ? "ok  " : "FEHL", was, g ? "" : `${JSON.stringify(ist)} statt ${JSON.stringify(soll)}`); };
const lies = n => JSON.parse(fs.readFileSync(path.join(W, "daten", n + ".json"), "utf8"));
const SEITEN = ["", "bewerbung", "ausbildung", "besuch", "entwurf", "lehrprobe", "pruefung", "muendlich", "unterlagen"];

(async () => {
  /* Daten: jeder Beleg zeigt auf eine vorhandene Seite, jede Unterlage gibt es */
  const D = lies("referendariat"), wege = lies("referendariat-wege"), dok = new Map(D.eintraege.map(e => [e.id, e])), kaputt = [];
  (function lauf(x, k) {
    if (typeof x === "string") {
      if (["q", "formQ", "phasenQ"].includes(k)) { const [id, s] = x.split("|"); if (!(+s >= 1 && +s <= dok.get(id)?.seiten)) kaputt.push(x); }
      if (["dok", "beispiele"].includes(k) && !dok.has(x)) kaputt.push(x);
    } else if (Array.isArray(x)) x.forEach(y => lauf(y, k));
    else if (x && typeof x === "object") for (const [n, y] of Object.entries(x)) lauf(y, k === "q" ? "q" : n);
  })(wege);
  ok("Belege und Unterlagen vorhanden", kaputt, []);
  const schritte = new Set(wege.stationen.flatMap(s => s.schritte.map(x => `${s.id}/${x.id}`)));
  ok("Fahrplan führt zu Schritten", wege.fristen.filter(f => !schritte.has(`${f.zu}/${f.schritt}`)), []);
  ok("Fragen haben Text und Seite", lies("referendariat-fragen").every(f => f.felder.length >= 10 && f.felder.every(h => h.titel && h.fragen.length && h.fragen.every(([t, s]) => t.includes("?") && s <= dok.get(f.id).seiten))));
  ok("Leistungsbilder: sechs Noten je Zeile", Object.values(lies("referendariat-bilder")).flat().every(t => t.zeilen.every(z => z.gruppe || z.n.length === 6 && z.n.every(Boolean))));

  const b = await chromium.launch();
  const neu = async (opt = {}, stand) => { const c = await b.newContext({ viewport: { width: 1440, height: 900 }, ...opt }); const p = await c.newPage(); p.on("pageerror", e => { schlecht++; console.log("FEHL Skriptfehler", e.message); });
    if (stand) await p.addInitScript(s => { if (!localStorage.getItem("gsp.ref")) localStorage.setItem("gsp.ref", s); }, JSON.stringify(stand)); return p; };
  const geh = async (p, s) => { await p.goto(`${B}#/referendariat${s ? "/" + s : ""}`); await p.waitForSelector(".rf-seite"); };
  const text = (p, s) => p.locator(s).innerText();

  const p = await neu({}, { start: "2027-11-01", termine: { plp1: "2028-06-06", plp2: "2028-06-06", mp: "2028-07-05", blp: "2028-02-14" } });
  await geh(p, "");
  /* Pfingstmontag 2028 ist der 5. Juni, Himmelfahrt der 25. Mai; Samstage zählen nicht */
  ok("Werktage über Pfingsten und Himmelfahrt", await p.evaluate(() => [Referendariat.werktageVor("2028-06-06", 1), Referendariat.werktageVor("2028-06-06", 10)]), ["2028-06-02", "2028-05-19"]);
  ok("Montag: Abgabe am Freitag", await p.evaluate(() => Referendariat.werktageVor("2028-02-14", 1)), "2028-02-11");
  const g = w => p.evaluate(x => { const r = Referendariat.gesamt(x); return [r.zehntel, r.punkte, r.note, r.gruende.length]; }, w);
  ok("Note: 10,4 → 10", await g({ v: 11, p1: 9, p2: 12, m1: 10, m2: 8 }), [104, 10, 3, 0]);
  ok("Note: 10,5 zur schlechteren", await g({ v: 11, p1: 10, p2: 10, m1: 10, m2: 10 }), [105, 10, 3, 0]);
  ok("Note: 10,65 → 10,6 zur besseren", await g({ v: 11, p1: 10, p2: 11, m1: 10, m2: 10 }), [106, 11, 2, 0]);
  ok("Ungenügende Teilprüfung", (await g({ v: 13, p1: 13, p2: 13, m1: 1, m2: 13 }))[3], 1);
  ok("Vornote und Lehrprobe mangelhaft, andere ausreichend", (await g({ v: 4, p1: 4, p2: 7, m1: 15, m2: 15 }))[3], 1);
  ok("dasselbe mit befriedigender zweiter Lehrprobe", (await g({ v: 4, p1: 4, p2: 8, m1: 15, m2: 15 }))[3], 0);
  ok("Lehrprobe und mündlich mangelhaft", (await g({ v: 12, p1: 4, p2: 6, m1: 4, m2: 12 }))[3], 1);

  await geh(p, "pruefung");
  ok("Thema am 10. Werktag", (await text(p, "#rf-thema")).includes("Fr, 19. Mai 2028"));
  ok("gleicher Tag nur einmal", ((await text(p, "#rf-tag")).match(/6\. Juni 2028/g) || []).length, 1);
  await p.locator('[data-termin="plp2"]').fill("2028-06-14"); await p.locator('[data-termin="plp2"]').dispatchEvent("change");
  ok("zwei Tage: 5. Werktag", /5 Werktage vorher/.test(await text(p, "#rf-thema")));
  await p.locator("#rf-faecher .rf-haken").click(); await p.reload(); await p.waitForSelector("#rf-faecher");
  ok("Häkchen bleibt", await p.locator("#rf-faecher .rf-haken").getAttribute("aria-checked"), "true");

  ok("Stand im Kopf", await text(p, ".rf-stand b"), "1 von 7 erledigt");
  ok("„Jetzt dran“ am ersten offenen Schritt", await p.locator(".dran").evaluateAll(l => l.map(e => e.id)), ["rf-melden"]);
  await p.locator("#rf-melden > .rf-haken").click(); ok("„Jetzt dran“ rückt weiter", await p.locator(".dran").evaluateAll(l => l.map(e => e.id)), ["rf-thema"]);
  await geh(p, ""); await p.waitForSelector(".rf-karte-st");
  ok("Überblick: acht Stationen, alle Bilder laden", await p.evaluate(async () => { const l = [...document.querySelectorAll(".rf-seite img")]; l.forEach(i => i.loading = "eager"); await Promise.all(l.map(i => i.decode().catch(() => 0))); return [document.querySelectorAll(".rf-karte-st").length, l.filter(i => !i.naturalWidth).length]; }), [8, 0]);
  ok("Überblick zählt mit", await text(p, '.rf-karte-st[href$="/pruefung"] .gest-zahl'), "2 von 7");
  await geh(p, "entwurf"); await p.locator("#rf-deckblatt > .rf-haken").click(); await p.locator("[data-neu]").click(); ok("Neu beginnen", await text(p, ".rf-stand b"), "0 von 11 erledigt");
  await p.locator("#rf-deckblatt > .rf-haken").click(); ok("danach lässt sich wieder abhaken", await text(p, ".rf-stand b"), "1 von 11 erledigt");

  await geh(p, "unterlagen"); await p.locator(".rf-such input").fill("Nachteilsausgleich");
  await p.waitForFunction(() => document.querySelector(".rf-fund") && !/geladen/.test(document.querySelector(".rf-funde").innerText), null, { timeout: 20000 });
  ok("Textsuche findet § 23 auf S. 19", await p.locator('.rf-fund[data-buch="ref-thuerazstplvo|19"] mark').first().innerText(), "Nachteilsausgleich");
  await p.locator(".rf-such input").fill("xyzqq"); await p.waitForFunction(() => /Nichts gefunden/.test(document.querySelector(".rf-funde").innerText)); ok("leere Suche sagt es", true);
  await p.locator(".rf-such input").fill(""); await p.waitForSelector(".rf-zeile"); ok("ohne Suchwort wieder alles", await p.locator(".rf-kat").count(), 11);

  await geh(p, "muendlich"); await p.waitForSelector(".rf-karte h3");
  const f1 = await text(p, ".rf-karte h3"); await p.locator('[data-k="weiter"]').click(); ok("nächste Frage ist eine andere", await text(p, ".rf-karte h3") !== f1);
  await p.locator('[data-k="sitzt"]').click(); ok("Sitzt zählt", /^1 von/.test(await text(p, ".rf-kn small")));

  await geh(p, "lehrprobe"); await p.locator('.rf-noten [data-n="6"]').click(); ok("Leistungsbild Note 6", (await text(p, ".rf-bild")).includes("ist konzeptionslos"));
  ok("Ablauf endet 13:05", (await text(p, ".rf-uhr .ende")).includes("13:05"));
  await geh(p, "lehrprobe"); await p.locator("#rf-anmelden .rf-s").first().click(); await p.waitForFunction(() => document.querySelector(".pdf-leser, #pdfLeser, .pl-leser, [class*=leser]"), null, { timeout: 15000 }); ok("Beleg öffnet den Leser", true);
  for (const [alt, neuS] of [["grundlagen", "Unterlagen"], ["fach", "Unterlagen"], ["planung", "Unterlagen"]]) { await p.goto(`${B}?alt=${alt}#/referendariat/${alt}`); await p.waitForSelector(".rf-seite h1"); ok(`alte Adresse ${alt}`, await text(p, ".rf-seite h1"), neuS); }

  await p.locator("#kSuche").click(); await p.locator("#suchEingabe").fill("vertretung"); const fund = p.locator('a[href="#/referendariat/ausbildung/w4"]').first();
  await fund.waitFor({ timeout: 15000 }); await fund.click(); await p.waitForSelector("#rf-w4"); ok("App-Suche führt zur Stelle", (await text(p, "#rf-w4 dt")), "Vertretung");
  await p.locator("#kMenue").click(); await p.locator("#kLehrplan").click(); await p.waitForFunction(() => location.hash.startsWith("#/lehrplan/mathe")); ok("Lehrplan-Knopf geht von hier aus", true);

  for (const [n, vp] of [["Handy", { width: 360, height: 740 }], ["Tablet", { width: 820, height: 1180 }]]) {
    const q = await neu({ viewport: vp, hasTouch: true, isMobile: true }, { start: "2026-08-01" }), breit = [];
    for (const s of SEITEN) { await geh(q, s); await q.waitForTimeout(500); if (await q.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1 || innerWidth > screen.width + 1)) breit.push(s || "Überblick"); }
    ok(`${n}: nichts ragt heraus`, breit, []);
  }
  await b.close();
  console.log(schlecht ? `${schlecht} Fehler` : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
