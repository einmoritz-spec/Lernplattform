/* Leiste unten im Arbeitsblatt-Editor am Handy: Baustein, Blatt, Lösung und Mehr reagieren auf Antippen, ein Baustein lässt sich einfügen und bearbeiten.
   Anlass: Ein Klick-Fänger für ganz andere Knöpfe (js/druckmaterial.js) hatte dasselbe Kürzel und schluckte jeden Tipp.
   Aufruf: node grundschule/tools/test/handy_leiste_test.js [URL] [Bildordner]   (vorher im Repo: python3 -m http.server 8766) */
const { chromium, devices } = require("playwright");
const URL_ = process.argv[2] || "http://localhost:8766/grundschule/index.html", BILD = process.argv[3];
let fehler = 0;
const ok = (g, was, gut, info = "") => { if (!gut) fehler++; console.log(`${gut ? "ok    " : "FEHLER"} ${g}: ${was}${info ? " (" + info + ")" : ""}`); };

async function geraet(br, name) {
  const { defaultBrowserType, ...d } = devices[name];
  const ctx = await br.newContext({ ...d, serviceWorkers: "block", ignoreHTTPSErrors: true }), pg = await ctx.newPage();
  pg.setDefaultTimeout(5000);
  pg.on("pageerror", e => ok(name, "Skriptfehler", false, e.message));
  const hat = k => pg.evaluate(k => document.querySelector("#abEditor, #abRahmen") && !!document.querySelector(k), k);
  const tippe = async k => { await pg.locator(`#abDaumen [data-dm="${k}"]`).tap(); await pg.waitForTimeout(600); };
  const schritt = async (was, f) => { try { await f(); } catch (e) { ok(name, was, false, e.message.split("\n")[0]); } };
  await pg.goto(URL_ + "#/arbeitsblatt"); await pg.waitForSelector("#abSeiten .ab-seite", { timeout: 60000 }); await pg.waitForTimeout(500);

  await schritt("Blatt", async () => { await tippe("blatt"); ok(name, "„Blatt“ öffnet das Menüband", await hat("#abRahmen.band-auf")); await tippe("blatt"); ok(name, "„Blatt“ schließt es wieder", !await hat("#abRahmen.band-auf")); });
  await schritt("Lösung", async () => { await tippe("loes"); ok(name, "„Lösung“ schaltet ein", await hat('#abDaumen [data-dm="loes"].an')); await tippe("loes"); });
  await schritt("Mehr", async () => { await tippe("mehr"); ok(name, "„Mehr“ öffnet das Menü", await hat(".ab-mehrpop")); await tippe("mehr"); });
  await schritt("Baustein", async () => {
    await tippe("bib"); ok(name, "„Baustein“ öffnet die Liste", await hat("#abEditor.bib-auf"));
    if (BILD) await pg.screenshot({ path: `${BILD}/handy-liste-${name.replace(/\W+/g, "")}.png` });
    await pg.locator("#abBib input").first().fill("Zahlenmauer"); await pg.waitForTimeout(400);
    await pg.locator(".ab-bib-el:visible", { hasText: /^\s*Zahlenmauer\s*$/ }).first().tap(); await pg.waitForTimeout(900);
    ok(name, "Baustein liegt auf dem Blatt", await pg.locator(".ab-bs[data-id]").count() === 1);
  });
  await schritt("Bearbeiten", async () => {
    if (!await hat(".ab-bs.gewaehlt")) { await pg.locator(".ab-bs[data-id]").first().tap(); await pg.waitForTimeout(500); }
    ok(name, "Baustein ist gewählt", await hat(".ab-bs.gewaehlt"));
    ok(name, "Einstellungen sind offen", await hat("#abEditor.eig-auf") && await pg.locator("#abEig button:visible").count() > 3);
    if (BILD) await pg.screenshot({ path: `${BILD}/handy-baustein-${name.replace(/\W+/g, "")}.png` });
  });
  await ctx.close();
}
(async () => {
  const br = await chromium.launch();
  await Promise.all(["Galaxy S9+", "iPhone 13"].map(n => geraet(br, n)));
  await br.close();
  console.log(fehler ? `${fehler} Fehler` : "Alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
