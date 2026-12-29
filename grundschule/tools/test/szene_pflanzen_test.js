/* Blumen auf der Startseite (js/szene-pflanzen.js): Jahreszeit, Tageszeit, ein Tag bleibt gleich, Schalter, Bodenkontakt, Tempo.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/szene_pflanzen_test.js */
const { chromium } = require("playwright");
const B = "http://localhost:8765/grundschule/index.html#/"; let schlecht = 0;
const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch();
  const auf = async (zeit, { vorher = {}, viewport = { width: 1440, height: 900 }, ...m } = {}) => { const c = await b.newContext({ viewport, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", ...m }), p = await c.newPage(); p.setDefaultTimeout(15000); p.on("pageerror", e => ok("Skriptfehler " + zeit, false, e.message)); await p.clock.setFixedTime(new Date(zeit)); await p.addInitScript(v => Object.entries(v).forEach(([k, x]) => localStorage.getItem(k) ?? localStorage.setItem(k, x)), vorher); await p.goto(B); await p.waitForSelector("#szHimmel.da"); await p.waitForTimeout(900); return p; };
  const liste = p => p.evaluate(() => SzPflanzen.liste()), arten = l => [...new Set(l.map(x => x.id))].sort().join();
  await Promise.all([async () => {
    /* 1. Ein Tag bleibt gleich, auch nach dem Neuladen */
    const p = await auf("2027-06-16T11:00:00+02:00"), a = await liste(p); ok("Juni: es blüht", a.filter(x => x.b > .5).length > 8, a.length); await p.reload(); await p.waitForSelector("#szHimmel.da"); await p.waitForTimeout(900); ok("nach dem Neuladen gleich", JSON.stringify(await liste(p)) === JSON.stringify(a));
    ok("alle stehen auf dem Boden", await p.evaluate(() => { const s = Szene.zustand(); return SzPflanzen.liste().every(x => x.y >= s.boden(x.x) - 1); }));
    /* Treffer für die Sammlung */
    const t = await p.evaluate(() => { const x = SzPflanzen.liste().find(x => x.b > .5); return [x.id, SzPflanzen.treffer(x.x, x.y - x.h * .5, 24), SzPflanzen.treffer(700, 300, 24)]; }); ok("Antippen findet eine Pflanze, im Himmel keine", t[1] && t[1].d < 24 && t[2] === null, t);
    /* Schalter */
    await p.evaluate(() => Portal.einstellungen()); await p.click('#ewStart [data-szk="blumen"]'); await p.waitForTimeout(900); ok("Schalter aus: keine Blumen, Landschaft bleibt", !(await p.locator(".sz-pf").count()) && await p.locator("#szHimmel").count() === 1); await p.click('#ewStart [data-szk="blumen"]'); await p.waitForTimeout(900); ok("Schalter wieder an", await p.locator(".sz-pf").count() === 1);
  }, async () => {
    /* 2. Jahreszeiten */
    const w = arten(await liste(await auf("2027-02-19T12:00:00+01:00"))), h = arten(await liste(await auf("2027-10-05T12:00:00+02:00"))), f = arten(await liste(await auf("2027-04-15T12:00:00+02:00"))); ok("Februar, April, Oktober verschieden", w !== h && h !== f && w !== f, [w, f, h]); ok("im Februar kein Mohn", !/mohn|margerite|sonnen/.test(w), w);
    ok("jede Blüte liegt in ihrer Blütezeit", await (await auf("2027-06-16T11:00:00+02:00")).evaluate(() => ["ufer", "uferHandy", "wiese", "wieseHandy", "duene"].every(l => SzPflanzen.plan(l, 2028).every(t => { const y = new Date(t.von * 864e5).getUTCFullYear(), T = md => (Math.floor(md) * 100 + Math.round(md * 100) % 100), d = new Date(t.von * 864e5), e = new Date(t.bis * 864e5), z = x => (x.getUTCMonth() + 1) * 100 + x.getUTCDate(), [a, b] = t.a.t.map(T); return a < b ? z(d) >= a && z(e) <= b + 1 : z(d) >= a || z(d) <= b; }))));
  }, async () => {
    /* 3. Tageszeit: abends sind die Gänseblümchen zu */
    const z = async t => (await liste(await auf(t))).filter(x => x.id === "gaensebluemchen").map(x => x.auf), a = await z("2027-06-16T11:00:00+02:00"), n = await z("2027-06-16T23:00:00+02:00"); ok("Gänseblümchen tags offen, nachts zu", a.length && a.every(x => x > .9) && n.every(x => x < .1), [a, n]);
    /* 4. Nachwachsen seit dem letzten Besuch */
    const tag = Date.UTC(2027, 3, 11) / 864e5, p = await auf("2027-04-15T11:00:00+02:00", { vorher: { "szene.blumentag": String(tag) } }), v = await liste(p); await p.waitForTimeout(500); ok("nach Tagen Pause zuerst der alte Stand", v.length && await p.evaluate(() => localStorage.getItem("szene.blumentag")) === String(tag + 4));
  }, async () => {
    /* 5. Handy, Tempo, Bewegung aus */
    const p = await auf("2027-06-16T11:00:00+02:00", { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 }), l = await liste(p); ok("Handy: Blumen da, nicht zu voll", l.length > 2 && l.length < 45, l.length); ok("nichts ragt seitlich heraus", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const r = await auf("2027-06-16T11:00:00+02:00", { reducedMotion: "reduce" }); ok("wenig Bewegung: Blumen stehen still da", (await liste(r)).length > 5 && await r.evaluate(() => { const c = document.querySelector(".sz-pf"), d = c.getContext("2d").getImageData(0, 0, c.width, c.height).data; for (let i = 3; i < d.length; i += 4) if (d[i]) return true; return false; }));
    ok("alle Arten lassen sich einzeln zeichnen", await r.evaluate(() => Object.keys(SzPflanzen.ART).every(id => ["knospe", "bluete", "frucht"].every(s => { const c = document.createElement("canvas"); c.width = c.height = 120; SzPflanzen.portraet(c, id, s); return c.getContext("2d").getImageData(0, 0, 120, 120).data.some(v => v); }))));
  }].map(f => f()));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
