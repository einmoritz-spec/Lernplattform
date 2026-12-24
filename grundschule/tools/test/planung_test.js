/* Unterrichtsplanung im Browser: neue Stunde, Teilziele, Material aus dem Thema, Sachanalyse, Lehrplanbezug, Löschen, Einheit, alte Planungen, Export.
   Server: im Ordner des Repos  python3 -m http.server 8765
   Aufruf: node tools/test/planung_test.js [Basis-URL]   (braucht das Paket playwright) */
const { chromium } = require("playwright"), fs = require("fs"), zlib = require("zlib");
const BASIS = process.argv[2] || "http://localhost:8765/grundschule/index.html";
const ZEITEN = [["08:00", "08:45"], ["08:50", "09:35"], ["09:55", "10:40"], ["10:45", "11:30"]];
const PLAN = { 1: ["deutsch", "mathe", "sachunterricht", "sport"], 2: ["mathe", "deutsch", "deutsch", "werken"], 3: ["mathe", "deutsch", "sachunterricht", "sachunterricht"], 4: ["deutsch", "mathe", "schulgarten", "musik"], 5: ["mathe", "deutsch", "kunst"] };
/* so wurden Stunden früher gespeichert: Sozialform als Text, ohne Ziel-Metadaten, ohne Kennungen der Phasen */
const ALT = { id: "alt1", titel: "Alte Stunde", thema: "sachunterricht/magnetismus", klasse: "3", datum: "2027-01-04", beginn: "09:55", dauer: 45, ziele: ["Die Kinder können Magnete nutzen.", "Zweites Ziel"],
  phasen: [{ phase: "Einstieg", min: 5, lehrer: "zeigt", kinder: "vermuten", sozial: "Sitzkreis", medien: [{ typ: "frei", ref: "", name: "Truhe" }] }, { phase: "Erarbeitung", min: 40, lehrer: "", kinder: "forschen", sozial: "Eigenes Format" }],
  material: "Magnete", notizen: "Notiz", sachanalyse: "Eigener Text", lernvoraussetzungen: "LV", geaendert: 1 };
let ok = 0, schlecht = 0;
const pruefe = (name, wahr, info = "") => { wahr ? ok++ : schlecht++; console.log(`${wahr ? "✓" : "✗"} ${name}${wahr ? "" : "  " + JSON.stringify(info)}`); };
/* word/document.xml aus einer .docx (ZIP) lesen, ohne zusätzliches Paket */
function docxText(datei) {
  const b = fs.readFileSync(datei), e = b.lastIndexOf(Buffer.from("PK\x05\x06")); let p = b.readUInt32LE(e + 16);
  for (let n = b.readUInt16LE(e + 10); n--;) {
    const nl = b.readUInt16LE(p + 28), name = b.toString("utf8", p + 46, p + 46 + nl), o = b.readUInt32LE(p + 42), gr = b.readUInt32LE(p + 20), art = b.readUInt16LE(p + 10);
    if (name === "word/document.xml") { const s = o + 30 + b.readUInt16LE(o + 26) + b.readUInt16LE(o + 28), r = b.subarray(s, s + gr); return (art ? zlib.inflateRawSync(r) : r).toString("utf8").replace(/<\/w:p>/g, "\n").replace(/<[^>]+>/g, ""); }
    p += 46 + nl + b.readUInt16LE(p + 30) + b.readUInt16LE(p + 32);
  }
  return "";
}

(async () => {
  const br = await chromium.launch(), fehler = [];
  async function seite(planungen = []) {
    const c = await br.newContext({ viewport: { width: 1440, height: 900 }, locale: "de-DE", timezoneId: "Europe/Berlin", serviceWorkers: "block", acceptDownloads: true });
    await c.addInitScript(([k, p]) => { if (location.protocol === "about:" || localStorage.getItem("gsp.planung.klassen")) return; localStorage.setItem("gsp.planung.klassen", k); localStorage.setItem("gsp.planungen", p); },
      [JSON.stringify({ aktiv: "k1", importiert: true, liste: [{ id: "k1", name: "3a", stufe: "3", plan: PLAN, zeiten: ZEITEN }] }), JSON.stringify(planungen)]);
    const g = await c.newPage(); g.setDefaultTimeout(8000); g.on("pageerror", e => fehler.push(String(e)));
    await g.clock.install({ time: new Date("2026-12-23T12:00:00+01:00") });   // Weihnachtsferien: der nächste Schultag ist der 4. Januar
    return g;
  }
  const oeffne = async (g, h) => { await g.goto("about:blank"); await g.goto(BASIS + h); await g.waitForSelector(".pl-ed, .pw-woche, .pl-e"); await g.waitForTimeout(300); };
  const P = g => g.evaluate(() => PL.P), text = g => g.evaluate(() => document.activeElement.dataset?.z);
  try {
    /* Neue Stunde */
    let g = await seite(); await oeffne(g, "#/gestalten/planung");
    await g.click("#pwNeu"); const l = await g.$$eval("[data-naechste]", b => b.map(x => x.innerText.replace(/\s+/g, " ").trim()));
    pruefe("Neue Stunde: nächste freie Stunde je Fach, Ferien übersprungen", l.length === 5 && l[0] === "Deutsch Mo, 4.1. · 1. Stunde", l);
    await g.click("[data-naechste]:nth-of-type(3)"); await g.waitForSelector(".pl-ed");
    let p = (await P(g))[0]; pruefe("… mit Fach, Termin und Uhrzeit angelegt", p.fach === "sachunterricht" && p.datum === "2027-01-04" && p.std === 3 && p.beginn === "09:55" && p.dauer === 45, p);
    await oeffne(g, "#/gestalten/planung"); await g.click('[data-w="7"]'); await g.click('.pw-kopf [data-w="7"]'); await g.waitForSelector('[data-slot="2027-01-06|3"]');
    await g.click('[data-slot="2027-01-06|3"]'); await g.click(".pw-doppel"); await g.click(".pw-neu-pop [data-leer]"); await g.waitForSelector(".pl-ed");
    p = (await P(g))[1]; pruefe("Doppelstunde: 90 Min., Phasen passen", p.dauer === 90 && p.phasen.reduce((a, x) => a + x.min, 0) === 90, p);

    /* Teilziele: Cursor bleibt in der neuen Zeile */
    await g.click("[data-z='0']"); await g.keyboard.type("Ziel eins"); await g.keyboard.press("Enter"); await g.waitForFunction(() => document.activeElement.dataset?.z === "1");
    await g.keyboard.type("Ziel zwei"); await g.click("#plZielNeu"); await g.waitForFunction(() => document.activeElement.dataset?.z === "2"); await g.keyboard.type("Ziel drei");
    p = (await P(g))[1]; pruefe("Teilziele mit Enter und Knopf weiterschreiben", p.ziele.join() === "Ziel eins,Ziel zwei,Ziel drei", p.ziele);
    await g.click("#plZielNeu"); await g.waitForFunction(() => document.activeElement.dataset?.z === "3"); await g.keyboard.press("Backspace"); await g.waitForFunction(() => document.activeElement.dataset?.z === "2");
    pruefe("Rücktaste in leerer Zeile springt zur vorigen", await text(g) === "2");

    /* Thema: Material, Lehrplan, Sachanalyse */
    await g.click("#plThema"); await g.fill("#plTSuch", "magnetismus"); await g.click(".pl-pop [data-t]"); await g.waitForSelector(".pl-bz");
    pruefe("Seite nicht breiter als der Bildschirm", await g.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    pruefe("Seitenleiste beginnt bei den Lernzielen", await g.$eval(".pl-nav a.an", a => a.dataset.n) === "plZielBox");
    await g.click('tr[data-i="1"] td.sv-me'); await g.waitForSelector('[data-m^="thema|"]', { state: "attached" }); await g.fill("#plMFrei", "draht"); await g.click('[data-m^="thema|"]:visible'); await g.waitForSelector('.pl-chip a[href^="#/thema/"]');
    p = (await P(g))[1]; pruefe("Versuch aus dem Thema als Material", p.phasen[1].medien[0]?.name === "Einen Draht magnetisieren" && p.phasen[1].medien[0].ref === "sachunterricht/magnetismus?abschnitt=versuche", p.phasen[1].medien);
    const vor = await g.$$eval(".pl-bz", x => x.length); await g.hover(".pl-bz"); await g.click(".pl-bz [data-bzaus]"); await g.waitForSelector("#plBzAlle");
    pruefe("Lehrplanbezug ausblenden", await g.$$eval(".pl-bz", x => x.length) === vor - 1); await g.click("#plBzAlle"); await g.waitForFunction(n => document.querySelectorAll(".pl-bz").length === n, vor);
    await g.click(".pl-sach summary"); await g.locator(".pl-sa", { has: g.locator("h4", { hasText: "Magnetisieren" }) }).locator("[data-sa]").click(); /* nach Überschrift, die Reihenfolge der Abschnitte kann sich ändern */ await g.click("#plSach"); await g.keyboard.type("Mein eigener Satz.");
    pruefe("Sachanalyse: Stand wird angezeigt", await g.innerText("#plSaStand") === "Im Entwurf: 1 Abschnitt aus dem Thema mit Quellen und dein Text", await g.innerText("#plSaStand"));
    const entwurf = async () => { await g.click("#plExport"); await g.click('.pl-exp-pop [data-a="entwurf"]'); await g.waitForSelector("#peLos"); const [d] = await Promise.all([g.waitForEvent("download", { timeout: 30000 }), g.click("#peLos")]); return docxText(await d.path()); };
    let t = await entwurf(); const an = t.lastIndexOf("Sachanalyse"), sach = t.slice(an, t.indexOf("Didaktische Reduktion", an));
    pruefe("Entwurf: gewählter Abschnitt und eigener Text, sonst nichts", /Eisenstücke/.test(sach) && /Mein eigener Satz/.test(sach) && !/Kompassnadel/.test(sach), sach.slice(0, 400));
    pruefe("Entwurf: Datum bleibt „Jan.“", /6\. Jan\. 2027/.test(t) && !/6\. J\. 2027/.test(t));

    /* Reflexion bleibt nicht für andere Stunden offen */
    await g.click('#plAnsicht [data-a="reflexion"]'); await g.waitForSelector(".pl-r"); await g.evaluate(() => { location.hash = "#/gestalten/planung/" + PL.P[0].id; }); await g.waitForSelector("#plZielBox"); pruefe("Andere Stunde öffnet mit der Planung", true);

    /* Löschen und zurückholen */
    await g.click("#plExport"); await g.click('.pl-exp-pop [data-a="loeschen"]'); await g.waitForSelector(".pw-woche"); pruefe("Stunde gelöscht", (await P(g)).length === 1);
    await g.click(".sv-toast button"); await g.waitForSelector(".pl-ed"); pruefe("Rückgängig holt sie zurück", (await P(g)).length === 2);

    /* Einheit: Reihenfolge tauschen, Termine bleiben in Folge */
    await oeffne(g, "#/gestalten/planung"); await g.click("#pwNeuE"); await g.waitForSelector("#peThema"); await g.click("#peThema"); await g.fill(".pl-pop input", "magnetismus"); await g.click(".pl-pop [data-t]"); await g.waitForSelector(".pe-ans");
    for (const n of [1, 2]) { await g.click("[data-stneu]"); await g.waitForFunction(n => document.querySelectorAll(".pe-tab tbody tr").length === n, n); }
    const ids = await g.evaluate(() => PL.E[0].stunden.slice()); await g.hover(".pe-tab tbody tr"); await g.click('[data-strunter="0"]', { force: true }); await g.waitForTimeout(200);
    const nach = await g.evaluate(() => PL.E[0].stunden.map(id => [id, PL.fuer(id).datum + "/" + PL.fuer(id).std]));
    pruefe("Einheit: Stunden getauscht, Termine aufsteigend", nach[0][0] === ids[1] && nach[0][1] < nach[1][1], nach);

    /* Alte Planungen bleiben vollständig */
    g = await seite([ALT]); await oeffne(g, "#/gestalten/planung/alt1"); await g.click("#plNotizen"); await g.keyboard.press("End"); await g.keyboard.type("!"); await g.waitForTimeout(500); await g.reload(); await g.waitForSelector(".pl-ed");
    p = (await P(g))[0]; pruefe("Alte Planung: alle Angaben erhalten", ["titel", "thema", "datum", "beginn", "dauer", "material", "sachanalyse", "lernvoraussetzungen"].every(k => p[k] === ALT[k]) && p.notizen === "Notiz!" && p.ziele.join() === ALT.ziele.join() && p.phasen[0].ort === "Sitzkreis" && p.phasen[1].methoden[0] === "Eigenes Format" && p.phasen[0].medien[0].name === "Truhe" && !p.sachTeile && !p.bezugAus, p);
    pruefe("Alte Planung: im Entwurf weiter nur der eigene Text", await g.innerText("#plSaStand") === "Im Entwurf: nur dein Text");
    /* 90 Minuten vor einem anderen Fach: das bleibt sichtbar; ohne Termin steht die Stunde unter der Woche */
    const roh = (id, o) => ({ id, titel: id, thema: "", fach: "sachunterricht", klasse: "3", kl: "k1", datum: "", std: null, beginn: "08:00", dauer: 45, ziele: [""], phasen: [], geaendert: 1, ...o });
    g = await seite([roh("lang", { datum: "2027-01-06", std: 4, dauer: 90 }), roh("vorne", { datum: "2027-01-04", std: 3, dauer: 90 }), roh("offen")]); await oeffne(g, "#/gestalten/planung"); await g.click('[data-w="7"]'); await g.click('.pw-kopf [data-w="7"]'); await g.waitForSelector('[data-p="vorne"]');
    pruefe("90 Min. verdeckt kein anderes Fach", await g.locator('[data-slot="2027-01-04|4"]').count() === 1 && await g.locator('[data-tag="2027-01-04"] .pw-s').count() === 4 && /90 Min/.test(await g.innerText('[data-p="vorne"]')));
    await g.click('[data-legen="offen"]'); await g.click(".pl-pop [data-platz]"); await g.waitForSelector('[data-p="offen"]');
    p = (await P(g)).find(x => x.id === "offen"); pruefe("Stunde ohne Termin in die Woche gelegt", p.datum >= "2027-01-04" && p.std > 0, p);
    pruefe("Keine Skriptfehler", !fehler.length, fehler);
  } catch (e) { schlecht++; console.log("✗ abgebrochen:", e.message, fehler); }
  await br.close(); console.log(`${ok} bestanden, ${schlecht} fehlgeschlagen`); process.exit(schlecht ? 1 : 0);
})();
