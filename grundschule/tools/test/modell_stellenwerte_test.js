/* 3D-Modell „Stellenwerte“ und Baustein „Zahlen mit Würfelmaterial“. Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_stellenwerte_test.js [Ordner für Bilder] */
const path = require("path"), { pathToFileURL } = require("url"), { chromium } = require("playwright");
const BASIS = "http://localhost:8765/grundschule/", bilder = process.argv[2];
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok    " : "FEHLER", n, ok ? "" : z); };

async function rechnen() {
  const m = await import(pathToFileURL(path.join(__dirname, "../../modelle/stellenwerte/stellen.js")).href);
  for (const [z, w] of [[0, "null"], [1, "eins"], [16, "sechzehn"], [21, "einundzwanzig"], [101, "einhunderteins"], [347, "dreihundertsiebenundvierzig"], [1000, "eintausend"], [101001, "einhunderteintausendeins"], [1000000, "eine Million"]]) pruef(`Zahlwort ${z}`, m.zahlwort(z) === w, m.zahlwort(z));
  let gut = true, vier = true; for (const raum of m.RAEUME) for (let i = 0; i < 400; i++) {
    const z = m.zufallszahl(raum), n = i % 2 ? m.ungebuendelt(z) : m.zerlege(z), a = m.antworten(n, raum); if (m.gebuendelt(n) && a.some(x => x > raum)) vier = false; if (m.wert(n) !== z || m.wert(m.zerlege(z)) !== z || n.some(k => k > m.HOECHST)) gut = false; if (a.length !== 4 || new Set(a).size !== 4 || !a.includes(z)) vier = false; }
  pruef("Zerlegen und Entbündeln ändern die Zahl nicht", gut); pruef("Rätsel: vier verschiedene Antworten mit der richtigen", vier);
}
(async () => {
  await rechnen();
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const auf = async (weg, w = 800, h = 600, handy = false) => { const c = await b.newContext({ viewport: { width: w, height: h }, serviceWorkers: "block", hasTouch: handy, isMobile: handy, reducedMotion: "reduce" }), p = await c.newPage(); p.on("pageerror", e => pruef("kein Skriptfehler", false, e.stack)); await p.goto(BASIS + weg); return p; };
  const modell = async (...a) => { const p = await auf(...a); await p.waitForFunction(() => window.modell?.ruht?.(), null, { timeout: 60000 }); p.ruh = () => p.waitForFunction(() => modell.ruht(), null, { timeout: 30000 }); p.n = () => p.evaluate(() => modell.n().join("")); return p; };
  const bild = (p, n) => bilder && p.screenshot({ path: path.join(bilder, n + ".png") });

  const legen = async (name, w, h, handy) => {
    const p = await modell("modelle/stellenwerte/", w, h, handy), tipp = async f => { const o = await p.evaluate(f); await (handy ? p.touchscreen.tap(...o) : p.mouse.click(...o)); await p.ruh(); };
    await p.evaluate(() => modell.setzeZahl(204)); await p.ruh();
    await tipp(() => modell.spalte(1)); pruef(name + ": Tippen auf die Spalte legt einen Zehner dazu", await p.n() === "4120000", await p.n());
    await tipp(() => modell.ort(2, 1)); pruef(name + ": Tippen auf eine Platte entbündelt sie", await p.n() === "4" + "11" + "10000", await p.n());
    await p.evaluate(() => modell.halt()); pruef(name + ": so viele Teile wie gezählt liegen da, jedes an seinem Platz", await p.evaluate(() => modell.liegt().join() === modell.n().join() && modell.liegt().every((k, e) => new Set(Array.from({ length: k }, (_, i) => modell.ort(e, i).map(Math.round).join())).size === k))); await bild(p, "legen-" + name);
    await p.click(".sw-buendel"); await p.ruh(); pruef(name + ": Bündeln macht daraus wieder einen Hunderter", await p.n() === "4120000", await p.n());
    const vor = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(500); pruef(name + ": im Stand wird nichts gezeichnet", vor === await p.evaluate(() => modell.bilder())); await p.context().close();
  };
  const raetsel = async art => {
    const p = await modell(`modelle/zeigen/?m=stellenwerte&nur=${art}`, 820, 700); await bild(p, art);
    pruef(art + ": nur die Aufgabe", await p.evaluate(() => modell.Z.ansicht === "raetsel" && !document.querySelector(".sw-oben").offsetHeight));
    const z = await p.evaluate(() => modell.raetselStand().z);
    if (/legen/.test(art)) { await p.evaluate(z => modell.setzeZahl(z), z); await p.ruh(); await p.click("[data-w=pruefen]"); } else await p.click(`[data-l="${z}"]`);
    pruef(art + ": richtige Lösung wird erkannt", /Richtig/.test(await p.textContent(".sw-wert")), await p.textContent(".sw-wert"));
    await p.click("[data-w=neu]"); pruef(art + ": nächste Aufgabe", await p.evaluate(() => !modell.raetselStand().fertig)); await p.context().close();
  };
  /* Themen: richtiger Zahlenraum, an die Tafel, Stand bleibt */
  const themen = async (thema, raum, zahl = "506") => {
    const p = await auf("#/thema/mathe/" + thema, 1366, 768); await p.waitForSelector('#medPlatz [data-med="modelle"]', { timeout: 60000 }); await p.click('#medPlatz [data-med="modelle"]'); await p.click(".mod-start"); await p.waitForSelector(".mod .sw-wahl *", { timeout: 60000 }); await p.waitForTimeout(800);
    pruef(thema + ": startet im passenden Zahlenraum", await p.locator(`.mod [data-z="${raum}"]`).evaluate(e => e.matches('.an,[aria-pressed="true"]'))); await bild(p, "mediathek-" + raum);
    await p.fill(".mod .sw-wahl input", zahl); await p.keyboard.press("Enter"); await p.waitForTimeout(900);
    await p.click(".mod-kn [data-tafel]"); await p.waitForSelector(".kw-mo .sw-wahl input", { timeout: 60000 }); await p.waitForTimeout(900); pruef(thema + ": an der Tafel liegt dieselbe Zahl", await p.inputValue(".kw-mo .sw-wahl input") === zahl); await bild(p, "tafel-" + raum); await p.context().close();
  };
  const baustein = async () => {
    const p = await auf("#/arbeitsblatt", 1440, 900); await p.waitForSelector("#abBib .ab-bib-el", { state: "attached", timeout: 60000 }); await p.waitForTimeout(1000);
    const r = await p.evaluate(() => {
      const doc = typeof ABSpeicher.aktuell === "function" ? ABSpeicher.aktuell() : ABSpeicher.aktuell, B = AB.B.wuerfelmaterial, aus = [], wert = n => n.reduce((s, k, e) => s + k * 10 ** e, 0);
      const zeichne = (d, w, loes) => AB.rendere(d, { ...AB.ctxBaustein(AB.ctxBasis(doc), d, w), loes }, 1), mess = document.createElement("div"); document.body.append(mess);
      for (const stellen of ["ZE", "HZE", "THZE", "ZTTHZE", "HTZTTHZE"]) for (const modus of ["lesen", "zeichnen", "buendeln", "vergleichen", "teile"]) for (const w of [180, 86]) for (const gr of ["k", "g"]) for (const bild of ["3d", "strich"]) {
        const d = { typ: "wuerfelmaterial", ...B.neu(), id: "p" + aus.length, stellen, modus, gr, bild, mio: true }; B.gen(d); const r = zeichne(d, w, true); let fehl = /NaN|undefined|Infinity/.test(r.svg) ? "NaN" : "";
        mess.innerHTML = `<svg viewBox="0 0 ${w} ${r.h}" width="${w}" height="${r.h}">${r.svg}</svg>`; const q = mess.firstChild.getBBox(); if (q.x < -1.5 || q.x + q.width > w + 1.5 || q.y + q.height > r.h + 1.5) fehl += ` ragt hinaus ${q.x} ${q.x + q.width}/${w} ${q.y + q.height}/${r.h}`;
        if (modus === "buendeln" && !d.items.every(i => i.n.some(k => k > 9))) fehl += " nichts zu bündeln"; if (modus === "zeichnen" && !zeichne(d, w, false).svg.includes(AB.zahl(wert(d.items[0].n)))) fehl += " Zahl fehlt";
        if (modus === "vergleichen" && d.items.filter(i => wert(i.n) === wert(i.b)).length > 1) fehl += " zu oft gleich"; if (fehl) aus.push([stellen, modus, w, gr, bild, fehl].join(" ")); else aus.push("");
      }
      const d = { typ: "wuerfelmaterial", ...B.neu(), id: "e", eigWm: "352, 407, 9999" }; B.gen(d); const fehl = B.eigen.apply(d); mess.remove(); return { aus, eigen: d.items.map(i => wert(i.n)).join(), fehl: fehl.join() };
    });
    const f = r.aus.filter(Boolean); pruef(`Baustein: ${r.aus.length} Fassungen passen aufs Blatt`, !f.length, f.slice(0, 12).join("\n   ")); pruef("Baustein: eigene Zahlen, zu große wird gemeldet", r.eigen === "352,407" && r.fehl === "9999", r.eigen + " / " + r.fehl); await p.context().close();
  };
  const los = [() => legen("tafel", 1366, 768), () => legen("handy", 390, 844, true), ...["lesen100", "buendeln100", "legen100", "lesen1000", "buendeln1000", "legen1000", "buendeln1000000"].map(a => () => raetsel(a)), () => themen("zahlenraum-100", 100, "64"), () => themen("zahlenraum-1000", 1000), () => themen("zahlenraum-million", 1000000), baustein];
  for (let i = 0; i < los.length; i += 3) for (const e of await Promise.allSettled(los.slice(i, i + 3).map(f => f()))) if (e.status === "rejected") pruef("Ablauf", false, e.reason);
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
