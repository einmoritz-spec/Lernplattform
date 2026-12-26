/* 3D-Modell Körpernetze: Netze gerechnet, Falten, Bauen, Rätsel, Größen. Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_koerpernetze_test.js [rechnen|bedienung|raetsel|groessen] [Ordner für Bilder]   (ohne Angabe: alles) */
const path = require("path"), { pathToFileURL } = require("url");
const teil = ["rechnen", "bedienung", "raetsel", "groessen"].includes(process.argv[2]) ? process.argv[2] : "", bilder = process.argv[teil ? 3 : 2];
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok  " : "FEHLER", n, z); };
async function rechnen() {
  const m = await import(pathToFileURL(path.join(__dirname, "../../modelle/koerpernetze/netze.js")).href);
  pruef("35 Sechslinge, davon 11 Würfelnetze", m.NETZE.length === 11 && m.KEINE.length === 24);
  const ecken = n => new Set(n.flaechen.flatMap((F, i) => F.p.length > 9 ? [] : F.p.map(q => m.hin(n.flaechen, i, [q[0], 0, q[1]], 1).map(v => Math.round(v * 1e4) + 0).join()))).size;
  for (const [k, e, a] of [["wuerfel", 8, 6], ["quader", 8, 6], ["prisma", 6, 5], ["pyramide", 5, 5]]) { const K = m.KOERPER[k], n = K.netz(), l = m.kanten(n.flaechen); pruef(`${K.name}: schließt sich zu ${e} Ecken, Angabe stimmt`, ecken(n) === e && n.flaechen.length === a && l.paare.length + a - 1 === +K.zahlen.match(/(\d+) Kanten/)[1] && K.zahlen.includes(`${e} Ecken`) && K.zahlen.includes(`${a} Flächen`)); }
  pruef("alle 11 Netze schließen sich zum Würfel", m.NETZE.every(z => ecken(m.wuerfelnetz(z)) === 8 && m.kanten(m.wuerfelnetz(z).flaechen).paare.length === 7));
  pruef("Augen gegenüber ergeben 7", m.NETZE.every(z => m.wuerfelnetz(z).flaechen.every((F, i, l) => F.auge + l[F.gegen].auge === 7)));
  pruef("Drehen und Spiegeln ändert die Kennung nicht", m.NETZE.every(z => [0, 1, 2, 3].every(k => m.kennung(m.drehe(z, k, true)) === m.kennung(z))) && new Set(m.NETZE.map(m.kennung)).size === 11);
}
(async () => {
  if (!teil || teil === "rechnen") await rechnen();
  if (teil === "rechnen") process.exit(schlecht ? 1 : 0);
  const { chromium } = require("playwright"), b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const auf = async o => { const c = await b.newContext(o), p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message)); p.on("console", m => m.type() === "error" && p.fehler.push(m.text())); await p.goto("http://localhost:8765/grundschule/modelle/koerpernetze/"); await p.waitForFunction(() => window.modell?.bilder() > 0); p.ruh = () => p.waitForFunction(() => modell.ruht(), null, { timeout: 60000 }); p.wert = () => p.textContent(".kn-wert"); p.t = () => p.evaluate(() => modell.teile().map(x => x.t)); await p.ruh(); return p; };
  const klein = { viewport: { width: 640, height: 480 } }, ende = async p => { pruef("keine Fehler", !p.fehler.length, p.fehler.join(" | ")); await p.context().close(); };
  const tippe = async (p, i) => { const o = await p.evaluate(i => modell.ort(i), i); await p.mouse.click(...o); };
  const bedienung = async () => {
    const p = await auf(klein);
    await p.click(".kn-lauf"); await p.waitForFunction(() => modell.teile().every((x, i) => x.t === 1 || !x.achse)); const steht = () => p.evaluate(() => { const l = document.querySelector(".kn"), m = modell.teile()[0].m.parent; return [m.position.x, m.position.y, m.position.z, m.rotation.y].join() + l.className; }), da = []; for (let i = 0; i < 6; i++) { da.push(await steht()); await p.waitForTimeout(120); } await p.ruh(); pruef("fertiger Würfel steht ruhig, ohne Drehung", da.every(x => x.startsWith("0,0,0,0")), da[2]); pruef("Falten schließt den Würfel", (await p.t()).every((t, i) => t === 1 || i === 2)); pruef("Knopf heißt danach Aufklappen", await p.getAttribute(".kn-lauf", "title") === "Aufklappen");
    await p.click(".kn-lauf"); await p.ruh(); pruef("Aufklappen öffnet", (await p.t()).every(t => t === 0));
    await tippe(p, 0); await p.ruh(); const t = await p.t(); pruef("Antippen klappt nur diese Fläche", t[0] === 1 && t.filter(x => x).length === 1, t.join());
    await p.$eval(".kn-regler input", e => { e.value = .5; e.dispatchEvent(new Event("input")); e.dispatchEvent(new Event("change")); }); pruef("Regler faltet alles halb", (await p.t()).every(x => x === .5)); await p.ruh();
    const n = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(700); pruef("im Stand wird nichts gezeichnet", n === await p.evaluate(() => modell.bilder()));
    const v = await p.evaluate(() => modell.ort(0).join()); await p.mouse.move(60, 200); await p.mouse.down(); await p.mouse.move(140, 210, { steps: 4 }); pruef("Leisten treten beim Drehen zurück", await p.$eval(".kn", e => e.classList.contains("dreht"))); await p.mouse.up(); pruef("und kommen danach wieder", !await p.$eval(".kn", e => e.classList.contains("dreht"))); await p.ruh(); pruef("Ziehen dreht, ohne zu klappen", v !== await p.evaluate(() => modell.ort(0).join()) && (await p.t()).every(x => x === .5));
    for (const [k, w] of [["quader", "Quader"], ["prisma", "Prisma"], ["pyramide", "Pyramide"], ["zylinder", "Zylinder"], ["kegel", "Kegel"]]) { await p.click(`[data-k=${k}]`); await p.click('.kn-lauf'); await p.ruh(); pruef(w + " faltet", (await p.wert()).startsWith(w) && await p.getAttribute(".kn-lauf", "title") === "Aufklappen"); }
    await p.click("[data-a=netze]"); await p.click("[data-n='6']"); await p.ruh(); pruef("anderes Würfelnetz liegt offen da", await p.evaluate(() => modell.Z.netz) === 6 && (await p.t()).every(x => x === 0));
    await p.click("[data-n='2']"); await p.waitForTimeout(250); await p.click("[data-n='9']"); await p.ruh(); pruef("schnelles Umschalten endet beim letzten Netz", await p.evaluate(() => modell.Z.netz) === 9 && (await p.t()).every(x => x === 0)); await ende(p);
  };
  const bauen = async () => {
    const p = await auf(klein); await p.click("[data-a=bauen]"); await p.ruh();
    const setz = async (x, y) => { const o = await p.evaluate(([x, y]) => modell.platz(x, y), [x, y]); await p.mouse.click(...o); await p.ruh(); };
    for (const c of [[1, 0], [-1, 0], [0, 1], [0, -1]]) await setz(...c); pruef("Pluszeichen legen Quadrate an", (await p.t()).length === 5);
    await p.click(".kn-lauf"); await p.ruh(); pruef("fünf Quadrate: Schachtel ohne Deckel", (await p.wert()).includes("Schachtel ohne Deckel"));
    await p.click(".kn-lauf"); await p.ruh(); await setz(2, 0); await p.click(".kn-lauf"); await p.ruh(); await p.addStyleTag({ content: ".kw-x button svg{stroke:currentColor;stroke-width:2.2}" }); pruef("gefundenes Netz erscheint klein und unverfälscht, auch mit dem CSS der Tafel", await p.evaluate(() => { document.querySelector("#modell").classList.add("kw-x"); const l = [...document.querySelectorAll(".kn-wahl [data-g] rect")]; return l.length === 6 && l.every(r => getComputedStyle(r).stroke === "none"); })); pruef("erstes Würfelnetz gefunden", (await p.wert()).includes("1 von 11"), await p.wert());
    await p.evaluate(() => modell.lege([[0, 0], [0, 1], [0, 2], [0, 3], [1, 2], [-1, 2]])); await p.click(".kn-lauf"); await p.ruh(); pruef("gedreht zählt nicht neu", (await p.wert()).includes("Schon") && await p.evaluate(() => modell.gefunden.size) === 1, await p.wert());
    await p.evaluate(() => modell.lege([[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]])); await p.click(".kn-lauf"); await p.ruh(); pruef("falsches Netz mit Grund", (await p.wert()).includes("Zwei Flächen übereinander")); 
    await p.evaluate(() => modell.lege([[0, 0], [1, 0], [2, 0]])); await p.ruh(); await tippe(p, 1); await p.ruh(); pruef("mittleres Quadrat bleibt liegen", (await p.t()).length === 3 && (await p.wert()).includes("auseinander")); await tippe(p, 2); await p.ruh(); pruef("Quadrat am Rand lässt sich wegnehmen", (await p.t()).length === 2); await ende(p);
  };
  const raetsel = async () => {
    const p = await auf(klein); await p.click("[data-a=raetsel]"); await p.ruh();
    pruef("vor der Antwort kein Regler", !await p.isVisible(".kn-regler")); const l = await p.evaluate(() => modell.raetsel().loesung); await p.click(`[data-w=${l ? "ja" : "nein"}]`); await p.ruh(); pruef("Würfel oder nicht: richtig", (await p.wert()).startsWith("Richtig"));
    await p.click("[data-w=neu]"); await p.ruh(); const l2 = await p.evaluate(() => modell.raetsel().loesung); await p.click(`[data-w=${l2 ? "nein" : "ja"}]`); await p.ruh(); pruef("Würfel oder nicht: falsch", (await p.wert()).startsWith("Leider nein"));
    await p.click("[data-r=gegen]"); await p.ruh(); await tippe(p, await p.evaluate(() => modell.teile()[modell.raetsel().stern].F.gegen)); await p.ruh(); pruef("Gegenüber: richtig angetippt", (await p.wert()).startsWith("Richtig"));
    await p.click("[data-r=koerper]"); await p.ruh(); await p.evaluate(() => document.querySelector(`[data-w=${modell.raetsel().loesung}]`).click()); await p.ruh(); pruef("Welcher Körper: richtig", (await p.wert()).startsWith("Richtig")); await ende(p);
  };
  const groessen = async () => {
    await Promise.all([["tafel", 1920, 1080, 1], ["tablet-hoch", 820, 1180, 1], ["handy", 390, 844, 2], ["handy-klein", 360, 640, 2], ["feld", 480, 360, 1], ["quer", 844, 390, 1]].map(async ([n, width, height, deviceScaleFactor]) => {
      const q = await auf({ viewport: { width, height }, deviceScaleFactor, hasTouch: true });
      for (const [a, t, o] of [["koerper", .5, { koerper: "quader" }], ["netze", 0, { netz: 9 }], ["bauen", 0, {}], ["raetsel", 0, { raetsel: "gegen" }]]) {
        await q.evaluate(([a, t, o]) => { modell.setze({ ansicht: a, ...o }); if (t) modell.falte(t); }, [a, t, o]); await q.ruh();
        const raus = await q.$$eval(".kn button, .kn input, .kn-wert", l => l.filter(e => { const r = e.getBoundingClientRect(), w = e.closest(".kn-wahl"); return r.width && (r.top < 0 || r.bottom > innerHeight + .5 || (!w && (r.left < 0 || r.right > innerWidth + .5))); }).map(e => e.textContent)), zuKlein = await q.$$eval(".kn button", l => l.filter(e => e.offsetParent && e.offsetHeight < 44).length);
        const netz = await q.evaluate(() => { const o = document.querySelector(".kn-oben").getBoundingClientRect().bottom - 8, u = document.querySelector(".kn-unten").getBoundingClientRect().top + 6; return modell.teile().map((_, i) => modell.ort(i)).filter(([x, y]) => x < 0 || x > innerWidth || y < o || y > u).length; });
        pruef(`${n} ${a}: alles im Bild und groß genug`, !raus.length && !zuKlein && !netz, [raus.join(), zuKlein, netz].join(" / "));
        if (bilder) await q.screenshot({ path: `${bilder}/${n}-${a}.png` });
      }
      pruef(n + ": keine Fehler", !q.fehler.length, q.fehler.join(" | ")); await q.context().close();
    }));
  };
  if (!teil || teil === "bedienung") await Promise.all([bedienung(), bauen()]);
  if (!teil || teil === "raetsel") await raetsel();
  if (!teil || teil === "groessen") await groessen();
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
