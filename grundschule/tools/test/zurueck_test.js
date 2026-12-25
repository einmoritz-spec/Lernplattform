/* Zurück (Taste, Geste, Esc) führt in der Grundschule dorthin, wo man herkam – gemeinsam/zurueck.js, eltern() in js/app.js.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/zurueck_test.js [Teil des Namens] */
const { chromium } = require("playwright");
const B = "http://localhost:8765/grundschule/index.html", NUR = process.argv[2] || "";
const BSP = "#/gestalten/planung/beispiele/sachunterricht/bach-fluss", WETTER = "#/thema/sachunterricht/wetter";
const w = ms => new Promise(r => setTimeout(r, ms));
let schlecht = 0;
const faelle = [];
const fall = (name, start, fn, opt = {}) => faelle.push({ name, start, fn, opt });

/* Bedienung einer Seite */
function hand(p) {
  const h = () => p.evaluate(() => location.hash);
  const fertig = () => p.waitForFunction(() => !/^#\/arbeitsblatt/.test(location.hash) || !/\/neu\/leer/.test(location.hash) && document.querySelector("#abEditor"));
  const ruhe = async () => { let a = await h(), n = 0; for (let i = 0; i < 40 && n < 4; i++) { await w(120); const b = await h(); n = a === b ? n + 1 : 0; a = b; } await p.waitForFunction(() => !document.body.classList.contains("laedt")).catch(() => { }); await fertig(); return h(); };
  return {
    p, h, ruhe,
    geh: async z => { await p.evaluate(x => { location.hash = x; }, z); return ruhe(); },
    /* echter Link an beliebiger Stelle im Inhalt */
    klick: async sel => { await p.waitForSelector(sel, { state: "attached" }); await p.evaluate(s => document.querySelector(s).click(), sel); return ruhe(); },
    zurueck: async () => { await p.evaluate(() => { setTimeout(() => history.back(), 0); }).catch(() => { }); await w(250); return p.url().startsWith("http") ? ruhe() : p.url(); },
    planung: async z => { await z.geh(BSP); await z.klick("[data-nimm]"); await p.waitForSelector(".pl-ed:not(.pl-lesen) .pl-ab"); return h(); },
  };
}
const gleich = (was, ist, soll) => { if (soll instanceof RegExp ? !soll.test(ist) : ist !== soll) throw Error(`${was}: ${ist || "(leer)"} statt ${soll}`); };
const START = /^(#\/)?$/;

fall("Planung → Arbeitsblatt → Planung → … ", "#/", async z => {
  await z.geh("#/gestalten/planung"); const pl = await z.planung(z);
  gleich("Blatt", await z.klick(".pl-ab"), /^#\/arbeitsblatt\/./); await z.p.waitForSelector("#abEditor");
  gleich("zurück", await z.zurueck(), pl); await z.p.waitForSelector(".pl-ed .pl-ab");
  gleich("weiter", await z.zurueck(), BSP); gleich("weiter", await z.zurueck(), "#/gestalten/planung"); gleich("weiter", await z.zurueck(), START);
});
fall("Arbeitsblatt mit X schließen", "#/", async z => { const pl = await z.planung(z); await z.klick(".pl-ab"); await z.klick('[data-band="abSchliessen"], #abSchliessen, [data-tip="Schließen"]'); gleich("X", await z.h(), pl); gleich("danach", await z.zurueck(), BSP); });
fall("Arbeitsblatt neu geladen", "#/", async z => { const pl = await z.planung(z); await z.klick(".pl-ab"); await w(800); await z.p.reload(); await z.p.waitForSelector("#abEditor"); await w(400); gleich("zurück", await z.zurueck(), pl); });
fall("Blatt → anderes Blatt zählt nicht", "#/", async z => { const pl = await z.planung(z); await z.klick(".pl-ab"); await z.geh("#/arbeitsblatt/neu/leer"); gleich("neu", await z.h(), /^#\/arbeitsblatt\/(?!neu)/); });
fall("Planung → Blatt → Tafel", "#/", async z => { const pl = await z.planung(z), ab = await z.klick(".pl-ab"); await z.geh("#/klasse/blatt"); await z.p.waitForFunction(() => window.KL?.aktiv); gleich("Tafel zu", await z.zurueck(), ab); gleich("Blatt zu", await z.zurueck(), pl); });
fall("Tafel: Werkzeugwechsel zählt nicht, X schließt", "#/", async z => { await z.geh(BSP); await z.geh("#/klasse/timer"); await z.p.waitForFunction(() => window.KL?.aktiv === "timer"); await z.p.evaluate(() => KL.geh("#/klasse/gruppen")); await z.ruhe(); await z.p.evaluate(() => KL.geh("#/klasse/ablauf")); gleich("Werkzeug", await z.ruhe(), "#/klasse/ablauf"); gleich("zu", await z.zurueck(), BSP); gleich("Start", await z.zurueck(), START); });
fall("Planung → Themenseite", "#/", async z => { await z.geh(BSP); await z.klick("#plThema"); gleich("Thema", await z.h(), "#/thema/sachunterricht/bach-fluss"); gleich("zurück", await z.zurueck(), BSP); });
fall("Planung → Heft → anderes Heft", "#/", async z => {
  await z.geh(BSP); await z.geh("#/zeitschriften"); const [a, b] = ["heft-a", "heft-b"]; // ohne freigeschaltete Hefte reicht die Adresse
  await z.geh("#/zeitschriften/" + a); await z.p.evaluate(x => location.replace("#/zeitschriften/" + x), b); await z.ruhe();
  gleich("zurück", await z.zurueck(), "#/zeitschriften"); gleich("weiter", await z.zurueck(), BSP);
});
fall("Themenseite → Arbeitsblatt, Lehrplan", "#/", async z => { await z.geh(WETTER); await z.klick("#kBlatt"); gleich("Blatt", await z.h(), /^#\/arbeitsblatt/); gleich("zurück", await z.zurueck(), WETTER); await z.geh("#/lehrplan/mathe"); gleich("zurück", await z.zurueck(), WETTER); gleich("Start", await z.zurueck(), START); });
fall("Klassenleben-Karte → Tafel → Karte", "#/", async z => {
  await z.geh(BSP); await z.geh("#/gestalten/klassenleben/spiele"); await z.p.waitForSelector(".kl-karten > *"); await z.p.click(".kl-karten > * >> nth=0"); await z.p.waitForSelector(".kl-pop"); const k = await z.h();
  await z.geh("#/merkliste"); gleich("zurück", await z.zurueck(), k); await z.p.waitForSelector(".kl-pop");
  gleich("Karte zu", await z.zurueck(), "#/gestalten/klassenleben/spiele"); if (await z.p.locator(".kl-pop").count()) throw Error("Karte noch offen"); gleich("weiter", await z.zurueck(), BSP);
});
fall("Startseite → Meine Blätter", "#/", async z => { await z.geh("#/arbeitsblatt/neu/leer"); await z.geh("#/"); await z.geh("#/arbeitsblatt/alle"); await z.p.waitForSelector("#abDatei:not([hidden])"); gleich("zurück", await z.zurueck(), START); });
fall("Meine Blätter → Blatt → Meine Blätter", "#/", async z => { await z.geh("#/arbeitsblatt/neu/leer"); const a = await z.h(); await z.geh("#/arbeitsblatt/neu/leer"); await z.geh("#/"); await z.geh("#/arbeitsblatt/alle"); await z.geh(a); gleich("zurück", await z.zurueck(), "#/arbeitsblatt/alle"); await z.p.waitForSelector("#abDatei:not([hidden])"); gleich("Start", await z.zurueck(), START); });
fall("Neues Blatt wird beim Zurück nicht noch einmal angelegt", "#/", async z => { await z.geh("#/arbeitsblatt/neu/leer"); const a = await z.h(), n = await z.p.evaluate(() => ABSpeicher.liste().length); await z.geh(WETTER); gleich("zurück", await z.zurueck(), a); const m = await z.p.evaluate(() => ABSpeicher.liste().length); if (m !== n) throw Error(`${m} statt ${n} Blätter`); });
fall("Reiter durchblättern zählt nicht", "#/", async z => { await z.geh("#/mathe"); for (const f of ["deutsch", "sachunterricht"]) await z.klick(`#reiter a[href="#/${f}"]`); gleich("da", await z.h(), "#/sachunterricht"); await z.klick("#unterleiste a.ul-l:not(.aktiv)"); gleich("Bereich", await z.h(), /^#\/sachunterricht\/./); gleich("zurück", await z.zurueck(), START); });
fall("Planung → Reiter Mathe → Planung", "#/", async z => { await z.geh(BSP); await z.klick('#reiter a[href="#/mathe"]'); await z.klick('#reiter a[href="#/deutsch"]'); gleich("zurück", await z.zurueck(), BSP); });
fall("Bereich → Thema → hinauf zum Bereich", "#/", async z => { await z.geh("#/sachunterricht/phaenomene"); await z.geh(WETTER); await z.geh("#/sachunterricht/phaenomene"); await w(300); gleich("zurück", await z.zurueck(), START); });
fall("Mitten in der App geöffnet: eine Ebene höher", WETTER, async z => { await z.klick("#kBlatt"); gleich("zurück", await z.zurueck(), WETTER); gleich("Bereich", await z.zurueck(), "#/sachunterricht/phaenomene"); gleich("Fach", await z.zurueck(), "#/sachunterricht"); gleich("Start", await z.zurueck(), START); });
fall("Lange Sitzung (Verlauf voll)", "#/", async z => { const l = ["#/merkliste", "#/lehrplan/mathe", WETTER, "#/galerie", "#/zeitschriften"]; const weg = []; for (let i = 0; i < 34; i++) { weg.push(l[i % 5]); await z.p.evaluate(x => { location.hash = x; }, l[i % 5]); await w(180); } await z.ruhe();
  for (let i = weg.length - 2; i >= 0; i--) gleich("Schritt " + i, await z.zurueck(), weg[i]); gleich("Start", await z.zurueck(), START); });
fall("Esc am PC", "#/", async z => { await z.geh(BSP); await z.geh(WETTER); await z.p.keyboard.press("Escape"); gleich("Esc", await z.ruhe(), BSP); gleich("danach", await z.zurueck(), START); });
fall("Offenes Fenster schließt zuerst", "#/", async z => { await z.geh(BSP); await z.geh(WETTER); await z.p.keyboard.press("f"); await z.p.waitForSelector("#suche:not([hidden])"); gleich("Suche zu", await z.zurueck(), WETTER); if (await z.p.locator("#suche:not([hidden])").count()) throw Error("Suche noch offen"); gleich("zurück", await z.zurueck(), BSP); });
fall("Alte Stelle auf der Seite", "#/", async z => { const pl = await z.planung(z); await w(900); await z.p.evaluate(() => scrollTo(0, 700)); await w(200); const y = await z.p.evaluate(() => scrollY); if (y < 300) throw Error("Seite scrollt nicht: " + y); await z.klick(".pl-ab"); await z.p.waitForSelector("#abEditor"); gleich("zurück", await z.zurueck(), pl); await w(1200); const n = await z.p.evaluate(() => scrollY); if (Math.abs(n - y) > 5) throw Error(`Höhe ${n} statt ${y}`); });
fall("Handy: Planung → Blatt → Planung", "#/", async z => { const pl = await z.planung(z); await z.klick(".pl-ab"); gleich("zurück", await z.zurueck(), pl); }, { viewport: { width: 390, height: 800 }, isMobile: true });
fall("Android überspringt unberührte Seiten", "#/", async z => { const sprung = async () => { await z.p.evaluate(() => { setTimeout(() => history.go(-2), 0); }); await w(250); return z.ruhe(); };
  const pl = await z.planung(z); await z.klick(".pl-ab"); gleich("zurück", await sprung(), pl); await z.klick('#reiter a[href="#/mathe"]'); await z.klick('#reiter a[href="#/deutsch"]'); gleich("Reiter", await sprung(), pl); gleich("weiter", await z.zurueck(), BSP); gleich("Start", await z.zurueck(), START); });
fall("Woche der Planung → Arbeitsblatt", "#/", async z => { await z.geh("#/gestalten/planung"); await z.geh("#/arbeitsblatt/neu/leer"); gleich("zurück", await z.zurueck(), "#/gestalten/planung"); });
fall("Schnell weiter und zurück: es steht die Seite zur Adresse da", "#/", async z => {
  const kurz = async (a, b) => { await z.p.evaluate(async ([a, b]) => { location.hash = a; await new Promise(r => setTimeout(r, 20)); location.hash = b; }, [a, b]); await z.ruhe(); await w(900); };
  await kurz(BSP, "#/gestalten/klassenleben/spiele"); if (!await z.p.locator(".kl-karten").count() || await z.p.locator(".pl-ed").count()) throw Error("Klassenleben fehlt");
  await kurz("#/gestalten/planung", "#/mathe"); if (await z.p.locator('#haupt [class^="pw-"], #haupt .pl-ed').count()) throw Error("Planung liegt über Mathe"); });
fall("Ohne Navigation API", "#/", async z => { const pl = await z.planung(z); await z.klick(".pl-ab"); gleich("zurück", await z.zurueck(), pl); await z.geh(WETTER); gleich("zurück", await z.zurueck(), pl); gleich("weiter", await z.zurueck(), BSP); gleich("Start", await z.zurueck(), START); }, { ohneApi: true });
fall("Fenster mit Zurück schließen lässt die Stelle stehen", "#/", async z => { await z.geh("#/thema/mathe/einmaleins"); await w(900); await z.p.evaluate(() => scrollTo(0, 3000)); await w(1500); const vor = await z.p.evaluate(() => scrollY); await z.p.evaluate(() => document.querySelector("#themaInhalt").click()); await z.p.waitForSelector(".m-blatt.auf"); await z.zurueck(); await w(600); const y = await z.p.evaluate(() => scrollY); if (vor < 1000 || Math.abs(y - vor) > 5) throw Error(`Höhe ${y} statt ${vor}`); }, { viewport: { width: 390, height: 800 }, isMobile: true });

(async () => {
  const b = await chromium.launch(), l = faelle.filter(f => f.name.includes(NUR));
  const lauf = async f => {
    const { ohneApi, ...o } = f.opt, c = await b.newContext({ viewport: { width: 1200, height: 800 }, hasTouch: true, serviceWorkers: "block", ...o }), p = await c.newPage(), err = [];
    p.setDefaultTimeout(15000); p.on("pageerror", e => err.push(e.message));
    if (ohneApi) await p.addInitScript(() => Object.defineProperty(window, "navigation", { value: undefined }));
    try { await p.goto(B + f.start); await p.waitForFunction(() => window.Portal && document.querySelector("#reiter a")); const z = hand(p); await z.ruhe(); await f.fn(z); if (err.length) throw Error("Skriptfehler: " + err[0]); console.log("ok", f.name); }
    catch (e) { schlecht++; console.log("FEHLER", f.name, "·", e.message.split("\n")[0]); }
    await c.close();
  };
  await Promise.all([0, 1, 2].map(async () => { while (l.length) await lauf(l.shift()); }));
  await b.close(); process.exit(schlecht ? 1 : 0);
})();
