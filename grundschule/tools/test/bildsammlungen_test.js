/* Feste Sammlungen „Wolken“ und „Verkehrszeichen“ (js/artenstimmen.js, tools/bildsammlungen.py) auf der Themenseite, aufs Arbeitsblatt und an die Tafel, ohne fremde Server.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/bildsammlungen_test.js
   BILDER=<Ordner> legt dort Bildschirmfotos ab. */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "../../");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", ZIEL = process.env.BILDER;
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const FAELLE = [["verkehrszeichen", "schulweg", "Gehweg", "zebrastreifen", "Fußgängerüberweg"], ["verkehrszeichen", "fahrrad", "Radweg", "bahn", ""], ["wolken", "wetter", "Haufenwolke", "amboss", "Gewitterwolke"]];
const DATEN = Object.fromEntries(["wolken", "verkehrszeichen"].map(s => [s, JSON.parse(fs.readFileSync(W + `daten/arten/${s}.json`))]));
(async () => {
  for (const [s, d] of Object.entries(DATEN)) {
    const gr = new Set(d.gruppen.map(g => g[0])), alle = d.arten.flatMap(a => a.fotos);
    const schlecht = d.arten.filter(a => !a.x || !a.latein || !a.g.length || a.g.some(g => !gr.has(g)) || !a.fotos.length || a.fotos.some(f => !f.w || !/^(CC0|CC BY(-SA)? \d\.\d.*|gemeinfrei)$/.test(f.l) || !f.o.startsWith("https://commons.wikimedia.org/") || !fs.existsSync(W + "bilder/" + f.n))).map(a => a.name);
    pruefe(`${s}: jeder Eintrag mit Text, Bild, Urheber, Lizenz und Original ${schlecht}`, d.arten.length > 0 && !schlecht.length);
    pruefe(`${s}: keine Gruppe leer, nichts doppelt`, [...gr].every(g => d.arten.some(a => a.g.includes(g))) && new Set(d.arten.map(a => a.latein)).size === d.arten.length && new Set(alle.map(f => f.n)).size === alle.length);
  }
  const b = await chromium.launch();
  const seite = async (thema, viewport, dunkel) => {
    const c = await b.newContext({ viewport, serviceWorkers: "block", colorScheme: dunkel ? "dark" : "light", deviceScaleFactor: ZIEL ? 2 : 1 }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => r.abort());
    await p.goto(BASIS + "#/thema/sachunterricht/" + thema); await p.waitForSelector(".med", { timeout: 30000 }); return p;
  };
  const hin = async (p, s) => { const r = p.locator(`[data-med=${s}]`); if (await r.count()) await r.click(); await p.evaluate(() => document.querySelector(".med").scrollIntoView()); await p.waitForSelector(`#med-${s} .ast-k`); };
  const foto = async (p, s, name) => { if (ZIEL) { await p.waitForTimeout(700); await p.locator(s).screenshot({ path: path.join(ZIEL, name + ".png") }); } };
  for (const [s, thema, name, wort, treffer] of FAELLE) {
    if (!DATEN[s].arten.length) continue;
    const E = `#med-${s} `, p = await seite(thema, { width: 1280, height: ZIEL ? 1300 : 900 }); await hin(p, s); await foto(p, ".med", thema + "-uebersicht");
    pruefe(`${thema}: Bilder laden`, await p.waitForFunction(E => { const l = [...document.querySelectorAll(E + ".pfo-bild img")].slice(0, 4); return l.length && l.every(i => i.complete && i.naturalWidth > 20); }, E, { timeout: 8000 }).then(() => true, () => false));
    await p.fill(".med-suche input", wort); await p.waitForTimeout(900); pruefe(`${thema}: Suchwort „${wort}“ findet etwas`, await p.locator(E + ".ast-k").count() > 0 && (await p.textContent(E + ".pfo-raster")).includes(treffer));
    await p.fill(".med-suche input", name); await p.waitForTimeout(900); if (await p.locator(E + ".ast-text").count() === 0) await p.locator(E + ".pfo-k").filter({ has: p.locator("b", { hasText: new RegExp(`^${name}$`) }) }).click(); await p.waitForSelector(E + ".ast-text");
    const a = DATEN[s].arten.find(a => a.name === name);
    pruefe(`${thema}: Text und Nachweis in der Großansicht`, await p.textContent(E + ".ast-text") === a.x && (await p.textContent(E + ".ast-foto")).includes(a.fotos[0].l) && await p.locator(E + ".ast-ton").count() === 0); await foto(p, ".med", thema + "-gross");
    await p.click(E + ".pfo-buehne [data-nimm]"); await p.waitForSelector(E + ".pfo-buehne .an"); const l = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bild"));
    pruefe(`${thema}: aufs Blatt, mit Quelle`, l.length === 1 && l[0].src.startsWith("data:image/") && l[0].bq.w === a.fotos[0].w && l[0].bq.u === a.fotos[0].o);
    await p.click(E + ".pfo-buehne [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe(`${thema}: an die Tafel, mit Nachweis`, await p.textContent(".kw-bi-titel") === name && /commons\.wikimedia\.org/.test(await p.textContent(".kw-bi-nachweis"))); if (ZIEL) { await p.waitForTimeout(800); await p.screenshot({ path: path.join(ZIEL, thema + "-tafel.png") }); }
    await p.click('[data-t="wahl"]'); await p.click(`.kw-bi-quellen [data-fremd="artenstimmen-${s}"]`); await p.waitForSelector("#artenstimmen .ast-k"); pruefe(`${s}: steht im Tafeltool zur Wahl`, true);
    if (ZIEL) { await p.goto(BASIS + "#/arbeitsblatt"); await p.waitForTimeout(2500); await p.screenshot({ path: path.join(ZIEL, thema + "-blatt.png") }); }
    await p.context().close();
    for (const [g, w, h] of [["Handy", 390, 844], ["Tablet", 820, 1180]]) {
      const q = await seite(thema, { width: w, height: h }, g === "Tablet"); await hin(q, s); await foto(q, ".med", `${thema}-${g}`); await q.locator(E + ".pfo-k").first().click(); await q.waitForSelector(E + ".ast-text"); await foto(q, ".med", `${thema}-${g}-gross`);
      pruefe(`${thema}, ${g}: nichts ragt aus dem Kasten`, await q.evaluate(E => { const k = document.querySelector(E + ".pfo.ein"), r = k.getBoundingClientRect().right; return r <= innerWidth && [...k.querySelectorAll(".pfo-buehne, .pfo-tun .knopf, .ast-foto, .ast-text")].every(x => x.getBoundingClientRect().right <= r + 1); }, E));
      await q.context().close();
    }
  }
  await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
