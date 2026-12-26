/* 3D-Modell Erde und Mond: Himmelsmechanik, Bedienung, Ruhe im Stand, Größen. Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_erde_mond_test.js [Ordner für Bilder] */
const { chromium } = require("playwright");
const nah = (a, b, t = .01) => a.every((x, i) => Math.abs(x - b[i]) < t);
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok  " : "FEHLER", n, z); };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), bilder = process.argv[2];
  const auf = async o => { const c = await b.newContext(o), p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message)); p.on("console", m => m.type() === "error" && p.fehler.push(m.text())); await p.goto("http://localhost:8765/grundschule/modelle/erde-mond/"); await p.waitForFunction(() => document.querySelector(".em")?.dataset.stand === "fein", null, { timeout: 90000 }); return p; };
  const p = await auf({ viewport: { width: 1280, height: 720 } });
  const geo = (z, la, lo) => p.evaluate(([z, la, lo]) => { modell.setze(z); const g = modell.geometrie(); return { ...g, ort: g.ort(la, lo) }; }, [z, la, lo]);
  pruef("Sommer, 12 Uhr: Sonne steht über 23,4° Nord, 15° Ost", nah((await geo({ ansicht: "erde", zeit: 12, jahr: "sommer" }, 23.44, 15)).ort, [1, 0, 0]));
  pruef("Winter, 12 Uhr: Sonne steht über 23,4° Süd", nah((await geo({ zeit: 12, jahr: "winter" }, -23.44, 15)).ort, [1, 0, 0]));
  for (const j of ["fruehling", "herbst"]) pruef(`${j}: Sonne über dem Äquator`, nah((await geo({ zeit: 12, jahr: j }, 0, 15)).ort, [1, 0, 0]));
  pruef("18 Uhr im Frühling: Deutschland an der Schattengrenze, danach Nacht", Math.abs((await geo({ zeit: 18, jahr: "fruehling" }, 0, 15)).ort[0]) < .01 && (await geo({ zeit: 20 }, 51, 10)).ort[0] < 0);
  pruef("Sommer, 21. Juni: Nordpol hell, Südpol dunkel", (await geo({ jahr: "sommer" }, 90, 0)).ort[0] > .39 && (await geo({}, -90, 0)).ort[0] < -.39);
  for (const [t, x, n] of [[0, 1, "Neumond"], [14.765, -1, "Vollmond"]]) { const g = await geo({ ansicht: "beide", tag: t }, 0, 0), l = Math.hypot(...g.mond); pruef(n + " auf der richtigen Seite", Math.abs(g.mond[0] / l - x) < .01); pruef(n + " heißt auch so", (await p.textContent(".em-wert")).includes(n)); pruef("Mondvorderseite zeigt zur Erde", nah(g.mondVorn, g.mond.map(v => -v / l))); }
  pruef("echter Abstand rund 60 Erdradien", Math.abs(Math.hypot(...(await geo({ echt: true }, 0, 0)).mond) - 60.3) < .2);
  await p.evaluate(() => modell.setze({ ansicht: "erde", echt: false, zeit: 9.5, jahr: "sommer" })); await p.waitForTimeout(1500);
  const n1 = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(1200); pruef("im Stand wird nichts gezeichnet", n1 === await p.evaluate(() => modell.bilder()));
  const lage = () => p.$eval(".em-schild.ort", e => e.style.transform + e.style.opacity); const vor = await lage();
  await p.mouse.move(640, 300); await p.mouse.down(); await p.mouse.move(560, 320, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(400); pruef("Ziehen dreht", vor !== await lage());
  await p.waitForTimeout(3000); await p.mouse.dblclick(640, 300); await p.waitForTimeout(3500); pruef("Doppeltippen stellt zurück", vor === await lage());
  await p.click(".em-lauf"); await p.waitForTimeout(1200); await p.click(".em-lauf"); pruef("Abspielen lässt die Zeit laufen", !(await p.textContent(".em-wert")).startsWith("9:30"));
  await p.focus("canvas"); const v3 = await lage(); await p.keyboard.press("ArrowLeft"); await p.waitForTimeout(500); pruef("Pfeiltasten drehen", v3 !== await lage());
  for (const [t, a] of [["Mond", "mond"], ["Erde und Mond", "beide"], ["Erde", "erde"]]) { await p.click(`[data-a=${a}]`); await p.waitForTimeout(300); pruef("Ansicht " + t, await p.evaluate(a => modell.Z.ansicht === a, a)); }
  pruef("keine Fehler", !p.fehler.length, p.fehler.join(" | ")); await p.context().close();
  const GR = [["tafel", 1920, 1080, 1], ["tablet-hoch", 820, 1180, 2], ["handy", 390, 844, 2], ["feld", 480, 360, 1], ["quer", 844, 390, 2]];
  for (const [n, width, height, deviceScaleFactor] of GR) {
    const q = await auf({ viewport: { width, height }, deviceScaleFactor, hasTouch: true });
    for (const a of ["erde", "mond", "beide"]) {
      await q.evaluate(a => modell.setze({ ansicht: a, tag: 9 }), a); await q.waitForTimeout(900);
      const raus = await q.$$eval(".em button, .em input, .em-wert", l => l.filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < 0 || r.top < 0 || r.right > innerWidth + .5 || r.bottom > innerHeight + .5); }).map(e => e.textContent));
      const klein = await q.$$eval(".em button", l => l.filter(e => e.offsetParent && e.offsetHeight < 44).length);
      pruef(`${n} ${a}: alles im Bild und groß genug`, !raus.length && !klein, raus.join());
      if (bilder) await q.screenshot({ path: `${bilder}/${n}-${a}.png` });
    }
    pruef(n + ": keine Fehler", !q.fehler.length, q.fehler.join(" | ")); await q.context().close();
  }
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
