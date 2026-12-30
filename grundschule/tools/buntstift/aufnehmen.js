/* Fotografiert die lebendige Startseite ohne Menü als Vorlage für die Buntstift-Bilder (malen.py).
   node aufnehmen.js <ordner> [filter]   filter: Teil des Namens, etwa „see-winter“ oder „-hy“. Vorhandenes wird übersprungen.
   Voraussetzung: im Hauptordner läuft „python3 -m http.server 8765“ und die Bilderordner sind verknüpft.
   Je Name vier Bilder: -land (ohne Tiere), -himmel (nur der Himmel), -maske (Land vor Magenta, trennt Himmel und Land genau), -tiere (mit vielen Tieren) */
const { chromium } = require("../test/lebendig.js"), fs = require("fs"), [, , AUS, FILTER = ""] = process.argv;
const ORTE = ["see", "wiese", "kueste", "wald", "fluss", "schilf", "alpen"];
/* Tag, Dämmerung (Sonne knapp über dem Horizont) und Nacht je Jahreszeit. Alpen: eigener Kalender (SzGrund.bergJahr) */
const ZEIT = { winter: ["2027-01-20", "12:20", "16:40", "21:30"], fruehling: ["2027-05-10", "11:00", "20:45", "23:40"], sommer: ["2027-07-12", "11:00", "21:10", "23:59"], herbst: ["2027-10-12", "11:30", "18:20", "22:00"] };
const LICHT = ["tag", "abend", "nacht"], FORMAT = { breit: [1760, 900], pc: [1440, 900], tab: [820, 1180], hy: [430, 932] };
async function eins(b, name, ort, jahr, l, f) {
  const [w, h] = FORMAT[f], z = ZEIT[jahr], c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", isMobile: f === "hy", hasTouch: f === "hy" }), p = await c.newPage();
  const zeit = `${z[0]}T${z[1 + l]}:00${jahr === "winter" ? "+01:00" : "+02:00"}`;
  await p.clock.setFixedTime(new Date(zeit));
  const seite = async tiere => { await p.addInitScript(([o, t]) => localStorage.setItem("gsp.szene", JSON.stringify({ ort: o, menge: 5, feste: false, spiel: false, voegel: t, tiere: t })), [ort, tiere]); await p.goto("about:blank");
  await p.goto("http://localhost:8765/grundschule/index.html#/"); await p.waitForSelector("#szHimmel.da.fertig", { state: "attached", timeout: 120000 }); await p.waitForTimeout(700);
  await p.addStyleTag({ content: `body>*:not(#szHimmel),body>*:not(#szHimmel) *{visibility:hidden!important}#szHimmel,#szHimmel *{transition:none!important;animation:none!important}#szHimmel>:is(.sz-aus,.sz-korn){display:none!important}
    #szHimmel:not(.held)>:is(.sz-hi,.sz-ge,.sz-wo,.sz-la,.sz-fu){visibility:visible!important}#szHimmel>:is(.sz-bo,.sz-vo){display:none!important}` }); };
  const foto = async n => p.screenshot({ path: `${AUS}/${name}-${n}.png`, clip: { x: 0, y: 0, width: w, height: await p.evaluate(() => Szene.zustand().hoch) }, timeout: 90000 });
  await seite(true);
  const sitz = await p.evaluate(() => ({ v: SzVoegel.sicht().map(s => [s.x0, s.y0, s.x1, s.y1]), s: SzTiere.sicht().map(s => [s.x0, s.y0, s.x1, s.y1]), menue: [...document.querySelectorAll(".st-such,.st-app,.st-akt,.st-app b")].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top + scrollY, r.right, r.bottom + scrollY]; }) }));
  await foto("tiere"); if (ort === "schilf") await seite(false);   // im Schilf liegen die Tiere als Texturen im Bild, dort hilft nur neu laden
  const mass = await p.evaluate(async () => { Szene.E.voegel = Szene.E.tiere = false; Szene.zeichne(); await new Promise(r => setTimeout(r, 1500)); const s = Szene.zustand(); return { held: s.held, hoch: s.hoch, breit: s.breit, wl: s.wl }; });
  await foto("land"); await p.addStyleTag({ content: `#szHimmel>:not(.sz-hi,.sz-ge,.sz-wo){display:none!important}` }); await foto("himmel");
  await p.addStyleTag({ content: `#szHimmel{background:#f0f!important}#szHimmel>:is(.sz-hi,.sz-ge,.sz-wo){display:none!important}#szHimmel>:not(.sz-hi,.sz-ge,.sz-wo,.sz-aus,.sz-korn,.sz-bo,.sz-vo,.sz-fl,.sz-le,.sz-ti){display:block!important}` }); await foto("maske");
  fs.writeFileSync(`${AUS}/${name}.json`, JSON.stringify({ ...mass, ...sitz })); await c.close(); console.log(name);
}
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] }), L = [];
  for (const f in FORMAT) for (const o of ORTE) for (const j in ZEIT) LICHT.forEach((l, i) => { const n = `${o}-${j}-${l}-${f}`; if (n.includes(FILTER) && !fs.existsSync(`${AUS}/${n}.json`)) L.push([n, o, j, i, f]); });
  await Promise.all([0, 1, 2].map(async () => { while (L.length) { const a = L.shift(); await eins(b, ...a).catch(e => console.log("FEHLER", a[0], e.message.slice(0, 160))); } })); await b.close();
})();
