/* 3D-Modell „Mein Körper“ und der Betrachter modelle/zerleg. Server im Repo-Ordner auf Port 8765.
   node grundschule/tools/test/modell_koerper_test.js [ansichten|spiele|groessen] [Ordner für Bilder]   (ohne Angabe: alles) */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const TEILE = ["ansichten", "spiele", "groessen"], teil = TEILE.includes(process.argv[2]) ? process.argv[2] : "", ORDNER = process.argv[teil ? 3 : 2], URL_ = (process.env.BASIS || "http://localhost:8765/grundschule/") + "modelle/koerper/";
let schlecht = 0; const pruef = (n, ok, z = "") => { if (!ok) schlecht++; console.log(ok ? "ok  " : "FEHLER", n, z); };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
  const seite = async (width = 1000, height = 640, o = {}) => { const c = await b.newContext({ viewport: { width, height }, reducedMotion: "reduce", ...o }), p = await c.newPage(); p.on("pageerror", e => pruef("kein Skriptfehler: " + e.stack, false)); p.on("console", m => { if (m.type() === "error") pruef("keine Fehlermeldung: " + m.text().slice(0, 400), false); });
    await p.goto(URL_); await p.waitForFunction(() => window.modell?.el.dataset.stand === "fertig", null, { timeout: 40000 }); await ruhe(p); return p; };
  const ruhe = async p => { await p.waitForTimeout(60); await p.waitForFunction(() => modell.ruht(), null, { timeout: 30000 }); };
  const bild = (p, n) => ORDNER && p.screenshot({ path: `${ORDNER}/${n}.png` }), lage = p => p.evaluate(() => modell.lage()), wert = p => p.textContent(".zl-wert");
  /* tippt auf eine Stelle, an der das Teil wirklich vorn liegt */
  const stelle = (p, id) => p.evaluate(id => { const [x, y] = modell.ort(id); for (let r = 0; r < 160; r += 5) for (let a = 0; a < 6.28; a += .7) { const X = x + Math.cos(a) * r, Y = y + Math.sin(a) * r; if (modell.trifft(X, Y) === id) return [X, Y]; } return null; }, id);
  const tippe = async (p, id) => { const s = await stelle(p, id); if (!s) throw new Error(id + " ist nicht zu sehen"); await p.mouse.click(...s); await ruhe(p); };

  const T = {
    async ansichten() {
      const gross = ["organe.bin", "skelett.bin"].reduce((s, d) => s + fs.statSync(path.join(__dirname, "../../modelle/koerper", d)).size, 0); pruef("zusammen unter 2 MB", gross < 2e6, gross);
      const p = await seite(); pruef("Start: Organe, alles an seinem Platz", (l => l.ansicht === "organe" && l.auf === 0 && l.raus === "")(await lage(p)));
      await tippe(p, "leber"); pruef("Antippen nimmt die Leber heraus und nennt sie", (await lage(p)).raus === "leber" && await wert(p) === "Leber"); await bild(p, "leber");
      await tippe(p, "leber"); pruef("noch einmal: wieder drin", (await lage(p)).raus === "" && await wert(p) === "");
      await p.click(".zl-lauf"); await ruhe(p); pruef("Knopf zieht alles auseinander", (await lage(p)).auf === 1);
      const frei = await p.evaluate(() => [...modell.teile().values()].filter(x => x.g.visible && x.an === 1).map(x => x.id)); const zu = []; for (const id of frei) if (!await stelle(p, id)) zu.push(id); pruef("auseinander: jedes Organ ist zu sehen", frei.length === 14 && !zu.length, zu.join());
      await p.click('[data-s="namen"]'); await ruhe(p); const n = await p.locator(".zl-schilder span").allTextContents(); pruef("auseinander: alle 12 Namen, keiner doppelt", n.length === 12 && new Set(n).size === 12, n.join()); await bild(p, "namen");
      await p.click(".zl-lauf"); await ruhe(p); const v = await p.locator(".zl-schilder span").allTextContents(); pruef("von vorn: Nieren sind verdeckt und bekommen keinen Namen", !v.includes("Niere") && v.includes("Herz") && v.includes("Leber"), v.join());
      pruef("jede Linie endet auf dem Teil, das sie nennt", await p.evaluate(() => { const s = [...document.querySelectorAll(".zl-schilder span")], k = [...document.querySelectorAll(".zl-linien circle")]; return s.length === k.length && s.every((x, i) => { const t = modell.teile().get(modell.trifft(+k[i].getAttribute("cx"), +k[i].getAttribute("cy"))); return t?.p.t === x.textContent; }); }));
      await p.evaluate(() => modell.blick({ az: 180 })); await ruhe(p); pruef("von hinten: Nieren haben einen Namen", (await p.locator(".zl-schilder span").allTextContents()).includes("Niere"));
      await p.click('[data-a="skelett"]'); await ruhe(p); pruef("Skelett: Organe sind weg", await p.evaluate(() => !modell.teile().get("herz").g.visible && modell.teile().get("schaedel").g.visible)); await bild(p, "skelett");
      const vor = await lage(p); await p.mouse.move(300, 300); await p.mouse.down(); await p.mouse.move(420, 330, { steps: 6 }); await p.mouse.up(); await ruhe(p); await p.mouse.wheel(0, -300); await ruhe(p); const nach = await lage(p); pruef("Ziehen dreht, Rad zoomt", nach.az !== vor.az && nach.ab < vor.ab);
      await p.click('[data-a="beides"]'); await ruhe(p); await tippe(p, "rippen"); await tippe(p, "herz"); const l = await lage(p); pruef("Zusammen: Rippen weg, dann das Herz", l.raus.split(" ").sort().join() === "herz,rippen"); await bild(p, "beides");
      await p.evaluate(l => { modell.zeige("organe"); modell.wieder(l); }, l); await ruhe(p); pruef("Stand kommt genau wieder", JSON.stringify(await lage(p)) === JSON.stringify(l));
      for (const x of [null, 3, {}, { ansicht: "x", auf: "a", raus: 7, az: NaN, ho: 1e9, ab: -1, vx: "1" }, { raus: "toString __proto__" }]) await p.evaluate(x => modell.wieder(x), x); await ruhe(p); pruef("kaputter Stand stört nicht", await p.evaluate(() => Object.values(modell.lage()).every(v => typeof v !== "number" || Number.isFinite(v))));
      pruef("Bild fürs Arbeitsblatt", await p.evaluate(async () => { const f = await modell.foto(); return f.type === "image/jpeg" && f.size > 9000; }));
      await p.click('[data-s="info"]'); pruef("Quellen hinter dem i", /BodyParts3D[\s\S]*CC BY 4\.0[\s\S]*Human Reference Atlas/.test(await p.innerText(".zl-info"))); await p.mouse.click(5, 300); pruef("Tippen schließt sie", !await p.isVisible(".zl-info"));
      await ruhe(p); const z = await p.evaluate(() => modell.bilder()); await p.waitForTimeout(500); pruef("im Stillstand wird nicht gezeichnet", await p.evaluate(() => modell.bilder()) === z);
      await p.evaluate(() => modell.weg()); pruef("weg() räumt auf", await p.locator(".zl").count() === 0); await p.context().close();
    },
    async spiele() {
      const p = await seite(); await p.click('[data-s="finde"]'); await ruhe(p); const soll = () => p.evaluate(() => { const f = modell.spiel(); return f.liste[f.nr]; });
      pruef("Finde: Frage mit Artikel", /^Finde: (der|die|das) /.test(await wert(p))); await bild(p, "finde");
      const falsch = await soll() === "Leber" ? "dickdarm" : "leber"; await p.mouse.click(...await stelle(p, falsch)); const sagt = await wert(p); pruef("falsch: nennt das getippte Teil", /^Das ist (die Leber|der Dickdarm)$/.test(sagt), sagt); await p.waitForTimeout(1600);
      let ok = 0; for (let i = 0; i < 12; i++) { const t = await soll(), ids = await p.evaluate(t => [...modell.teile().values()].filter(x => x.p.t === t).map(x => x.id), t); let s = null; for (const az of [0, 180, 90, 270]) { await p.evaluate(az => modell.blick({ az }), az); await ruhe(p); for (const id of ids) if (s = await stelle(p, id)) break; if (s) break; } if (!s) { pruef("zu finden: " + t, false); break; } await p.mouse.click(...s); if (await wert(p) === "Richtig") ok++; await p.waitForTimeout(1200); }
      pruef("alle 12 lassen sich finden", ok === 12 && /gefunden/.test(await wert(p)), ok); await p.click('[data-s="finde"]'); await ruhe(p); pruef("Ende: alles wieder drin", (await lage(p)).auf === 0 && await wert(p) === "");
      await p.click('[data-s="setzen"]'); await ruhe(p); await bild(p, "setzen"); const los = () => p.evaluate(() => [...modell.teile().values()].filter(x => x.los).map(x => x.id)); pruef("Einsetzen: 14 Teile liegen bereit", (await los()).length === 14);
      const ziehe = async (id, dx = 0) => { const s = await stelle(p, id); if (!s) return pruef("greifbar: " + id, false); const [o, h] = await p.evaluate(id => [modell.ort(id), modell.heim(id)], id); await p.mouse.move(...s); await p.mouse.down(); await p.mouse.move(s[0] + h[0] - o[0] + dx, s[1] + h[1] - o[1], { steps: 5 }); await p.mouse.up(); await ruhe(p); };
      await ziehe("herz", 90); pruef("daneben losgelassen: bleibt liegen", (await los()).includes("herz")); await ziehe("herz"); pruef("am Platz: rastet ein", !(await los()).includes("herz") && await wert(p) === "Herz");
      for (const id of await los()) await ziehe(id); pruef("alles eingesetzt", !(await los()).length && await wert(p) === "Alles sitzt"); await p.click('[data-a="skelett"]'); await ruhe(p); pruef("andere Ansicht beendet das Spiel", !(await lage(p)).spiel && await p.isVisible(".zl-regler")); await p.context().close();
    },
    async groessen() {
      await Promise.all([["handy", 390, 800, true], ["quer", 800, 380, true], ["tafel", 1920, 1080, false], ["feld", 420, 420, false]].map(async ([n, w, h, m]) => { const p = await seite(w, h, m ? { hasTouch: true, isMobile: true } : {});
        for (const a of ["organe", "skelett", "beides"]) { await p.click(`[data-a="${a}"]`); await ruhe(p); await bild(p, `${n}-${a}`);
          pruef(`${n}, ${a}: Modell ganz im Bild und frei von den Leisten`, await p.evaluate(() => { const o = document.querySelector(".zl-oben").getBoundingClientRect().bottom - 14, s = document.querySelector(".zl-schalter").getBoundingClientRect(), u = Math.min(document.querySelector(".zl-regler").getBoundingClientRect().top, s.width > s.height ? s.top : 1e9), H = innerHeight; const y = []; for (let v = 0; v < H; v += 3) for (let x = 0; x < innerWidth; x += innerWidth / 60) if (modell.trifft(x, v)) { y.push(v); break; } return y.length > 20 && y[0] >= o && y.at(-1) <= u + 6; })); }
        pruef(`${n}: Knöpfe groß genug, nichts läuft über, nichts überdeckt sich`, await p.evaluate(() => { const l = [...document.querySelectorAll(".zl button,.zl input")].filter(x => x.offsetParent).map(x => x.getBoundingClientRect()); return l.every(r => r.height >= 43.5 && r.width >= 43.5 && r.left >= 0 && r.right <= innerWidth + .5 && r.bottom <= innerHeight + .5) && l.every((a, i) => l.every((c, j) => i >= j || a.right <= c.left + 1 || c.right <= a.left + 1 || a.bottom <= c.top + 1 || c.bottom <= a.top + 1)); }));
        await p.click('[data-a="organe"]'); await p.click('[data-s="namen"]'); await ruhe(p); await bild(p, `${n}-namen`); pruef(`${n}: Namen im Bild, keine Zeile verdeckt eine andere`, await p.evaluate(() => { const l = [...document.querySelectorAll(".zl-schilder span")].map(x => x.getBoundingClientRect()); return l.length > 6 && l.every(r => r.left >= 0 && r.right <= innerWidth) && l.every((a, i) => l.every((c, j) => i >= j || a.right <= c.left || c.right <= a.left || a.top + a.height * .72 <= c.top || c.top + c.height * .72 <= a.top)); }));
        await p.context().close(); }));
    } };
  await Promise.all((teil ? [teil] : TEILE).map(async t => { try { await T[t](); } catch (e) { pruef(t + ": " + e.stack, false); } }));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
