/* 3D-Modell „Würfelgebäude“. Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_wuerfelgebaeude_test.js [Ordner für Bilder] */
const path = require("path"), { pathToFileURL } = require("url"), { chromium } = require("playwright");
const BASIS = "http://localhost:8765/grundschule/", bilder = process.argv[2];
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok    " : "FEHLER", n, ok ? "" : z); };
const ARTEN = ["plan", "bauen", "ansicht", "zaehlen", "ansichtbau"];

let m;
async function rechnen() {
  m = await import(pathToFileURL(path.join(__dirname, "../../modelle/wuerfelgebaeude/bau.js")).href);
  const h = [[2, 1, 0], [0, 3, 0], [0, 1, 1]], a = s => m.ansicht(h, s).join("");
  pruef("Ansichten von vier Seiten", a("vorne") === "231" && a("hinten") === "132" && a("links") === "231" && a("rechts") === "132", m.SEITEN.map(a).join());
  pruef("Ansichten eines schiefen Gebäudes", m.SEITEN.map(s => m.ansicht([[3, 0, 0], [1, 0, 0], [1, 2, 1]], s).join("")).join() === "321,213,123,312", m.SEITEN.map(s => m.ansicht([[3, 0, 0], [1, 0, 0], [1, 2, 1]], s).join("")).join());
  pruef("Stand lesen: nur gültige Baupläne", m.lies("21-04") && !m.lies("21-05") && !m.lies("213-04") && !m.lies("1") && !m.lies(null));
  const f = new Set(); for (const art of ARTEN) for (let i = 0; i < 300; i++) { const x = m.aufgabe(art);
    if (!m.haengtZusammen(x.h)) f.add(art + ": Würfel ohne Berührung"); if (x.h.flat().some(v => v > 3) || x.h.flat().every(v => v < 2)) f.add(art + ": zu hoch oder ganz flach");
    if (art === "plan" && (x.wahl.length !== 3 || x.wahl.filter(p => m.gleich(p, x.h)).length !== 1 || new Set(x.wahl.map(m.text)).size !== 3)) f.add("plan: Auswahl");
    if (art === "zaehlen" && (x.wahl.length !== 4 || new Set(x.wahl).size !== 4 || !x.wahl.includes(m.summe(x.h)))) f.add("zaehlen: Auswahl");
    if (art === "ansicht" && m.SEITEN.filter(s => m.ansicht(x.h, s).join() === m.ansicht(x.h, x.seite).join()).length !== 1) f.add("ansicht: nicht eindeutig");
    if (/bauen|bau$/.test(art) && (m.pruefe(art, x.h, x.h) || !m.pruefe(art, x.h, m.leer(3)))) f.add(art + ": Prüfung"); }
  pruef("1500 Rätsel sind lösbar und eindeutig", !f.size, [...f].join());
}
(async () => {
  await rechnen();
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const auf = async (weg, w = 1100, h = 650, handy = false) => { const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block", hasTouch: handy, isMobile: handy, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", e => pruef("kein Skriptfehler", false, e.stack)); await p.goto(BASIS + weg); return p; };
  const modell = async (...a) => { const p = await auf(...a); await p.waitForFunction(() => window.modell?.ruht?.(), null, { timeout: 60000 }); p.ruh = async () => { await p.waitForTimeout(60); await p.waitForFunction(() => modell.ruht(), null, { timeout: 30000 }); }; p.bau = () => p.evaluate(() => modell.bau().map(z => z.join("")).join("-")); return p; };
  const bild = (p, n) => bilder && p.screenshot({ path: path.join(bilder, n + ".png") });

  const bauen = async (name, w, h, handy) => {
    const p = await modell("modelle/wuerfelgebaeude/", w, h, handy), tipp = async a => { const o = await p.evaluate(a => modell.ort(...a), a); await (handy ? p.touchscreen.tap(...o) : p.mouse.click(...o)); await p.ruh(); };
    await p.evaluate(() => modell.setze([[2, 0, 0], [0, 0, 0], [0, 0, 0]])); await p.ruh();
    await tipp([2, 2, 0, [0, -1, 0]]); pruef(name + ": Tippen auf den Boden", await p.bau() === "200-000-001", await p.bau());
    await tipp([2, 2, 0, [0, 1, 0]]); pruef(name + ": Tippen oben auf einen Würfel", await p.bau() === "200-000-002", await p.bau());
    await tipp([0, 0, 1, [0, 0, 1]]); pruef(name + ": Tippen auf die vordere Fläche setzt davor", await p.bau() === "200-100-002", await p.bau());
    await p.click('[data-w="weg"]'); await tipp([2, 2, 1]); pruef(name + ": Wegnehmen", await p.bau() === "200-100-001", await p.bau());
    if (!handy) { const o = await p.evaluate(() => modell.ort(1, 0, 0, [0, 1, 0])); await p.mouse.click(...o, { button: "right" }); await p.ruh(); pruef(name + ": Rechtsklick nimmt weg", await p.bau() === "200-000-001", await p.bau()); }
    await p.click('[data-w="dazu"]'); await p.click('.wue-plan [data-r="1"][data-c="1"]'); await p.ruh(); pruef(name + ": Tippen im Bauplan", (await p.bau())[5] === "1" && await p.textContent('.wue-plan [data-r="1"][data-c="1"]') === "1");
    await p.click('[data-n="4"]'); await p.ruh(); pruef(name + ": größere Unterlage behält das Gebäude vorne links", /^0000-2000-/.test(await p.bau()), await p.bau()); await p.click('[data-n="3"]'); await p.ruh();
    pruef(name + ": so viele Würfel wie im Plan", await p.evaluate(() => modell.anzahl() === modell.bau().flat().reduce((a, b) => a + b, 0)));
    await p.click('[data-s="auf"]'); await p.ruh(); await bild(p, "stockwerke-" + name); await p.click('[data-s="auf"]'); await p.ruh();
    const u = await p.evaluate(() => { const q = e => document.querySelector(e).getBoundingClientRect(), s = [q(".wue-ansicht"), q(".wue-schalter"), q(".wue-gitter"), q(".wue-wahl")], b = innerWidth; return s.some((x, i) => x.left < -1 || x.right > b + 1 || s.slice(i + 1).some(y => x.left < y.right - 1 && y.left < x.right - 1 && x.top < y.bottom - 1 && y.top < x.bottom - 1)); }); pruef(name + ": Leisten überdecken sich nicht", !u);
    const vor = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(400); pruef(name + ": im Stand wird nichts gezeichnet", vor === await p.evaluate(() => modell.bilder())); await p.context().close();
  };
  /* Die Ansicht muss zu dem passen, was die Kamera wirklich zeigt: Farbe der Bildpunkte je Quadrat */
  const seiten = async () => {
    const p = await modell("modelle/wuerfelgebaeude/"), bau = [[3, 0, 0], [1, 0, 0], [1, 2, 1]]; await p.evaluate(b => modell.setze(b), bau); await p.click('[data-a="seiten"]'); await p.ruh(); await bild(p, "ansichten");
    for (const s of m.SEITEN) {
      await p.click(`[data-v="${s}"]`); await p.ruh(); await bild(p, "von-" + s);
      const gesehen = await p.evaluate(async s => { const blob = await modell.foto(), q = await createImageBitmap(blob), c = document.createElement("canvas"); c.width = q.width; c.height = q.height; const x = c.getContext("2d"); x.drawImage(q, 0, 0); const k = q.width / modell.el.clientWidth;
        /* Quadrate von links nach rechts im Bild, gemessen in der Mitte des Gebäudes */
        const orte = [0, 1, 2].map(i => s === "vorne" || s === "hinten" ? [1, i] : [i, 1]).sort((a, b) => modell.ort(...a, 0)[0] - modell.ort(...b, 0)[0]);
        return orte.map(o => { let n = 0; for (let y = 0; y < 3; y++) { const [X, Y] = modell.ort(...o, y), d = x.getImageData(X * k + 9, Y * k + 9, 1, 1).data; if (Math.max(d[0], d[2]) > 170) n++; } return n; }).join(""); }, s);
      pruef(`von ${s}: Bild zeigt ${m.ansicht(bau, s).join("")}`, gesehen === m.ansicht(bau, s).join(""), gesehen);
    }
    await p.click('[data-v="oben"]'); await p.ruh(); await bild(p, "von-oben"); await p.context().close();
  };
  const raetsel = async art => {
    const handy = art === "ansicht" || art === "ansichtbau", p = await modell(`modelle/zeigen/?m=wuerfelgebaeude&nur=r-${art}`, ...(handy ? [390, 780, true] : [820, 700])); await bild(p, "raetsel-" + art);
    pruef(art + ": nur die Aufgabe", await p.evaluate(a => modell.aufgabe() === "r-" + a && !document.querySelector(".wue-oben").offsetHeight && !document.querySelector(".wue-schalter").childElementCount, art));
    if (/bau/.test(art)) { await p.click("[data-w=pruefen]"); pruef(art + ": Leeres wird nicht angenommen", /stimm|passt es noch nicht/.test(await p.textContent(".wue-wert"))); await p.evaluate(() => modell.setze(modell.raetselStand().h)); await p.ruh(); await p.click("[data-w=pruefen]"); }
    else await p.click(`[data-l="${await p.evaluate(a => { const x = modell.raetselStand(); return a === "plan" ? x.wahl.findIndex(q => q.join() === x.h.join()) : a === "ansicht" ? x.seite : x.h.flat().reduce((s, v) => s + v, 0); }, art)}"]`);
    await p.ruh(); pruef(art + ": richtige Lösung wird erkannt", /Richtig/.test(await p.textContent(".wue-wert")), await p.textContent(".wue-wert")); await bild(p, "geloest-" + art);
    await p.click("[data-w=neu]"); await p.ruh(); pruef(art + ": nächste Aufgabe", await p.evaluate(() => !modell.raetselStand().fertig)); await p.context().close();
  };
  const thema = async () => {
    const p = await auf("#/thema/mathe/wuerfelgebaeude", 1366, 768); await p.waitForSelector('#medPlatz [data-med="modelle"]', { timeout: 60000 }); await p.click('#medPlatz [data-med="modelle"]'); await p.click('[data-modell="wuerfelgebaeude"] .mod-start'); await p.waitForSelector(".mod .wue-plan button", { timeout: 60000 }); await p.waitForTimeout(600); await bild(p, "mediathek");
    await p.click('.mod .wue-plan [data-r="2"][data-c="2"]'); await p.waitForTimeout(600); await p.click(".mod-kn [data-tafel]"); await p.waitForSelector(".kw-mo .wue-plan button", { timeout: 60000 }); await p.waitForTimeout(600);
    pruef("An der Tafel steht dasselbe Gebäude", await p.textContent('.kw-mo .wue-plan [data-r="2"][data-c="2"]') === "1"); await bild(p, "tafel"); await p.context().close();
  };
  const los = [() => bauen("computer", 1366, 768), () => bauen("handy", 390, 780, true), () => bauen("quer", 780, 390, true), seiten, thema, ...ARTEN.map(a => () => raetsel(a))];
  for (let i = 0; i < los.length; i += 4) for (const e of await Promise.allSettled(los.slice(i, i + 4).map(f => f()))) if (e.status === "rejected") pruef("Ablauf", false, e.reason);
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
