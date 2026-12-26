/* Prüft modelle/mondfinsternis: Physik, Bedienung, Bildschirmgrößen.
   Vorher im Repo-Ordner: python3 -m http.server 8765, dann: node grundschule/tools/test/modell_mondfinsternis_test.js */
const { chromium } = require("playwright");
let fehler = 0; const pruef = (n, ok, x = "") => { if (!ok) fehler++; console.log(ok ? "ok  " : "FEHL", n, x); };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-unsafe-swiftshader"] });
  const p = await b.newPage({ viewport: { width: 900, height: 560 } }), log = [];
  p.on("pageerror", e => log.push(e.message)); p.on("console", m => m.type() === "error" && log.push(m.text()));
  await p.goto("http://localhost:8765/grundschule/modelle/mondfinsternis/"); await p.waitForFunction(() => window.modell?.el.dataset.stand); await p.evaluate(() => modell.steh(true));
  pruef("alle Bilder geladen", await p.evaluate(() => modell.fertig));
  const r = await p.evaluate(async () => {
    const L = await import("./licht.js"), hell = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2], m = modell.mitLuft;
    const zaehl = f => { modell.setze({ std: 0, luft: true, ansicht: "aussen" }); modell.steh(true); for (let i = 0; i < 160; i++) modell.male(.09); const n = modell.korn.filter(k => k.q > 3 && k.weg == null && k.zurueck === undefined); return n.filter(k => f.includes(k.f)).length; };
    const sonne = modell.erdort(-23.1, -72.2), berlin = modell.erdort(52.5, 13.4), tokio = modell.erdort(35.7, 139.7);
    return { ziel: L.ZIEL, mitte: m(0), mond: m(.33), rand: m(.7), voll: m(1.39), hMitte: hell(m(0)), hRand: hell(m(.7)), sonne, berlin, tokio, blau: zaehl([0, 1]), rot: zaehl([4, 5]) }; });
  pruef("Boden: Ablenkung 60 bis 75 Bogenminuten", (1 - r.ziel[0]) / 59.2 * 3437.7 > 60 && (1 - r.ziel[0]) / 59.2 * 3437.7 < 75);
  pruef("je höher der Strahl, desto weniger abgelenkt", r.ziel.every((z, i) => !i || z > r.ziel[i - 1]));
  pruef("Schattenmitte 10.000- bis 1.000.000-mal dunkler", r.hMitte < 1e-4 && r.hMitte > 1e-6, r.hMitte.toExponential(1));
  pruef("Mond während der Finsternis rötlich", r.mond[0] > 2 * r.mond[1] && r.mond[1] > 2 * r.mond[2]);
  pruef("Rand des Kernschattens bläulich", r.rand[2] > r.rand[0]); pruef("außerhalb weißes Sonnenlicht", r.voll.every(x => Math.abs(x - 1) < .02));
  pruef("Sonne steht im Süden über 72° West", r.sonne[0] > .999, r.sonne[0].toFixed(4)); pruef("Berlin auf der Nachtseite und dem Mond zugewandt", r.berlin[0] < 0); pruef("Tokio auch", r.tokio[0] < -.3);
  pruef("hinter der Erde kommt vor allem Rot an", r.rot > 8 * r.blau, `rot ${r.rot}, blau ${r.blau}`);
  const mitte = () => p.evaluate(() => { modell.steh(true); modell.male(.01); const c = document.createElement("canvas"), k = modell.el.querySelector("canvas"), x = c.getContext("2d"), f = modell.el.querySelector(".mf-blick"), q = k.width / modell.el.clientWidth; c.width = c.height = 1; x.drawImage(k, (f.offsetLeft + f.offsetWidth / 2) * q, (f.offsetTop + f.offsetHeight * .72) * q, 4, 4, 0, 0, 1, 1); return [...x.getImageData(0, 0, 1, 1).data].slice(0, 3); });
  const rot = await mitte(); pruef("kleines Bild: Mond rot", rot[0] > 60 && rot[0] > 1.8 * rot[2], rot);
  await p.click(".mf-luft"); const aus = await mitte(); pruef("ohne Lufthülle dunkel", Math.max(...aus) < 12, aus);
  await p.click(".mf-luft"); for (const a of ["luft", "mond", "aussen"]) { await p.click(`[data-a=${a}]`); pruef("Ansicht " + a, await p.getAttribute(`[data-a=${a}]`, "aria-pressed") === "true"); }
  await p.evaluate(() => { const i = modell.el.querySelector("input"); i.value = -2.6; i.dispatchEvent(new Event("input")); }); const grau = await mitte(); pruef("vorher heller, grauer Mond", Math.min(...grau) > 90, grau);
  await p.click(".mf-i"); pruef("Erklärung auf", await p.isVisible(".mf-info")); await p.keyboard.press("Escape"); pruef("Erklärung zu", !await p.isVisible(".mf-info"));
  await p.evaluate(() => modell.setze({ std: 0 }));
  for (const [w, h] of [[1920, 1080], [1024, 768], [768, 1024], [390, 844], [844, 390], [320, 568]]) {
    await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(150);
    for (const a of ["aussen", "luft", "mond"]) { const f = await p.evaluate(a => { modell.setze({ ansicht: a }); modell.steh(true); modell.male(.02); const R = s => modell.el.querySelector(s).getBoundingClientRect(), i = R(".mf-i"), o = [...modell.el.querySelectorAll(".mf-oben button")].map(b => b.getBoundingClientRect()), bl = R(".mf-blick"), aus = [];
      const ueber = (x, y) => x.left < y.right && y.left < x.right && x.top < y.bottom && y.top < x.bottom; if (o.some(b => ueber(b, i))) aus.push("i über Reiter"); if (ueber(bl, i)) aus.push("i über Mond"); if (o.some(b => b.left < 0 || b.right > innerWidth)) aus.push("Reiter ragt hinaus"); if (R(".mf-luft").right > innerWidth) aus.push("Schalter ragt hinaus");
      for (const s of modell.el.querySelectorAll(".mf-schild b")) { const q = s.getBoundingClientRect(); if (+getComputedStyle(s.parentNode).opacity && (q.left < -1 || q.right > innerWidth + 1)) aus.push("Schild " + s.textContent); } return aus; }, a); pruef(`${w}×${h} ${a}`, !f.length, f.join(", ")); }
  }
  pruef("keine Fehler", !log.length, log.join(" | ")); await b.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
