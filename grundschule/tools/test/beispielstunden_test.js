/* Beispielstunden: jede Stunde in die Planung übernehmen und als Word-Entwurf erstellen.
   Prüft: alle Angaben kommen an, die Blätter liegen unter „Meine Blätter“, keine Quellenmarke bleibt stehen, der Entwurf enthält Ziele, Sachanalyse und Literatur, Tabellen sind nur im Kopf fett.
   Server: im Ordner des Repos  python3 -m http.server 8765
   Aufruf: node tools/test/beispielstunden_test.js [Thema …]   (ohne Angabe alle) */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), zlib = require("zlib");
const BASIS = "http://localhost:8765/grundschule/index.html", ORDNER = path.join(__dirname, "../../daten/beispielstunden");
const alle = fs.readdirSync(ORDNER).flatMap(f => fs.readdirSync(path.join(ORDNER, f)).map(d => `${f}/${d.replace(".json", "")}`));
const themen = process.argv.length > 2 ? process.argv.slice(2) : alle;
/* word/document.xml und Fußnoten aus einer .docx (ZIP) lesen, roh = mit XML-Auszeichnung */
function docxText(b, roh) {
  let p = b.readUInt32LE(b.lastIndexOf(Buffer.from("PK\x05\x06")) + 16), aus = "";
  while (b.readUInt32LE(p) === 0x02014b50) {
    const nl = b.readUInt16LE(p + 28), name = b.toString("utf8", p + 46, p + 46 + nl), o = b.readUInt32LE(p + 42), gr = b.readUInt32LE(p + 20), art = b.readUInt16LE(p + 10);
    if (/^word\/(document|footnotes)\.xml$/.test(name)) { const s = o + 30 + b.readUInt16LE(o + 26) + b.readUInt16LE(o + 28), r = b.subarray(s, s + gr); aus += (art ? zlib.inflateRawSync(r) : r).toString("utf8"); }
    p += 46 + nl + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  if (roh) return aus;
  return aus.replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, "").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
/* Tabellen, in denen außer der Kopfzeile jeder Text fett ist */
const fetteTabellen = xml => (xml.match(/<w:tbl>.*?<\/w:tbl>/gs) || []).filter(t => t.includes("<w:tblHeader")).filter(t => {
  const laeufe = t.split("<w:tr>").slice(1).filter(z => !z.includes("<w:tblHeader")).flatMap(z => z.match(/<w:r>.*?<\/w:r>/gs) || []).filter(r => /<w:t[ >]/.test(r));
  return laeufe.length && laeufe.every(r => /<w:b(?: (?!w:val="(?:false|0)")[^>]*)?\/>/.test(r));
}).length;
(async () => {
  const br = await chromium.launch(), schlecht = [], offen = themen.slice(); let gut = 0;
  const verz = JSON.parse(fs.readFileSync(ORDNER + ".json", "utf8")).length;
  if (verz !== alle.length) schlecht.push(`Verzeichnis: ${verz} Einträge, ${alle.length} Dateien (werkzeug.js index)`);
  await Promise.all([0, 1, 2, 3].map(async nr => {
    const c = await br.newContext({ serviceWorkers: "block", locale: "de-DE" }), g = await c.newPage(); let skript = [];
    g.on("pageerror", e => skript.push(String(e)));
    await g.goto(BASIS + "#/gestalten/planung/beispiele"); await g.waitForSelector(".pb-karte");
    await g.evaluate(() => ABSpeicher.init());
    await g.evaluate(() => { const alt = URL.createObjectURL; URL.createObjectURL = b => { window.__datei = b; return alt.call(URL, b); }; HTMLAnchorElement.prototype.click = function () { }; });
    for (let t; (t = offen.shift());) {
      const f = [], b = JSON.parse(fs.readFileSync(path.join(ORDNER, t + ".json"), "utf8")); skript = [];
      try {
        const r = await g.evaluate(async ([t, zitat]) => {
          const vor = new Set(ABSpeicher.liste().map(x => x.id)), q = await Beispielstunden.uebernehmen(t), p = PL.P.find(x => x.id === q.id), blaetter = ABSpeicher.liste().filter(x => !vor.has(x.id));
          const refs = p.phasen.flatMap(x => x.medien || []).filter(m => m.typ === "blatt").map(m => m.ref), da = new Set(blaetter.map(x => x.id));
          window.__datei = null; await PlanungEntwurf.erstellen(p, "Test", { vorlage: "th", kuerzel: "initial", zitat });
          const u8 = new Uint8Array(await window.__datei.arrayBuffer()); let s = ""; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode(...u8.subarray(i, i + 32768));
          const aus = { p, n: blaetter.length, fehlt: refs.filter(x => !da.has(x)), docx: btoa(s) };
          PL.P.length = 0; PL.speichern(); for (const x of blaetter.slice()) await ABSpeicher.loesche(x.id); return aus;
        }, [t, gut % 2 ? "apa" : "din"]);
        const p = r.p, x = docxText(Buffer.from(r.docx, "base64"));
        if (p.titel !== b.titel || p.dauer !== b.dauer || p.phasen.length !== b.plan.phasen.length || p.ziele.length !== b.plan.ziele.length) f.push("Angaben unvollständig");
        if (p.phasen.reduce((a, y) => a + y.min, 0) !== b.dauer) f.push("Zeiten passen nicht");
        if (r.n !== b.blaetter.length) f.push(`${r.n} statt ${b.blaetter.length} Blätter`);
        for (const k of ["vorher", "karten"]) if ((p[k] || []).length !== (b.plan[k] || []).length) f.push(`${k}: ${(p[k] || []).length} statt ${(b.plan[k] || []).length}`);
        const kid = new Set((p.karten || []).map(y => y.id)), tot = p.phasen.flatMap(y => y.medien || []).filter(m => m.typ === "karten" && !kid.has(m.ref)); if (tot.length) f.push("Karten im Verlauf fehlen: " + tot.map(m => m.name));
        b.plan.phasen.forEach((y, i) => { if ((y.teile || []).length !== (p.phasen[i]?.teile || []).length) f.push("Gruppen fehlen in: " + y.phase); if ((y.auftrag || []).filter(Boolean).length !== (p.phasen[i]?.auftrag || []).filter(Boolean).length) f.push("Arbeitsauftrag fehlt in: " + y.phase); });
        if (b.plan.reserve && (p.reserve?.phase !== b.plan.reserve.phase || p.reserve?.min !== b.plan.reserve.min || p.reserve?.lehrer !== b.plan.reserve.lehrer)) f.push("Didaktische Reserve unvollständig");
        for (const [k, y] of Object.entries(b.plan.dida || {})) if (p.dida?.[k] !== y) f.push("Didaktische Überlegung fehlt: " + k);
        for (const k of ["notizen", "material", "ziel"]) if (b.plan[k] && !p[k]) f.push(k + " leer");
        if (!p.spalten?.kommentar) f.push("Kommentarspalte ausgeblendet");
        if (r.fehlt.length) f.push("Blatt im Verlauf fehlt: " + r.fehlt);
        if (/\[\[/.test(JSON.stringify({ ...p, belege: 0 }).replace(/:\[\[/g, ""))) f.push("Quellenmarke in der Planung");
        if (/\[\[|undefined|\[object/.test(x)) f.push("Entwurf: " + x.match(/.{0,40}(\[\[|undefined|\[object).{0,40}/)[0]);
        const seite = x.match(/S\.\s*(?:[\w-]+:\d+|\d+\.\d+)/); if (seite) f.push("keine Seitenzahl: " + seite[0]);
        for (const z of p.ziele) if (!x.includes(z.slice(0, 60))) f.push("Ziel fehlt im Entwurf: " + z.slice(0, 60));
        const sa = b.plan.sachanalyse.split("\n").filter(y => /^–/.test(y)).map(y => y.replace(/^–\s*/, "").replace(/\s*\[\[.*/, "").replace(/\*/g, "").slice(0, 45)); for (const y of sa) if (!x.includes(y)) f.push("Sachanalyse fehlt im Entwurf: " + y);
        const fett = fetteTabellen(docxText(Buffer.from(r.docx, "base64"), true)); if (fett) f.push(`${fett} Tabelle(n) im Entwurf komplett fett`);
        if (!/Literatur|Quellen/.test(x)) f.push("Literaturverzeichnis fehlt");
        f.push(...skript);
      } catch (e) { f.push(String(e.stack || e).split("\n").slice(0, 3).join(" ")); }
      f.length ? schlecht.push(`${t}: ${f.slice(0, 4).join(" · ")}`) : gut++;
    }
  }));
  await br.close(); schlecht.forEach(x => console.log("✗ " + x)); console.log(`${gut} bestanden, ${schlecht.length} fehlgeschlagen`); process.exit(schlecht.length ? 1 : 0);
})();
