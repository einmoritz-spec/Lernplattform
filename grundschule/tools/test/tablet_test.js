/* Tablet-Bedienung des Arbeitsblatt-Editors (plan/TOUCH_PLAN.md, „Tablet: Feinschliff“) mit echten Berührungen prüfen.
   Aufruf: node grundschule/tools/test/tablet_test.js [URL] [Gerät …]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/index.html#/arbeitsblatt";
const GERAETE = { "Galaxy Tab hoch": [800, 1280], "Galaxy Tab quer": [1280, 800], "iPad hoch": [820, 1180], "iPad quer": [1194, 834], "iPad mini quer": [1133, 744] };
const wahl = process.argv.slice(3), namen = wahl.length ? wahl : Object.keys(GERAETE);
let fehler = 0;
const ok = (g, was, gut, info = "") => { if (!gut) fehler++; console.log(`${gut ? "ok    " : "FEHLER"} ${g}: ${was}${info !== "" ? " (" + info + ")" : ""}`); };

async function geraet(br, name) {
  const [width, height] = GERAETE[name];
  const ctx = await br.newContext({ viewport: { width, height }, isMobile: true, hasTouch: true, serviceWorkers: "block" });
  const pg = await ctx.newPage(), cdp = await ctx.newCDPSession(pg); pg.setDefaultTimeout(5000);
  pg.on("pageerror", e => ok(name, "Skriptfehler", false, e.message));
  const warte = ms => pg.waitForTimeout(ms);
  const T = (type, pts) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pts.map(([x, y, id = 0]) => ({ x, y, id })) });
  const tipp = async (x, y, pause = 400) => { await T("touchStart", [[x, y]]); await warte(40); await T("touchEnd", []); await warte(pause); };
  const box = (s, i = 0) => pg.locator(s).nth(i).boundingBox();
  const tippe = async s => { await pg.locator(s).first().scrollIntoViewIfNeeded(); const b = await box(s); await tipp(b.x + b.width / 2, b.y + b.height / 2); };
  const zieh = async (von, nach, { halten = 0, amZiel = 0, schritte = 12, ende = true } = {}) => {
    await T("touchStart", [von]); await warte(halten || 20);
    for (let i = 1; i <= schritte; i++) { await T("touchMove", [[von[0] + (nach[0] - von[0]) * i / schritte, von[1] + (nach[1] - von[1]) * i / schritte]]); await warte(20); }
    await warte(amZiel); if (ende) { await T("touchEnd", []); await warte(400); }
  };
  const mitte = b => [b.x + b.width / 2, b.y + b.height / 2];
  const reihe = () => pg.evaluate(() => [...document.querySelectorAll(".ab-bs[data-id]")].map(e => e.dataset.id).join());
  const einfuegen = async n => {
    if (await pg.locator("#abFab").isVisible()) await tippe("#abFab"); else if (await pg.locator("#abEditor.bib-zu").count()) await tippe('[data-rail="mathe"]');
    await warte(350); await pg.locator("#abBib input").first().fill(n); await warte(400);
    await pg.locator(".ab-bib-el:visible", { hasText: new RegExp("^\\s*" + n + "\\s*$") }).first().scrollIntoViewIfNeeded();
    const b = await pg.locator(".ab-bib-el:visible", { hasText: new RegExp("^\\s*" + n + "\\s*$") }).first().boundingBox(); await tipp(b.x + b.width / 2, b.y + b.height / 2, 600);
  };
  await pg.goto(URL_); await pg.waitForSelector("#abSeiten .ab-seite"); await warte(800);
  await einfuegen("Rechenpäckchen"); await einfuegen("Zahlenmauer");

  // Layout: nichts abgeschnitten, Tippflächen groß genug
  const wz = await box(".ab-bs-wz"), m = await box("#abMitte"), eig = await box("#abEig");
  ok(name, "Leiste am Baustein ganz sichtbar", wz.x >= m.x && wz.x + wz.width <= Math.min(width, eig.x) + .5 && wz.y >= m.y && wz.y + wz.height <= height, `${Math.round(wz.x)}–${Math.round(wz.x + wz.width)}, Einstellungen ab ${Math.round(eig.x)}`);
  const f = await box(".ab-seite .ab-fmt"); ok(name, "Formatknopf ganz sichtbar", f.x >= 0, Math.round(f.x));
  const klein = await pg.evaluate(() => [...document.querySelectorAll("#abRahmen button, .ab-bs-wz button")].filter(e => {
    const r = e.getBoundingClientRect(), s = getComputedStyle(e); if (r.width < 2 || r.bottom < 0 || r.top > innerHeight || r.left > innerWidth || r.right < 0 || s.visibility === "hidden") return false;
    const q = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return q && e.contains(q) && r.height < 38;
  }).map(e => (e.getAttribute("data-tip") || e.textContent).trim().slice(0, 20) + " " + Math.round(e.getBoundingClientRect().height)));
  ok(name, "Knöpfe mindestens 38 px hoch", !klein.length, klein.slice(0, 5).join(", "));
  ok(name, "Seite nicht breiter als der Bildschirm", await pg.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

  // Ecke ziehen; ein zweiter Finger stört nicht; Doppeltipp stellt die volle Größe wieder her
  const groesse = () => pg.evaluate(() => { const g = document.querySelector(`#abSeiten g[data-b="${document.querySelector(".ab-bs.gewaehlt").dataset.id}"]`).getBoundingClientRect(); return g.height; });
  const b0 = await groesse(), br0 = (await box(".ab-bs.gewaehlt")).width; let e = mitte(await box(".ab-ecke.rechts"));
  await zieh(e, [e[0] - br0 * .3, e[1] - 20], { ende: false });
  await T("touchMove", [[e[0] - br0 * .3, e[1] - 20], [m.x + 20, m.y + 60, 1]]); await warte(60); await T("touchEnd", []); await warte(400);
  const b1 = await groesse(); ok(name, "Ecke verkleinert den Baustein", b1 < b0 * .9, `${Math.round(b0)} → ${Math.round(b1)}`);
  ok(name, "Nach dem Loslassen hängt kein Griff mehr", await pg.evaluate(() => !document.querySelector(".ab-geist") && !/ab-zieht/.test(document.body.className)));
  e = mitte(await box(".ab-ecke.rechts")); await tipp(...e, 90); await tipp(...mitte(await box(".ab-ecke.rechts")), 500);
  ok(name, "Doppeltipp auf die Ecke: volle Größe", Math.abs(await groesse() - b0) < 3, Math.round(await groesse()));
  // vom Gerät abgebrochene Berührung
  e = mitte(await box(".ab-ecke.rechts")); await zieh(e, [e[0] - 60, e[1]], { ende: false }); await T("touchCancel", []); await warte(400);
  ok(name, "Abgebrochene Berührung löst den Griff", await pg.evaluate(() => !document.querySelector(".ab-geist") && !/ab-zieht/.test(document.body.className)));
  e = mitte(await box(".ab-ecke.rechts")); await tipp(...e, 90); await tipp(...mitte(await box(".ab-ecke.rechts")), 500);

  // festhalten und ziehen: umsortieren
  const vor = await reihe(), o1 = await box(".ab-bs[data-id]", 0), o2 = await box(".ab-bs[data-id]", 1);
  await zieh([o2.x + o2.width * .45, o2.y + o2.height * .6], [o1.x + o1.width * .5, o1.y + 5], { halten: 600, amZiel: 60 });
  ok(name, "Festhalten und ziehen sortiert um", vor !== await reihe());

  // Text frei verschieben
  await einfuegen("Text");
  const tb = await box(".ab-bs.gewaehlt"), sc0 = await pg.evaluate(() => document.querySelector("#abMitte").scrollTop);
  await zieh([tb.x + 60, tb.y + tb.height / 2], [tb.x + 110, tb.y + tb.height / 2 + 120], { halten: 600 });
  const tn = await box(".ab-bs.gewaehlt");
  ok(name, "Textfeld frei verschoben", await pg.locator(".ab-bs.gewaehlt.frei").count() === 1 && tn.y - tb.y > 60, `${Math.round(tn.x - tb.x)}/${Math.round(tn.y - tb.y)} px`);
  // wischen über dem Textfeld verschiebt es nicht
  const t0 = await box(".ab-bs.gewaehlt"), s0 = await pg.evaluate(() => document.querySelector("#abMitte").scrollTop);
  await zieh([t0.x + 60, t0.y + t0.height / 2], [t0.x + 60, t0.y - 120]);
  const t1 = await box(".ab-bs.gewaehlt"), s1 = await pg.evaluate(() => document.querySelector("#abMitte").scrollTop);
  ok(name, "Wischen verschiebt das Textfeld nicht", Math.abs((t1.y + s1) - (t0.y + s0)) < 4, `gescrollt ${Math.round(s1 - s0)}`);

  // am Rand mitscrollen
  if (await pg.evaluate(() => { const m = document.querySelector("#abMitte"); m.scrollTop = 0; return m.scrollHeight - m.clientHeight > 150; })) {
    await warte(200); const a = await box(".ab-bs[data-id]", 0);
    await zieh([a.x + a.width * .45, a.y + a.height * .6], [a.x + a.width * .45, height - 12], { halten: 600, amZiel: 700, ende: false });
    const st = await pg.evaluate(() => document.querySelector("#abMitte").scrollTop); await T("touchCancel", []); await warte(300);
    ok(name, "Blatt scrollt beim Ziehen am Rand mit", st > 60, Math.round(st));
  }
  // Leiste bleibt beim Scrollen im Bild
  await pg.evaluate(() => { document.querySelector("#abMitte").scrollTop = 0; }); await warte(200);
  const z = await box(".ab-bs[data-id]", 0); await tipp(z.x + z.width * .5, z.y + z.height - 5); if (await pg.locator(".ab-elinline, .ab-inline").count()) { await pg.keyboard.press("Escape"); await warte(200); }
  if (await pg.locator(".ab-bs-wz").count()) {
    await pg.evaluate(() => { const m = document.querySelector("#abMitte"), b = document.querySelector(".ab-bs.gewaehlt").getBoundingClientRect(); m.scrollTop += b.top - m.getBoundingClientRect().top + 30; }); await warte(300);
    const w = await box(".ab-bs-wz"), mm = await box("#abMitte"); ok(name, "Leiste bleibt beim Scrollen sichtbar", w.y >= mm.y && w.y + w.height <= height, Math.round(w.y - mm.y));
  }
  await ctx.close();
}
(async () => {
  const br = await chromium.launch();
  await Promise.all(namen.map(n => geraet(br, n).catch(e => ok(n, "Ablauf", false, e.message.split("\n")[0]))));
  await br.close(); console.log(fehler ? `${fehler} Fehler` : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
