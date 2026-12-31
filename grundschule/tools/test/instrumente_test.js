/* Sammlung „Instrumente“ (tools/instrumente.py): Daten, Bilder, Hörbeispiele auf den Musik-Themen, aufs Arbeitsblatt und an die Tafel, ohne fremde Server.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/instrumente_test.js
   BILDER=<Ordner> legt dort Bildschirmfotos ab. */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path"), W = path.join(__dirname, "../../");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/", ZIEL = process.env.BILDER;
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const d = JSON.parse(fs.readFileSync(W + "daten/arten/instrumente.json"));
(async () => {
  const gr = new Set(d.gruppen.map(g => g[0]));
  const schlecht = d.arten.filter(a => !a.latein || !a.g.length || a.g.some(g => !gr.has(g)) || !a.fotos.length || a.fotos.some(f => !f.w || !/^(CC0|CC BY(-SA)? \d\.\d|gemeinfrei)$/.test(f.l) || !f.o.startsWith("https://") || !fs.existsSync(W + "bilder/" + f.n))
    || a.toene.some(t => !t.w || !/^(CC0|CC BY \d\.\d)$/.test(t.l) || !(t.s > 1) || !fs.existsSync(W + t.u))).map(a => a.name);
  pruefe(`jeder Eintrag mit Foto, Urheber, Lizenz und vorhandenen Dateien ${schlecht}`, d.arten.length > 20 && !schlecht.length);
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const seite = async (thema, viewport, dunkel) => {
    const c = await b.newContext({ viewport, serviceWorkers: "block", colorScheme: dunkel ? "dark" : "light", deviceScaleFactor: ZIEL ? 2 : 1 });
    await c.addInitScript(() => localStorage.setItem("gsp.faecherAn", '["musik"]'));
    const p = await c.newPage(); p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => r.abort());
    await p.goto(BASIS + "#/thema/musik/" + thema); await p.waitForSelector(".med", { timeout: 30000 }); return p;
  };
  const E = "#med-instrumente ";
  const hin = async p => { const r = p.locator("[data-med=instrumente]"); if (await r.count()) await r.click(); await p.evaluate(() => document.querySelector(".med").scrollIntoView()); await p.waitForSelector(E + ".ast-k"); };
  const foto = async (p, name) => { if (ZIEL) { await p.waitForTimeout(700); await p.locator(".med").screenshot({ path: path.join(ZIEL, name + ".png") }); } };
  for (const [thema, name] of [["orchester", "Violine (Geige)"], ["band-welt", "Schlagzeug"], ["orff", "Holzblocktrommel"]]) {
    const p = await seite(thema, { width: 1280, height: 1300 }); await hin(p); await foto(p, thema + "-uebersicht");
    pruefe(`${thema}: Bilder laden`, await p.waitForFunction(E => { const l = [...document.querySelectorAll(E + ".pfo-bild img")].slice(0, 6); return l.length && l.every(i => i.complete && i.naturalWidth > 20); }, E, { timeout: 8000 }).then(() => true, () => false));
    await p.locator(E + ".pfo-k").filter({ has: p.locator("b", { hasText: name }) }).first().click(); await p.waitForSelector(E + ".ast-ton");
    await p.click(E + ".ast-ton [data-ton] >> nth=0");
    pruefe(`${thema}: Aufnahme spielt`, await p.waitForFunction(E => document.querySelector(E + ".ast-ton input").value > 0, E, { timeout: 8000 }).then(() => true, () => false));
    await foto(p, thema + "-gross");
    await p.click(E + ".pfo-buehne [data-nimm]"); await p.waitForSelector(E + ".pfo-buehne .an"); const l = await p.evaluate(() => ABSpeicher.aktuell().bs.filter(b => b.typ === "bild"));
    pruefe(`${thema}: aufs Blatt, mit Quelle`, l.length === 1 && l[0].src.startsWith("data:image/") && !!l[0].bq.w);
    await p.click(E + ".pfo-buehne [data-tafel]"); await p.waitForSelector(".kw-bi-rahmen img[src^='data:image/']");
    pruefe(`${thema}: an die Tafel`, (await p.textContent(".kw-bi-titel")).includes(name));
    await p.context().close();
  }
  const q = await seite("orchester", { width: 390, height: 844 }); await hin(q); await q.locator(E + ".pfo-k").first().click(); await q.waitForSelector(E + ".ast-ton"); await foto(q, "Handy-gross");
  pruefe("Handy: nichts ragt aus dem Kasten", await q.evaluate(E => { const k = document.querySelector(E + ".pfo.ein"), r = k.getBoundingClientRect().right; return r <= innerWidth && [...k.querySelectorAll(".pfo-buehne, .ast-ton, .ast-foto")].every(x => x.getBoundingClientRect().right <= r + 1); }, E));
  await b.close(); console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
