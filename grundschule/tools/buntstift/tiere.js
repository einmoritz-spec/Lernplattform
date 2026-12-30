/* Sammelt für jedes Buntstiftbild weitere Tiere: An den Nachbartagen kommen andere, das Licht ist fast gleich. Aus 13 Tagen werden die drei mit den meisten Tieren fotografiert, je mit und ohne Tiere.
   node tiere.js <ordner> [filter]   nach aufnehmen.js mit demselben Ordner. Vorhandenes wird übersprungen, Voraussetzungen wie dort. Schneller mit einem zweiten Lauf daneben, der hinten anfängt: HINTEN=1 node tiere.js … Danach malen.py */
const { chromium } = require("../test/lebendig.js"), fs = require("fs"), { ZEIT, LICHT, FORMAT } = require("./zeiten.js"), [, , AUS, FILTER = ""] = process.argv, TAGE = [1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6], WAHL = 3;
async function eins(b, name) {
  const [ort, jahr, l, f] = name.split("-"), [w, h] = FORMAT[f], z = ZEIT[jahr], t0 = new Date(`${z[0]}T${z[1 + LICHT.indexOf(l)]}:00${jahr === "winter" ? "+01:00" : "+02:00"}`).getTime();
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", isMobile: f === "hy", hasTouch: f === "hy" }), p = await c.newPage();
  const seite = async (tiere, d) => { await p.clock.setFixedTime(new Date(t0 + d * 864e5)); await p.addInitScript(([o, t]) => localStorage.setItem("gsp.szene", JSON.stringify({ ort: o, menge: 5, feste: false, spiel: false, voegel: t, tiere: t })), [ort, tiere]); await p.goto("about:blank");
    await p.goto("http://localhost:8765/grundschule/index.html#/"); await p.waitForSelector("#szHimmel.da.fertig", { state: "attached", timeout: 120000 }); await p.waitForTimeout(700); };
  const verstecke = () => p.addStyleTag({ content: `body>*:not(#szHimmel),body>*:not(#szHimmel) *{visibility:hidden!important}#szHimmel,#szHimmel *{transition:none!important;animation:none!important}#szHimmel>:is(.sz-aus,.sz-korn){display:none!important}
    #szHimmel:not(.held)>:is(.sz-hi,.sz-ge,.sz-wo,.sz-la,.sz-fu){visibility:visible!important}#szHimmel>:is(.sz-bo,.sz-vo){display:none!important}` });
  const tag = async (d, tiere, ms) => { await p.clock.setFixedTime(new Date(t0 + d * 864e5)); await p.evaluate(t => { Szene.E.voegel = Szene.E.tiere = t; Szene.zeichne(); }, tiere); await p.waitForTimeout(ms); };
  const foto = async n => p.screenshot({ path: `${AUS}/${name}-${n}.png`, clip: { x: 0, y: 0, width: w, height: await p.evaluate(() => Szene.zustand().hoch) }, timeout: 90000 });
  const sitz = () => p.evaluate(() => { const r = s => [s.x0, s.y0, s.x1, s.y1]; return { v: SzVoegel.sicht().map(r), s: SzTiere.sicht().map(r), arten: [...SzVoegel.sicht(), ...SzTiere.sicht()].map(s => s.id || s.m?.id) }; });
  await seite(true, 0); await verstecke(); const L = []; for (const d of TAGE) { await tag(d, true, 1000); L.push([d, await sitz()]); }
  /* Die drei Tage nacheinander wählen: viele verschiedene Arten, die noch nicht da sind */
  const da = new Set(), nimm = []; while (nimm.length < WAHL) { const wert = ([, s]) => new Set(s.arten.filter(a => !da.has(a))).size * 3 + s.arten.length; const best = L.filter(x => x[1].arten.length && !nimm.includes(x)).sort((a, b) => wert(b) - wert(a))[0]; if (!best) break; nimm.push(best); best[1].arten.forEach(a => da.add(a)); }
  for (const [k, [d]] of nimm.entries()) { await tag(d, true, 1500); nimm[k][1] = await sitz(); await foto(`mehr${k}-tiere`); if (ort !== "schilf") { await tag(d, false, 1200); await foto(`mehr${k}-land`); } }
  if (ort === "schilf") for (const [k, [d]] of nimm.entries()) { await seite(false, d); await verstecke(); await p.waitForTimeout(500); await foto(`mehr${k}-land`); }   // Tiere liegen dort als Texturen im Bild
  fs.writeFileSync(`${AUS}/${name}.mehr`, JSON.stringify(nimm.map(([d, s]) => ({ tag: d, ...s })))); await c.close(); console.log(name, [...da].length, "Arten");
}
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=swiftshader", "--enable-webgl", "--ignore-gpu-blocklist"] }), L = fs.readdirSync(AUS).filter(n => n.endsWith(".json") && n.includes(FILTER)).map(n => n.slice(0, -5)).filter(n => !fs.existsSync(`${AUS}/${n}.mehr`));
  await Promise.all([0, 1, 2, 3].map(async () => { while (L.length) { const n = process.env.HINTEN ? L.pop() : L.shift(); if (fs.existsSync(`${AUS}/${n}.mehr`)) continue; await eins(b, n).catch(e => console.log("FEHLER", n, e.message.slice(0, 160))); } })); await b.close();
})();
