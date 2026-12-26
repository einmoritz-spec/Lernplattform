/* Detailfenster am Handy: jedes Fenster lässt sich mit dem Finger bis zum Ende rollen, schneidet nichts ab und füllt den Bildschirm, wo es soll.
   Aufruf: node grundschule/tools/test/detailfenster_handy_test.js [Ordner für Screenshots]
   Startet selbst einen Server; privates Repo daneben oder in LP_HEFTE. */
const { chromium } = require("playwright"), http = require("http"), fs = require("fs"), path = require("path");
const REPO = path.resolve(__dirname, "../../.."), PRIVAT = path.join(process.env.LP_HEFTE || path.join(REPO, "../lernplattform-privat"), "dateien"), AUS = process.argv[2];
const MIME = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".json": "application/json", ".webp": "image/webp", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2" };
let gut = 0, fehler = 0;
const ok = (was, ja, info) => { if (ja) { gut++; return; } fehler++; console.log("FEHLER " + was + (info === undefined ? "" : " " + JSON.stringify(info))); };
const server = http.createServer((q, a) => {
  let u = decodeURIComponent(q.url.split("?")[0]); if (u.endsWith("/")) u += "index.html";
  const d = [path.join(PRIVAT, u), path.join(REPO, u)].find(f => fs.existsSync(f) && fs.statSync(f).isFile());
  if (!d) { a.writeHead(404); return a.end(); }
  a.writeHead(200, { "Content-Type": MIME[path.extname(d)] || "application/octet-stream" }); fs.createReadStream(d).pipe(a);
});
/* Der Zeitschriftenbeitrag steht für die Hefte ohne PDF, die anderen öffnen den Leser. Name, Seite, was angetippt wird (leer: die Adresse öffnet das Fenster), Fenster, Kasten darin, füllt den Bildschirm */
const FENSTER = [
  ["Ritual", "#/gestalten/klassenleben/ruhe/ruecken-spueren", "", ".kl-pop.da", ".kl-box", true],
  ["Spiel aus der Liste", "#/gestalten/klassenleben/spiele", "a.kl-k", ".kl-pop.da", ".kl-box", true],
  ["Tierart", "#/thema/sachunterricht/voegel", ".arb-k", ".arb-detail", ".arb-detail", true],
  ["Zeitschriftenbeitrag", "#/zeitschriften/pg-2025-4", '[data-zs^="pg-2025-4|"]', "#zsDetail", "#zsInhalt", false],
  ["Spiel zum Thema", "#/thema/sachunterricht/wald", ".spiel-raster > .spiel", "#spielDetail", "#spielInhalt", false],
  ["Druckfenster", "#/gestalten/ausdrucken", ".dm-karte", ".dm-pop", ".dm-box", true],
  ["Info", "#/", "#kInfo", "#info", "#infoInhalt", false],
];
(async () => {
  await new Promise(r => server.listen(0, r));
  const br = await chromium.launch(), basis = `http://localhost:${server.address().port}/grundschule/`;
  const pruefe = async ([name, seite, tippen, fenster, kasten, voll]) => {
    const c = await br.newContext({ viewport: { width: 390, height: 740 }, isMobile: true, hasTouch: true, serviceWorkers: "block", ...(AUS ? { deviceScaleFactor: 2 } : {}) }), p = await c.newPage(), cdp = await c.newCDPSession(p);
    p.setDefaultTimeout(15000); p.on("pageerror", e => ok(name + ": Skriptfehler", false, e.message));
    await p.addInitScript(() => { let H; Object.defineProperty(window, "Hefte", { configurable: true, get: () => H, set: h => { H = h; h.frei = () => true; } }); });
    const wisch = async (y, weg) => {
      const t = (type, touchPoints) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
      await t("touchStart", [{ x: 195, y }]);
      for (let i = 1; i <= 8; i++) { await t("touchMove", [{ x: 195, y: y - weg * i / 8 }]); await p.waitForTimeout(16); }
      await t("touchEnd", []); await p.waitForTimeout(250);
    };
    try {
      await p.goto(basis + seite);
      if (tippen) { await p.waitForSelector(tippen, { state: "attached" }); await p.waitForTimeout(500); await p.locator(tippen).first().evaluate(e => { e.scrollIntoView({ block: "center" }); e.click(); }); }
      await p.waitForSelector(fenster, { state: "visible" }); await p.waitForTimeout(700);
      const mass = () => p.evaluate(([f, k]) => {
        const F = document.querySelector(f), K = document.querySelector(k), r = K.getBoundingClientRect(), alle = [F, ...F.querySelectorAll("*")];
        const roller = alle.filter(e => /auto|scroll/.test(getComputedStyle(e).overflowY) && e.scrollHeight > e.clientHeight + 4 && e.clientHeight > 150).sort((a, b) => b.clientHeight - a.clientHeight)[0], q = roller?.getBoundingClientRect();
        return { oben: Math.round(r.top), unten: Math.round(r.bottom), hoch: innerHeight, abgeschnitten: /hidden|clip/.test(getComputedStyle(K).overflowY) && K.scrollHeight > K.clientHeight + 4 ? [K.clientHeight, K.scrollHeight] : null,
          rollt: roller ? [Math.round(roller.scrollTop), roller.scrollHeight - roller.clientHeight] : null, mitte: q ? (Math.max(q.top, 0) + Math.min(q.bottom, innerHeight)) / 2 : 0, seite: Math.round(scrollY) };
      }, [fenster, kasten]);
      const vor = await mass(); if (AUS) await p.screenshot({ path: path.join(AUS, name.replace(/ /g, "-") + "-oben.png") });
      ok(name + ": nichts abgeschnitten", !vor.abgeschnitten, vor);
      if (voll) ok(name + ": füllt den Bildschirm", vor.oben <= 0 && vor.unten >= vor.hoch, vor);
      ok(name + ": passt oder rollt", vor.unten <= vor.hoch + 1 || vor.rollt, vor);
      if (vor.rollt) {
        const weit = Math.min(vor.rollt[1], 2500); let jetzt = vor;
        for (let i = 0; i < 20 && jetzt.rollt[0] < weit - 2; i++) { await wisch(vor.mitte + 100, 200); jetzt = await mass(); }
        ok(name + ": rollt mit dem Finger bis zum Ende", jetzt.rollt[0] >= weit - 2, jetzt); ok(name + ": Seite dahinter bleibt stehen", jetzt.seite === vor.seite, [vor.seite, jetzt.seite]);
        if (AUS) await p.screenshot({ path: path.join(AUS, name.replace(/ /g, "-") + "-unten.png") });
      }
      console.log("geprüft:", name, vor.rollt ? "(rollt " + vor.rollt[1] + ")" : "(passt)");
    } catch (e) { ok(name + ": geöffnet", false, e.message.split("\n")[0]); }
    await c.close();
  };
  const rest = [...FENSTER]; await Promise.all([1, 2, 3].map(async () => { while (rest.length) await pruefe(rest.shift()); }));
  await br.close(); server.close(); console.log(fehler ? `${fehler} Fehler, ${gut} gut` : `alles in Ordnung (${gut})`); process.exit(fehler ? 1 : 0);
})();
