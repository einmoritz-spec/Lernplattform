/* 3D-Modell „Berge und Karte“. Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_berge_test.js [Ordner für Bilder] */
const path = require("path"), fs = require("fs"), { pathToFileURL } = require("url"), { chromium } = require("playwright");
const BASIS = "http://localhost:8765/grundschule/", ORDNER = path.join(__dirname, "../../modelle/berge/"), bilder = process.argv[2];
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok    " : "FEHLER", n, ok ? "" : z); };

async function rechnen() {
  const m = await import(pathToFileURL(ORDNER + "land.js").href), { N } = m;
  for (const [id, l] of Object.entries(m.LAND)) {
    const { h } = l.form ? m.huegel(l.form) : m.lies(new Uint8Array(fs.readFileSync(ORDNER + id + ".bin")).buffer), st = m.stufen(h, l.schritt);
    for (const [n, x, z, g] of l.orte) if (typeof g === "number") pruef(`${n}: Höhe an der Stelle stimmt auf 15 m`, Math.abs(m.hoehe(h, x, z) - g) < 15, m.hoehe(h, x, z));
    let genau = true, ganz = true; for (const H of st) for (const z of m.linien(h, H)) { for (let i = 0; i < z.length; i += 2) if (Math.abs(m.hoehe(h, z[i], z[i + 1]) - H) > l.schritt * .35) genau = false; const rand = i => Math.min(z[i], z[i + 1], 1 - z[i], 1 - z[i + 1]) < 1e-6; if (!(rand(0) && rand(z.length - 2)) && Math.hypot(z[0] - z.at(-2), z[1] - z.at(-1)) > .02) ganz = false; }
    pruef(id + ": Linien liegen auf ihrer Höhe", genau); pruef(id + ": Linien sind Ringe oder enden am Rand", ganz);
    let gut = 0; for (let i = 0; i < 40; i++) { const p = m.zweiPunkte(h, l.schritt), w = m.zweiWege(h, l.schritt); if (p && w && (p.richtig === "A") === (m.hoehe(h, ...p.a) > m.hoehe(h, ...p.b)) && w[w.richtig].auf > 2 * w[w.richtig === "A" ? "B" : "A"].auf) gut++; } pruef(id + ": Rätsel sind eindeutig", gut === 40, gut);
  }
  let ok = true; for (let i = 0, vor; i < 200; i++) { const d = m.dreiKarten(vor); if (new Set(d.wahl).size !== 3 || !d.wahl.includes(d.form) || d.form === vor) ok = false; vor = d.form; } pruef("Drei verschiedene Karten, eine passt, nie zweimal derselbe Berg", ok);
}
(async () => {
  await rechnen();
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const auf = async (weg, w = 1000, h = 640, handy = false, ruhig = true) => { const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block", hasTouch: handy, isMobile: handy, reducedMotion: ruhig ? "reduce" : "no-preference" }), p = await c.newPage(); p.on("pageerror", e => pruef("kein Skriptfehler", false, e.stack)); p.on("console", m => /THREE|Shader/.test(m.text()) && pruef("Grafik ohne Fehler", false, m.text())); await p.goto(BASIS + weg); return p; };
  const ruh = p => p.waitForFunction(() => window.modell?.ruht?.(), null, { timeout: 40000 }), modell = async (...a) => { const p = await auf(...a); await ruh(p); return p; };
  const bild = (p, n) => bilder && p.screenshot({ path: path.join(bilder, n + ".png") });
  const tipp = async (p, xy, handy) => { await (handy ? p.touchscreen.tap(...xy) : p.mouse.click(...xy)); await ruh(p); };

  const ansichten = async (name, w, h, handy) => {
    const p = await modell("modelle/berge/", w, h, handy);
    const o = [.52, .3]; await tipp(p, await p.evaluate(o => modell.inKarte(...o), o), handy); const q = await p.evaluate(() => modell.punkt()); pruef(name + ": Tippen auf die Karte trifft die Stelle", Math.hypot(q.x - o[0], q.z - o[1]) < .01, JSON.stringify(q));
    const f = await p.evaluate(() => { for (const x of [.3, .5, .7]) { const s = modell.inBerg(x, .85); if (s) return [x, s]; } }); await tipp(p, f[1], handy); const g = await p.evaluate(() => modell.punkt()); pruef(name + ": Tippen auf den Berg trifft dieselbe Stelle", g && Math.hypot(g.x - f[0], g.z - .85) < .02, JSON.stringify([f, g]));
    await tipp(p, await p.evaluate(() => modell.inKarte(.3929, .6786)), handy); pruef(name + ": am Gipfel steht die amtliche Höhe", /Brocken: 1141 m/.test(await p.textContent(".bh-wert")), await p.textContent(".bh-wert"));
    for (const a of ["linien", "schichten", "karte"]) for (const w of [.5, 1]) { await p.click(`[data-a="${a}"]`); await p.evaluate(w => modell.stelle(w), w); await ruh(p); await bild(p, `${name}-${a}-${w}`); }
    pruef(name + ": Karte ganz zu sehen, nichts läuft über", await p.evaluate(() => { const a = modell.inBerg(0, 0), b = modell.inBerg(1, 1), u = document.querySelector(".bh-unten").getBoundingClientRect().top, o = document.querySelector(".bh-oben").getBoundingClientRect().bottom; return a[0] >= 0 && a[1] >= o - 2 && b[0] <= innerWidth && b[1] <= u + 2 && document.querySelector(".bh-ort").scrollWidth <= innerWidth; }));
    const vor = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(400); pruef(name + ": im Stand wird nichts gezeichnet", vor === await p.evaluate(() => modell.bilder()));
    await p.click('[data-a="berg"]'); for (const o of ["wasserkuppe", "uebung", "inselsberg"]) { await p.click(`[data-o="${o}"]`); await ruh(p); await bild(p, `${name}-${o}`); } pruef(name + ": andere Landschaft", await p.evaluate(() => modell.land().t) === "Inselsberg"); await p.context().close();
  };
  const raetsel = async (art, w, h, handy) => {
    const n = art + (handy ? " Handy" : ""), p = await modell(`modelle/zeigen/?m=berge&nur=${art}`, w, h, handy); await p.waitForFunction(() => modell.raetselStand()); await ruh(p); await bild(p, "raetsel-" + art + (handy ? "-handy" : ""));
    pruef(n + ": nur die Aufgabe", await p.evaluate(() => !document.querySelector(".bh-oben").offsetHeight && !document.querySelector("[data-r]")));
    for (const gut of [true, false]) {
      if (art === "finden") await tipp(p, await p.evaluate(g => { const [x, z] = modell.raetselStand().ort; return modell.inKarte(g ? x : x > .5 ? x - .35 : x + .35, z); }, gut).then(async a => { const k = await p.locator(".bh-3d").boundingBox(); return [a[0] + k.x, a[1] + k.y]; }), handy);
      else await p.click(`[data-w="${await p.evaluate(g => { const A = modell.raetselStand(); if (A.wahl) return A.wahl.findIndex(f => (f === A.form) === g); return g ? A.richtig : A.richtig === "A" ? "B" : "A"; }, gut)}"]`);
      await ruh(p); const s = await p.textContent(".bh-wert"); pruef(`${n}: ${gut ? "richtige" : "falsche"} Antwort erkannt`, gut ? /^Richtig/.test(s) : /^Leider nein/.test(s), s); await bild(p, `raetsel-${art}-${gut ? "gut" : "falsch"}${handy ? "-handy" : ""}`); await p.click('[data-w="neu"]'); await p.waitForFunction(() => modell.raetselStand() && !modell.raetselStand().fertig); await ruh(p);
    }
    await p.context().close();
  };
  const film = async () => {
    const p = await modell("modelle/berge/", 700, 480, false, false); await p.click('[data-a="linien"]'); await p.waitForFunction(() => modell.Z.wie.linien > .1, null, { timeout: 20000 }); await p.click("[data-lauf]"); const w = await p.evaluate(() => modell.Z.wie.linien); await p.waitForTimeout(300); pruef("Linien: Wasser steigt von selbst und lässt sich anhalten", w < 1 && w === await p.evaluate(() => modell.Z.wie.linien));
    await p.context().close();
  };
  const app = async () => {
    const p = await auf("#/thema/sachunterricht/bundesland-he", 1366, 768); await p.waitForSelector('#medPlatz [data-med="modelle"]', { timeout: 60000 }); await p.click('#medPlatz [data-med="modelle"]'); await p.click('[data-modell="berge"] .mod-start'); await p.waitForSelector('.mod .bh-ort [data-o="wasserkuppe"][aria-pressed="true"]', { timeout: 60000 }); await p.waitForTimeout(1200); await bild(p, "mediathek"); pruef("Thema Hessen beginnt mit der Wasserkuppe", true);
    await p.click('.mod [data-a="schichten"]'); await p.waitForTimeout(900); await p.click('.mod-kn [data-blatt]'); await p.waitForSelector(".mod-kn [data-blatt].an"); pruef("Arbeitsblatt: Bild mit Copernicus-Hinweis", /WorldDEM-30.*all rights reserved/.test(await p.evaluate(() => JSON.stringify(ABSpeicher.aktuell().bs.at(-1).bq || ""))));
    await p.click(".mod-kn [data-tafel]"); await p.waitForSelector('.kw-mo [data-a="schichten"][aria-pressed="true"]', { timeout: 60000 }); await p.waitForTimeout(1200); pruef("Tafel: dieselbe Landschaft", await p.getAttribute('.kw-mo [data-o="wasserkuppe"]', "aria-pressed") === "true"); await bild(p, "tafel");
    const k = () => p.evaluate(() => document.querySelector(".kw-mo-feld").dataset.stiftK), k1 = await k(); await p.click('.kw-mo [data-a="berg"]'); await p.waitForTimeout(700); pruef("Striche gehören zur Ansicht", k1 && await k() !== k1);
    await p.goto(BASIS + "#/arbeitsblatt"); await p.waitForTimeout(2500); await bild(p, "arbeitsblatt"); await p.context().close();
  };
  const ohneNetz = async () => { const p = await auf("modelle/zeigen/?m=__", 600, 500); await p.route("**/brocken.bin", r => r.abort()); await p.goto(BASIS + "modelle/berge/"); await p.waitForSelector(".bh-lade button", { timeout: 20000 }); await p.unroute("**/brocken.bin"); await p.click(".bh-lade button"); await ruh(p); pruef("Laden scheitert: Hinweis und neuer Versuch", await p.isHidden(".bh-lade")); await p.context().close(); };
  const los = [() => ansichten("tafel", 1280, 760), () => ansichten("handy", 390, 844, true), () => ansichten("quer", 844, 390, true), ...["finden", "hoeher", "steil", "passt"].map(a => () => raetsel(a, 1000, 640)), () => raetsel("finden", 390, 844, true), () => raetsel("passt", 390, 844, true), film, app, ohneNetz];
  for (let i = 0; i < los.length; i += 3) for (const e of await Promise.allSettled(los.slice(i, i + 3).map(f => f()))) if (e.status === "rejected") pruef("Ablauf", false, e.reason);
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
