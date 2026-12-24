/* Eingänge von außen: Links zum Teilen, Dateien, Sicherungen, Gespeichertes. Prüft, dass eigene Daten unverändert durchkommen,
   dass Links erst nach Rückfrage übernommen werden und dass Texte überall Text bleiben (gemeinsam/pruefen.js).
   Server: im Ordner des Repos  python3 -m http.server 8765
   Aufruf: node tools/test/eingang_test.js [Basis-URL]   (braucht das Paket playwright) */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), zlib = require("zlib"), vm = require("vm");
const BASIS = process.argv[2] || "http://localhost:8765/grundschule/index.html", DATEN = path.join(__dirname, "../../daten");
let ok = 0, schlecht = 0;
const pruefe = (name, wahr, info = "") => { wahr ? ok++ : schlecht++; console.log(`${wahr ? "✓" : "✗"} ${name}${wahr ? "" : "  " + JSON.stringify(info)}`); };
const pack = o => zlib.deflateRawSync(JSON.stringify(o)).toString("base64url");
const MARKE = '"><b data-fremd>x</b>', mit = o => JSON.parse(JSON.stringify(o), (k, v) => typeof v === "string" || typeof v === "number" ? v + MARKE : v);

/* ---------- ohne Browser: echte Daten bleiben, wie sie sind ---------- */
const w = { localStorage: { getItem: () => null, setItem() { } } }; w.window = w;
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../../../gemeinsam/pruefen.js"), "utf8"), Object.assign(w, { console }));
const P = w.LPPruefen, gleich = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const dateien = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? dateien(path.join(d, e.name)) : e.name.endsWith(".json") ? [path.join(d, e.name)] : []);
const stunden = [], blaetter = [];
for (const f of [...dateien(DATEN + "/beispielstunden"), ...dateien(DATEN + "/arbeitsblaetter")]) { const j = JSON.parse(fs.readFileSync(f, "utf8")); blaetter.push(...(j.blaetter || []).map(b => ({ ...b, s: b.s || {}, bs: b.bs, frei: b.frei || [] }))); delete j.blaetter; stunden.push(j); }
pruefe(`${stunden.length} Beispielstunden unverändert`, stunden.every(s => gleich(P.wert("gsp.planungen", s), s)), stunden.find(s => !gleich(P.wert("gsp.planungen", s), s))?.id);
pruefe(`${blaetter.length} Arbeitsblätter unverändert`, blaetter.every(b => gleich(P.blatt(b), b)), blaetter.find(b => !gleich(P.blatt(b), b))?.name);
const TEXTE = ["Er sagt: \"Hallo\"", "3 < 5 und 7 > 2", "Peter's Heft", "a<b", "Tom & Jerry", "50 % – „so“", "Uhrzeit: 8:00"];
pruefe("Eigene Texte bleiben Zeichen für Zeichen", gleich(P.wert("gsp.planungen", [{ id: "a", titel: TEXTE[0], ziele: TEXTE, notizen: TEXTE.join("\n") }]), [{ id: "a", titel: TEXTE[0], ziele: TEXTE, notizen: TEXTE.join("\n") }]));
const einheit = [{ id: "e", titel: TEXTE[0], felder: { anlass: TEXTE[0] }, listen: { a: TEXTE }, klafki: { g: { text: TEXTE[0] } }, stunden: ["a"] }];
pruefe("Einheiten ebenso", gleich(P.wert("gsp.einheiten", einheit), einheit));
pruefe("Zettel ebenso", gleich(P.wert("gsp.zettel", [{ id: "z", t: TEXTE.join("\n"), a: { base: '[data-zk="art:1"]' } }]), [{ id: "z", t: TEXTE.join("\n"), a: { base: '[data-zk="art:1"]' } }]));
pruefe("Adressen: Seiten, Netz und Bilder erlaubt", ["#/thema/mathe/geld", "https://a.de/x?y=1", "bilder/a.webp", "idb:a1", "data:image/png;base64,AA", "zeichen:sonne"].every(a => P.adresse(a) === a));
pruefe("Kein Arbeitsblatt wird abgewiesen", [null, 1, [], {}, { s: {} }, { bs: {}, s: {} }].every(x => { try { P.blatt(x); return false; } catch { return true; } }));

(async () => {
  const br = await chromium.launch(), fehler = [];
  async function seite(ls = {}, hash = "#/") {
    const c = await br.newContext({ viewport: { width: 1440, height: 900 }, locale: "de-DE", timezoneId: "Europe/Berlin", serviceWorkers: "block" });
    await c.addInitScript(ls => { if (location.protocol === "about:" || self !== top || sessionStorage.da) return; sessionStorage.da = 1; for (const [k, v] of Object.entries(ls)) localStorage.setItem(k, JSON.stringify(v)); }, ls);
    const g = await c.newPage();
    g.on("console", m => { if (/Content Security Policy/.test(m.text())) fehler.push(m.text().slice(0, 200)); }); g.on("pageerror", e => fehler.push(String(e)));
    await g.goto(BASIS + hash); return g;
  }
  const antwort = async (g, ja) => { await g.waitForSelector(".ab-frage"); await g.click(`.ab-frage .${ja ? "ja" : "nein"}`); await g.waitForSelector(".ab-frage", { state: "detached" }); };
  const planungen = g => g.evaluate(() => JSON.parse(localStorage.getItem("gsp.planungen") || "[]"));
  const fremd = g => g.evaluate(() => document.querySelectorAll("[data-fremd]").length);
  const warte = (g, ms = 700) => g.waitForTimeout(ms);
  const STUNDE = { id: "s1", titel: "Magnete \"finden\"", thema: "sachunterricht/magnetismus", klasse: "3", datum: "2027-01-04", beginn: "09:55", dauer: 45, ziele: ["Ziel < 1"], zieleMeta: [{ id: "m1" }], vorher: [{ id: "v1", t: "Kopieren", tage: 1 }],
    phasen: [{ id: "p1", phase: "Einstieg", min: 5, lehrer: "zeigt", kinder: "vermuten", soz: ["kl"], methoden: [], tz: ["m1"], medien: [{ typ: "blatt", ref: "b1", name: "Blatt" }, { typ: "thema", ref: "sachunterricht/magnetismus", name: "Thema" }] }], material: "", notizen: "", sachanalyse: "", lernvoraussetzungen: "" };
  const BLATT = { id: "b1", name: "Mein Blatt", s: { titel: "Mein Blatt", kopf: { name: true }, schrift: "grundschrift", groesse: 15, format: "hoch", rand: 14, lin: "2", nummern: true }, bs: [{ id: "x1", typ: "text", text: "3 < 5 und \"so\"" }], frei: [] };
  const wege = {
    async "Stunde aus Link"() {
      const link = "#/gestalten/planung/teilen/" + pack({ s: [STUNDE], bl: { b1: { d: BLATT } } });
      let g = await seite({}, link); await antwort(g, false); await warte(g);
      pruefe("Stunde: Abbrechen übernimmt nichts", !(await planungen(g)).length && !/teilen/.test(g.url()), g.url());
      g = await seite({}, link); await g.waitForSelector(".ab-frage"); const t = await g.textContent(".ab-frage"); await antwort(g, true); await g.waitForSelector("#plDauer"); await warte(g);
      const [p] = await planungen(g);
      pruefe("Stunde: Rückfrage nennt Titel und Umfang", /Magnete "finden"/.test(t) && /1 Stunde und 1 Arbeitsblatt/.test(t), t);
      pruefe("Stunde: vollständig übernommen", p?.titel === STUNDE.titel && p.ziele[0] === "Ziel < 1" && p.phasen[0].lehrer === "zeigt" && p.dauer === 45, p);
      const b = await g.evaluate(id => ABSpeicher.holen(id), p.phasen[0].medien[0].ref); pruefe("Stunde: Blatt dabei", b?.bs[0].text === BLATT.bs[0].text, b);
      await g.evaluate(h => { location.hash = h; }, link); await warte(g, 1200);
      pruefe("Stunde: derselbe Link noch einmal fragt nicht und verdoppelt nicht", (await planungen(g)).length === 1 && !await g.$(".ab-frage"));
    },
    async "Fremde Zeichen in einer Stunde"() {
      const x = mit(STUNDE); x.phasen[0].medien.forEach((m, i) => { m.typ = ["blatt", "thema"][i]; }); x.thema = STUNDE.thema;
      const g = await seite({}, "#/gestalten/planung/teilen/" + pack({ s: [x] })); await antwort(g, true); await g.waitForSelector("#plDauer"); await warte(g);
      pruefe("Stunde: Text bleibt Text", !await fremd(g) && (await planungen(g))[0].titel === STUNDE.titel + MARKE, await fremd(g));
      await g.evaluate(() => { location.hash = "#/gestalten/planung/alle"; }); await warte(g); pruefe("Übersicht: Text bleibt Text", !await fremd(g));
    },
    async "Arbeitsblatt aus Link"() {
      const link = "#/arbeitsblatt/teilen/" + pack(BLATT), namen = g => g.evaluate(() => ABSpeicher.liste().map(d => d.name));
      let g = await seite({}, link); await antwort(g, false); await g.waitForSelector(".ab-seite"); pruefe("Blatt: Abbrechen übernimmt nichts", !(await namen(g)).includes("Mein Blatt") && !/teilen/.test(g.url()), await namen(g));
      g = await seite({}, link); await antwort(g, true); await g.waitForSelector(".ab-seite"); await warte(g);
      pruefe("Blatt: übernommen und gezeigt", (await namen(g)).includes("Mein Blatt") && /5\s*und/.test(await g.textContent(".ab-seite")), await namen(g));
      await g.reload(); await g.waitForSelector(".ab-seite"); pruefe("Blatt: nach Neuladen keine zweite Rückfrage", !await g.$(".ab-frage") && (await namen(g)).filter(n => n === "Mein Blatt").length === 1);
      const y = mit(BLATT); y.bs[0].typ = "text"; g = await seite({}, "#/arbeitsblatt/teilen/" + pack(y)); await antwort(g, true); await g.waitForSelector(".ab-seite"); await warte(g);
      await g.click("#abBearbeiten").catch(() => { }); await warte(g); pruefe("Blatt: Text bleibt Text", !await fremd(g));
      const kaputt = await seite({}, "#/arbeitsblatt/teilen/" + pack({ a: 1 })); await kaputt.waitForSelector(".ab-seite"); pruefe("Blatt: beschädigter Link öffnet das eigene Blatt", !await kaputt.$(".ab-frage"));
    },
    async "Tafel aus Link"() {
      const karten = [{ s: "deutsch" }, { s: "eigen", text: "Chor", art: "stunde" }];
      const p = { v: 1, name: "3b", einst: { timer: { dauer: 7 }, liste: { titel: "L", koepfe: ["A"] } }, ablauf: { raster: [["08:00", "08:45"]], vorlagen: { 1: karten, 2: karten, 3: karten, 4: karten, 5: karten, 6: karten, 0: karten }, tage: {} }, sitz: { aktiv: "q", plaene: [{ id: "q", name: "Plan", tische: [{ id: "t", a: "z", x: 1, y: 1, r: 0 }] }] } };
      const klassen = g => g.evaluate(() => JSON.parse(localStorage.getItem("gsp.klassenwerkzeuge") || "{}").klassen || []);
      let g = await seite({}, "#/klasse/ablauf?k=z" + pack(p)); await antwort(g, false); await warte(g, 500); pruefe("Tafel: Abbrechen übernimmt nichts", !(await klassen(g)).length);
      g = await seite({}, "#/klasse/ablauf?k=z" + pack(p)); await antwort(g, true); await warte(g);
      const [k] = await klassen(g); pruefe("Tafel: Einrichtung übernommen", k?.name === "3b" && k.einst.timer.dauer === 7 && k.ablauf.vorlagen[1][1].text === "Chor" && k.sitz.plaene[0].tische.length === 1, k);
      const x = mit(p); x.sitz = p.sitz; g = await seite({}, "#/klasse/ablauf?k=z" + pack(x)); await antwort(g, true); let n = 0;
      for (const h of ["ablauf", "raster", "liste", "sitzplan", "timer", "gruppen", "brett"]) { await g.evaluate(h => { location.hash = "#/klasse/" + h; }, h); await warte(g, 400); n += await fremd(g); }
      pruefe("Tafel: Text bleibt Text", !n, n);
    },
    async "Gespeichertes und Sicherung"() {
      const z = { id: "z1", t: "Hallo \"du\"", c: 1, w: 180, h: 108, rot: 1.2, a: { r: "*", g: "#haupt" }, wo: { g: "Portal", d: "Start" }, at: 1 }, zx = { ...z, id: "z2" + MARKE, rot: "1" + MARKE, t: "T" + MARKE };
      let g = await seite({ "gsp.zettel": [z, zx], "gsp.planungen": [mit({ ...STUNDE, geaendert: undefined })] }, "#/zettel"); await g.waitForSelector(".zt-karte"); const texte = await g.$$eval(".zt-kb", l => l.map(e => e.textContent));
      pruefe("Zettel: Text bleibt Text", !await fremd(g) && texte.some(t => t.includes('Hallo "du"')) && texte.some(t => t.includes("T" + MARKE)), texte);
      g = await seite({ "gsp.planungen": [STUNDE], "gsp.zettel": [z] }, "#/gestalten/planung/s1"); await g.waitForSelector("#plDauer"); await warte(g);
      const datei = await g.evaluate(async () => (await LernplattformSicherung.erstellen({ fach: "grundschule" })).text());
      const h = await seite({}, "#/"); await h.waitForFunction(() => window.LernplattformSicherung);
      await h.evaluate(async t => { const S = LernplattformSicherung; await S.wiederherstellen(await S.lesen(new Blob([t]))); }, datei); await h.reload(); await warte(h);
      const [p] = await planungen(h), zs = await h.evaluate(() => JSON.parse(localStorage.getItem("gsp.zettel")));
      pruefe("Sicherung: Hin und zurück ohne Verlust", p?.titel === STUNDE.titel && p.phasen[0].medien.length === 2 && zs[0].t === z.t, [p, zs]);
    },
    async "Seitenrichtlinie"() {
      const c = await br.newContext({ serviceWorkers: "block" }), g = await c.newPage(); await g.goto(BASIS + "#/"); await g.waitForFunction(() => window.LernplattformSicherung);
      const lief = await g.evaluate(async () => { document.body.insertAdjacentHTML("beforeend", `<img src="data:," onerror="window.LIEF=1">`); await new Promise(r => setTimeout(r, 400)); return window.LIEF || 0; });
      pruefe("Nur Skripte aus eigenen Dateien laufen", !lief, lief); await c.close();
    },
  };
  await Promise.all(Object.entries(wege).map(([name, f]) => f().catch(e => pruefe(name, false, String(e).slice(0, 300)))));
  pruefe("Keine Skriptfehler, nichts von der Seitenrichtlinie geblockt", !fehler.length, [...new Set(fehler)].slice(0, 5));
  await br.close(); console.log(`${ok} bestanden, ${schlecht} fehlgeschlagen`); process.exit(schlecht ? 1 : 0);
})();
