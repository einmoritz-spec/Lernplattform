/* „Ausprobieren“ auf den Themenseiten: Zeichnungen im dunklen Modus lesbar, Stellenwerttafel farbig, Rechentrainer über die ganze Breite.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/test/werkzeuge_test.js */
const { chromium } = require("playwright");
const WURZEL = process.env.WURZEL || "http://localhost:8765/";
let fehler = 0; const pruefe = (was, ok) => { console.log((ok ? "ok    " : "FEHLER") + " " + was); if (!ok) fehler++; };
(async () => {
  const b = await chromium.launch();
  const seite = async (dunkel, thema, breite = 1600) => {
    const c = await b.newContext({ serviceWorkers: "block", viewport: { width: breite, height: 1000 } }), p = await c.newPage();
    await c.addInitScript(d => localStorage.setItem("gsp.dunkel", d), dunkel ? "1" : "0"); await c.route(/^https:\/\//, r => r.abort());
    await p.goto(WURZEL + "grundschule/#/thema/" + thema); await p.waitForSelector("#werkzeuge .werkzeug", { state: "attached", timeout: 30000 });
    await p.evaluate(() => document.querySelector("[data-g=unterricht]").click()); await p.waitForTimeout(600); return p;
  };
  /* kleinster Kontrast zwischen Linien und Schrift, die direkt auf der Karte liegen, und der Karte */
  const kontrast = (p, wahl) => p.evaluate(wahl => {
    const zahl = f => { const x = document.createElement("canvas").getContext("2d"); x.fillStyle = f; x.fillRect(0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data]; };
    const hell = f => { const [r, g, b] = zahl(f).map(v => (v /= 255) <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
    const grund = hell(getComputedStyle(document.querySelector(".werkzeug")).backgroundColor);
    return Math.min(...[...document.querySelectorAll(wahl)].map(e => { const s = getComputedStyle(e), l = hell(e.tagName === "text" ? s.fill : s.stroke); return (Math.max(l, grund) + .05) / (Math.min(l, grund) + .05); }));
  }, wahl);
  for (const dunkel of [true, false]) {
    const art = dunkel ? "dunkel" : "hell";
    let p = await seite(dunkel, "mathe/zahlenraum-1000");
    pruefe(`Zahlenstrahl ${art}: Striche und Zahlen lesbar`, await kontrast(p, "#werkzeuge svg[viewBox='0 0 760 110'] :is(line,text)") > 7);
    p = await seite(dunkel, "werken/stromkreis-modell");
    pruefe(`Stromkreis ${art}: Kabel und Schrift lesbar`, await kontrast(p, "#werkzeuge .wz-inhalt svg>path:first-child,#werkzeuge .wz-inhalt svg>text") > 7);
    p = await seite(dunkel, "werken/motor-getriebe");
    pruefe(`Riemen ${art}: Riemen und Schrift lesbar`, await kontrast(p, "#werkzeuge [data-bild] svg>line:nth-child(-n+2),#werkzeuge [data-bild] text") > 7);
  }
  for (const [breite, spalten] of [[1600, 6], [390, 1]]) {
    const p = await seite(true, "mathe/zahlenraum-1000", breite);
    const m = await p.evaluate(() => { const w = document.querySelector("#werkzeuge"), r = w.querySelector(".wz-breit"); return { voll: r.offsetWidth === w.clientWidth, spalten: getComputedStyle(r.querySelector(".rechen-liste")).gridTemplateColumns.split(" ").length, ueber: document.documentElement.scrollWidth - innerWidth }; });
    pruefe(`Rechentrainer bei ${breite}px: volle Breite, ${spalten} Spalten`, m.voll && m.spalten === spalten && m.ueber <= 0);
  }
  const p = await seite(false, "mathe/zahlenraum-1000");
  pruefe("Stellenwerttafel: H, Z und E in eigenen Farben", await p.evaluate(() => new Set(["H", "Z", "E"].map(k => getComputedStyle(document.querySelector(`.swt th.s${k}`)).backgroundColor)).size) === 3);
  pruefe("Zahlenstrahl startet beim Zahlenraum des Themas", await p.inputValue("#werkzeuge [data-b]") === "1000");
  const daneben = await p.evaluate(() => { const s = document.querySelector("#werkzeuge [data-b]"), d = s.closest(".werkzeug"); let n = 0;
    for (const b of [20, 100, 1000]) { s.value = b; for (let i = 0; i < 100; i++) { s.onchange(); const x = +d.querySelector("input").dataset.l; if (x <= 0 || x >= b || x % (b === 1000 ? 10 : 1)) n++; } } return n; });
  pruefe("Zahlenstrahl: Pfeil steht immer auf einem Strich", daneben === 0);
  await b.close(); process.exit(fehler ? 1 : 0);
})();
