/* 3D-Modelle in der App (js/modelle.js): Mediathek, Tafelkarte „Modell“ (js/klasse/modell.js), Reiter „3D“ und Arbeitsblatt.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/modelle_test.js [Ordner für Bilder] [teilen]   (teilen: nur dieser Teil) */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", ORDNER = process.argv[2];
const MODELLE = (require("fs").readFileSync(require("path").join(__dirname, "../../js/modelle.js"), "utf8").match(/^  { id: "/gm) || []).length;
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const seite = async (ziel, { groesse = { width: 1280, height: 800 }, handy = false, ohne3d = false } = {}) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block", hasTouch: handy, isMobile: handy }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    if (ohne3d) await p.addInitScript(() => { const alt = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (a, ...r) { return /webgl/.test(a) ? null : alt.call(this, a, ...r); }; });
    await p.goto(BASIS + ziel); return p;
  };
  const bild = (p, n) => ORDNER && p.screenshot({ path: `${ORDNER}/${n}.png` });
  const fein = (p, vor = "") => p.waitForFunction(v => document.querySelector(v + " .em")?.dataset.stand === "fein", vor, { timeout: 60000 });
  const thema = async (weg, o) => { const p = await seite("#/thema/" + weg, o); await p.waitForSelector('#medPlatz [data-med="modelle"]', { timeout: 30000 }); await p.click('#medPlatz [data-med="modelle"]'); await p.waitForSelector(".mod-start"); return p; };
  const merke = p => p.evaluate(() => JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}"));

  /* Teilen: Link aus dem Fenster holen und so öffnen, wie ihn ein Kind öffnet */
  const teil9 = async () => {
    const p = await thema("mathe/koerpernetze"); await p.click(".mod-kn [data-teilen]"); await p.waitForSelector(".lpt-qr svg"); const url = () => p.$eval(".lpt-url", e => e.title);
    pruefe("Teilen: ganzes Modell und sechs Aufgaben", await p.locator(".lpt-wahl button").count() === 7 && /zeigen\/\?m=koerpernetze$/.test(await url())); await bild(p, "teilen");
    await p.click('.lpt-wahl [data-w="gegen"]'); await p.waitForFunction(() => /nur=gegen/.test(document.querySelector(".lpt-url").title)); const ziel = await url(); await p.context().close();
    for (const [n, o] of [["handy", { groesse: { width: 390, height: 844 }, handy: true }], ["tablet", { groesse: { width: 1180, height: 820 } }]]) {
      const auf = async u => { const k = await seite(u.replace(BASIS, ""), o); await k.waitForFunction(() => window.modell?.ruht?.()); return k; }, k = await auf(ziel);
      pruefe(n + ": nur die Aufgabe, bildschirmfüllend, ohne Wege woandershin", await k.evaluate(() => { const c = document.querySelector("canvas").getBoundingClientRect(); return c.width === innerWidth && c.height === innerHeight && modell.raetsel().stern >= 0 && !document.querySelector(".kn-oben").offsetHeight && !document.querySelector("[data-r]") && !document.querySelector("a,#kopf"); }));
      await bild(k, "zeigen-gegen-" + n);
      const w = await k.evaluate(() => modell.ort(modell.teile()[modell.raetsel().stern].F.gegen)); await k.mouse.click(...w); await k.waitForFunction(() => modell.ruht()); pruefe(n + ": Aufgabe lässt sich lösen, dann kommt die nächste", /^Richtig/.test(await k.textContent(".kn-wert"))); await bild(k, "zeigen-gelöst-" + n);
      await k.click("[data-w=neu]"); await k.waitForFunction(() => modell.ruht()); pruefe(n + ": nächste Aufgabe derselben Art", await k.evaluate(() => modell.raetsel().stern >= 0 && !modell.raetsel().fertig)); await k.context().close();
      await Promise.all([["finden", "bauen"], ["wuerfel", "raetsel"], ["raten", "raetsel"], ["netze", "netze"], ["koerper", "koerper"]].map(async ([id, a]) => { const x = await auf(ziel.replace("gegen", id)); pruefe(`${n}: Link „${id}“ öffnet das Richtige`, await x.evaluate(() => modell.Z.ansicht) === a); await bild(x, `zeigen-${id}-${n}`); await x.context().close(); }));
      const g = await auf(ziel.replace("&nur=gegen", "")); pruefe(n + ": ganzes Modell mit allen Ansichten", await g.isVisible("[data-a=raetsel]")); await bild(g, "zeigen-ganz-" + n); await g.context().close();
    }
    const f = await seite("modelle/zeigen/?m=__proto__"); await f.waitForSelector(".hinweis"); pruefe("kaputter Link: klarer Hinweis", /gibt es nicht/.test(await f.textContent(".hinweis"))); await f.context().close();
  };
  const teil10 = async () => {
    const p = await seite("#/klasse/modell"); await p.click('[data-m="erde-mond"]'); await fein(p, ".kw-mo"); await p.click('.kw-mo [data-a="alle"]'); await p.click('.kw-mo [data-m="mofi"]'); await p.click('.kw-mo [data-s="rot"]'); await p.waitForFunction(() => document.querySelector(".kw-mo .mf")?.dataset.stand === "fein", null, { timeout: 60000 }); await p.waitForTimeout(800);
    await p.click('.kw-mo-kn [data-t="teilen"]'); await p.click('.lpt-wahl [data-w="ansicht"]'); await p.waitForFunction(() => /&s=/.test(document.querySelector(".lpt-url").title)); await p.waitForSelector(".lpt-qr svg"); const u = await p.$eval(".lpt-url", e => e.title); await bild(p, "teilen-tafel"); await p.click(".lpt-qr"); pruefe("QR-Code lässt sich groß zeigen", (await p.locator(".lpt-qr").boundingBox()).width > 500); await bild(p, "teilen-gross"); console.log("      " + u.length + " Zeichen: " + u); await p.context().close();
    const k = await seite(u.replace(BASIS, ""), { groesse: { width: 390, height: 844 }, handy: true }); await k.waitForFunction(() => document.querySelector(".mf")?.dataset.stand === "fein", null, { timeout: 60000 }); await k.waitForTimeout(600); await bild(k, "zeigen-rot"); pruefe("Handy: Vollbildknopf verdeckt nichts", await k.evaluate(() => document.querySelector("#modell").getBoundingClientRect().top >= 44));
    const t = await seite("#/klasse/modell", { groesse: { width: 390, height: 844 }, handy: true }); await t.click('[data-m="erde-mond"]'); await fein(t, ".kw-mo"); await t.waitForTimeout(500); await bild(t, "tafel-handy"); pruefe("Tafel am Handy: Knöpfe verdecken nichts", await t.evaluate(() => document.querySelector(".kw-mo-kn").getBoundingClientRect().bottom <= document.querySelector(".em-ansicht").getBoundingClientRect().top + 6)); await t.context().close(); pruefe("Teilen mit Ansicht: „Warum rot?“ öffnet sich beim Empfänger", true); await k.context().close();
  };
  const nur = process.argv[3]; if (nur === "teilen") { for (const e of await Promise.allSettled([teil9(), teil10(), teil11()])) if (e.status === "rejected") pruefe("Teilen: " + e.reason, false); await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0); }
  const teil1 = (async () => {
    const p = await thema("sachunterricht/sonnensystem"), geladen = []; p.on("request", r => geladen.push(r.url()));
    pruefe("Mediathek: vor dem Antippen lädt kein 3D", await p.locator(".mod canvas").count() === 0);
    await p.click(".mod-start"); await fein(p, ".mod"); await p.waitForTimeout(600); await bild(p, "mediathek");
    await p.click('.mod [data-a="sonne"]'); await p.click('.mod .em-lauf').catch(() => {}); await p.waitForTimeout(2800);
    await p.click(".mod-kn [data-tafel]"); await p.waitForSelector(".kw-mo .em"); await fein(p, ".kw-mo"); await p.waitForTimeout(500); await bild(p, "tafel");
    pruefe("An die Tafel: dieselbe Ansicht", /klasse\/modell/.test(p.url()) && await p.evaluate(() => document.querySelector('.kw-mo [data-a="sonne"]').matches('.an,[aria-pressed="true"],[aria-current]')));
    pruefe("Modell füllt die Tafel", await p.evaluate(() => { const r = document.querySelector(".kw-mo canvas").getBoundingClientRect(); return r.width >= innerWidth - 20 && r.height > innerHeight * .8; }));
    await p.click('.kw-mo-kn a'); await p.waitForSelector("#medPlatz"); pruefe("Weg zurück zum Thema", /thema\/sachunterricht\/sonnensystem/.test(p.url()));
    await p.context().close();
  })();
  const teil2 = (async () => {
    const p = await seite("#/klasse/modell"); await p.waitForSelector(".kw-mo-wahl button"); pruefe("Tafelkarte: alle Modelle zur Wahl", await p.locator(".kw-mo-wahl button").count() === MODELLE);
    await p.click('[data-m="koerpernetze"]'); await p.waitForSelector(".kw-mo .kn canvas"); await p.waitForTimeout(900);
    await p.keyboard.press("s"); if (!await p.evaluate(() => document.body.classList.contains("kw-stift-an"))) await p.locator('[data-t="stift"],[data-a="stift"],[aria-label*="Stift"],[aria-label*="tift"]').first().click();
    pruefe("Stift lässt sich einschalten", await p.evaluate(() => document.body.classList.contains("kw-stift-an")));
    const zahl = () => p.evaluate(() => document.querySelectorAll(".kw-mo .kw-stift-ebene :is(path,polyline,circle)").length);
    await p.mouse.move(500, 300); await p.mouse.down(); await p.mouse.move(600, 340, { steps: 6 }); await p.mouse.move(700, 300, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(300);
    const k1 = await p.evaluate(() => document.querySelector(".kw-mo-feld").dataset.stiftK); pruefe("Strich liegt auf dem Modell", await zahl() > 0); await bild(p, "stift");
    await p.keyboard.press("Escape"); if (await p.evaluate(() => document.body.classList.contains("kw-stift-an"))) await p.keyboard.press("s");
    await p.evaluate(() => { const r = document.querySelector(".kw-mo .kn-regler input"); r.value = 1; r.dispatchEvent(new Event("input", { bubbles: true })); }); await p.waitForFunction(k => document.querySelector(".kw-mo-feld").dataset.stiftK !== k, k1, { timeout: 45000 }).catch(() => {}); await p.waitForTimeout(300);
    pruefe("andere Ansicht: Strich ist weg", await p.evaluate(k => document.querySelector(".kw-mo-feld").dataset.stiftK !== k, k1) && await zahl() === 0);
    await p.waitForTimeout(600); await p.reload(); await p.waitForSelector(".kw-mo .kn canvas"); await p.waitForTimeout(900);
    pruefe("nach dem Neuladen: gefaltet wie vorher", await p.evaluate(() => +document.querySelector(".kw-mo .kn-regler input").value > .95));
    await p.click('.kw-mo-kn [data-t="wahl"]'); pruefe("anderes Modell wählen", await p.locator(".kw-mo-wahl button").count() === MODELLE && !await p.locator(".kn").count());
    await p.context().close();
  })();
  const teil3 = (async () => {
    const p = await seite("#/klasse/thema"); await p.fill('input[placeholder^="Thema suchen"]', "Licht und Schatten"); await p.click('[data-k="sachunterricht/licht-schatten"]');
    await p.locator(".kw-th-reiter button", { hasText: "3D" }).click(); await p.locator(".kw-th-filme button").first().click(); await fein(p, ".kw-th-einbett"); await p.waitForTimeout(500); await bild(p, "thema");
    pruefe("Tafelkarte „Thema“: Licht und Schatten öffnet die Sonnenfinsternis", await p.evaluate(() => /sofi/.test(document.querySelector(".kw-mo-feld").dataset.stiftK || "")));
    await p.context().close();
  })();
  const teil4 = (async () => {
    const p = await thema("sachunterricht/sonnensystem"); await p.click(".mod-start"); await fein(p, ".mod"); await p.waitForTimeout(600);
    await p.click(".mod-kn [data-blatt]"); await p.waitForSelector(".mod-kn [data-blatt].an"); const x = await p.evaluate(() => ABSpeicher.aktuell().bs.at(-1));
    pruefe("Arbeitsblatt: Bild mit Quelle NASA", x.typ === "bild" && /NASA/.test(JSON.stringify(x.bq || "")));
    await p.click('.mod [data-a="mond"]'); await p.waitForFunction(() => !document.querySelector(".mod-kn [data-blatt].an"), null, { timeout: 20000 }).catch(() => {}); pruefe("andere Ansicht darf noch einmal aufs Blatt", !await p.locator(".mod-kn [data-blatt].an").count());
    await p.context().close();
  })();
  const teil5 = (async () => {
    const p = await thema("sachunterricht/sonnensystem", { groesse: { width: 390, height: 844 }, handy: true }); await p.click(".mod-start"); await fein(p, ".mod"); await p.locator(".mod").first().scrollIntoViewIfNeeded(); await p.waitForTimeout(500); await bild(p, "handy");
    pruefe("Handy: Symbole verdecken nichts, kein Überlauf", await p.evaluate(() => document.querySelector(".mod-kn").getBoundingClientRect().top >= document.querySelector(".mod-feld").getBoundingClientRect().bottom - 1 && document.documentElement.scrollWidth <= innerWidth));
    await p.context().close();
  })();
  const teil6 = (async () => {
    const p = await seite("#/klasse/raster", {}); await p.waitForFunction(() => window.KL?.einst); await p.evaluate(() => { KL.einst("raster", {}).art = "zwei"; KL.einst("raster", {}).felder = ["modell", "modell"]; KL.einst("modell", {}).modell = "erde-mond"; KL.einst("modell2", {}).modell = "koerpernetze"; KL.speichern(); }); await p.reload();
    await fein(p, '.kw-feld[data-i="0"]'); await p.waitForSelector('.kw-feld[data-i="1"] .kn canvas'); await p.waitForTimeout(900); await bild(p, "raster");
    pruefe("Anordnung: zwei Modelle nebeneinander, beide füllen ihr Feld", await p.evaluate(() => [...document.querySelectorAll(".kw-feld")].every(f => f.querySelector("canvas").offsetHeight > f.offsetHeight * .8)));
    await p.context().close();
  })();
  const teil11 = async () => {   // „Mein Körper“ (modelle/zerleg)
    const da = (p, v) => p.waitForFunction(v => document.querySelector(v + " .zl")?.dataset.stand === "fertig", v, { timeout: 60000 });
    const p = await thema("sachunterricht/skelett-bewegung"); await p.click('[data-modell="koerper"] .mod-start'); await da(p, ".mod"); await p.waitForTimeout(700); await bild(p, "koerper-mediathek");
    pruefe("Skelett-Thema: beginnt mit dem Skelett", await p.getAttribute('.zl [data-a="skelett"]', "aria-pressed") === "true");
    await p.click('.zl [data-a="organe"]'); await p.click(".zl .zl-lauf"); await p.waitForTimeout(2500); await p.click(".mod-kn [data-blatt]"); await p.waitForSelector(".mod-kn [data-blatt].an");
    pruefe("Körper aufs Arbeitsblatt: Quelle steht dabei", /BodyParts3D.*Human Reference Atlas.*CC BY 4\.0/.test(await p.evaluate(() => JSON.stringify(ABSpeicher.aktuell().bs.at(-1).bq || ""))));
    await p.click(".mod-kn [data-tafel]"); await da(p, ".kw-mo"); await p.waitForTimeout(1500); await bild(p, "koerper-tafel"); pruefe("Körper an der Tafel: Organe auseinander", await p.evaluate(() => +document.querySelector(".kw-mo .zl-regler input").value === 1));
    const k = () => p.evaluate(() => document.querySelector(".kw-mo-feld").dataset.stiftK), k1 = await k(); await p.click('.zl [data-s="namen"]'); await p.waitForTimeout(1200); pruefe("Namen gehören zur Ansicht", await k() !== k1);
    await p.context().close();
  };
  const teil8 = async () => {   // „Warum rot?“ in der Mondfinsternis. Die Lichtpunkte fließen immer: Striche müssen trotzdem liegen bleiben, bis sich die Ansicht ändert
    const da = (p, v) => p.waitForFunction(v => document.querySelector(v + " .mf")?.dataset.stand === "fein", v, { timeout: 60000 }), rot = async (p, v) => { await p.click(v + ' .em [data-a="alle"]'); await p.click(v + ' .em [data-m="mofi"]'); await p.click(v + ' .em [data-s="rot"]'); await da(p, v); };
    const p = await thema("sachunterricht/sonnensystem"); await p.click(".mod-start"); await fein(p, ".mod"); await rot(p, ".mod"); await p.click('.mf [data-a="luft"]'); await p.waitForTimeout(1800); await bild(p, "rot-mediathek");
    await p.click(".mod-kn [data-blatt]"); await p.waitForSelector(".mod-kn [data-blatt].an"); await p.waitForTimeout(1200); pruefe("Warum rot: aufs Blatt, Haken bleibt", await p.locator(".mod-kn [data-blatt].an").count() === 1);
    await p.click(".mod-kn [data-tafel]"); await da(p, ".kw-mo"); await p.waitForTimeout(1200); const k = () => p.evaluate(() => document.querySelector(".kw-mo-feld").dataset.stiftK), k1 = await k();
    pruefe("Warum rot: an der Tafel dieselbe Ansicht", await p.getAttribute('.mf [data-a="luft"]', "aria-pressed") === "true" && /true|1/.test(k1));
    await p.keyboard.press("s"); await p.mouse.move(500, 300); await p.mouse.down(); await p.mouse.move(640, 340, { steps: 6 }); await p.mouse.up(); await p.waitForTimeout(1200); await bild(p, "rot-tafel");
    const striche = () => p.evaluate(() => document.querySelectorAll(".kw-mo .kw-stift-ebene :is(path,polyline,circle)").length); pruefe("Warum rot: Strich bleibt liegen", await k() === k1 && await striche() > 0);
    await p.keyboard.press("Escape"); if (await p.evaluate(() => document.body.classList.contains("kw-stift-an"))) await p.keyboard.press("s");
    await p.reload(); await da(p, ".kw-mo"); pruefe("Warum rot: nach dem Neuladen dieselbe Ansicht", await p.getAttribute('.mf [data-a="luft"]', "aria-pressed") === "true");
    await p.click(".mf-zurueck"); await p.waitForTimeout(900); pruefe("Warum rot: wieder zurück zur Mondfinsternis, Strich weg", await p.locator(".mf").count() === 0 && await p.isVisible('.em [data-s="rot"]') && await k() !== k1 && await striche() === 0);
    await p.waitForTimeout(600); await p.reload(); await fein(p, ".kw-mo"); pruefe("nach dem Neuladen nicht mehr offen", await p.locator(".mf").count() === 0); await p.context().close();
  };   // erst nach den anderen, sonst rechnen zu viele Modelle zugleich
  const teil7 = (async () => {
    const p = await seite("#/klasse/modell", { ohne3d: true }); await p.click('[data-m="koerpernetze"]'); await p.waitForSelector(".kw-leer"); pruefe("Gerät ohne 3D: klarer Hinweis", /lässt sich hier nicht öffnen/.test(await p.textContent(".kw-leer")));
    await p.context().close();
  })();
  const erst = await Promise.allSettled([teil1, teil2, teil3, teil4, teil5, teil6, teil7]); [...erst, ...await Promise.allSettled([teil8()]), ...await Promise.allSettled([teil9(), teil10(), teil11()])].forEach((e, i) => e.status === "rejected" && pruefe(`Teil ${i + 1}: ${e.reason}`, false));
  await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
