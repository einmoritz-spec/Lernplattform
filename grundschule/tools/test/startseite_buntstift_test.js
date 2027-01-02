/* Startseite im Stil „Buntstift“ (js/szene-bunt.js): ein stehendes Bild ohne Leinwand und ohne laufende Bilder, gemalte Symbole, ab und zu ein Tier, Wechsel in den Einstellungen, Rückfall ohne Bild.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/startseite_buntstift_test.js · nur ein Teil: NUR=stand, wechsel, tier, rueckfall, formate, stile oder dateien */
const { chromium } = require("./landschaft.js"), fs = require("fs"), path = require("path"); let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
const S = "2027-07-12T11:00:00+02:00", N = "2027-07-12T23:59:00+02:00", W = "2027-01-20T16:40:00+01:00", NUR = process.env.NUR, BILD = path.join(__dirname, "../../bilder/buntstift");
(async () => {
  const b = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
  const auf = async ({ ort = "see", zeit = S, g = [1760, 900], ein = {}, dunkel, vor, uhr }) => {
    const handy = g[0] < 600, c = await b.newContext({ viewport: { width: g[0], height: g[1] }, deviceScaleFactor: 1, isMobile: handy, hasTouch: handy, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", colorScheme: dunkel ? "dark" : "light" }), p = await c.newPage(); p.on("pageerror", e => ok(`Skriptfehler ${ort}`, false, e.message));
    if (dunkel) await p.addInitScript(() => localStorage.setItem("gsp.dunkel", "1")); if (uhr) await p.clock.install({ time: new Date(zeit) }); else await p.clock.setFixedTime(new Date(zeit));
    await p.addInitScript(o => { if (!localStorage.getItem("gsp.szene")) localStorage.setItem("gsp.szene", JSON.stringify(o)); window.__gl = 0; const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (a, ...r) { if (/webgl/.test(a)) window.__gl++; return g.call(this, a, ...r); }; }, { ort, stil: "bunt", ...ein });
    if (vor) await vor(p); await p.goto("http://localhost:8765/grundschule/index.html#/"); await p.waitForSelector("#szHimmel.da", { state: "attached", timeout: 60000 }); return p; };
  const lage = p => p.evaluate(() => ({ bild: document.querySelector(".sz-blatt:last-child img")?.src.split("/").pop() || "", breite: document.querySelector(".sz-blatt img")?.naturalWidth || 0, flaeche: [...document.querySelectorAll("#szHimmel canvas")].reduce((s, c) => s + c.width * c.height, 0), sym: [...document.querySelectorAll(".st-app img")].filter(i => i.offsetWidth && i.naturalWidth).map(i => /buntstift/.test(i.src)), nacht: document.body.classList.contains("sz-nacht"), wartet: document.body.classList.contains("sz-wartet") || document.body.classList.contains("vb-schemen"), glas: [...document.querySelectorAll(".st-such,.st-akt")].map(e => getComputedStyle(e).backdropFilter).join() }));
  const teile = {
    async stand() {
      const p = await auf({ ein: { stil: undefined } }); await p.waitForTimeout(8000); const l = await lage(p);
      ok("ohne Wahl steht das gemalte Bild da", l.bild === "see-sommer-tag-breit.webp" && l.breite === 2400 && !l.wartet, l); ok("keine Leinwand belegt Speicher", l.flaeche < 40, l.flaeche); ok("Symbole sind gemalt", l.sym.length >= 6 && l.sym.every(Boolean), l.sym); ok("kein Milchglas", /^(none,?)+$/.test(l.glas), l.glas); ok("kein WebGL", await p.evaluate(() => window.__gl) === 0);
      const n = await p.evaluate(() => new Promise(r => { let n = 0; const alt = window.requestAnimationFrame; window.requestAnimationFrame = f => { if (!/zettel\.js/.test(new Error().stack)) n++; return alt.call(window, f); };   /* Klebezettel laufen nach jeder Änderung der Seite 0,4 s mit, das zählt nicht */ setTimeout(() => { window.requestAnimationFrame = alt; r(n); }, 3000); })); ok("es läuft kein Bild für Bild", n < 12, n);
      await p.evaluate(() => location.hash = "#/mathe"); await p.waitForFunction(() => !document.body.classList.contains("startseite")); await p.waitForTimeout(800); ok("andere Seite: Bild ist weg", await p.evaluate(() => !document.querySelector("#szHimmel") && !document.body.classList.contains("sz-bunt")));
      await p.evaluate(() => location.hash = "#/"); await p.waitForSelector("#szHimmel.da .sz-blatt img", { state: "attached" }); await p.waitForTimeout(600); ok("zurück: Bild ist wieder da", (await lage(p)).breite === 2400);
    },
    async wechsel() {
      const p = await auf({ ein: { stil: "leben" } }); await p.waitForSelector("#szHimmel.flach", { state: "attached" }); ok("Lebendig gewählt: lebendige Fassung", !(await lage(p)).bild && !(await lage(p)).sym.some(Boolean));
      await p.evaluate(() => { const d = document.createElement("div"); d.id = "probe"; document.querySelector("#ewStart")?.removeAttribute("id"); d.innerHTML = '<div id="ewStart"></div>'; document.body.append(d); SzeneStart.einstellungen(); });
      await p.evaluate(() => document.querySelector('#ewStart [data-szs="bunt"]').click()); await p.waitForSelector("#szHimmel.da .sz-blatt img", { state: "attached" }); await p.waitForTimeout(900); let l = await lage(p);
      ok("umgeschaltet auf Buntstift", l.breite === 2400 && l.flaeche < 40 && l.sym.every(Boolean) && !l.wartet, l); ok("gespeichert", await p.evaluate(() => JSON.parse(localStorage.getItem("gsp.szene")).stil) === "bunt"); ok("Blumen lassen sich hier nicht schalten", await p.evaluate(() => document.querySelector('#ewStart [data-szk="blumen"]').disabled));
      await p.evaluate(() => document.querySelector('#ewStart [data-szs="leben"]').click()); await p.waitForSelector("#szHimmel.flach", { state: "attached", timeout: 30000 }); await p.waitForTimeout(800); l = await lage(p); ok("zurück auf Lebendig", !l.bild && l.flaeche > 1e6 && !l.sym.some(Boolean) && !(await p.evaluate(() => document.body.classList.contains("sz-bunt"))), l);
    },
    async tier() {
      let p = await auf({ uhr: true }); await p.waitForTimeout(500); const tiere = p => p.evaluate(() => [...document.querySelectorAll(".sz-gast.da")].map(i => { const r = i.getBoundingClientRect(); return [i.src.split("/").pop(), r.left, r.top, r.right, r.bottom, i.naturalWidth]; })), steht = async p => { for (let i = 0; i < 20 && !(await tiere(p)).length; i++) { await p.clock.runFor(200); await p.waitForTimeout(150); } await p.clock.runFor(300); await p.waitForTimeout(300); return tiere(p); };
      const T = await steht(p); ok("mehrere Tiere sind gleich da", T.length >= 3 && T.length <= 5 && T.every(t => t[5] > 5), T); ok("keins sitzt auf einem anderen", T.every((a, i) => T.every((b, k) => i === k || a[3] <= b[1] || b[3] <= a[1] || a[4] <= b[2] || b[4] <= a[2])), T);
      let neu = false; for (let i = 0; i < 12 && !neu; i++) { await p.clock.runFor(20000); await p.waitForTimeout(150); neu = (await tiere(p)).some(t => !T.some(a => a[0] === t[0])); } ok("nach und nach kommen andere", neu);
      p = await auf({ uhr: true, ein: { voegel: false, tiere: false } }); for (let i = 0; i < 4; i++) { await p.clock.runFor(5000); await p.waitForTimeout(60); } ok("Vögel und Säugetiere aus: kein Tier", await p.evaluate(() => !document.querySelector(".sz-gast")));
      p = await auf({ uhr: true, ein: { spiel: false } }); const R = await steht(p); for (let i = 0; i < 8; i++) { await p.clock.runFor(30000); await p.waitForTimeout(60); } ok("Bewegung aus: Tiere bleiben sitzen", R.length > 0 && (await tiere(p)).map(t => t[0]).sort().join() === R.map(t => t[0]).sort().join(), R);
    },
    async rueckfall() {
      let p = await auf({ vor: p => p.route(/buntstift/, r => r.abort()) }); await p.waitForTimeout(1200); const l = await lage(p); ok("Bild nicht zu laden: lebendige Landschaft", !l.bild && l.flaeche > 1e6 && !l.wartet, l); ok("und gewöhnliche Symbole", l.sym.length >= 6 && !l.sym.some(Boolean), l.sym);
    },
    async formate() {
      const L = [["breit", [1920, 950]], ["pc", [1280, 800]], ["tab", [820, 1180]], ["hy", [390, 844]]], D = [["tag", S, "sommer"], ["nacht", N, "sommer"], ["abend", W, "winter"]];
      for (const [f, g] of L) await Promise.all(D.map(async ([l, zeit, j], i) => { const p = await auf({ ort: ["wald", "kueste", "alpen"][i], zeit, g }); await p.waitForTimeout(700); const x = await lage(p); ok(`${f} ${l}`, x.bild === `${["wald", "kueste", "alpen"][i]}-${j}-${l}-${f}.webp` && x.nacht === (l === "nacht") && !x.wartet, x); await p.context().close(); }));
      const p = await auf({ dunkel: true }); await p.waitForTimeout(500); const x = await lage(p); ok("dunkles Design am Tag: helle Schrift", x.nacht, x);
    },
    async stile() {
      for (const stil of ["pixel", "papier"]) for (const [f, g] of [["pc", [1280, 800]], ["hoch", [390, 844]]]) {
        const p = await auf({ ein: { stil }, g }); await p.waitForTimeout(1500); const x = await lage(p);
        ok(`${stil} ${f}`, x.bild === `see-sommer-tag-${f}.webp` && x.flaeche < 40 && !x.wartet && !x.sym.some(Boolean), x);
        ok(`${stil} ${f}: Tiere sitzen da`, await p.evaluate(() => document.querySelectorAll(".sz-gast.da").length) >= 3); await p.screenshot({ path: `/tmp/stil-${stil}-${f}.png` }); await p.context().close(); }
    },
    async dateien() {
      const T = JSON.parse(fs.readFileSync(BILD + "/tiere.json")), fehlt = []; let n = 0;
      for (const o of ["see", "wiese", "kueste", "wald", "fluss", "schilf", "alpen"]) for (const j of ["winter", "fruehling", "sommer", "herbst"]) for (const l of ["tag", "abend", "nacht"]) for (const f of ["breit", "pc", "tab", "hy"]) { const k = `${o}-${j}-${l}-${f}`; n++; if (!fs.existsSync(`${BILD}/${k}.webp`) || !T[k]) fehlt.push(k); else T[k].forEach((t, i) => { if (!fs.existsSync(`${BILD}/${k}-t${i}.webp`)) fehlt.push(`${k}-t${i}`); }); }
      ok(`alle ${n} Bilder und ihre Tiere liegen da`, !fehlt.length, [fehlt.length, ...fehlt.slice(0, 5)]);
      for (const stil of ["pixel", "papier"]) { const V = path.join(BILD, "..", stil), L = JSON.parse(fs.readFileSync(V + "/tiere.json")), weg = [];
        for (const o of ["see", "wiese", "kueste", "wald", "fluss", "schilf", "alpen"]) for (const j of ["winter", "fruehling", "sommer", "herbst"]) for (const l of ["tag", "abend", "nacht"]) for (const f of ["pc", "hoch"]) { const k = `${o}-${j}-${l}-${f}`; if (!fs.existsSync(`${V}/${k}.webp`) || !L[k]) weg.push(k); else L[k].forEach((t, i) => { if (!fs.existsSync(`${V}/${k}-t${i}.webp`)) weg.push(`${k}-t${i}`); }); }
        ok(`${stil}: alle Bilder und ihre Tiere liegen da`, !weg.length, [weg.length, ...weg.slice(0, 5)]); }
    },
  };
  await Promise.all(Object.keys(teile).filter(k => !NUR || NUR.split(",").includes(k)).map(k => teile[k]().catch(e => ok(k, false, e.message.slice(0, 200))))); await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
