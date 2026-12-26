/* Zahn und Blüte (Betrachter modelle/zerleg, ausführlich geprüft in modell_koerper_test.js). Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_zerleg_test.js [zahn|bluete] [Ordner für Bilder] */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const ALLE = { zahn: { teile: 6, namen: 6, mb: .5 }, bluete: { teile: 16, namen: 8, mb: .5 } }, nur = ALLE[process.argv[2]] ? process.argv[2] : "", ORDNER = process.argv[nur ? 3 : 2];
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok  " : "FEHLER", n, z); };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  await Promise.all((nur ? [nur] : Object.keys(ALLE)).flatMap(n => [[n, 1000, 640], [n, 390, 780]]).map(async ([n, width, height]) => { const w = `${n} ${width}: `, S = ALLE[n]; try {
    const c = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce", hasTouch: width < 500 }), p = await c.newPage(); p.on("pageerror", e => pruef(w + e.stack, false)); p.on("console", m => m.type() === "error" && pruef(w + m.text().slice(0, 300), false));
    await p.goto((process.env.BASIS || "http://localhost:8765/grundschule/") + `modelle/${n}/`); await p.waitForFunction(() => window.modell?.el.dataset.stand === "fertig", null, { timeout: 40000 });
    const ruhe = async () => { await p.waitForTimeout(60); await p.waitForFunction(() => modell.ruht(), null, { timeout: 30000 }); }, bild = x => ORDNER && p.screenshot({ path: `${ORDNER}/${n}-${width}-${x}.png` }), wert = () => p.textContent(".zl-wert"); await ruhe(); await bild("start");
    const stelle = id => p.evaluate(id => { const [x, y] = modell.ort(id); for (let r = 0; r < 190; r += 3) for (let a = 0; a < 6.28; a += .35) { const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; if (modell.trifft(X, Y) === id) return [X, Y]; } return null; }, id), ids = await p.evaluate(() => [...modell.teile().keys()]);
    pruef(w + "Teile und Größe", ids.length === S.teile && fs.statSync(path.join(__dirname, `../../modelle/${n}/${n}.bin`)).size < S.mb * 1e6, ids.length); pruef(w + "eine Ansicht, also keine Reiter", !await p.isVisible(".zl-ansicht"));
    await p.click(".zl-lauf"); await ruhe(); const zu = []; for (const i of ids) if (!await stelle(i)) zu.push(i); pruef(w + "auseinander ist jedes Teil zu sehen", !zu.length, zu.join());
    await p.click('[data-s="namen"]'); await ruhe(); await p.waitForTimeout(250); await bild("auf"); const t = await p.locator(".zl-schilder span").allTextContents(); pruef(w + "alle Namen", t.length === S.namen, t.join());
    pruef(w + "Namen im Bild", await p.evaluate(() => [...document.querySelectorAll(".zl-schilder span")].every(x => { const r = x.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth; })));
    await p.click('[data-s="namen"]'); await p.click('[data-s="setzen"]'); await ruhe(); await bild("setzen"); const los = () => p.evaluate(() => [...modell.teile().values()].filter(x => x.los).map(x => x.id)); pruef(w + "Umriss zeigt den Platz", await p.evaluate(() => [...modell.teile().values()].every(x => x.schemen.visible)));
    for (const id of await los()) { const s = await stelle(id); if (!s) { pruef(w + "greifbar: " + id, false); continue; } const [o, h] = await p.evaluate(id => [modell.ort(id), modell.heim(id)], id); await p.mouse.move(...s); await p.mouse.down(); await p.mouse.move(s[0] + h[0] - o[0], s[1] + h[1] - o[1], { steps: 4 }); await p.mouse.up(); await ruhe(); }
    pruef(w + "alles eingesetzt", !(await los()).length && await wert() === "Alles sitzt", (await los()).join()); await p.click('[data-s="finde"]'); await ruhe(); pruef(w + "Suchspiel fragt", /^Finde: (der|die|das) /.test(await wert())); await c.close();
  } catch (e) { pruef(w + e.stack, false); } }));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
