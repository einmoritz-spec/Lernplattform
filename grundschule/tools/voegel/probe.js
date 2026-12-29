/* Einzelne Ansichten zeichnen: node probe.js <liste.js> [ordner der Werkstatt]
   liste.js exportiert [{ id, aus, px, haltung, blick, art }]. haltung wird auf haltungen.sitz oder .ruhe gelegt, art überschreibt die Beschreibung der Art. Durchsichtiger Hintergrund. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const ort = path.resolve(process.argv[3] || __dirname), L = require(path.resolve(process.argv[2])), teil = (process.argv[4] || "0/1").split("/").map(Number), liste = L.filter((_, i) => i % teil[1] === teil[0]); if (!liste.length) return;
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", e.message, e.stack)); p.on("console", m => /GPU stall/.test(m.text()) || console.log(m.text()));
  await p.goto("file://" + path.join(ort, "seite.html")); for (const f of require(path.join(ort, "laden.js")).dateien([...new Set(liste.map(l => l.id))])) await p.addScriptTag({ path: f });
  for (const l of liste) { const url = await p.evaluate(l => {
    window.VO = window.VO || {}; const px = l.px || 800, s = l.ueber || 2, k = l.id + JSON.stringify(l.art || 0) + (l.dichte || 1); const a = l.art ? abart(ARTEN[l.id], l.art) : ARTEN[l.id]; const v = VO[k] || (VO[k] = new Vogel(a, l.dichte || 1));
    if (!window.BU || BU.px !== px * s) window.BU = new Buehne(px * s); const h = { ...(l.basis ? a.haltungen[l.basis] : a.haltungen.sitz || a.haltungen.ruhe), ...l.haltung }; if (l.schlag !== undefined) h.fluegel = schlag(l.schlag, a.schlag);
    const bl = { cm: a.laenge * 1.2, ...l.blick }; if (l.kopfnah) { bl.cm = v.kopf.r * l.kopfnah; bl.drehpunkt = [v.kopf.x + v.kopf.r * .5, v.kopf.y - v.kopf.r * .2, 0]; } return klein(BU.male(v.bauen(h), bl), px).toDataURL();
  }, l); fs.mkdirSync(path.dirname(l.aus), { recursive: true }); fs.writeFileSync(l.aus, Buffer.from(url.split(",")[1], "base64")); }
  await b.close();
})();
