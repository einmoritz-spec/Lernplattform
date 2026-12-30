/* Misst an der fertigen Zeichnung die Farben der ersten Flächen (FARBE in js/szene-grund.js) und schreibt sie dort hinein.
   Nötig, wenn sich eine Landschaft in den Farben ändert oder eine neue dazukommt: Flächen mit nr (Nummer der Ebene in szene.js, -1 = die vorderste) werden gemessen,
   an der Stelle ihrer Farbe in der Liste (platz). Flächen mit Lücken (Waldrand, lichte Bäume) misst es nicht, dort bleibt der Wert von Hand. Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node grundschule/tools/flaechen_farben.js */
const { chromium } = require("playwright"), fs = require("fs"), datei = __dirname + "/../js/szene-grund.js";
(async () => {
  const b = await chromium.launch(), p = await (await b.newContext({ viewport: { width: 1440, height: 900 }, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE" })).newPage();
  p.on("pageerror", e => console.log("Seite:", e.message));
  await p.goto("http://localhost:8765/grundschule/"); await p.waitForSelector("#szHimmel.da", { state: "attached", timeout: 60000 });
  const orte = await p.evaluate(() => Szene.ORTE.map(o => o.id)), raus = {};
  for (const ort of orte) for (const [jahr, monat] of [["fruehling", 3], ["sommer", 6], ["herbst", 9], ["winter", 0]]) {
    const f = await p.evaluate(async ([ort, monat]) => {
      Szene.E.ort = ort; Szene.stelle(new Date(2027, monat, 15, 13)); document.getElementById("szHimmel").classList.remove("da"); Szene.zeichne();
      while (!document.getElementById("szHimmel").classList.contains("da")) await new Promise(ok => setTimeout(ok, 30));
      const st = Szene.zustand(), E = Szene.ebenen(), aus = {}, hex = c => "#" + c.map(v => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
      for (const e of SzGrund.liste(st)) {
        if (e.nr === undefined) continue; const L = E.at(e.nr), q = L.c.width / st.breit, D = L.c.getContext("2d").getImageData(0, 0, L.c.width, L.c.height).data, oben = (L.vorn || L.grund ? st.hoch : st.wl + 1) - L.h, lage = SzGrund.verlauf(e);
        const stamm = L.ohne ? SzHoehle.lage(st).x - SzHoehle.lage(st).k : 0;   // im Wald steht rechts vorn der Spechtbaum, er hat eine eigene Fläche ohne nr
        let n = 0, alle = 0, s = 0, ss = 0, lo = 9, hi = -9; const m = [0, 0, 0], sm = [0, 0, 0];
        for (const [x, y0] of e.umriss ? lage.U.slice(0, lage.U.length / 2) : lage.U) { if (x < 2 || x > st.breit - 2 || L.ohne && x > stamm) continue; for (let y = Math.max(y0 + 3, oben); y < lage.unten - 1; y += 2) { const i = (Math.floor((y - oben) * L.c.height / L.h) * L.c.width + Math.floor(x * q)) * 4; alle++; if (!(D[i + 3] >= 250)) continue; const t = (y - lage.o0) / e.hoehe; n++; lo = Math.min(lo, t); hi = Math.max(hi, t); s += t; ss += t * t; for (let k = 0; k < 3; k++) { m[k] += D[i + k]; sm[k] += t * D[i + k]; } } }
        if (!(n > alle * .8)) continue; const nen = n * ss - s * s, b = sm.map((v, k) => hi - lo < .55 ? 0 : (n * v - s * m[k]) / nen), a = m.map((v, k) => (v - b[k] * s) / n); aus[e.platz] = [hex(a), hex(a.map((v, k) => v + b[k]))];
      }
      return aus;
    }, [ort, monat]);
    (raus[ort] ||= {})[jahr] = f;
  }
  await b.close();
  const alt = fs.readFileSync(datei, "utf8"), vorher = eval("(" + /\/\*FARBE\*\/([\s\S]*?)\/\*\*\//.exec(alt)[1] + ")"), neu = "/*FARBE*/{\n" + Object.entries(raus).map(([o, j]) => [o, Object.keys(j.winter).length ? j : vorher[o] || j]).filter(([, j]) => Object.keys(j.winter).length).map(([o, j]) => `  ${o}: {\n` + Object.entries(j).map(([k, f]) => `    ${k}: ${JSON.stringify(Array.from({ length: Math.max(...Object.keys(f)) + 1 }, (_, i) => f[i] || vorher[o]?.[k]?.[i] || 0))},`).join("\n") + "\n  },").join("\n") + "\n}/**/";
  fs.writeFileSync(datei, alt.replace(/\/\*FARBE\*\/[\s\S]*?\/\*\*\//, () => neu)); console.log(neu);
})();
