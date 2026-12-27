/* Laden des Arbeitsblatt-Editors (skripteLaden, ladenKern, ladenRest in js/app.js): Bündel laufen ganz durch, eine kaputte Datei hält die anderen nicht auf,
   eine fehlende Datei meldet sich und lässt sich nachladen, Lehrplan und Zeitschriften kommen erst nach dem Editor und sind auf anderen Seiten trotzdem da.
   Aufruf: node grundschule/tools/test/laden_test.js [URL] [URL einer anderen Fassung zum Vergleich der Bausteine]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const B = process.argv[2] || "http://localhost:8766/grundschule/index.html", ALT = process.argv[3];
let fehler = 0; const ok = (was, gut, info = "") => { if (!gut) fehler++; console.log(`${gut ? "ok    " : "FEHLER"} ${was}${info !== "" ? " (" + info + ")" : ""}`); };
const BLATT = "#abSeiten .ab-seite";
(async () => {
  const br = await chromium.launch();
  const seite = async (name, f) => { const c = await br.newContext({ serviceWorkers: "block" }), p = await c.newPage(); p.setDefaultTimeout(20000); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message));
    try { await f(p); } catch (e) { ok(name, false, e.message.split("\n")[0]); } await c.close(); };
  const register = async url => { let r; await seite("Register", async p => { await p.goto(url + "#/arbeitsblatt"); await p.waitForSelector(BLATT); r = await p.evaluate(() => JSON.stringify([Object.entries(AB.B).map(([k, d]) => [k, d.name, d.kat, (d.f || []).length, !!d.gen, !!d.stufen]), Object.keys(AB).sort(), document.querySelectorAll("#abBib .ab-bib-el").length])); ok("keine Skriptfehler", !p.fehler.length, p.fehler.join(" | ")); }); return r; };
  const teile = [
    async () => { const neu = await register(B); ok("Bausteine sind da", JSON.parse(neu)[0].length > 200, JSON.parse(neu)[0].length); if (ALT) ok("Bausteine, Reihenfolge und Liste wie in der Vergleichsfassung", neu === await register(ALT)); },
    () => seite("Reihenfolge", async p => {
      const wann = {}; let t = 0; p.on("request", r => { for (const k of ["lehrplaene.json", "literatur.json", "zeitschriften.json", "blatt/editor.js"]) if (r.url().includes(k)) wann[k] = ++t; });
      await p.goto(B + "#/arbeitsblatt"); await p.waitForSelector(BLATT); await p.waitForTimeout(1500);
      ok("Lehrplan, Literatur und Zeitschriften kommen nach dem Editor", ["lehrplaene.json", "literatur.json", "zeitschriften.json"].every(k => wann[k] > wann["blatt/editor.js"]), JSON.stringify(wann)); }),
    () => seite("Wechsel", async p => {
      let los; const warten = new Promise(r => los = r); await p.route("**/daten/lehrplaene.json", async r => { await warten; r.continue(); });
      await p.goto(B + "#/arbeitsblatt"); await p.waitForSelector(BLATT); ok("Editor öffnet, obwohl der Lehrplan noch fehlt", true);
      await p.evaluate(() => { location.hash = "#/lehrplan/mathe/th"; }); await p.waitForTimeout(500); los();
      await p.waitForFunction(() => /Mathematik/.test(document.querySelector("#haupt").innerText) && !document.querySelector("#haupt .lader")); ok("Lehrplan erscheint, sobald er da ist", !p.fehler.length, p.fehler.join(" | ")); }),
    () => seite("Ausfall Daten", async p => {
      await p.route("**/daten/lehrplaene.json", r => r.abort()); await p.goto(B + "#/arbeitsblatt"); await p.waitForSelector(BLATT); await p.waitForTimeout(500);
      await p.evaluate(() => { location.hash = "#/mathe"; }); await p.waitForSelector("text=Daten konnten nicht geladen werden"); await p.unroute("**/daten/lehrplaene.json");
      await p.evaluate(() => { location.hash = "#/deutsch"; }); await p.waitForFunction(() => document.querySelectorAll("#haupt a[href*='#/thema/deutsch']").length > 5); ok("Nach einem Ausfall klappt der nächste Versuch", true); }),
    () => seite("Kaputte Datei", async p => {
      await p.route("**/js/blatt/bausteine-klettern.js", r => r.fulfill({ contentType: "text/javascript", body: 'throw new Error("Absicht")' }));
      await p.route("**/js/blatt/bausteine-geo.js", r => r.fulfill({ contentType: "text/javascript", body: "das ist ( kein Skript" }));
      await p.goto(B + "#/arbeitsblatt"); await p.waitForSelector(BLATT);
      ok("Zwei kaputte Dateien halten die übrigen nicht auf", await p.evaluate(() => !!(AB.B.zahlenmauer && AB.B.krimi && AB.B.sudoku && AB.B.lesespur && AB.B.wuerfelmaterial))); }),
    () => seite("Fehlende Datei", async p => {
      let weg = true; await p.route("**/js/blatt/muster.js", r => weg ? r.abort() : r.continue());
      await p.goto(B + "#/arbeitsblatt"); await p.waitForSelector(".lader button"); weg = false; await p.locator(".lader button").first().click();
      await p.waitForSelector(BLATT); ok("Fehlende Datei: „Erneut versuchen“ klappt", await p.evaluate(() => !!(AB.MUSTER && AB.B.krimi)) && !p.fehler.length, p.fehler.join(" | ")); }),
    ...["", "mathe", "zeitschriften", "blaetter", "gestalten/planung", "klasse/timer", "thema/sachunterricht/wetter"].map(z => () => seite("Direkt " + z, async p => {
      await p.goto(B + "#/" + z); await p.waitForFunction(() => { const h = document.querySelector("#haupt"); return !h.querySelector(".lader") && (h.innerText.trim().length > 20 || h.children.length || document.querySelector(".kw, .kl")); }); await p.waitForTimeout(400);
      ok(`#/${z} öffnet direkt`, !p.fehler.length && !/konnten nicht geladen/.test(await p.innerText("body")), p.fehler.join(" | ")); })),
  ];
  let i = 0; await Promise.all([0, 1, 2].map(async () => { while (i < teile.length) await teile[i++](); }));
  await br.close(); console.log(fehler ? `${fehler} Fehler` : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
