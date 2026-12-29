/* Spiele und Unterrichtsideen auf Themenseiten: Seitenangabe steht am Eintrag, Klick auf ein Spiel öffnet seine Quelle.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/thema_eintraege_test.js
   Anderer Server (z. B. mit den geschützten Dateien): BASIS=http://localhost:8766 */
const { chromium } = require("playwright");
const fs = require("fs"), path = require("path");
const BASIS = process.env.BASIS || "http://localhost:8765", W = +process.env.ARBEITER || 3;
const index = JSON.parse(fs.readFileSync(path.join(__dirname, "../../daten/index.json"), "utf8"));
const themen = (Array.isArray(index) ? index : index.themen).map(t => `${t.fach}/${t.id}`);

(async () => {
  const b = await chromium.launch(), fehler = [], summe = { spiele: 0, spieleQuelle: 0, zeilen: 0, zeilenQuelle: 0 };
  const seite = async breite => {
    const c = await b.newContext({ viewport: { width: breite, height: 900 }, serviceWorkers: "block" }), p = await c.newPage(); await p.addInitScript(() => { if (location.protocol !== "about:") localStorage.setItem("gsp.faecherAn", '["musik","kunst","englisch"]'); });   // auch die anfangs ausgeschalteten Fächer
    p.on("pageerror", e => fehler.push(`${p.url().split("#")[1]}: ${e.message}`));
    await p.goto(BASIS + "/grundschule/index.html"); await p.waitForSelector("#kopf");
    return p;
  };
  const reihe = [...themen];
  const lauf = async breite => {
    const p = await seite(breite);
    for (let k; (k = reihe.shift());) {
      await p.evaluate(z => { document.querySelector("#mitLeiste")?.remove(); location.hash = "#/thema/" + z; }, k);
      await p.waitForSelector("#mitLeiste .abschnitt", { state: "attached" });
      const r = await p.evaluate(() => {
        const alle = s => [...document.querySelectorAll(s)], aus = [];
        if (alle('.abschnitt[data-key="spiele"] .quellen-oben').some(o => document.querySelector('.abschnitt[data-key="spiele"] ul'))) {
          const o = alle('.abschnitt[data-key="spiele"] .quellen-oben .quelle').filter(q => (q.dataset.ziele || "").split(" ").some(z => document.querySelector(`li[data-b="${z}"]`)));
          if (o.length) aus.push("Angabe eines Spiels steht noch oben");
        }
        const sp = alle('.abschnitt[data-key="spiele"] ul.zeilen > li'), iz = alle('.abschnitt[data-key="ideen"] .iz');
        sp.filter(l => l.querySelector(".quelle") && !l.classList.contains("mit-quelle") && window.Hefte?.frei()).forEach(l => aus.push("nicht anklickbar: " + l.textContent.slice(0, 40)));
        iz.filter(z => z.querySelector(".iz-text > .quellen-am:last-child")).forEach(z => aus.push("Angabe im gekürzten Text: " + z.textContent.slice(0, 40)));
        return { aus, n: [sp.length, sp.filter(l => l.classList.contains("mit-quelle")).length, iz.length, iz.filter(z => z.querySelector(".quelle")).length] };
      });
      r.aus.forEach(a => fehler.push(`${k}: ${a}`));
      ["spiele", "spieleQuelle", "zeilen", "zeilenQuelle"].forEach((x, i) => summe[x] += r.n[i]);
    }
    await p.context().close();
  };
  await Promise.all(Array.from({ length: W }, (_, i) => lauf(i % 2 ? 390 : 1280)));

  /* Klick auf den Text eines Spiels öffnet genau dessen Quelle, Klick auf die Angabe nur einmal */
  const p = await seite(1280);
  await p.evaluate(() => { location.hash = "#/thema/mathe/zahlenraum-1000?abschnitt=spiele"; });
  await p.waitForSelector("li.mit-quelle:visible");
  await p.evaluate(() => { window._auf = []; window.PdfLeser = { oeffne: o => _auf.push([o.url || "", o.seite]), kontextVon: () => "", vorladen() { } }; window.open = u => { _auf.push([u, 0]); }; });
  for (const [name, soll] of [["Große Hausnummern", "padbenz21"], ["Größte Zahl:", "zahlenlegen"]]) {
    const li = p.locator("li.mit-quelle", { hasText: name });
    for (const ziel of [li.locator("strong"), li.locator(".quelle").first()]) {
      await p.evaluate(() => { _auf.length = 0; }); await ziel.click(); await p.waitForFunction(() => _auf.length, null, { timeout: 5000 }).catch(() => { });
      await p.waitForTimeout(150);
      const auf = await p.evaluate(() => _auf);
      if (auf.length !== 1 || !auf[0][0].toLowerCase().includes(soll)) fehler.push(`${name}: geöffnet ${JSON.stringify(auf)} statt ${soll}`);
    }
  }
  await b.close();
  console.log(summe); fehler.forEach(f => console.log("FEHLER", f));
  console.log(fehler.length ? `${fehler.length} Fehler` : `ok, ${themen.length} Themen`); process.exit(fehler.length ? 1 : 0);
})();
