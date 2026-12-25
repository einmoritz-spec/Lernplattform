/* „Natur in Bildern und Tönen“ (js/natur.js): Reiter je Sammlung auf der Themenseite, mit nachgestellten Fotos, Tönen und einer erfundenen Sammlung „Spuren“, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/natur_test.js */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const n = 8000 * 5, TON = Buffer.alloc(44 + n, 128); TON.write("RIFF", 0); TON.writeUInt32LE(36 + n, 4); TON.write("WAVEfmt ", 8); TON.writeUInt32LE(16, 16); TON.writeUInt16LE(1, 20); TON.writeUInt16LE(1, 22);
TON.writeUInt32LE(8000, 24); TON.writeUInt32LE(8000, 28); TON.writeUInt16LE(1, 32); TON.writeUInt16LE(8, 34); TON.write("data", 36); TON.writeUInt32LE(n, 40);
const REH = JSON.parse(fs.readFileSync(path.join(__dirname, "../../daten/arten/tiere.json"))).arten.find(a => a.name === "Reh");
const SPUREN = { titel: "Tierspuren", gruppen: [["tritt", "Trittsiegel"]], arten: [{ ...REH, g: ["tritt"], toene: [], fotos: REH.fotos.map(f => ({ ...f, was: "Trittsiegel" })) }] };
const EINTRAG = `spuren: { reiter: "Spuren", zeichen: ZEICHEN.tier, paar: ["tiere", "voegel"], hin: "Spuren ansehen", knopf: "Tierspuren", kurz: "Tierspuren", ic: "foto", live: false, tier: "Tier", tiere: "Tiere", themen: { "sachunterricht/wald": "", "sachunterricht/tiere-winter": "" } },`;
(async () => {
  const b = await chromium.launch({ args: ["--autoplay-policy=no-user-gesture-required"] });
  const seite = async (weg, { groesse = { width: 1280, height: 860 }, spuren } = {}) => {
    const c = await b.newContext({ viewport: groesse, serviceWorkers: "block" }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.message, false));
    await c.route(u => u.protocol === "https:", r => { const u = r.request().url(); return /inaturalist-open-data|wikimedia/.test(u) ? r.fulfill({ contentType: "image/png", headers: { "Access-Control-Allow-Origin": "*" }, body: BILD }) : /sounds/.test(u) ? r.fulfill({ contentType: "audio/wav", body: TON }) : r.abort(); });
    if (spuren) {
      await c.route("**/daten/arten/spuren.json", r => r.fulfill({ json: SPUREN }));
      await c.route("**/js/artenstimmen.js*", async r => { const a = await r.fetch(), t = await a.text(); return r.fulfill({ response: a, body: /\n  spuren: \{/.test(t) ? t : t.replace("\n  voegel: { reiter", "\n  " + EINTRAG + "\n  voegel: { reiter") }); });
    }
    await p.goto(BASIS + "#/thema/" + weg); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 }); return p;
  };
  const N = "#naturPlatz ", reiter = async p => (await p.locator(N + "[role=tab]").allTextContents()).join(), offen = p => p.locator(N + ".nat-flaeche:not([hidden])").evaluateAll(l => l.map(x => x.dataset.sammlung).join()), ruhe = p => p.waitForTimeout(300);
  const teil1 = (async () => {
    const p = await seite("sachunterricht/wald");
    pruefe("Wald: ein Abschnitt, Pflanzen offen", await p.locator('.abschnitt[data-key="natur"]').count() === 1 && await offen(p) === "pflanzen" && await p.textContent('.abschnitt[data-key="natur"]>h2') === "Natur in Bildern und Tönen");
    await p.locator(N).scrollIntoViewIfNeeded(); await ruhe(p); pruefe("verborgene Reiter laden nichts", await p.locator("#nat-tiere .pfo-chips button, #nat-voegel .pfo-chips button").count() === 0);
    await p.click('[data-nat="voegel"]'); await p.waitForSelector("#nat-voegel .ast-k"); await p.locator("#nat-voegel .ast-spiel svg").first().click(); await p.waitForSelector('#nat-voegel [data-an="true"]');
    await p.focus('[data-nat="voegel"]'); await p.keyboard.press("ArrowLeft"); await ruhe(p);
    pruefe("Pfeiltaste wechselt den Reiter, Ton hört auf", await offen(p) === "tiere" && await p.locator('[data-an="true"]').count() === 0 && await p.evaluate(() => document.activeElement.dataset.nat) === "tiere");
    await p.keyboard.press("End"); pruefe("Ende-Taste: letzter Reiter", await offen(p) === "voegel" && await p.getAttribute('[data-nat="voegel"]', "aria-selected") === "true");
    await p.reload(); await p.waitForSelector(N + "[role=tab]"); pruefe("gewählter Reiter bleibt gemerkt", await offen(p) === "voegel");
  })();
  const teil2 = (async () => {
    const p = await seite("sachunterricht/tiere-winter", { spuren: true }); pruefe("neue Sammlung erscheint von selbst, bei Tiere im Winter vorn", /^Spuren,Tiere/.test(await reiter(p)) && await offen(p) === "spuren");
    await p.locator(N).scrollIntoViewIfNeeded(); await p.click("#nat-spuren .pfo-k"); await p.waitForSelector("#nat-spuren .ast-foto b");
    pruefe("Foto sagt, was es zeigt; kein leerer Tonteil", await p.textContent("#nat-spuren .ast-foto b") === "Trittsiegel" && await p.locator("#nat-spuren .ast-ton").count() === 0 && !/Aufnahme/.test(await p.textContent("#nat-spuren .pfo-fuss")));
    await p.click('#nat-spuren [data-paar="tiere"]'); await p.waitForSelector("#nat-tiere .pfo-seite h3"); pruefe("von der Spur zum Tier", await offen(p) === "tiere" && await p.textContent("#nat-tiere .pfo-seite h3") === "Reh");
    await p.waitForSelector('#nat-tiere [data-paar="spuren"]'); pruefe("und zurück: Knopf ist da", /Spuren ansehen/.test(await p.textContent('#nat-tiere [data-paar="spuren"]')));
  })();
  const teil3 = (async () => {
    for (const [name, groesse] of [["Handy", { width: 390, height: 844 }], ["Tablet", { width: 820, height: 1180 }]]) {
      const p = await seite("sachunterricht/wald", { groesse, spuren: true }); await p.locator(N).scrollIntoViewIfNeeded();
      pruefe(name + ": Reiter passen und sind groß genug zum Tippen", await p.evaluate(() => { const l = document.querySelector(".nat-reiter"); return l.scrollWidth <= l.clientWidth && l.getBoundingClientRect().right <= innerWidth && [...l.children].every(x => x.offsetHeight >= 42); }));
    }
  })();
  await Promise.all([teil1, teil2, teil3]); await b.close();
  console.log(fehler ? fehler + " Fehler" : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
