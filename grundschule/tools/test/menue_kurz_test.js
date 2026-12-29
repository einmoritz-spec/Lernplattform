/* Kurzes Menü der App und die Schnellzugriffe in den Einstellungen am Computer, Tablet und Handy.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/test/menue_kurz_test.js [Bilderordner] */
const { chromium } = require("playwright");
const B = "http://localhost:8765/grundschule/index.html", ORDNER = process.argv[2];
let schlecht = 0;
const ok = (was, ja, info = "") => { if (!ja) schlecht++; console.log((ja ? "ok     " : "FEHLER ") + was + (ja || info === "" ? "" : " · " + JSON.stringify(info))); };
const GERAETE = [["Computer", 1440, 900], ["Laptop", 1280, 720], ["Tablet", 820, 1180], ["Handy", 390, 844], ["Handy klein", 360, 740]];

async function lauf(b, [name, width, height]) {
  const touch = width < 1200, c = await b.newContext({ viewport: { width, height }, ...(touch ? {} : { screen: { width: 1920, height: 1200 } }), hasTouch: touch, isMobile: touch, serviceWorkers: "block", deviceScaleFactor: ORDNER ? 2 : 1 }), p = await c.newPage(), err = [];
  p.setDefaultTimeout(12000); p.on("pageerror", e => err.push(e.message));
  const w = ms => p.waitForTimeout(ms), t = (was, ja, info) => ok(name + ": " + was, ja, info);
  const bild = async n => { if (ORDNER) await p.screenshot({ path: `${ORDNER}/${n}-${name.toLowerCase().replace(/ /g, "-")}.png` }); };
  const sichtbar = s => p.evaluate(x => !!document.querySelector(x)?.getClientRects().length, s);
  const einst = async () => { await p.click("#kMenue"); await p.click("#kFaecher"); await p.waitForSelector("#faecher .ew-land"); await w(400); };
  const zu = async () => { for (let i = 0; i < 3 && await p.evaluate(() => [...document.querySelectorAll(".overlay")].some(o => !o.hidden)); i++) { await p.keyboard.press("Escape"); await w(250); } };
  try {
    await p.goto(B + "#/mathe"); await p.waitForSelector("#haupt h2, #haupt h1"); await w(700);
    await p.click("#kMenue"); await w(300); await bild("menue");
    const m = await p.evaluate(() => { const e = document.querySelector("#gsMenue"), r = e.getBoundingClientRect(); return { n: e.querySelectorAll(".gs-menue-eintrag").length, rollt: e.scrollHeight - e.clientHeight, unten: r.bottom, namen: [...e.querySelectorAll(".gs-menue-eintrag")].map(x => x.innerText.trim()) }; });
    t("Menü hat 15 Einträge (Sammlung erst mit Vögeln oder Pflanzen sichtbar), je zwei kurze in einer Zeile", m.n === 15, m);
    t("Menü passt ganz auf den Bildschirm, ohne Rollen", m.rollt <= 1 && m.unten <= height, m);
    await p.click("#kMDunkel"); await w(300); t("Dunkler Modus schaltet", await p.evaluate(() => document.documentElement.classList.contains("gs-dunkel")));
    await einst(); await bild("einstellungen-dunkel"); await zu(); await p.evaluate(() => GSD.setzeDunkel(false));

    await einst(); await bild("einstellungen");
    t("Einstellungen zeigen die Schnellzugriffe zuerst", await p.evaluate(h => { const r = document.querySelector("#kKorb").getBoundingClientRect(); return r.bottom < h; }, height));
    t("nichts ragt seitlich heraus", await p.evaluate(() => { const e = document.querySelector("#faecherInhalt"); return e.scrollWidth <= e.clientWidth + 1 && document.documentElement.scrollWidth <= innerWidth; }));
    t("Desktop-Ansicht nur an Touch-Geräten", await sichtbar("#kDesktop") === touch);
    await p.click("#kFarbe"); await w(200);
    const f = await p.evaluate(() => { const r = document.querySelector(".gsd-pop")?.getBoundingClientRect(); return r && [r.left, r.top, r.right, r.bottom]; });
    t("Farbwahl klappt im Bild auf", f && f[0] >= 0 && f[2] <= width && f[3] <= height, f); await bild("farbe");
    await p.click(".gsd-schnell button >> nth=2"); await w(200);
    t("Farbe wirkt", await p.evaluate(() => document.documentElement.dataset.akzent === "frei"));
    await p.keyboard.press("Escape"); await w(200);
    t("Esc schließt zuerst nur die Farbwahl", !await sichtbar(".gsd-pop") && await sichtbar("#faecherInhalt"));
    await p.evaluate(() => GSD.setzeAkzent("")); await zu();

    for (const [id, ziel] of [["kSichern", ".lps-zeile"], ["kTeilen", null], ["kOffline", "#offlineInhalt"], ["kKorb", "#papierkorbInhalt"]]) {
      await einst(); await p.click("#" + id); await w(700);
      const auf = ziel ? await sichtbar(ziel) : await p.evaluate(() => { const e = document.elementFromPoint(innerWidth / 2, innerHeight / 2); return !!e && !e.closest("#haupt, #kopf"); });
      t(id + " öffnet sein Fenster, Einstellungen sind zu", auf && !await sichtbar("#faecherInhalt"));
      await p.goto("about:blank"); await p.goto(B + "#/mathe"); await p.waitForSelector("#haupt h2, #haupt h1"); await w(500);
    }
    await einst(); await p.click("#kHintergrund"); await w(700);
    t("Hintergrund öffnet die Leiste auf der Startseite", await sichtbar(".hg-panel") && !await sichtbar("#faecherInhalt"));
    await p.goto("about:blank"); await p.goto(B + "#/mathe"); await p.waitForSelector("#haupt h2, #haupt h1"); await w(500);

    await p.click("#kMenue"); await p.click("#kInfo"); await w(300); await bild("hilfe"); await p.click("#infoRg"); await w(500);
    t("Rundgang über die Hilfe", await sichtbar("#rundgangRahmen"));
    await p.goto("about:blank"); await p.goto(B + "#/mathe"); await p.waitForSelector("#haupt h2, #haupt h1"); await w(500);

    for (const [wort, ziel] of [["Papierkorb", "#papierkorbInhalt"], ["Offline", "#offlineInhalt"], ["Farbe", ".gsd-pop"], ["Hilfe", "#infoInhalt"], ["Hintergrund", ".hg-panel"]]) {
      await p.click("#kSuche"); await p.fill("#suchEingabe", wort); await w(900);
      const tr = p.locator("#suchTreffer a", { has: p.locator("b", { hasText: new RegExp("^" + wort + "$") }) }).first();
      if (!await tr.count()) { t("Suche findet " + wort, false); await zu(); continue; }
      await tr.click(); await w(700); t(`Suche öffnet „${wort}“`, await sichtbar(ziel));
      await p.goto("about:blank"); await p.goto(B + "#/mathe"); await p.waitForSelector("#haupt h2, #haupt h1"); await w(500);
    }
  } catch (e) { t("ohne Abbruch", false, e.message.slice(0, 300)); }
  t("keine Skriptfehler", !err.length, err); await c.close();
}
(async () => { const b = await chromium.launch(); for (const g of GERAETE) await lauf(b, g); await b.close(); console.log(schlecht ? schlecht + " Fehler" : "Alles gut"); process.exit(schlecht ? 1 : 0); })();
