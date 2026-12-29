/* Spielt im Browser. Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node sudoku/tools/spiel_test.js [Ordner für Bilder] */
const { chromium } = require("playwright");
const WURZEL = process.env.WURZEL || "http://localhost:8765/", ORDNER = process.argv[2];
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const HANDY = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
(async () => {
  const b = await chromium.launch();
  const seite = async (o = {}, ziel = "sudoku/", speicher = null) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 800 }, serviceWorkers: "block", deviceScaleFactor: ORDNER ? 2 : 1, ...o }), p = await c.newPage(); p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    if (speicher) await c.addInitScript(s => { if (!sessionStorage.da) { sessionStorage.da = 1; localStorage.setItem("sudoku.v1", s); } }, typeof speicher === "string" ? speicher : JSON.stringify(speicher)); await p.goto(WURZEL + ziel); return p;
  };
  const bild = (p, n) => ORDNER && p.screenshot({ path: `${ORDNER}/${n}.png` });
  const G = (p, f = "g") => p.evaluate(f => { const g = Sudoku.spiel; return g && eval(f); }, f);
  const frei = (p, k = 0) => p.evaluate(k => { const g = Sudoku.spiel; return g.f.flatMap((v, i) => v ? [] : [i])[k]; }, k);
  const text = (p, s) => p.textContent(s);
  const loeseBis = async (p, rest) => { for (;;) { const x = await p.evaluate(r => { const g = Sudoku.spiel, l = g ? g.f.flatMap((v, i) => v ? [] : [[i, g.loes[i]]]) : []; return l.length > r ? l[0] : null; }, rest); if (!x) break; await p.click(`[data-i="${x[0]}"]`); await p.click(`[data-z="${x[1]}"]`); } };

  const teile = {
    async spielen() {
      const p = await seite(HANDY); await p.click('.neu [data-n="4"]'); await p.click('[data-stufe="1"]'); await loeseBis(p, 0); await p.waitForSelector(".ende"); await bild(p, "geloest");
      pruefe("4 × 4 mit Fingern gelöst, Ergebnis erscheint", /Gelöst/.test(await text(p, ".ende"))); await p.click('.ende [data-w="neu"]'); pruefe("nächstes Rätsel derselben Stufe", await G(p, "g.id==='4-1'&&!g.zug.length"));
      await p.click('header [data-t="start"]'); await p.waitForSelector(".start:not([hidden])"); await p.click('[data-t="stat"]'); pruefe("Statistik zählt mit", /Leicht1/.test(await text(p, ".stat tbody"))); await p.context().close();
    },
    async vonSichAus() {
      const p = await seite(HANDY, "sudoku/", { einst: { fehler: true, uhr: true, rest: true } }); await p.click('[data-stufe="1"]'); const [i, z] = await G(p, "(()=>{const N=SudokuKern.gitter(9).nachbarn;for(let i=0;i<81;i++)if(!g.f[i])for(const j of N[i])if(g.f[j])return[i,g.f[j]]})()"); await p.click(`[data-i="${i}"]`); await p.click(`[data-z="${z}"]`);
      const still = async () => await G(p, `g.f[${i}]===${z}`) && !await p.locator(".falsch,.zuckt").count() && !/Fehler/.test(await text(p, ".lage")) && !await text(p, ".lage") && !(await text(p, ".zahlen")).replace(/^\s*1\s*2\s*3\s*4\s*5\s*6\s*7\s*8\s*9\s*$/, "") && !await p.locator(".zahlen .voll").count() && !/falsch/.test(await p.getAttribute(`[data-i="${i}"]`, "aria-label")); pruefe("doppelte Zahl bleibt von sich aus unkommentiert, auch mit alter Einstellung", await still()); await bild(p, "ohne-rot");
      await p.click('header [data-t="mehr"]'); await p.click('[data-w="einst"]'); await bild(p, "hilfen"); await p.click('.dialog label:has([data-e="sofort"])'); await p.click(".dialog [data-zu]"); pruefe("bei den Hilfen eingeschaltet: rot", await p.locator(`[data-i="${i}"].falsch`).count() === 1); await bild(p, "mit-rot");
      await p.reload(); await p.click(".blatt .los"); pruefe("bleibt nach dem Neuladen an", await p.locator(".falsch").count() === 1); await p.context().close();
    },
    async ergebnis() {
      for (const an of [false, true]) { const p = await seite(HANDY, "sudoku/", { einst: { groesse: 4, zeit: an, anzahl: an, ergebnis: an } }); await p.click('[data-stufe="1"]'); await loeseBis(p, 1); const oben = await text(p, ".lage"), z = (await text(p, ".zahlen")).replace(/\s/g, ""), blass = await p.locator(".zahlen .voll").count(); await bild(p, "spiel-" + (an ? "an" : "aus")); await loeseBis(p, 0); await p.waitForSelector(".ende"); const t = await text(p, ".ende"); await bild(p, "ende-" + (an ? "an" : "aus"));
        pruefe(an ? "eingeschaltet: Uhr, Anzahl und Ergebnis da" : "von sich aus: keine Uhr, keine Anzahl, kein Ergebnis", an ? /\d\d:\d\d/.test(oben) && z.length === 5 && blass === 3 && /Zeit.*Fehler.*Tipps/.test(t) : !oben && z === "1234" && !blass && /Gelöst/.test(t) && !/Zeit|Fehler|Tipps/.test(t)); await p.context().close(); }
    },
    async einstellungen() {
      const p = await seite(); await p.click('[data-t="einst"]'); const k = await p.$$eval(".dialog [data-e]", l => [...new Set(l.map(x => x.dataset.e))].sort().join()); pruefe("jede Einstellung kommt genau einmal vor", k === "anzahl,aufraeumen,aussehen,bereich,ergebnis,gleiche,grenze,sofort,tipps,zeit,zuerst" && await p.locator(".dialog input").count() === 9);
      const schlecht = []; for (const [w, h] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1280, 800]]) { await p.setViewportSize({ width: w, height: h }); const m = await p.evaluate(() => { const d = document.querySelector(".dialog"), k = d.querySelector(".d-kopf .kn"); d.scrollTop = 1e4; const q = k.getBoundingClientRect(), oben = document.elementFromPoint(q.x + 9, q.y + 9); d.scrollTop = 0; return [...d.querySelectorAll("*")].some(e => e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== "inline") || !k.contains(oben); }); if (m) schlecht.push(w + "x" + h); if (w === 320) await bild(p, "einst-schmal"); } pruefe("Einstellungen passen, Schließen bleibt erreichbar " + schlecht.join(), !schlecht.length); await bild(p, "einst-computer");
      for (const e of await p.$$eval(".dialog input", l => l.map(x => x.dataset.e))) { const war = await p.evaluate(e => SudokuStand.einst[e], e); await p.click(`.dialog label:has([data-e="${e}"])`); if (await p.evaluate(e => SudokuStand.einst[e], e) === war) pruefe("Schalter " + e, false); }
      await p.click('[data-w="zahl"]'); await p.click('[data-w="dunkel"]'); await bild(p, "einst-dunkel"); await p.reload(); pruefe("alles umgeschaltet und gespeichert", await p.evaluate(() => { const e = SudokuStand.einst; return e.zuerst === "zahl" && e.aussehen === "dunkel" && e.sofort && e.grenze && e.zeit && e.ergebnis && e.anzahl && !e.tipps && !e.bereich && !e.gleiche && !e.aufraeumen; })); await p.context().close();
    },
    async fehlerNotizen() {
      const p = await seite({}, "sudoku/", { einst: { sofort: true } }); await p.click('[data-stufe="2"]'); const i = await frei(p), z = await G(p, `g.loes[${i}]`), f = z % 9 + 1; await p.click(`[data-i="${i}"]`); await p.keyboard.press(String(f));
      pruefe("falsche Zahl wird gezeigt und gezählt", await p.locator(`[data-i="${i}"].falsch`).count() === 1 && /1 Fehler/.test(await text(p, ".lage"))); await p.keyboard.press("Control+z"); pruefe("Zurück nimmt sie weg", await G(p, `g.f[${i}]===0`)); await p.keyboard.press("Control+y"); pruefe("Vor holt sie wieder", await G(p, `g.f[${i}]===${f}`));
      await p.keyboard.press("Delete"); await p.keyboard.press("n"); await p.keyboard.press("1"); await p.keyboard.press("2"); await p.keyboard.press("n"); pruefe("Notizen", await G(p, `g.notiz[${i}]===3`));
      await p.click('[data-t="mehr"]'); await p.click('[data-w="alle"]'); pruefe("alle Notizen eingetragen", await G(p, "g.f.every((v,i)=>v||g.notiz[i]>>g.loes[i]-1&1)")); await p.click(`[data-i="${i}"]`); await p.keyboard.press(String(z));
      pruefe("Notizen räumen sich auf", await G(p, `SudokuKern.gitter(9).nachbarn[${i}].every(j=>!(g.notiz[j]>>${z}-1&1))`)); await p.keyboard.press(String(f)); pruefe("richtige Zahl ist geschützt", await G(p, `g.f[${i}]===${z}`)); await bild(p, "computer");
      const vor = await G(p, "[g.f,g.notiz,g.vor].join()"); await p.waitForTimeout(1200); await p.reload(); await p.waitForSelector(".blatt .los"); await p.click(".blatt .los"); pruefe("nach dem Neuladen geht es genau dort weiter", await G(p, "[g.f,g.notiz,g.vor].join()") === vor && await G(p, "g.zeit>=1"));
      await p.click('header [data-t="pause"]'); const t = await G(p, "g.zeit"); await p.waitForTimeout(1300); pruefe("Pause: Uhr steht, Gitter ist verdeckt", await G(p, "g.zeit") === t && await p.evaluate(() => getComputedStyle(document.querySelector(".z.fest>b")).visibility === "hidden")); await p.click(".ruhe"); pruefe("weiter", !await p.isVisible(".ruhe"));
      await p.context().close();
    },
    async ohneHilfen() {
      const p = await seite(HANDY, "sudoku/", { einst: { bereich: false, gleiche: false, tipps: false, groesse: 4 } }); await p.click('[data-stufe="3"]'); pruefe("ohne Tipps kein Tippknopf", !await p.locator('.werk [data-t="tipp"]').count()); pruefe("ohne Uhr keine Uhr", !await text(p, ".lage"));
      await loeseBis(p, 1); const i = await frei(p), z = await G(p, `g.loes[${i}]`); await p.click(`[data-i="${i}"]`); pruefe("nichts hervorgehoben", !await p.locator(".nah,.gleich").count()); await p.click(`[data-z="${z % 4 + 1}"]`); await p.waitForSelector(".dialog");
      pruefe("voll, aber falsch: Hinweis statt Ergebnis", /Eine Zahl stimmt/.test(await text(p, ".dialog")) && !await p.locator(".falsch").count()); await p.click('[data-w="zeig"]'); pruefe("Zeigen markiert sie", await p.locator(".falsch").count() === 1); await p.click(`[data-i="${i}"]`); await p.click(`[data-z="${z}"]`); await p.waitForSelector(".ende"); pruefe("danach gelöst", true); await p.context().close();
    },
    async grenze() {
      const p = await seite({}, "sudoku/", { einst: { grenze: true } }); await p.click('[data-stufe="1"]'); const i = await frei(p), z = await G(p, `g.loes[${i}]`); await p.click(`[data-i="${i}"]`); for (const d of [1, 2, 3]) await p.keyboard.press(String((z - 1 + d) % 9 + 1));
      pruefe("nach drei Fehlern ist Schluss", /Drei Fehler/.test(await text(p, ".dialog"))); await p.click('[data-w="weiter"]'); pruefe("ohne Grenze weiter", await G(p, "g.frei")); await p.context().close();
    },
    async tipps() {
      await Promise.all([["4-2", 4, 2], ["6-3", 6, 3], ["9-4", 9, 4], ["9-6", 9, 6]].map(async ([k, n, s]) => {
        const p = await seite(k === "9-6" ? {} : HANDY); await p.click(`.neu [data-n="${n}"]`); await p.click(`[data-stufe="${s}"]`); let r = 0, kette = k !== "9-6", passt = true;
        for (; r < 200 && !await p.locator(".ende").count() && !await G(p, "g.f.every(Boolean)"); r++) {
          await p.click('.werk [data-t="tipp"]'); await p.click('[data-tipp="mehr"]');
          passt &&= await p.evaluate(() => { const t = document.querySelector(".tipp"), q = t.querySelector("p"), k = t.querySelector(".haupt").getBoundingClientRect(); return k.bottom <= innerHeight && q.scrollHeight <= q.clientHeight + 1; });
          if (!kette && await p.locator(".pfeile path[marker-end]").count()) { kette = true; await bild(p, "tipp-kette"); } if (k === "9-4" && /drei Felder|X-Wing/.test(await text(p, ".tipp")) && ORDNER) await bild(p, "tipp-handy"); await p.click('[data-tipp="tun"]'); }
        await p.waitForSelector(".ende"); pruefe(`${k}: nur mit Tipps bis zum Ende (${r} Schritte)`, r < 200 && kette); pruefe(`${k}: Tipptext und Knopf immer ganz zu sehen`, passt); await p.context().close();
      }));
    },
    async teilen() {
      const p = await seite(); await p.click('[data-stufe="5"]'); await p.click('#spiel [data-t="teilen"]'); await p.waitForSelector(".lpt-qr svg"); const u = await p.$eval(".lpt-url", e => e.title), vor = await G(p, "g.vor"); pruefe("Link mit QR-Code für dieses Rätsel", u.endsWith("sudoku/#r=" + vor)); await bild(p, "teilen");
      await p.click('.lpt-wahl [data-w="app"]'); await p.waitForFunction(() => /sudoku\/$/.test(document.querySelector(".lpt-url").title)); pruefe("Link für das ganze Spiel", true);
      const k = await seite(HANDY, u.replace(WURZEL, "")); pruefe("Empfänger bekommt dasselbe Rätsel", await G(k, "g.vor") === vor && await G(k, "g.stufe") === 5); pruefe("nur das Spiel, kein Weg in die Lernplattform", !await k.locator("a").count()); await k.click('header [data-t="start"]'); await k.waitForSelector(".start:not([hidden])"); pruefe("auch die Startseite ohne Weg dorthin", !await k.locator("a").count());
      for (const x of ["#r=1a", "#r=<img>", "#r=11cicicicicicicic", "#r=zzzc"]) { const m = await seite({}, "sudoku/" + x); await m.waitForSelector(".hinweis"); pruefe(`kaputter Link ${x}: Hinweis und Startseite`, await m.isVisible(".stufen")); await m.context().close(); } await p.context().close(); await k.context().close();
    },
    async einstieg() {
      const p = await seite({}, "grundschule/#/thema/mathe/muster-folgen"); await p.waitForSelector("#werkzeuge .werkzeug", { state: "attached", timeout: 30000 }); await p.evaluate(() => document.querySelector("[data-g=unterricht]").click()); await p.waitForTimeout(500);
      const k = p.locator('#werkzeuge a[href*="sudoku"]'); await k.scrollIntoViewIfNeeded(); await bild(p, "themenseite"); await k.click(); await p.waitForSelector(".stufen"); pruefe("Themenseite öffnet das Spiel", /sudoku\/$/.test(p.url())); await p.click('[data-stufe="1"]'); await p.click('header [data-t="start"]'); await p.waitForSelector(".start:not([hidden])"); await p.click(".start a.kn"); await p.waitForURL(/grundschule\/#\/thema\/mathe\/muster-folgen/); pruefe("Pfeil führt zur Themenseite zurück", true);
      await p.goto(WURZEL + "grundschule/#/"); await p.waitForSelector("#kMenue"); await p.click("#kMenue"); await bild(p, "menue"); await p.click("#kSudoku"); await p.waitForSelector(".stufen"); pruefe("Menü der Grundschule", true);
      await p.goto(WURZEL + "grundschule/#/"); await p.click("#kSuche"); await p.fill("#suchEingabe", "sudoku"); await p.waitForTimeout(600); const t = p.locator("#suchTreffer :is(a,button)", { hasText: "Sudoku" }).first(); await t.click(); await p.waitForSelector(".stufen", { timeout: 5000 }); pruefe("Suche der Grundschule", true);
      await p.goto(WURZEL + "mathe/"); await p.waitForTimeout(500); pruefe("Menü von Mathe", await p.locator('#werkzeugMenue a[href="../sudoku/?von=mathe"]').count() === 1); await p.context().close();
    },
    async tag() {
      const p = await seite(), q = await seite(HANDY); await p.click(".blatt .los"); await q.click(".blatt .los"); pruefe("Rätsel des Tages auf jedem Gerät gleich", await G(p, "g.vor") === await G(q, "g.vor")); await q.context().close(); await p.click('header [data-t="start"]'); await p.waitForSelector(".start:not([hidden])");
      await p.click('[data-t="kal"]'); await bild(p, "kalender"); await p.click('.k-kopf [data-m="-1"]'); await p.click(".kal button"); pruefe("vergangene Tage nachholen", await G(p, "/^tag:/.test(g.id)")); await p.context().close();
    },
    async zahlZuerst() {
      const p = await seite(HANDY); await p.click('[data-stufe="1"]'); const k = await p.$('[data-z="5"]'), r = await k.boundingBox(); await p.mouse.move(r.x + 9, r.y + 9); await p.mouse.down(); await p.waitForTimeout(600); await p.mouse.up(); pruefe("lange drücken hält die Zahl fest", await p.locator(".halt").count() === 1);
      const l = await G(p, "g.f.flatMap((v,i)=>!v&&g.loes[i]===5?[i]:[])"); for (const i of l) await p.click(`[data-i="${i}"]`); pruefe("dann füllt jeder Tipp ein Feld", await G(p, "g.f.filter(v=>v===5).length") === 9); await p.context().close();
    },
    async kaputt() {
      for (const s of ["quatsch", "[]", '{"spiele":{"9-1":{"vor":"<b>"},"4-1":{"vor":"1zzz","f":[1]},"boese\\"><img>":{}},"einst":{"groesse":7,"fehler":"x"},"stat":{"9-1":{"best":"<img>"}},"tage":{"x":1}}']) { const p = await seite({}, "sudoku/", s); pruefe("kaputter Speicher stört nicht: " + s.slice(0, 12), await p.isVisible(".stufen") && !await p.locator(".blatt [data-id],main img").count()); await p.context().close(); }
    },
    async groessen() {
      const l = [[320, 568], [360, 640], [390, 844], [430, 932], [568, 320], [667, 375], [844, 390], [768, 1024], [820, 1180], [1024, 768], [1180, 820], [1280, 720], [1920, 1080]];
      const p = await seite(); const schlecht = []; for (const n of [4, 6, 9]) { await p.click(`.neu [data-n="${n}"]`); await p.click('[data-stufe="3"]'); await p.keyboard.press("n");
        for (const [w, h] of l) { await p.setViewportSize({ width: w, height: h }); const m = await p.evaluate(() => { const r = [...document.querySelectorAll(".gitter,.werk button,.zahlen button,.spiel header button")].map(e => [e, e.getBoundingClientRect()]), raus = r.filter(([, q]) => q.left < -1 || q.top < -1 || q.right > innerWidth + 1 || q.bottom > innerHeight + 1).length, g = document.querySelector(".gitter").getBoundingClientRect(), ueber = r.slice(0).filter(([e, q]) => !e.matches(".gitter") && q.left < g.right - 1 && q.right > g.left + 1 && q.top < g.bottom - 1 && q.bottom > g.top + 1).length, klein = r.filter(([e, q]) => !e.matches(".gitter") && Math.min(q.width, q.height) < 28).length; return raus + ueber + klein + (Math.abs(g.width - g.height) > 1) ? `raus ${raus} über ${ueber} klein ${klein} Gitter ${Math.round(g.width)}x${Math.round(g.height)}` : ""; }); if (m) schlecht.push(`${n}: ${w}x${h} ${m}`); }
        await p.setViewportSize({ width: 1280, height: 800 }); await p.click('header [data-t="start"]'); await p.waitForSelector(".start:not([hidden])"); }
      pruefe(`alles passt auf ${l.length} Bildschirme ${schlecht.join(" | ")}`, !schlecht.length); await p.context().close();
    },
    async startseite() {
      const p = await seite({}, "sudoku/", { einst: { groesse: 9 } }), heute = await p.evaluate(() => SudokuStand.tagText(new Date())), was = () => text(p, ".blatt"), l = [[320, 568], [360, 640], [390, 844], [844, 390], [768, 1024], [820, 1180], [1024, 768], [1180, 820], [1280, 720], [1366, 768], [1440, 900], [1920, 1080], [2560, 1440]];
      const passt = async name => { const schlecht = []; for (const [w, h] of l) { await p.setViewportSize({ width: w, height: h }); const m = await p.evaluate(() => { const r = e => document.querySelector(e).getBoundingClientRect(), b = r(".blatt"), t = r(".tisch"), k = r(".start>header"), quer = r(".auswahlseite").left >= t.right - 1;
          return [document.documentElement.scrollWidth > innerWidth && "breit", quer && document.documentElement.scrollHeight > innerHeight && "hoch", (b.left < t.left || b.right > t.right || b.top < t.top || b.bottom > t.bottom) && "Blatt", !quer && k.bottom > b.top + 2 && "Kopf", [...document.querySelectorAll(".blatt *,.start>header>*,.stufen *")].some(e => !e.closest("svg") && !e.matches(".titel") && e.scrollWidth > e.clientWidth + 1 && e.clientWidth && getComputedStyle(e).display !== "inline") && "Text"].filter(Boolean).join(); }); if (m) schlecht.push(`${w}x${h} ${m}`); await bild(p, `start-${name}-${w}`); } pruefe(`Startseite ${name} passt ${schlecht.join(" | ")}`, !schlecht.length); await p.setViewportSize({ width: 1280, height: 800 }); };
      const zurueck = async () => { await p.click('header [data-t="start"]'); await p.waitForSelector(".start:not([hidden])"); };
      pruefe("auf dem Tisch liegt das Rätsel des Tages, ohne dass es schon als Spiel zählt", /Rätsel des Tages.*Spielen/s.test(await was()) && !await p.locator(".karte.tag").count() && await p.evaluate(() => !Object.keys(SudokuStand.spiele).length)); await passt("neu");
      await p.click('[data-stufe="3"]'); await loeseBis(p, 20); await zurueck(); pruefe("angefangenes Spiel liegt auf dem Tisch, Tagesrätsel daneben", /Schwer.*noch 20 Felder.*Weiterspielen/s.test(await was()) && await p.locator(".karte.tag").count() === 1); await passt("angefangen");
      await p.click(".karte.tag [data-tag]"); await loeseBis(p, 1); await zurueck(); pruefe("angefangenes Tagesrätsel", /Rätsel des Tages.*noch 1 Feld.*Weiterspielen/s.test(await was()) && !await p.locator(".karte.tag").count()); await p.click(".feld"); await loeseBis(p, 0); await p.click('.ende [data-w="start"]'); await p.waitForSelector(".start:not([hidden])");
      pruefe("gelöst steht an der Karte", /Gelöst/.test(await text(p, ".karte.tag"))); await p.evaluate(() => { delete SudokuStand.spiele["9-3"]; SudokuStand.sichern(); }); await p.reload(); pruefe("sonst liegt das gelöste Tagesrätsel da", /Gelöst.*Andere Tage/s.test(await was()) && await p.locator(".feld text").count() === 81); await passt("geloest"); await p.click(".blatt .los"); pruefe("von dort zum Kalender", await p.isVisible(".kal .fertig")); await p.context().close();
      const v = await seite(HANDY, "sudoku/?von=grundschule"); for (const w of [320, 360, 390]) { await v.setViewportSize({ width: w, height: 700 }); pruefe(`Pfeil zurück passt daneben (${w})`, await v.evaluate(() => { const r = [...document.querySelectorAll(".start>header>:not(.luft)")].map(e => e.getBoundingClientRect()); return r[0].left >= 0 && r.at(-1).right <= innerWidth && r.every((q, i) => !i || q.left >= r[i - 1].right - 1); })); } await bild(v, "start-pfeil"); await v.context().close();
    },
    async tisch() {
      const p = await seite({ timezoneId: "Europe/Berlin" }), hm = "h=>`${Math.floor(h)}:${String(Math.round(h%1*60)).padStart(2,'0')}`", s = await p.evaluate(`(()=>{const f=${hm};return [[11,21],[5,21]].flatMap(([m,t])=>{const s=SudokuTisch.sonne(new Date(2026,m,t,12));return [s.auf,s.unter]})})()`);
      pruefe("Sonnenzeiten stimmen auf zehn Minuten (51° Nord, 10° Ost) " + s.map(x => x.toFixed(2)).join(" "), [8.33, 16.24, 5.1, 21.55].every((x, i) => Math.abs(s[i] - x) < .17));
      const alle = await p.evaluate(() => { const z = {}; for (let m = 0; m < 12; m++) for (let h = 0; h < 24; h++) { const w = SudokuTisch.wann(new Date(2026, m, 15, h)); (z[w.jahr] ||= new Set).add(w.zeit); } return Object.fromEntries(Object.entries(z).map(([k, v]) => [k, v.size])); }); pruefe("vier Jahreszeiten mit je vier Tageszeiten", JSON.stringify(alle) === '{"winter":4,"fruehling":4,"sommer":4,"herbst":4}'); await p.context().close();
      const q = await seite({ timezoneId: "Europe/Berlin", ...HANDY }, "leer.html"), ist = () => q.evaluate(() => { const t = document.querySelector(".tisch").dataset; return `${t.jahr} ${t.zeit}`; }), farbe = () => q.$eval('meta[name="theme-color"]', m => m.content);
      await q.clock.install({ time: new Date("2026-10-14T18:55:00+02:00") }); await q.goto(WURZEL + "sudoku/"); pruefe("Oktober, kurz vor sieben: Abend", await ist() === "herbst abend"); const f = await farbe(); await q.clock.runFor(3600e3); pruefe("bleibt die Seite offen, wird es Nacht", await ist() === "herbst nacht" && await farbe() !== f);
      await q.click('[data-t="einst"]'); await q.clock.runFor(12 * 3600e3); pruefe("nicht mitten in den Einstellungen", await ist() === "herbst nacht"); await q.click(".dialog [data-zu]"); await q.clock.runFor(61e3); pruefe("danach schon", await ist() === "herbst morgen"); await q.context().close();
    },
    async offline() {
      const p = await seite({ serviceWorkers: "allow" }); await p.waitForFunction(async () => (await (await caches.open("lernplattform-v1")).keys()).length >= 16, null, { timeout: 20000 }); await p.reload(); await p.context().setOffline(true); await p.reload(); await p.click('[data-stufe="6"]'); pruefe("läuft ohne Internet", await G(p, "g.stufe") === 6); await p.context().close();
    },
  };
  const nur = process.env.NUR?.split(","), l = Object.entries(teile).filter(([n]) => !nur || nur.includes(n));
  for (let i = 0; i < l.length; i += 4) await Promise.all(l.slice(i, i + 4).map(([n, f]) => f().catch(e => pruefe(n + ": " + e.message.split("\n").slice(0, 4).join(" "), false))));
  await b.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
