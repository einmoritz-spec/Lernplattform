/* Beispielstunden (daten/beispielstunden/<fach>/<id>.json, weitere Stunden <id>-2.json bis <id>-9.json): Arbeitsmappen erzeugen, prüfen, Arbeitsblätter als Bild ausgeben, Verzeichnis bauen.
   Server: im Ordner des Repos  python3 -m http.server 8765      (anderer Ort: Umgebungsvariable BASIS)
   node tools/beispielstunden/werkzeug.js mappen <Ordner> [thema …]     je Thema eine .md mit Sachinfo samt Quellenmarken, Lehrplan, Vorschlägen; dazu bausteine.md
   node tools/beispielstunden/werkzeug.js pruefen <thema …|alle> [--bilder <Ordner>]
   node tools/beispielstunden/werkzeug.js fest <thema …|alle>            zufällig Erzeugtes (Mischungen, Aufgaben) festschreiben, damit jedes Laden dasselbe Blatt ergibt; als letzten Schritt
   node tools/beispielstunden/werkzeug.js index                          daten/beispielstunden.json und daten/arbeitsblaetter.json neu schreiben
   Blätter der Themenseiten (daten/arbeitsblaetter/<fach>/<id>.json, Regeln in plan/ARBEITSBLAETTER_THEMA_PLAN.md): pruefen und fest mit „ab:“ vor dem Thema,
   z. B. pruefen ab:mathe/geld --bilder <Ordner>, alle zusammen mit pruefen ab:alle */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const WURZEL = path.resolve(__dirname, "../.."), DATEN = path.join(WURZEL, "daten/beispielstunden");
const BASIS = process.env.BASIS || "http://localhost:8765/grundschule/index.html";
const lies = f => JSON.parse(fs.readFileSync(f, "utf8"));
const BLAETTER = path.join(WURZEL, "daten/arbeitsblaetter"), eigen = t => t.startsWith("ab:"), datei = t => eigen(t) ? path.join(BLAETTER, t.slice(3) + ".json") : path.join(DATEN, t + ".json");
const alleBlaetter = () => fs.existsSync(BLAETTER) ? fs.readdirSync(BLAETTER).sort().flatMap(f => fs.readdirSync(path.join(BLAETTER, f)).filter(x => x.endsWith(".json")).sort().map(x => `ab:${f}/${x.slice(0, -5)}`)) : [];
const themen = () => fs.existsSync(DATEN) ? fs.readdirSync(DATEN).sort().flatMap(f => fs.readdirSync(path.join(DATEN, f)).filter(x => x.endsWith(".json")).map(x => x.slice(0, -5)).sort().map(x => `${f}/${x}`)) : [];

async function seite() {
  const br = await chromium.launch(), c = await br.newContext({ viewport: { width: 1300, height: 950 }, serviceWorkers: "block", locale: "de-DE", timezoneId: "Europe/Berlin" }), g = await c.newPage(), fehler = [];
  g.on("pageerror", e => fehler.push(e.message));
  await g.goto(BASIS + "#/gestalten/planung/beispiele"); await g.waitForFunction(() => window.Beispielstunden && window.PL?.C?.Z);
  await g.evaluate(async () => { await Portal.blattKern(); await ZielWerkstatt.laden(); await LernVoraussetzungen.laden(); PL.C.Z.lit ||= await (await fetch("daten/literatur.json")).json(); });
  await g.evaluate(fs.readFileSync(path.join(__dirname, "im_browser.js"), "utf8") + "\n;0");
  return { br, g, fehler };
}

async function mappen(ordner, wahl) {
  const { br, g } = await seite();
  fs.mkdirSync(ordner, { recursive: true }); fs.writeFileSync(path.join(ordner, "bausteine.md"), await g.evaluate(() => BSP.bausteine()));
  const alle = wahl.length ? wahl : await g.evaluate(() => PL.C.Z.index.map(t => t.fach + "/" + t.id));
  for (const t of alle) { const f = path.join(ordner, t + ".md"); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, await g.evaluate(x => BSP.mappe(x), t)); }
  await br.close(); console.log(`${alle.length} Mappen in ${ordner}`);
}

async function pruefen(liste, bilder, fest) {
  /* viele Stunden auf drei Seiten verteilt */
  const teile = liste.length > 12 ? [0, 1, 2].map(i => liste.filter((_, j) => j % 3 === i)) : [liste];
  const schlecht = (await Promise.all(teile.map(l => teil(l, bilder, fest, liste.length < 10)))).reduce((a, b) => a + b, 0);
  console.log(`${liste.length} geprüft, ${schlecht} mit Fehlern`); process.exitCode = schlecht ? 1 : 0;
}
async function teil(liste, bilder, fest, alles) {
  const { br, g, fehler } = await seite(); let schlecht = 0;
  for (const t of liste) {
    let b; fehler.length = 0;
    try { b = lies(datei(t)); } catch (e) { console.log(`✗ ${t}\n   FEHLER ${e.message}`); schlecht++; continue; }
    let r;
    if (eigen(t)) r = await g.evaluate(([t, b]) => BSP.pruefeBlaetter(t, b), [t.slice(3), b]).catch(e => ({ f: ["Absturz: " + e.message], w: [], svg: [] }));
    else {
    /* Teilziele entstehen immer aus ihren vier Teilen (zieleMeta.teile) */
    const z = await g.evaluate(m => (m || []).map(x => x.teile ? ZielWerkstatt.satz({ form: "k", ...x.teile }) : ""), b.plan?.zieleMeta);
    if (z.length && z.every(Boolean) && JSON.stringify(z) !== JSON.stringify(b.plan.ziele)) { b.plan.ziele = z; fs.writeFileSync(path.join(DATEN, t + ".json"), JSON.stringify(b, null, 1) + "\n"); }
    const andere = {}; for (const x of themen()) if (x !== t && x.replace(/-[2-9]$/, "") === b.thema) try { andere[x] = lies(path.join(DATEN, x + ".json")); } catch { }
    r = await g.evaluate(([t, b, a]) => BSP.pruefe(t, b, a), [t, b, andere]).catch(e => ({ f: ["Absturz: " + e.message], w: [], svg: [] }));
    }
    r.f.push(...fehler.map(x => "Seite: " + x)); if (r.f.length) schlecht++;
    if (r.f.length || r.w.length || alles) console.log(`${r.f.length ? "✗" : "✓"} ${t}${r.f.map(x => "\n   FEHLER " + x).join("")}${r.w.map(x => "\n   Hinweis " + x).join("")}`);
    if (fest && !r.f.length) { for (const x of b.blaetter) if (r.fest[x.id]) x.bs = r.fest[x.id]; fs.writeFileSync(datei(t), JSON.stringify(b, null, 1) + "\n"); }
    /* Karten und Texte: ein Satz, je Bild vier Druckseiten nebeneinander; Bilder früherer Läufe vorher weg */
    const vorn = t.replace(/[/:]/g, "-");
    if (bilder && fs.existsSync(bilder)) for (const x of fs.readdirSync(bilder)) if (x.startsWith(vorn + "-") && (eigen(t) ? /^-k\d/.test(x.slice(vorn.length)) : !/^-[2-9]-/.test(x.slice(t.length))) && x.endsWith(".png")) fs.unlinkSync(path.join(bilder, x));
    if (bilder) for (const x of r.karten || []) {
      const f = path.join(bilder, `${t.replace("/", "-")}-karten-${x.name}.png`); fs.mkdirSync(bilder, { recursive: true });
      const k = await g.context().newPage(); await k.setViewportSize({ width: 800, height: 600 });
      await k.goto(new URL("css/planung-karten.css", BASIS).href); await k.setContent(`<base href="${new URL(".", BASIS).href}"><link rel="stylesheet" href="css/app.css"><link rel="stylesheet" href="css/planung-karten.css"><body class="pk-druck"><style>body{display:flex;gap:6mm;background:#999;zoom:.5;width:max-content}section{background:#fff;flex:none;margin:0!important}.pk-seite{width:190mm;height:276mm}.pk-text{width:210mm;min-height:200mm;box-sizing:border-box}</style>${x.html}`, { waitUntil: "load", timeout: 60000 }); await k.evaluate(() => document.fonts.ready);
      const n = await k.evaluate(() => { window.S = [...document.querySelectorAll("section")]; return S.length; });
      for (let i = 0; i < n; i += 4) { const y = i ? f.replace(/\.png$/, `-${i / 4 + 1}.png`) : f; await k.evaluate(a => S.forEach((q, j) => { q.style.display = j >= a && j < a + 4 ? "" : "none"; }), i); await k.screenshot({ path: y, fullPage: true }); console.log("   Bild " + y); }
      await k.close();
    }
    if (bilder) for (const x of r.svg) {
      const f = path.join(bilder, `${vorn}-${x.name}.png`); fs.mkdirSync(bilder, { recursive: true });
      await g.evaluate(async s => { const d = document.createElement("div"); d.id = "bspBild"; d.style.cssText = "position:fixed;left:0;top:0;width:660px;background:#fff;z-index:99999"; d.innerHTML = s; document.body.append(d); d.firstElementChild.style.cssText = "width:660px;height:auto;display:block;fill:revert;stroke:revert;stroke-width:revert;stroke-linecap:revert;stroke-linejoin:revert"; await Promise.all([...d.querySelectorAll("image, img")].map(b => { const u = b.getAttribute("href") || b.getAttribute("xlink:href") || b.src; if (!u) return; const q = new Image(); q.src = u; return q.decode().catch(() => { }); })); await new Promise(f => requestAnimationFrame(() => requestAnimationFrame(f))); }, x.svg);
      await (await g.$("#bspBild")).screenshot({ path: f }); await g.evaluate(() => document.getElementById("bspBild").remove()); console.log("   Bild " + f);
    }
  }
  await br.close(); return schlecht;
}

function index() {
  const l = themen().map(t => { const b = lies(path.join(DATEN, t + ".json")); return { id: t, thema: b.thema, titel: b.titel, kurz: b.kurz, klasse: String(b.klasse), dauer: b.dauer, phasen: b.plan.phasen.map(x => [x.phase, x.min]), blaetter: (b.blaetter || []).length }; });
  fs.writeFileSync(path.join(WURZEL, "daten/beispielstunden.json"), "[\n" + l.map(x => JSON.stringify(x)).join(",\n") + "\n]\n"); console.log(`${l.length} Beispielstunden im Verzeichnis`);
  /* Verzeichnis aller fertigen Blätter je Thema: [Klasse, Name, Herkunft (Stunde oder „ab:thema“), Kennung, Sterne oder basis/erw, Kurztext] */
  const v = {}, sterne = x => x.stufe || [...new Set((x.bs || []).map(y => +y.niveau || 0).filter(Boolean))].sort().join("");
  for (const t of alleBlaetter()) { const b = lies(datei(t)); for (const x of b.blaetter) (v[b.thema] ||= []).push([String(x.klasse), x.name, t, x.id, sterne(x), x.kurz]); }
  for (const t of themen()) { const b = lies(datei(t)); for (const x of b.blaetter || []) if (!x.von) /* übernommenes Blatt der Themenseite steht dort schon */ (v[b.thema] ||= []).push([String(b.klasse), x.name, t, x.id, sterne(x), b.titel]); }
  for (const l of Object.values(v)) l.sort((a, b) => a[0] - b[0]);
  fs.writeFileSync(path.join(WURZEL, "daten/arbeitsblaetter.json"), "{\n" + Object.keys(v).sort().map(k => JSON.stringify(k) + ":" + JSON.stringify(v[k])).join(",\n") + "\n}\n"); console.log(`${Object.values(v).flat().length} Arbeitsblätter zu ${Object.keys(v).length} Themen im Verzeichnis`);
}

(async () => {
  const [was, ...a] = process.argv.slice(2), i = a.indexOf("--bilder"), bilder = i >= 0 ? a.splice(i, 2)[1] : "";
  if (was === "mappen") await mappen(a[0], a.slice(1));
  else if (was === "pruefen") await pruefen(a[0] === "alle" ? themen() : a[0] === "ab:alle" ? alleBlaetter() : a, bilder);
  else if (was === "fest") await pruefen(a[0] === "alle" ? themen() : a[0] === "ab:alle" ? alleBlaetter() : a, "", true);
  else if (was === "index") index();
  else console.log("mappen | pruefen | fest | index");
})().catch(e => { console.error(e); process.exit(1); });
