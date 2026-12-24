/* Bildquellen auf den Druckkarten der Stundenplanung (plan/BILDQUELLEN.md): alle Karten der Beispielstunden.
   Aufruf: node grundschule/tools/test/karten_quellen_test.js [Basis-URL] [Ordner für Bildschirmfotos]   (vorher im Repo: python3 -m http.server 8765) */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const BASIS = process.argv[2] || "http://localhost:8765/grundschule/index.html", FOTOS = process.argv[3];
const ORDNER = path.join(__dirname, "../../daten/beispielstunden");
const saetze = fs.readdirSync(ORDNER, { recursive: true }).filter(f => f.endsWith(".json")).flatMap(f => (JSON.parse(fs.readFileSync(path.join(ORDNER, f))).plan?.karten || []).filter(k => (k.liste || []).some(x => /^bilder\//.test(x.bild || ""))));
let gut = 0, fehler = 0; const ok = (was, ja, info = "") => { if (ja) gut++; else { fehler++; console.log("FEHLER " + was, info); } };
(async () => {
  const br = await chromium.launch(), p = await (await br.newContext({ viewport: { width: 1200, height: 900 }, serviceWorkers: "block", deviceScaleFactor: 2 })).newPage();
  p.on("pageerror", e => ok("Skriptfehler", false, e.message));
  await p.goto(BASIS + "#/gestalten/planung", { timeout: 60000 }); await p.waitForFunction(() => window.PlanKarten && window.PL);
  /* drucken und das Druckfenster auslesen; gleiche Karten ohne Quelle zum Vergleich der Lage */
  const druck = l => p.evaluate(l => new Promise((fertig, nein) => {
    const zeit = setTimeout(() => nein(new Error("Druckfenster kam nicht")), 60000);
    const mo = new MutationObserver(() => { const f = document.querySelector("#pkDruck"); if (!f) return; mo.disconnect();
      f.style.cssText = "position:fixed;inset:0;width:210mm;height:297mm;border:0;background:#fff;z-index:99999";
      const alt = f.onload; f.onload = () => { f.contentWindow.print = () => { clearTimeout(zeit); const d = f.contentDocument, R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(n => Math.round(n * 10) / 10); };
        fertig([...d.querySelectorAll(".pk-seite .pk-f")].map(e => { const q = e.querySelector(".pk-quelle"), innen = [...e.querySelectorAll("figure img,:scope > span")].map(R); let text = 0; const s = e.querySelector(":scope > span"); if (s) { const g = d.createRange(); g.selectNodeContents(s); text = g.getBoundingClientRect().bottom; }
          return { soll: e.dataset.quelle || "", q: q?.textContent || "", kasten: R(e), innen, ueber: q ? q.scrollWidth > q.clientWidth : false, stoesst: !!q && text > q.getBoundingClientRect().top + 1 }; })); }; alt(); }; });
    mo.observe(document.body, { childList: true }); window.PlanKarten.drucken(l);
  }), l);
  let karten = 0, ohne = new Set();
  for (let i = 0; i < saetze.length; i += 40) {
    const l = saetze.slice(i, i + 40), an = await druck(l), aus = await druck(l.map(k => ({ ...k, quelleAus: true })));
    ok("Nichts verrutscht " + i, JSON.stringify(an.map(x => x.innen)) === JSON.stringify(aus.map(x => x.innen))); ok("Ausgeschaltet " + i, aus.every(x => !x.q));
    for (const x of an) if (x.soll) { karten++; if (!x.q) ohne.add(x.soll); if (x.ueber) ok("Quelle passt in die Zeile", false, x.q); if (x.stoesst) ok("Quelle liegt frei", false, x.soll); } else if (x.q) ok("Karte ohne App-Bild", false, x.q);
  }
  const eigen = await p.evaluate(async l => { const f = document.createElement("iframe"); f.srcdoc = `<base href="${location.origin + location.pathname.replace(/[^/]*$/, "")}"><script src="js/blatt/bildquellen-daten.js"><\/script><script src="js/blatt/bildquellen.js"><\/script>`; await new Promise(r => { f.onload = r; document.body.append(f); }); const b = f.contentWindow.AB.bq; return l.filter(x => b.appQuelle(x)?.a !== "eigen"); }, [...ohne]);
  console.log(`${saetze.length} Kartensätze, ${karten} Karten mit App-Bild; Quelle unbekannt: ${eigen.join(", ") || "keine"}`);
  ok("Quelle nur bei Bienenfotos offen", eigen.every(x => /\/bienen\//.test(x)), eigen); ok("Karten gefunden", karten > 500, karten);
  if (FOTOS) { const k = saetze.find(k => k.gr === "mittel" && k.liste.filter(x => /^bilder\/.*webp$/.test(x.bild || "")).length > 5); await druck([k]); await p.waitForTimeout(400); await p.locator("#pkDruck").screenshot({ path: path.join(FOTOS, "druckkarten.png") }); }
  /* Schalter im Kartenfenster */
  const s = await p.evaluate(k => { document.querySelector("#pkDruck")?.remove(); k = structuredClone(k); let n = 0; window.PlanKarten.oeffnen(k, { aendern: () => n++ }); const c = document.querySelector(".pk-qs input"), an = c.checked; c.click(); const aus = k.quelleAus; document.querySelector(".pk-qs input").click(); return { an, aus, wieder: !("quelleAus" in k), n, saetze: k.saetze }; }, { ...saetze[0], saetze: 2 });
  ok("Schalter: Standard an, aus, wieder an", s.an && s.aus === true && s.wieder && s.n >= 2 && s.saetze === 2, JSON.stringify(s));
  if (FOTOS) await p.waitForTimeout(600), await p.screenshot({ path: path.join(FOTOS, "druckkarten-schalter.png") });
  /* Eigenes Bild: Nachfrage, Kennzeichen, Erinnerung, Druck */
  await p.reload(); await p.waitForFunction(() => window.PlanKarten && window.PL);
  const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64"), datei = { name: "foto.png", mimeType: "image/png", buffer: png };
  await p.evaluate(() => { window.K = { id: "t", name: "Test", art: "karten", gr: "mittel", stufe: "", saetze: 1, liste: [{ v: "Blatt", r: "", bild: "" }] }; window.PlanKarten.oeffnen(K, { aendern() { } }); });
  const hoch = async () => { await p.locator(".pk-hg [data-bild]").first().click(); await p.locator(".pk-pop input[type=file]").setInputFiles(datei); await p.waitForSelector(".ab-qf"); };
  await hoch(); ok("AB nur geliehen", await p.evaluate(() => !!window.AB)); if (FOTOS) await p.waitForTimeout(500), await p.screenshot({ path: path.join(FOTOS, "druckkarten-nachfrage.png") });
  await p.keyboard.press("Escape"); await p.waitForSelector(".ab-qf", { state: "detached" });
  ok("Escape schließt nur die Frage", await p.locator(".pk-hg").count() === 1); ok("Ohne Angabe: Quelle fehlt", await p.locator(".pk-q.fehlt").count() === 1); ok("AB wieder weg", await p.evaluate(() => !("AB" in window)));
  await p.locator(".pk-hg [data-druck]").click(); await p.locator(".ab-frage .nein").click(); await p.locator(".ab-qf [data-f=t]").fill("Mein Buch 2020"); await p.locator(".ab-qf [data-f=s]").fill("12"); await p.locator(".ab-qf [data-q=ja]").click();
  await p.waitForSelector("#pkDruck", { state: "attached" }); await p.waitForFunction(() => document.querySelector("#pkDruck")?.contentDocument?.querySelector(".pk-quelle"));
  ok("Quelle auf der Karte", await p.evaluate(() => document.querySelector("#pkDruck").contentDocument.querySelector(".pk-quelle").textContent) === "Bild: Mein Buch 2020, S. 12"); ok("Gespeichert", await p.evaluate(() => K.liste[0].bq?.a === "buch" && K.liste[0].bq.s === "12")); ok("Kennzeichen weg", !await p.locator(".pk-q.fehlt").count());
  await hoch(); ok("Neues Bild verliert die alte Quelle", await p.evaluate(() => !K.liste[0].bq)); await p.locator(".ab-qf [data-art=eigen]").click(); await p.locator(".ab-qf [data-q=ja]").click(); ok("Selbst gemacht", await p.evaluate(() => K.liste[0].bq?.a === "eigen"));
  await p.locator(".pk-hg [data-bild]").first().click(); await p.locator(".pk-pop [data-z=ja]").click(); ok("Bildzeichen ohne Quelle", await p.evaluate(() => K.liste[0].bild === "zeichen:ja" && !K.liste[0].bq) && !await p.locator(".pk-q").count());
  await p.evaluate(() => { document.querySelector(".pk-hg .pl-abb-x").click(); location.hash = "#/arbeitsblatt"; }); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); ok("Editor lädt danach vollständig", await p.evaluate(() => !!AB.B.bild && !!AB.bq && !!AB.BILDQUELLEN));
  await br.close(); console.log(`${gut} in Ordnung, ${fehler} Fehler`); process.exit(fehler ? 1 : 0);
})();
