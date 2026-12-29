/* Seitenangaben an den Überschriften der Sachinfos (kopfBelege in js/app.js) auf allen Themenseiten: keine Seite geht verloren,
   keine steht doppelt, am Handy zugeklappt keine Angabe, offen unter dem Titel, nichts ragt heraus.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/seitenangaben_test.js */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const B = process.argv[2] || "http://localhost:8765/grundschule/index.html", D = path.join(__dirname, "../../daten/themen");
const themen = fs.readdirSync(D).flatMap(f => fs.readdirSync(path.join(D, f)).filter(x => x.endsWith(".json")).map(x => {
  const s = JSON.parse(fs.readFileSync(path.join(D, f, x), "utf8")).abschnitte.filter(a => a.key === "sachinfo");
  return { z: `#/thema/${f}/${x.slice(0, -5)}`, html: s.length === 1 ? s[0].html : "" }; })).filter(t => /<h4/.test(t.html));
let schlecht = 0, seiten = 0;
const ok = (was, ja, info = "") => { if (!ja) { schlecht++; console.log("FEHLER " + was, JSON.stringify(info)); } };

function pruefe(html) {
  const menge = l => { const m = new Set(); l.forEach(a => { const [id, ref] = a.dataset.buch.split("|"); if (!/^\d+$/.test(ref) || !/\d/.test(a.textContent)) { m.add(a.dataset.buch); return; }
    a.textContent.replace(/^S\.\s*/, "").split(",").forEach(x => { const [v, e = v] = x.split(/[–-]/).map(Number); for (let i = v; i <= e; i++) m.add(id + "|" + i); }); }); return [...m].sort().join(); };
  const d = document.createElement("template"); d.innerHTML = html;
  const vor = [...d.content.children].filter(h => h.tagName === "H4"), nach = [...document.querySelectorAll("#a-sachinfo .si-b > h4")], aus = [];
  if (vor.length !== nach.length) return { aus: [["Anzahl", vor.length, nach.length]], n: 0 };
  let n = 0;
  nach.forEach((h, i) => {
    const q = [...h.querySelectorAll(".quelle")], a = menge([...vor[i].querySelectorAll(".quelle")]), z = menge(q), name = h.textContent;
    n += q.length; if (a !== z) aus.push(["Seiten", name, a, z]);
    if (new Set(q.map(x => x.dataset.buch + x.textContent.replace(/^S\.\s*/, ""))).size < q.length) aus.push(["doppelt", name]);
    const box = h.querySelector(".h-q"); if (!box) return;
    const handy = innerWidth <= 700, zu = handy && h.parentElement.classList.contains("zu"), sicht = !!box.getClientRects().length;
    if (zu === sicht) aus.push(["sichtbar", name, zu, sicht]);
    if (!sicht) return;
    const x = box.getBoundingClientRect(), y = h.getBoundingClientRect(), t = h.querySelector(".h-t").getBoundingClientRect();
    if (x.right > y.right + 1 || x.left < y.left - 1) aus.push(["ragt heraus", name]);
    if (handy ? x.top < t.bottom - 1 : !h.classList.contains("viel") && x.left < t.right) aus.push(["Lage", name]);
  });
  return { aus, n };
}

(async () => {
  const b = await chromium.launch();
  const lauf = async (width, liste) => {
    const c = await b.newContext({ viewport: { width, height: 900 }, serviceWorkers: "block" }), p = await c.newPage(); let wo = "";
    await p.route(/\.(webp|png|jpe?g|mp4)(\?|$)/, r => r.abort());
    p.on("pageerror", e => ok(wo + ": Skriptfehler", false, e.message));
    await p.goto(B); await p.waitForTimeout(500);
    for (const t of liste) {
      wo = width + " " + t.z;
      await p.evaluate(z => { document.querySelector("#mitLeiste")?.remove(); sessionStorage.clear(); location.hash = z; }, t.z);
      try { await p.waitForSelector("#a-sachinfo .si-raster h4", { timeout: 8000 }); } catch { ok(wo + ": keine Sachinfos", false); continue; }
      const r = await p.evaluate(pruefe, t.html);
      seiten += r.n; r.aus.forEach(x => ok(wo, false, x));
    }
    await c.close();
  };
  await Promise.all([0, 1, 2].flatMap(n => { const l = themen.filter((_, i) => i % 3 === n); return [lauf(1440, l), lauf(390, l)]; }));
  await b.close();
  console.log(`${themen.length} Themen, ${seiten} Angaben geprüft:`, schlecht ? `${schlecht} Fehler` : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
