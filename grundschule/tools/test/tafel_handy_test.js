/* Tafeltool am Handy: oben links ein Knopf mit Pfeil statt der Leiste, darin alle Werkzeuge und Funktionen; ab Tablet derselbe Knopf neben den zuletzt benutzten Werkzeugen, Klasse und runden Knöpfen; nie Symbole ohne Wort.
   Dazu die Übersicht beim ersten Öffnen und die kurze Leiste, wenn viele Werkzeuge ausgeblendet sind.
   Aufruf: Server im Wurzelordner auf Port 8765, dann  node grundschule/tools/test/tafel_handy_test.js [Bilderordner] */
const { chromium } = require("playwright");
const BASIS = "http://localhost:8765/grundschule/index.html", ORDNER = process.argv[2];
const klasse = (id, name, kinder = []) => ({ id, name, kinder: kinder.map((n, i) => ({ id: id + i, name: n })), spalten: [], regeln: [], weg: { datum: "", ids: [] }, gezogen: [], verlauf: [], teams: [], einst: {} });
const DATEN = JSON.stringify({ aktiv: "a", klassen: [klasse("a", "3a", ["Ada", "Ben", "Cem"]), klasse("b", "4b")] });
let fehler = 0;
const pruefe = (n, ok, mehr = "") => { if (!ok) fehler++; console.log(ok ? "ok    " : "FEHLER", n, ok ? "" : JSON.stringify(mehr)); };

(async () => {
  const b = await chromium.launch();
  const seite = async (name, width, height, { touch = true, dunkel = false } = {}) => {
    const c = await b.newContext({ viewport: { width, height }, hasTouch: touch, isMobile: touch, serviceWorkers: "block", deviceScaleFactor: ORDNER && touch ? 2 : 1 });
    await c.addInitScript(([d, dk]) => { if (!localStorage.getItem("gsp.klassenwerkzeuge")) localStorage.setItem("gsp.klassenwerkzeuge", d); if (dk) document.addEventListener("DOMContentLoaded", () => document.documentElement.classList.add("gs-dunkel")); }, [DATEN, dunkel]);
    const p = await c.newPage(); p.on("pageerror", e => pruefe(name + ": Skriptfehler", false, e.message));
    await p.goto(BASIS + "#/klasse/timer"); await p.waitForSelector("#kwSeite .kw-werk"); await p.waitForTimeout(400);
    p.bild = n => ORDNER && p.screenshot({ path: `${ORDNER}/${name}-${n}.png` });
    p.auf = async () => { await p.tap("#kwMenue"); await p.waitForSelector(".kw-me-pop"); await p.waitForTimeout(200); };
    return p;
  };
  const menueMass = p => p.evaluate(() => {
    const m = document.querySelector(".kw-me-pop"), r = m.getBoundingClientRect(), k = document.querySelector("#kwMenue").getBoundingClientRect();
    return { werkzeuge: m.querySelectorAll("a[data-w]").length, alle: KL.liste().length, drin: r.left >= 0 && r.right <= innerWidth && r.bottom <= innerHeight && r.top >= k.bottom, rollt: m.scrollHeight - m.clientHeight,
      gekuerzt: [...m.querySelectorAll("span")].filter(s => s.scrollWidth > s.clientWidth).map(s => s.textContent), klein: [...m.querySelectorAll("a, button")].filter(x => x.getBoundingClientRect().height < 36).length };
  });
  const gut = m => m.werkzeuge === m.alle && m.alle > 10 && m.drin && !m.rollt && !m.gekuerzt.length && !m.klein;

  const hoch = async () => {
    const p = await seite("hoch", 390, 844);
    const o = await p.evaluate(() => { const v = document.querySelector("#kwVL"), r = v.getBoundingClientRect(); return { da: getComputedStyle(v).opacity === "1", links: r.left, unten: r.bottom, seite: document.querySelector("#kwSeite").getBoundingClientRect().top, leiste: v.querySelectorAll("a").length, name: v.textContent.trim(), rollt: document.documentElement.scrollHeight - innerHeight }; });
    pruefe("Knopf oben links, gleich zu sehen, keine Leiste", o.da && o.links < 20 && !o.leiste && o.name === "Timer", o);
    pruefe("Knopf verdeckt nichts, Seite rollt nicht", o.unten <= o.seite + 1 && o.rollt <= 0, o);
    await p.bild("zu"); await p.auf(); const m = await menueMass(p); pruefe("Menü zeigt alle Werkzeuge ohne Rollen", gut(m), m); await p.bild("offen");
    await p.tap("#kwMenue"); pruefe("zweiter Tipp schließt", !await p.locator(".kw-pop").count());
    await p.auf(); await p.touchscreen.tap(200, 820); pruefe("Tipp daneben schließt", !await p.locator(".kw-pop").count());
    await p.auf(); await p.tap(".kw-me-pop [data-w=timer]"); pruefe("offenes Werkzeug antippen schließt nur", !await p.locator(".kw-pop").count());
    await p.auf(); await p.tap(".kw-me-pop [data-w=laut]"); await p.waitForFunction(() => KL.aktiv === "laut"); pruefe("Werkzeug gewechselt", !await p.locator(".kw-pop").count() && (await p.textContent("#kwMenue")).trim() === "Lautstärke");
    await p.auf(); await p.tap("[data-m=uhr]"); await p.waitForTimeout(300); await p.keyboard.press("Escape");
    const u = await p.evaluate(() => { const [k, m, x] = ["#kwMenue", "#kwMini", ".kw-x-zu"].map(s => document.querySelector(s).getBoundingClientRect()); return [k.right, m.left, m.right, x.left]; });
    pruefe("kleine Uhr zwischen Pfeil und Schließen", u[0] <= u[1] && u[2] <= u[3], u);
    await p.auf(); await p.tap("[data-m=klasse]"); await p.tap(".kw-kw-pop [data-k=b]"); pruefe("Klasse gewechselt", await p.evaluate(() => KL.klasse().name) === "4b");
    await p.auf(); await p.tap("[data-m=stift]"); pruefe("Stift an", await p.evaluate(() => KL.stift.an)); await p.auf(); await p.tap("[data-m=stift]"); pruefe("Stift aus", !await p.evaluate(() => KL.stift.an));
    await p.auf(); await p.tap("[data-m=teilen]"); pruefe("Teilen öffnet", await p.locator(".kw-ov.kw-teilen").count() === 1); await p.keyboard.press("Escape");
    await p.auf(); await p.tap(".kw-me-pop [data-w=raster]"); await p.waitForFunction(() => KL.aktiv === "raster"); await p.auf(); await p.tap("[data-m=raster]"); pruefe("Anordnung wählbar", await p.locator(".kw-ra-pop").count() === 1); await p.keyboard.press("Escape");
    await p.auf(); await p.dispatchEvent(".kw-me-pop [data-w=film]", "contextmenu"); await p.tap(".kw-wz-pop [data-aus]"); await p.auf(); pruefe("lange drücken blendet aus", !await p.locator(".kw-me-pop [data-w=film]").count()); await p.keyboard.press("Escape");
    await p.waitForTimeout(4300); pruefe("in Ruhe ausgeblendet", await p.evaluate(() => getComputedStyle(document.querySelector("#kwVL")).opacity) === "0");
    await p.touchscreen.tap(195, 420); await p.waitForTimeout(400); pruefe("nach Berührung wieder da", await p.evaluate(() => getComputedStyle(document.querySelector("#kwVL")).opacity) === "1");
    await p.tap(".kw-x-zu"); await p.waitForTimeout(600); pruefe("Schließen", await p.evaluate(() => !/klasse/.test(location.hash) && !document.body.classList.contains("kw-handy")));
  };
  const klein = async () => { const p = await seite("klein", 360, 640, { dunkel: true }); await p.auf(); const m = await menueMass(p); pruefe("kleines Handy: Menü passt", gut(m), m); await p.bild("offen"); };
  const quer = async () => {
    const p = await seite("quer", 844, 390); await p.touchscreen.tap(100, 150); await p.waitForTimeout(400); await p.auf(); const m = await menueMass(p); pruefe("quer: Menü passt", gut(m), m); await p.bild("offen");
  };
  /* ab 601 px: Entweder steht jedes Werkzeug in der Leiste oder sie wird zum Knopf mit Pfeil; nie abgeschnitten, nie unter den Knöpfen rechts */
  const lage = p => p.evaluate(() => {
    const sicht = s => { const e = document.querySelector(s); return e && e.offsetWidth ? e.getBoundingClientRect() : null; }, l = sicht("#kwVL"), x = sicht("#kwX"), nav = document.querySelector("#kwVL nav"), m = sicht("#kwMini");
    const kn = [...document.querySelectorAll("#kwVL > button")].filter(b => b.offsetWidth).map(b => b.getBoundingClientRect());
    return { menue: !!sicht("#kwMenue"), luft: Math.round(x.left - l.right), links: l.left, fehlt: nav.offsetWidth ? Math.round(nav.lastElementChild.getBoundingClientRect().right - nav.getBoundingClientRect().right) : 0, raus: kn.some((r, i) => r.right > l.right + 1 || (i && r.left < kn[i - 1].right)),
      uhr: m && getComputedStyle(document.querySelector("#kwMini")).opacity !== "0" ? m.top >= l.bottom || m.right <= l.left : true };
  });
  const heil = o => o.luft >= 6 && o.links >= 0 && o.fehlt <= 1 && !o.raus && o.uhr;
  const zeigen = async p => { await p.evaluate(() => { clearInterval(window.halt); window.halt = setInterval(() => document.body.classList.add("kw-oben"), 20); }); await p.waitForTimeout(500); };
  const groesse = (n, w, h, touch, menue) => async () => {
    const p = await seite(n, w, h, { touch });
    for (const werkzeug of ["timer", "raster", "laut"]) {
      await p.evaluate(x => { location.hash = "#/klasse/" + x; }, werkzeug); await p.waitForFunction(x => KL.aktiv === x, werkzeug); await zeigen(p);
      const o = await lage(p); pruefe(`${n} ${w}, ${werkzeug}: alles zu sehen, nichts überlappt`, heil(o) && o.menue === menue, o);
    }
    await p.evaluate(() => document.querySelector(".kw-x-uhr").click()); await p.waitForTimeout(300); await p.keyboard.press("Escape"); await p.waitForTimeout(400);
    const u = await lage(p); pruefe(`${n} ${w}: mit kleiner Uhr`, heil(u), u);
    const z = await p.evaluate(() => { const v = [...document.querySelectorAll(".kw-vl-zuletzt a")].filter(a => a.offsetWidth); return { n: v.length, kurz: v.filter(a => { const s = a.querySelector("span"); return !s.offsetWidth || s.scrollWidth > s.clientWidth; }).length }; });
    pruefe(`${n} ${w}: zuletzt benutzte mit Namen`, !z.kurz && (w < 1024 || z.n >= 2), z); await p.bild("leiste");
    if (!touch) { await p.click("#kwMenue"); await p.waitForTimeout(200); } else await p.auf(); const m = await menueMass(p); pruefe(`${n} ${w}: Menü passt`, gut(m) && !await p.locator(".kw-me-pop [data-m]").count(), m); await p.bild("menue");
    await p.click(".kw-me-pop [data-w=raster]"); await p.waitForFunction(() => KL.aktiv === "raster"); pruefe(`${n} ${w}: Werkzeug gewechselt`, !await p.locator(".kw-pop").count());
    await p.click("#kwKlasse"); await p.click(".kw-kw-pop [data-k=b]"); pruefe(`${n} ${w}: Klasse neben dem Knopf`, await p.evaluate(() => KL.klasse().name) === "4b");
  };
  const drehen = async () => {
    const p = await seite("drehen", 1366, 1024, { touch: false }); await zeigen(p); const a = await lage(p);
    await p.setViewportSize({ width: 820, height: 1180 }); await p.waitForTimeout(400); const b1 = await lage(p); await p.click("#kwMenue"); const auf = await p.locator(".kw-me-pop").count();
    await p.setViewportSize({ width: 1366, height: 1024 }); await p.waitForTimeout(400); const c = await lage(p);
    pruefe("Größe ändern: überall heil", heil(a) && a.menue && heil(b1) && b1.menue && auf === 1 && heil(c) && c.menue, [a, b1, auf, c]);
    await p.setViewportSize({ width: 390, height: 844 }); await p.waitForTimeout(400); pruefe("Größe ändern: Handy ohne Reste", await p.evaluate(() => document.querySelector("#kwVL").className.trim() === "kw-vl" && !document.body.classList.contains("kw-oben-links")));
  };
  const gross = [["schmal", 601, 962, true, true], ["mini", 744, 1133, true, true], ["tablet", 820, 1180, true, true], ["tablet-quer", 1180, 820, true, true], ["pro", 1024, 1366, true, true], ["rechner", 1366, 768, false, true], ["tafel", 1920, 1080, true, true]].map(a => groesse(...a));
  /* viele Werkzeuge ausgeblendet: alle übrigen stehen mit Namen in der Leiste, kein Menü nötig */
  const wenige = async () => {
    const p = await seite("wenige", 1366, 768, { touch: false }); await p.evaluate(() => KL.REIHE.filter(w => !["timer", "laut", "gruppen", "bild"].includes(w)).forEach(w => KL.ausblenden(w))); await zeigen(p);
    const o = await lage(p), namen = await p.evaluate(() => [...document.querySelectorAll("#kwVL nav a span")].filter(s => s.offsetWidth).map(s => s.textContent).join());
    pruefe("wenige Werkzeuge: Leiste mit Namen", heil(o) && !o.menue && namen === "Timer,Lautstärke,Gruppen,Bild", [o, namen]);
  };
  /* erstes Öffnen: Übersicht statt Timer; danach das zuletzt benutzte Werkzeug */
  const erstes = (n, w, h, touch) => async () => {
    const p = await seite("erstes-" + n, w, h, { touch }); await p.evaluate(() => { localStorage.removeItem("gsp.klasseZuletzt"); localStorage.removeItem("gsp.kwOffen"); location.hash = "#/mathe"; });
    await p.waitForFunction(() => !KL.aktiv); await p.evaluate(() => document.querySelector("#kKlasse").click()); await p.waitForSelector(".kw-ue a"); await p.waitForTimeout(500);
    const o = await p.evaluate(() => ({ n: document.querySelectorAll(".kw-ue a").length, alle: KL.liste().length, kurz: [...document.querySelectorAll(".kw-ue a span")].filter(s => s.scrollWidth > s.clientWidth).length, zu: getComputedStyle(document.querySelector("#kwX")).opacity, rollt: document.documentElement.scrollHeight - innerHeight }));
    pruefe(`${n}: Übersicht zeigt alle Werkzeuge mit Namen`, o.n === o.alle && !o.kurz && o.zu === "1" && o.rollt <= 0, o); await p.bild("uebersicht");
    if (!touch) { await p.click("#kwKlasse"); await p.click(".kw-kw-pop [data-k=b]"); pruefe(`${n}: Klasse in der Übersicht gewechselt`, await p.evaluate(() => KL.klasse().name === "4b" && KL.aktiv === "uebersicht")); }
    await p.keyboard.press("s"); pruefe(`${n}: kein Stift in der Übersicht`, !await p.evaluate(() => KL.stift.an));
    await p.click('.kw-ue [data-w="gruppen"]'); await p.waitForFunction(() => KL.aktiv === "gruppen"); await p.keyboard.press("Escape"); await p.waitForFunction(() => location.hash === "#/mathe");
    await p.evaluate(() => document.querySelector("#kKlasse").click()); await p.waitForFunction(() => KL.aktiv); pruefe(`${n}: danach das zuletzt benutzte Werkzeug`, await p.evaluate(() => KL.aktiv === "gruppen" && !document.body.classList.contains("kw-uebersicht")));
  };
  const laeufe = [hoch, klein, quer, drehen, wenige, erstes("rechner", 1366, 768, false), erstes("handy", 390, 844, true), erstes("tablet", 820, 1180, true), ...gross], einer = async () => { for (let f; (f = laeufe.shift());) await f().catch(e => pruefe(f.name + ": " + e.message.slice(0, 300), false)); };
  await Promise.all([1, 2, 3, 4].map(einer)); // vier zugleich
  await b.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
