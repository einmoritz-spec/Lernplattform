/* 3D-Modell „Eine Bohne wächst“ (modelle/bohne). Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_bohne_test.js [Ordner für Bilder] */
const path = require("path"), { pathToFileURL } = require("url"), { chromium } = require("playwright");
const BASIS = "http://localhost:8765/grundschule/", bilder = process.argv[2];
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok    " : "FEHLER", n, ok ? "" : z); };

async function rechnen() {
  const m = await import(pathToFileURL(path.join(__dirname, "../../modelle/bohne/pflanze.js")).href), N = Object.fromEntries([["gruen", 15200], ["blatt", 5400], ["schale", 760], ["samen", 8300]].map(([k, n]) => [k, new m.Netz(n)]));
  let vor = -1, steigt = true, krumm = true; for (let i = 0; i <= 1000; i++) { const t = m.tagVon(i / 1000); if (t <= vor) steigt = false; vor = t; if (Math.abs(m.tagVon(m.reglerVon(t)) - t) > .8) krumm = false; }
  pruef("Regler: Tage laufen immer vorwärts, Umkehrung passt", steigt && krumm && m.tagVon(0) === 0 && m.tagVon(1) === m.ENDE);
  const hoch = {}; let heil = true, ruck = 0, alt = null; for (let i = 0; i <= 500; i++) {
    const d = m.tagVon(i / 500), o = m.wachse(N, d); hoch[i] = o.hoehe; for (const n of Object.values(N)) for (let k = 0; k < n.n * 3; k++) if (!Number.isFinite(n.pos[k]) || !Number.isFinite(n.nor[k])) heil = false;
    const w = d < 18 ? o.keimblatt : null; if (w && alt) ruck = Math.max(ruck, Math.hypot(w[0] - alt[0], w[1] - alt[1], w[2] - alt[2])); alt = w; }
  pruef("jeder Tag: nur gültige Zahlen", heil); pruef("Keimblatt springt nicht", ruck < 1.6, ruck);
  const am = d => m.wachse(N, d);
  pruef("Tag 5: noch nichts über der Erde", am(5).hoehe === 0); pruef("Tag 7: die Keimblätter sind über der Erde", am(7.2).keimblatt[1] > 0, am(7.2).keimblatt); pruef("Tag 22: Keimblätter abgefallen", !am(22).keimblatt && !am(22).keimblatt2);
  pruef("Tag 47: Blüten, noch keine Hülsen", am(47).blueten.length > 4 && !am(47).huelsen.length); pruef("Tag 65: Hülsen, keine Blüten", am(65).huelsen.length > 4 && !am(65).blueten.length); pruef("Tag 100: neue Bohnen sind zu sehen", am(100).samen.length === 3);
  pruef("Buschbohne: 30 bis 60 cm hoch", am(60).hoehe > 30 && am(60).hoehe < 60, am(60).hoehe);
  const w = m.wurzeln(); let innen = true, unten = true; for (let i = 0; i < w.pos.length; i += 3) { if (Math.hypot(w.pos[i], w.pos[i + 2]) > 15 || w.pos[i + 1] < -26) innen = false; if (w.pos[i + 1] > -.4) unten = false; }
  pruef("Wurzeln bleiben im Erdblock und unter der Erde", innen && unten); pruef("zuerst kommt die Keimwurzel", Math.min(...w.w.filter((_, i) => i % 4 === 0)) > 2 && w.orte.seite.gb[0] > w.orte.haupt.gb[0] + 1);
}
(async () => {
  await rechnen();
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const auf = async (weg, w, h, handy = false) => { const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block", hasTouch: handy, isMobile: handy, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", e => pruef("kein Skriptfehler", false, e.stack)); p.on("console", m => /THREE|shader/i.test(m.text()) && pruef("keine Meldung der Grafik", false, m.text().slice(0, 400))); await p.goto(BASIS + weg); return p; };
  const bild = (p, n) => bilder && p.screenshot({ path: path.join(bilder, n + ".png") });
  const bedienung = async (name, w, h, handy) => {
    const p = await auf("modelle/bohne/", w, h, handy), ruh = () => p.waitForFunction(() => modell.ruht(), null, { timeout: 60000 }), text = () => p.textContent(".bo-wert"); await p.waitForFunction(() => window.modell?.ruht?.(), null, { timeout: 60000 });
    pruef(name + ": beginnt mit der Aussaat", /Aussaat/.test(await text())); await bild(p, "samen-" + name);
    await p.click('[data-s="namen"]'); await p.click('[data-s="offen"]'); await ruh(); pruef(name + ": in die Bohne schauen zeigt den Keimling", /Keimling/.test(await p.textContent(".bo-namen")) && /in der Bohne/.test(await text())); await bild(p, "offen-" + name);
    await p.evaluate(() => modell.setze(.5)); await ruh(); pruef(name + ": weiter am Regler schließt die Bohne und zeigt wieder alles", await p.evaluate(() => !modell.Z.offen && modell.B().ab === 1));
    for (const [t, wort] of [[7.4, "Keimblatt"], [13, "Laubblatt"], [47, "Blüte"], [62, "Hülse"], [100, "neue Bohne"]]) {
      await p.evaluate(t => modell.wieder({ tag: t }), t); await ruh();
      const s = await p.evaluate(() => { const n = [...document.querySelectorAll(".bo-namen span:not([hidden])")], r = n.map(e => e.getBoundingClientRect()); return { t: n.map(e => e.textContent), frei: r.every((a, i) => a.left >= 0 && a.right <= innerWidth && a.top >= 0 && r.every((c, j) => j <= i || a.right <= c.left || c.right <= a.left || a.bottom <= c.top + 1 || c.bottom <= a.top + 1)) }; });
      pruef(`${name}, Tag ${t}: „${wort}“ steht da, Namen überdecken sich nicht`, s.t.includes(wort) && s.frei, JSON.stringify(s)); await bild(p, `tag${t}-${name}`);
    }
    const l = await p.evaluate(() => modell.lage()); await p.evaluate(l => { modell.setze(.2); modell.wieder(l); }, l); await ruh(); pruef(name + ": Stand lässt sich wiederherstellen", JSON.stringify(await p.evaluate(() => modell.lage())) === JSON.stringify(l));
    await p.evaluate(() => modell.wieder({ p: "x", az: NaN, ho: 1e9, ab: -4, tag: null, namen: "ja" })); await ruh(); pruef(name + ": kaputter Stand ändert nichts", JSON.stringify(await p.evaluate(() => modell.lage())) === JSON.stringify(l));
    const n = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(500); pruef(name + ": im Stand wird nichts gezeichnet", n === await p.evaluate(() => modell.bilder()));
    await p.click('[data-s="lineal"]'); await p.evaluate(() => modell.setze(.35)); await ruh(); await p.focus(".bo input"); await p.keyboard.press("ArrowRight"); await ruh(); pruef(name + ": Regler mit Tasten, Lineal zeigt die Höhe", Math.abs(await p.evaluate(() => modell.Z.p) - .36) < .002 && / cm/.test(await text()), await text());
    await p.click(".bo-lauf"); await p.waitForFunction(() => modell.Z.p > .37, null, { timeout: 60000 }); await p.click(".bo-lauf"); await ruh(); pruef(name + ": Abspielen und Anhalten", await p.getAttribute(".bo-lauf", "aria-label") === "Wachsen lassen");
    await p.click('[data-s="info"]'); pruef(name + ": Erklärung passt ins Feld", await p.evaluate(() => { const r = document.querySelector(".bo-info").getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; })); await bild(p, "info-" + name); await p.context().close();
  };
  /* Thema → Tafel → neu laden; Blatt */
  const app = async () => {
    const p = await auf("#/thema/schulgarten/saatgut-vermehrung", 1366, 768); await p.waitForSelector('#medPlatz [data-med="modelle"]', { timeout: 60000 }); await p.click('#medPlatz [data-med="modelle"]'); await p.click('[data-modell="bohne"] .mod-start'); await p.waitForSelector(".mod .bo-wert b", { timeout: 60000 }); await p.waitForTimeout(1500);
    pruef("Saatgut: beginnt bei den reifen Hülsen", /Tag 100/.test(await p.textContent(".mod .bo-wert"))); await p.locator(".mod").first().scrollIntoViewIfNeeded(); await bild(p, "mediathek");
    await p.click('[data-modell="bohne"] [data-blatt]'); await p.waitForSelector('[data-modell="bohne"] [data-blatt].an', { timeout: 60000 }); pruef("Bild liegt auf dem Arbeitsblatt", await p.evaluate(() => ABSpeicher.aktuell().bs.at(-1).typ === "bild"));
    await p.evaluate(() => { const r = document.querySelector(".mod .bo input"); r.value = .5; r.dispatchEvent(new Event("input", { bubbles: true })); }); await p.waitForTimeout(800); await p.click('[data-modell="bohne"] [data-tafel]'); await p.waitForSelector(".kw-mo .bo-wert b", { timeout: 60000 }); await p.waitForTimeout(1500); pruef("An der Tafel derselbe Tag", /Tag 13/.test(await p.textContent(".kw-mo .bo-wert")), await p.textContent(".kw-mo .bo-wert")); await bild(p, "tafel");
    await p.reload(); await p.waitForSelector(".kw-mo .bo-wert b", { timeout: 60000 }); await p.waitForTimeout(800); pruef("nach dem Neuladen derselbe Tag", /Tag 13/.test(await p.textContent(".kw-mo .bo-wert"))); await p.context().close();
    const k = await auf("modelle/zeigen/?m=bohne&s=p:0.75,namen:true", 390, 844, true); await k.waitForSelector(".bo-wert b", { timeout: 60000 }); await k.waitForTimeout(1500); pruef("geteilter Link zeigt die Ansicht", /Tag 3\d/.test(await k.textContent(".bo-wert")), await k.textContent(".bo-wert")); await bild(k, "geteilt"); await k.context().close();
  };
  for (const e of await Promise.allSettled([bedienung("computer", 1366, 768), bedienung("handy", 390, 844, true), bedienung("quer", 844, 390, true)])) if (e.status === "rejected") pruef("Ablauf", false, e.reason);
  await app().catch(e => pruef("App", false, e.stack)); await b.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
