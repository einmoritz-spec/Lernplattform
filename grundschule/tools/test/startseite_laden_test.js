/* Laden der Startseite (js/start-vorab.js, Flächen in js/szene-grund.js): Flächen stehen vor der App, beim Wechsel zur echten Seite springt nichts,
   Farben passen zur fertigen Zeichnung, frühes Antippen gilt, eigene Hintergründe, dunkles Design, andere Seiten unberührt.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/startseite_laden_test.js */
const { chromium } = require("playwright"); let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
const URL0 = "http://localhost:8765/grundschule/";
(async () => {
  const b = await chromium.launch();
  /* Seite, deren app.js erst nach p.los() ausgeliefert wird */
  const auf = async ([width, height], speicher = {}, { ziel = "", dunkel } = {}) => {
    const c = await b.newContext({ viewport: { width, height }, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", isMobile: width < 600, hasTouch: width < 600 }), p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message));
    await p.addInitScript(([s, d]) => { if (sessionStorage.t) return; sessionStorage.t = 1; for (const [k, v] of Object.entries(s)) localStorage.setItem(k, JSON.stringify(v)); if (d) localStorage.setItem("gsp.dunkel", "1"); }, [speicher, dunkel]);
    const halt = async () => { let los; const tor = new Promise(r => los = r); await p.unroute("**/js/app.js").catch(() => { }); await p.route("**/js/app.js", async r => { await tor; await r.continue().catch(() => { }); }); p.los = los; };
    p.neu = async () => { await halt(); await p.reload({ waitUntil: "commit" }); await p.waitForSelector("#haupt>*"); await p.waitForTimeout(500); };
    await halt(); await p.goto(URL0 + ziel, { waitUntil: "commit" }); await p.waitForSelector("#haupt>*", { state: "attached" }); await p.waitForTimeout(500); p.da = () => p.waitForSelector("#szHimmel.da", { state: "attached", timeout: 30000 }); return p;
  };
  const orte = p => p.evaluate(() => [...document.querySelectorAll(".st-kw,.st-seite h1,.st-such,.st-app b,.st-app img:not(.vb-da),.st-akt>*,.stw,.st-dock,#stWeiter")].filter(e => e.offsetWidth).map(e => { const r = e.getBoundingClientRect(); return [e.className || e.tagName, Math.round(r.x), Math.round(r.y), Math.round(r.width), Math.round(r.height)]; }));
  const sprung = (a, b) => a.map((x, i) => [x, b[i]]).filter(([x, y]) => !y || x[0].split(" ")[0] !== y[0].split(" ")[0] || x.slice(1).some((v, k) => Math.abs(v - y[k + 1]) > 1)).slice(0, 4);
  const klassen = p => p.evaluate(() => [...document.body.classList].filter(k => /^(hg|sz)(-|$)/.test(k) && k !== "sz-ruhe").sort().join(" "));

  await Promise.all([[1440, 900], [390, 844], [820, 1180]].map(async g => { const n = g.join("×") + ": ";
    const p = await auf(g, { "gsp.szene": { ort: "see", feste: false } }); await p.waitForFunction(() => document.querySelectorAll(".vb-da").length >= 7, null, { timeout: 8000 }).catch(() => { }); const voll = await p.evaluate(() => { const c = document.querySelector(".sz-fl"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; let z = 0; for (let i = 3; i < d.length; i += 400) z += d[i] > 200; return z / (d.length / 400); });
    ok(n + "Flächen stehen vor der App", voll > .15, voll); ok(n + "keine Ladeanzeige", !await p.locator(".lader").count());
    ok(n + "Symbole sind eingeblendet", await p.locator(".vb-da").count() >= 7, await p.locator(".vb-da").count());
    const a = await orte(p), k = await klassen(p); p.los(); await p.da(); const z = await orte(p); ok(n + "nichts springt", a.length > 15 && a.length === z.length && !sprung(a, z).length, sprung(a, z)); ok(n + "Schrift und Glas bleiben gleich", k === await klassen(p), [k, await klassen(p)]);
    await p.waitForTimeout(1700); ok(n + "Flächen danach weg", await p.evaluate(() => getComputedStyle(document.querySelector(".sz-fl")).display === "none")); ok(n + "ohne Fehler", !p.fehler.length, p.fehler); await p.context().close(); }));

  /* Mit Widgets: beim zweiten Mal liegen die Karten schon richtig */
  { const p = await auf([1440, 900], { "gsp.szene": { ort: "wiese", feste: false }, "gsp.start": { w: [{ id: "schnell", g: "S" }, { id: "merk", g: "M" }, { id: "zettel", g: "S" }], weiter: 2 } }); p.los(); await p.da(); await p.waitForTimeout(1500);
    const z = await orte(p); await p.neu(); const a = await orte(p); ok("Widgets: Karten in alter Größe", a.filter(x => /^stw/.test(x[0])).length === 3 && !sprung(a, z).length, sprung(a, z)); p.los(); await p.da(); await p.waitForTimeout(1200); const e = await orte(p); ok("Widgets: nichts springt", !sprung(a, e).length, sprung(a, e)); ok("Widgets ohne Fehler", !p.fehler.length, p.fehler); await p.context().close(); }

  /* Frühes Antippen */
  { let p = await auf([390, 844]); await p.click('.st-app[href="#/mathe"]'); await p.waitForTimeout(150); ok("Fach früh angetippt: Landschaft weg, Ladeanzeige da", !await p.locator("#szHimmel").count() && !!await p.locator(".lader").count()); p.los(); await p.waitForSelector(".karte"); ok("Fach geht auf", await p.evaluate(() => location.hash === "#/mathe" && !document.body.matches(".startseite,.vorab,.hg"))); ok("ohne Fehler", !p.fehler.length, p.fehler); await p.context().close();
    p = await auf([1440, 900]); await p.click(".st-such"); p.los(); await p.waitForSelector("#suche:not([hidden])", { timeout: 15000 }); ok("Suche früh angetippt geht auf", true); await p.context().close(); }

  /* Eigener Verlauf, „Ohne“, dunkel, andere Seite, Tafel zuletzt offen */
  { let p = await auf([1440, 900], { "gsp.hg": { hell: { bg: "lagune", glas: "klar" } } }); p.los(); await p.waitForSelector("body.hg-klar"); const k = await klassen(p); await p.neu(); ok("eigener Verlauf steht sofort", await p.evaluate(() => /gradient/.test(document.querySelector("#hgEbene")?.style.background || "")) && k === await klassen(p), [k, await klassen(p)]); p.los(); await p.waitForFunction(() => !document.body.classList.contains("vorab")); await p.waitForTimeout(300); ok("eigener Verlauf bleibt", k === await klassen(p) && await p.locator("#hgEbene").count() === 1); await p.context().close();
    p = await auf([1440, 900], { "gsp.hg": { hell: { bg: "nichts" } } }); ok("Ohne: nur die Seite", !await p.locator("#szHimmel").count() && !!await p.locator(".st-app").count()); p.los(); await p.waitForFunction(() => !document.body.classList.contains("vorab")); ok("Ohne: bleibt schlicht", !await p.locator("#szHimmel").count()); await p.context().close();
    p = await auf([1440, 900], { "gsp.szene": { ort: "see" } }, { dunkel: true }); ok("dunkles Design: dunkler Himmel, dunkle Kacheln", await p.evaluate(() => { const c = document.querySelector(".sz-hi").getContext("2d").getImageData(5, 5, 1, 1).data; return c[0] + c[1] + c[2] < 200 && document.querySelector(".st-app .vb-da").classList.contains("sym-d"); })); await p.context().close();
    p = await auf([1440, 900], {}, { ziel: "#/mathe" }); ok("andere Seite: wie bisher mit Ladeanzeige", !await p.locator("#szHimmel").count() && !!await p.locator(".lader").count()); await p.context().close();
    p = await auf([1440, 900], {}, { ziel: "?tafel" }); ok("geteilte Tafel: wie bisher", !await p.locator(".st-app").count()); await p.context().close(); }

  /* Farben der Flächen gegen die fertige Zeichnung, in 6 × 4 Feldern der unteren Hälfte */
  await Promise.all([[1440, 900], [390, 844]].map(async g => { const p = await auf(g); p.los(); await p.da(); await p.waitForTimeout(400);
    const w = await p.evaluate(async () => { const raus = [], el = document.getElementById("szHimmel"), klein = l => { const c = document.createElement("canvas"); c.width = 6; c.height = 8; const x = c.getContext("2d"); x.imageSmoothingQuality = "high"; const g = document.createElement("canvas"); g.width = 192; g.height = 256; const y = g.getContext("2d"), H = el.offsetHeight; for (const k of l) { const e = el.querySelector(k); if (e) y.drawImage(e, 0, e.offsetTop / H * 256, 192, e.offsetHeight / H * 256); } const D = y.getImageData(0, 0, 192, 256).data, m = []; for (let j = 4; j < 8; j++) for (let i = 0; i < 6; i++) { const s = [0, 0, 0]; for (let v = 0; v < 32; v++) for (let u = 0; u < 32; u++) for (let q = 0; q < 3; q++) s[q] += D[((j * 32 + v) * 192 + i * 32 + u) * 4 + q] / 1024; m.push(s); } return m; };
      for (const { id } of Szene.ORTE) for (const z of ["2027-07-15T13:00", "2027-10-15T18:00", "2027-01-15T12:00", "2027-04-15T23:00"]) { Szene.E.ort = id; Szene.stelle(new Date(z)); el.classList.remove("da"); Szene.zeichne(); const a = klein([".sz-hi", ".sz-fl"]); for (let i = 0; i < 400 && !el.classList.contains("da"); i++) await new Promise(r => setTimeout(r, 25)); const b = klein([".sz-hi", ".sz-me", ".sz-la"]); raus.push([id, z.slice(5), Math.round(a.reduce((s, x, i) => s + x.reduce((t, v, q) => t + Math.abs(v - b[i][q]), 0) / 3, 0) / a.length)]); } return raus; });
    ok(g.join("×") + ": Farben passen", w.every(x => x[2] < 16), w); console.log("   mittlerer Abstand je Farbe (0 bis 255):", w.map(x => x.join(" ")).join(" · ")); await p.context().close(); }));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
