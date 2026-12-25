/* Datenbanken beim Bildeinfügen (js/bilddatenbanken.js, js/bildbrowser.js) im Arbeitsblatt und im Tafeltool, ohne Netz.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/bilddatenbanken_test.js */
const { chromium } = require("playwright");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
const BILD = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");
const KOPF = { "Access-Control-Allow-Origin": "*" };
/* Klexikon: ein Artikel „Burg“ mit zwei Bildern, zu einem fehlt der Urheber */
const bild = n => `<figure><a href="/wiki/Datei:${n}.jpg"><img src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/${n}.jpg/330px-${n}.jpg" data-file-width="2000" data-file-height="1500"></a><figcaption>${n} im Bild</figcaption></figure>`;
const klexikon = u => {
  const p = u.searchParams;
  if (p.get("action") === "parse") return { parse: { title: "Burg", text: `<div class="mw-parser-output"><p>Eine Burg ist ein Haus.</p>${bild("Wartburg")}${bild("Ohneurheber")}</div>` } };
  if (p.get("prop") === "imageinfo") return { query: { pages: [{ title: "Datei:Wartburg.jpg", imageinfo: [{ descriptionurl: "https://commons.wikimedia.org/wiki/File:Wartburg.jpg", extmetadata: { Artist: { value: "Eva Test" }, LicenseShortName: { value: "CC BY 4.0" } } }] }] } };
  return { query: { pages: /^burg/i.test(p.get("gpssearch") || p.get("gsrsearch") || "") ? [{ title: "Burg", index: 1, extract: "Eine Burg ist ein Haus." }] : [] } };
};
(async () => {
  const b = await chromium.launch();
  const kontext = async (o = {}) => {
    const c = await b.newContext({ viewport: { width: 1280, height: 860 }, serviceWorkers: "block", ...o }), p = await c.newPage();
    p.on("pageerror", e => pruefe("kein Skriptfehler: " + e.stack, false));
    await c.route(/^https:\/\//, r => { const u = new URL(r.request().url()); return u.hostname === "klexikon.zum.de" ? r.fulfill({ headers: KOPF, json: klexikon(u) }) : /\.(jpe?g|png)$/i.test(u.pathname) ? r.fulfill({ headers: KOPF, contentType: "image/png", body: BILD }) : r.abort(); });
    /* freigeschaltet, damit auch die Fotos von Botanikus dabei sind; die Suche dort antwortet nicht */
    await c.route("http://localhost:8799/**", r => r.fulfill({ status: 502, headers: { ...KOPF, "Access-Control-Allow-Headers": "Authorization" } }));
    await c.addInitScript(() => { localStorage.setItem("lernplattform:hefte-server", "http://localhost:8799"); localStorage.setItem("lernplattform:hefte", "test"); });
    return [p, c];
  };
  const blattMitBild = async p => {
    await p.goto(BASIS + "#/thema/sachunterricht/wald"); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    await p.evaluate(async () => { await Portal.blattKern(); const d = ABSpeicher.aktuell(); d.bs.push(AB.vorschlagBaustein({ typ: "bild", d: {} })); ABSpeicher.speichere(d); location.hash = "#/arbeitsblatt"; });
    await p.waitForSelector('[data-bildwahl="src"]', { state: "attached", timeout: 30000 });
    if (await p.evaluate(() => matchMedia("(hover:none)").matches)) { for (let i = 0; i < 6 && !await p.locator(".bb-fenster").count(); i++) { const g = p.locator('[data-a="galerie"]:visible'); await (await g.count() ? g.first() : p.locator('[data-bildwahl="src"]').first()).tap({ force: true }); await p.waitForTimeout(700); } return p.waitForSelector('.bb-ordner[data-k="db"]'); }
    await p.locator('[data-bildwahl="src"]').first().click({ force: true });
    await p.waitForSelector('.bb-ordner, [data-a="galerie"]', { state: "attached" }); if (!await p.waitForSelector(".bb-ordner", { timeout: 2500 }).catch(() => null)) await p.locator('[data-a="galerie"]').first().evaluate(k => k.click());
    await p.waitForSelector('.bb-ordner[data-k="db"]');
  };
  const suche = async (p, q) => { await p.fill(".bb-suche input", q); await p.waitForFunction(() => document.querySelector(".bb-warte")); await p.waitForFunction(() => !document.querySelector(".bb-warte")); };
  const titel = p => p.locator(".bb-bild figcaption").allTextContents(), zahl = (p, f) => p.locator(`[data-filter="${f}"] i`).first().textContent().then(Number);
  const block = p => p.evaluate(() => ABSpeicher.aktuell().bs.find(x => x.typ === "bild"));

  const teil1 = (async () => {
    const [p] = await kontext(); await blattMitBild(p);
    pruefe("Datenbanken stehen gleich hinter den Themen", (await p.locator(".bb-baum .bb-name").allTextContents())[1] === "Datenbanken" && await p.locator('[data-fremd]:not([data-fremd="meine"])').count() === 0);
    await suche(p, "Reh"); let t = await titel(p);
    pruefe("Suche: Reh aus zwei Sammlungen und von der Plattform auf einer Seite", t[0] === "Reh" && t.some(x => /Abdruck/.test(x)) && await zahl(p, "app") > 0 && await p.locator(".bb-ug").count() > 1);
    await suche(p, "Eiche"); t = await titel(p); pruefe("„Eiche“ zeigt vorn Eichen, nicht Eichhörnchen oder Blindschleichen: " + t[0], /[Ee]iche\b/.test(t[0]) && !t.some(x => /Blind/.test(x)));
    await suche(p, "Rinde"); t = await titel(p); pruefe("„Rinde“ zeigt vorn Rinde, kein Rind: " + t[0], /Rinde/.test(t[0]));
    await suche(p, "Frösche"); pruefe("„Frösche“ findet den Grasfrosch", (await titel(p)).some(x => /frosch/i.test(x)));
    await suche(p, "Mars"); const app = await zahl(p, "app"); await p.click('[data-filter="app"]'); const l1 = await p.locator(".bb-bild").count(); await p.click('[data-filter="db"]');
    pruefe("Eingrenzen: Zahl und Bilder stimmen", app === l1 && await p.locator(".bb-bild").count() === await zahl(p, "db"));
    await p.click('[data-filter="alles"]');
    await suche(p, "Burg"); t = await titel(p); pruefe("Klexikon: Bild kommt dazu und steht vorn, ohne Urheber keins", t[0] === "Wartburg im Bild" && !t.some(x => /Ohneurheber/.test(x)));
    await p.locator(".bb-lupe").first().click(); pruefe("Vorschau nennt die Quelle", /Quelle: Eva Test, CC BY 4\.0, commons\.wikimedia\.org/.test(await p.textContent(".bb-v-box")));
    await p.click('[data-v="nehmen"]'); await p.waitForFunction(() => ABSpeicher.aktuell().bs.some(x => x.typ === "bild" && x.src)); let x = await block(p);
    pruefe("Bild eingebettet, Quelle dabei", x.src.startsWith("data:image/") && x.bq.w === "Eva Test" && x.bq.l === "CC BY 4.0" && await p.locator(".bb-fenster").count() === 0);
  })();
  const teil2 = (async () => {
    const [p] = await kontext(); await blattMitBild(p);
    await p.click('.bb-ordner[data-k="db"]'); await p.click('.bb-ordner[data-k="db-pilze"]'); pruefe("Pilze: Hinweis steht im Ordner", /Speisepilz/.test(await p.textContent(".bb-hinweis")));
    pruefe("giftige Pilze tragen die Warnung", await p.locator(".bb-bild .bb-warnung").count() > 0);
    await p.keyboard.press("Escape"); pruefe("Esc führt einen Ordner zurück", await p.locator('.bb-ordner[data-k="db-tiere"]').count() === 1);
    await p.click('.bb-ordner[data-k="db-spuren"]'); await p.click('.bb-ordner[data-k="db-spuren-federn"]');
    pruefe("Gruppe „Federn“ zeigt nur Federn", (await titel(p)).length > 5 && (await titel(p)).every(t => /feder/i.test(t)));
    await p.locator(".bb-bild").first().click(); await p.waitForFunction(() => ABSpeicher.aktuell().bs.some(x => x.typ === "bild" && x.src)); pruefe("Tippen fügt ein, mit Quelle", (await block(p)).bq?.a === "netz");
    await p.evaluate(() => { Bildbrowser.oeffnen({ waehlen() {}, fremd: f => { window.F = f.titel; } }); }); await p.waitForSelector('.bb-ordner[data-k="zuletzt"]'); await p.click('.bb-ordner[data-k="zuletzt"]'); await p.locator(".bb-bild").first().click();
    pruefe("„Zuletzt verwendet“ merkt sich Bilder aus Datenbanken", /Feder/i.test(await p.evaluate(() => window.F || "")));
    await p.evaluate(() => Bildbrowser.oeffnen({ waehlen() {} })); await p.waitForSelector(".bb-ordner"); await p.fill(".bb-suche input", "Reh"); await p.waitForSelector(".bb-bild");
    pruefe("ohne „fremd“ bleibt der Browser wie bisher", await p.locator('[data-k="db"]').count() === 0 && await p.isHidden(".bb-filter"));
  })();
  const teil3 = (async () => {
    const [p, c] = await kontext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    await c.route("**/daten/arten/tiere.json", r => r.abort());
    await blattMitBild(p); await suche(p, "Amsel"); pruefe("Handy: fällt eine Sammlung aus, geht der Rest", (await titel(p))[0] === "Amsel");
    pruefe("Handy: nichts ragt heraus", await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth && [...document.querySelectorAll(".bb-bild, .bb-alle")].every(x => x.getBoundingClientRect().right <= innerWidth + 1)));
  })();
  const teil4 = (async () => {
    const [p] = await kontext(); await p.goto(BASIS + "#/thema/sachunterricht/voegel"); await p.waitForSelector('.abschnitt[data-key="sachinfo"]', { timeout: 30000 });
    await p.evaluate(() => TafelBild.senden({ src: "icon.svg", titel: "x", quelle: "" })); await p.click('[data-t="wahl"]'); await p.click('[data-q="alle"]'); await p.waitForSelector('.bb-ordner[data-k="db"]');
    await suche(p, "Amsel"); await p.locator(".bb-bild").first().click(); await p.waitForFunction(() => document.querySelector(".kw-bi-titel")?.textContent === "Amsel");
    pruefe("Tafel: Bild mit Nachweis und Stimme", await p.isVisible(".kw-bi-nachweis") && await p.locator('[data-t="ton"]').count() === 1);
  })();
  await Promise.all([teil1, teil2, teil3, teil4].map((t, i) => t.catch(e => pruefe("Teil " + (i + 1) + ": " + e.message.slice(0, 400), false)))); await b.close();
  console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
