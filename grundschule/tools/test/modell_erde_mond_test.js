/* 3D-Modell Sonne, Erde und Mond: Himmelsmechanik, Finsternisse, scharfe Kacheln, Bedienung, Ruhe im Stand, Größen. Server im Repo-Ordner auf Port 8765.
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
  for (const [t, x, n] of [[0, 1, "Neumond"], [14.765, -1, "Vollmond"]]) { const g = await geo({ ansicht: "alle", modus: "phasen", tag: t }, 0, 0), l = Math.hypot(...g.mond); pruef(n + " auf der richtigen Seite", Math.abs(g.mond[0] / Math.hypot(g.mond[0], g.mond[2]) - x) < .001);   // von oben gesehen, die Bahn ist zu schräg gezeichnet
     pruef(n + " heißt auch so", (await p.textContent(".em-wert")).includes(n)); pruef("Mondvorderseite zeigt zur Erde", nah(g.mondVorn, g.mond.map(v => -v / l))); }
  pruef("echter Abstand rund 60 Erdradien", Math.abs(Math.hypot(...(await geo({ echt: true }, 0, 0)).mond) - 60.3) < .2);
  /* Finsternisse: Vergleichswerte der NASA-Verzeichnisse. 2.8.2027 größte Verfinsterung 25,5° N 33,2° O; in Luxor total, in Deutschland teilweise. 31.12.2028 total. */
  const g = await geo({ ansicht: "alle", modus: "sofi", echt: false, std: { sofi: 0, mofi: 0 } }, 25.5, 33.2), w = g.versatz[0];
  pruef("Sonnenfinsternis: Schattenmitte bei 25,5° N 33,2° O", Math.hypot(g.ort[1] - w[1], g.ort[2] - w[2]) < .03 && g.ort[0] > 0, [g.ort, w].map(v => v.map(x => x.toFixed(3))).join(" | "));
  const wert = async z => { await p.evaluate(z => modell.setze(z), z); return p.textContent(".em-wert"); };
  pruef("Luxor: total", /^Total/.test(await wert({ blickHier: false }))); pruef("Deutschland: teilweise", /Teilweise/.test(await wert({ blickHier: true })));
  pruef("vorher: Sonne ganz zu sehen", /ganz/.test(await wert({ blickHier: false, std: { sofi: -2.8, mofi: 0 } })));
  pruef("Mondfinsternis total in der Mitte, nicht am Anfang", /^Total/.test(await wert({ modus: "mofi", std: { sofi: 0, mofi: 0 } })) && !/^Total/.test(await wert({ std: { sofi: 0, mofi: -3 } })));
  /* Der Mond leuchtet nur mit der Sonne: Helligkeit im Fenster „So sehen wir den Mond“ */
  const hell = async z => { await p.evaluate(z => modell.setze(z), z); await p.waitForTimeout(900); const r = await p.$eval(".em-fenster", e => { const b = e.getBoundingClientRect(); return { x: b.x + b.width * .35, y: b.y + b.width * .35, width: b.width * .3, height: b.width * .3 }; }); const d = (await p.screenshot({ clip: r })).toString("base64");
    return p.evaluate(async d => { const i = new Image(); i.src = "data:image/png;base64," + d; await i.decode(); const c = document.createElement("canvas"); c.width = i.width; c.height = i.height; const x = c.getContext("2d"); x.drawImage(i, 0, 0); const a = x.getImageData(0, 0, c.width, c.height).data; let s = 0; for (let k = 0; k < a.length; k += 4) s += a[k] + a[k + 1] + a[k + 2]; return s / a.length * 4 / 3; }, d); };
  const an = await hell({ modus: "phasen", tag: 14.765, aus: false }), aus = await hell({ aus: true }); pruef("Sonne aus: Vollmond wird dunkel", an > 90 && aus < 15, `${an.toFixed()} → ${aus.toFixed()}`);
  /* scharfe Kacheln: erst aus der Nähe, danach wieder weg, nie zu viele */
  const kach = async ab => { await p.evaluate(ab => modell.blick({ az: 0, ho: 30, ab }), ab); await p.waitForTimeout(500); await p.waitForFunction(() => modell.ruhig(), null, { timeout: 40000 }); return p.evaluate(() => modell.kacheln()); };
  await p.evaluate(() => modell.setze({ ansicht: "erde", aus: false, zeit: 12 })); const fern = await kach(1), dicht = await kach(.2);
  pruef("Kacheln nur aus der Nähe", !fern.length && dicht.length > 0 && dicht.length <= 18, `${fern.length} → ${dicht.join()}`); await kach(1);
  await p.evaluate(() => modell.setze({ ansicht: "mond" })); await p.evaluate(() => modell.setze({ ansicht: "erde", echt: false, zeit: 9.5, jahr: "sommer" })); await p.waitForTimeout(1500);
  const n1 = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(1200); pruef("im Stand wird nichts gezeichnet", n1 === await p.evaluate(() => modell.bilder()));
  const lage = () => p.$eval(".em-schild.ort", e => e.style.transform + e.style.opacity); const vor = await lage();
  await p.mouse.move(640, 300); await p.mouse.down(); await p.mouse.move(560, 320, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(400); pruef("Ziehen dreht", vor !== await lage());
  await p.waitForTimeout(3000); await p.mouse.dblclick(640, 300); await p.waitForTimeout(3500); pruef("Doppeltippen stellt zurück", vor === await lage());
  /* Zeitzeile: Zeitpunkt und Tempo. Das genannte Tempo muss beim Abspielen stimmen */
  for (const [z, zeit, tempo, feld, je] of [[{ ansicht: "alle", modus: "phasen", tag: 8 }, "Tag 8 von 29½", "2 Tage", "tag", 2], [{ ansicht: "alle", modus: "sofi", std: { sofi: 0, mofi: 0 } }, "2. August 2027, 12:05 Uhr", "30 Minuten", "sofi", .5],
    [{ ansicht: "alle", modus: "mofi" }, "31. Dezember 2028, 17:50 Uhr", "30 Minuten", "mofi", .5], [{ ansicht: "sonne", jahrtag: 100, vergleich: false }, "", "10 Tage", "jahrtag", 10], [{ ansicht: "erde", zeit: 9.5, jahr: "sommer" }, "", "", "zeit", 1]]) {
    const l = await p.evaluate(z => { modell.setze({ ...z, laeuft: false }); return [...document.querySelectorAll(".em-zeit span")].map(x => x.textContent); }, z);
    const v = await p.evaluate(async f => { const warte = ms => new Promise(r => setTimeout(r, ms)), lies = () => new Promise(r => requestAnimationFrame(t => r([t, modell.lage()[f]]))); document.querySelector(".em-lauf").click(); await warte(400); const a = await lies(); await warte(1500); const b = await lies(); document.querySelector(".em-lauf").click(); return (b[1] - a[1]) / (b[0] - a[0]) * 1000; }, feld);
    pruef(`Zeitzeile ${feld}: „${l.join(" | ")}“`, l[0] === zeit && l[1] === (tempo && "1 Sekunde = " + tempo) && Math.abs(v / je - 1) < .15, v.toFixed(2)); }
  await p.evaluate(() => modell.setze({ ansicht: "erde", zeit: 9.5 }));
  await p.click(".em-lauf"); await p.waitForTimeout(1200); await p.click(".em-lauf"); pruef("Abspielen lässt die Zeit laufen", !(await p.textContent(".em-wert")).startsWith("9:30"));
  await p.focus("canvas"); const v3 = await lage(); await p.keyboard.press("ArrowLeft"); await p.waitForTimeout(500); pruef("Pfeiltasten drehen", v3 !== await lage());
  /* Ansicht „Sonne“: läuft beim Antippen los, die Erde kommt in einem Jahr einmal um die Sonne, der Mond dabei gut zwölfmal um die Erde */
  await p.click("[data-a=sonne]"); await p.waitForTimeout(1500); pruef("Sonne: läuft von allein", await p.evaluate(() => modell.Z.laeuft && modell.Z.jahrtag > 101)); await p.click(".em-lauf");
  const um = await p.evaluate(() => { let e = 0, m = 0, ve, vm; for (let t = 0; t <= 365; t += .5) { modell.setze({ jahrtag: t }); const g = modell.geometrie(), we = Math.atan2(-g.sonne[2], g.sonne[0]), wm = Math.atan2(-g.mond[2], g.mond[0]), d = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b)); if (t) { e += d(we, ve); m += d(wm, vm); } ve = we; vm = wm; } return [e, m].map(x => x / 2 / Math.PI); });
  pruef("Erde einmal um die Sonne, Mond rund 13-mal um die Erde, beide linksherum", Math.abs(um[0] - 1) < .01 && Math.abs(um[1] - 13.36) < .05, um.map(x => x.toFixed(2)).join());
  const l0 = await p.evaluate(() => { modell.setze({ ansicht: "alle", modus: "mofi", licht: true, std: { sofi: 0, mofi: 1 } }); modell.blick({ az: 50, ab: 1.2 }); const l = modell.lage(); modell.setze({ ansicht: "erde", modus: "phasen", licht: false }); modell.wieder({ ...l, zeit: "<b>", tag: 1e9 }); return [l, modell.lage()]; });
  pruef("Stand merken und wiederherstellen, Unsinn wird ignoriert", JSON.stringify(l0[0]) === JSON.stringify(l0[1])); await p.evaluate(() => modell.zeige("erde")); await p.waitForTimeout(500);
  await p.click(".em-i"); pruef("Erklärung öffnet mit Quelle", await p.isVisible(".em-info a")); await p.mouse.click(640, 300); pruef("Tipp aufs Modell schließt sie", !await p.isVisible(".em-info")); await p.waitForTimeout(400);
  for (const [t, a] of [["Sonne", "sonne"], ["Mond", "mond"], ["Zusammen", "alle"], ["Erde", "erde"]]) { await p.click(`[data-a=${a}]`); await p.waitForTimeout(300); pruef("Ansicht " + t, await p.evaluate(a => modell.Z.ansicht === a, a)); }
  pruef("keine Fehler", !p.fehler.length, p.fehler.join(" | ")); await p.context().close();
  const GR = [["tafel", 1920, 1080, 1], ["tablet-hoch", 820, 1180, 2], ["handy", 390, 844, 2], ["feld", 480, 360, 1], ["quer", 844, 390, 2]];
  for (const [n, width, height, deviceScaleFactor] of GR) {
    const q = await auf({ viewport: { width, height }, deviceScaleFactor, hasTouch: true });
    for (const a of ["sonne", "erde", "mond", "phasen", "sofi", "mofi", "vergleich"]) {
      await q.evaluate(a => modell.setze({ ...(a === "vergleich" ? { ansicht: "sonne", vergleich: true } : /sonne|erde|mond/.test(a) ? { ansicht: a, vergleich: false } : { ansicht: "alle", modus: a, licht: a === "phasen" }), tag: 9 }), a); await q.waitForTimeout(900);
      const raus = await q.$$eval(".em button, .em input, .em-wert, .em-zeit span", l => l.filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.left < 0 || r.top < 0 || r.right > innerWidth + .5 || r.bottom > innerHeight + .5); }).map(e => e.textContent));
      const klein = await q.$$eval(".em button", l => l.filter(e => e.offsetParent && e.offsetHeight < 44).length);
      pruef(`${n} ${a}: alles im Bild und groß genug`, !raus.length && !klein, raus.join());
      if (bilder) await q.screenshot({ path: `${bilder}/${n}-${a}.png` });
    }
    pruef(n + ": keine Fehler", !q.fehler.length, q.fehler.join(" | ")); await q.context().close();
  }
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
