/* Schilftage der Startseite (js/szene-schilf.js): Halme bewegen sich stetig, das Jahr verändert sie, Vögel sitzen auf Halmen und schwimmen im Wasser, jede Größe, ohne Bewegung und ohne WebGL.
   Server: im Ordner des Repos  python3 -m http.server 8765 · Aufruf: node tools/test/startseite_schilf_test.js */
const { chromium } = require("./lebendig.js"); let schlecht = 0; const ok = (n, b, x = "") => { if (!b) schlecht++; console.log(b ? "ok" : "FEHLER", n, b ? "" : JSON.stringify(x)); };
(async () => {
  const b = await chromium.launch(), auf = async (zeit, [width, height] = [1440, 900], { vor, szene = {}, ...m } = {}) => { const c = await b.newContext({ viewport: { width, height }, serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", ...m }), p = await c.newPage(); p.on("pageerror", e => ok("Skriptfehler " + zeit, false, e.message)); p.on("console", m => /Schilf|Vögel/.test(m.text()) && ok("Meldung " + zeit, false, m.text().slice(0, 300))); await p.clock.setFixedTime(new Date(zeit)); await p.addInitScript(s => localStorage.setItem("gsp.szene", JSON.stringify(s)), { ort: "schilf", ...szene }); if (vor) await p.addInitScript(vor); await p.goto("http://localhost:8765/grundschule/index.html#/"); await p.waitForSelector("#szHimmel.da", { timeout: 60000 }); return p; };
  const teile = [
    async () => {   // Bewegung
      const p = await auf("2027-07-20T11:00:00+02:00", undefined, { szene: { voegel: false, tiere: false } });
      const r = await p.evaluate(() => { Szene.ruht(true); const nr = SzSchilf.halme().findIndex(h => h.L > 1.5 && h.art !== "knick"); let max = 0, weg = 0, vor = null, a = 1e9, z = -1e9; for (let i = 0; i < 3000; i++) { const q = SzSchilf.punkt(nr, 1, 20000 + i * 33); if (vor) { const d = Math.hypot(q.x - vor.x, q.y - vor.y); max = Math.max(max, d); weg += d; } vor = q; a = Math.min(a, q.x); z = Math.max(z, q.x); } return { max, mittel: weg / 3000, breit: z - a }; });
      ok("ein Halm wiegt sich", r.breit > 1.5, r); ok("ohne Sprung", r.max < Math.max(1, r.mittel * 6), r);
      const f = await p.evaluate(() => { const s = SzSchilf.plaetze(Szene.zustand()); const n = {}; for (const q of s) n[q.art] = (n[q.art] || 0) + 1; return n; }); ok("Plätze zum Sitzen", f.halm > 4 && f.rispe > 0 && f.knick > 1 && f.totholz > 0, f); await p.context().close();
    },
    async () => {   // Jahr
      const p = await auf("2027-07-20T11:00:00+02:00", undefined, { szene: { voegel: false, tiere: false } }), J = await p.evaluate(() => [[1, 15], [5, 10], [7, 20], [9, 10], [11, 5]].map(([m, d]) => SzSchilf.jahrlauf(new Date(2027, m - 1, d)))); ok("im Winter nur alte Halme", J[0].winter && J[0].alt === 1, J[0]); ok("im Mai wächst es, im Juli steht es", J[1].neu > .05 && J[1].neu < .75 && J[2].neu > .95, J); ok("im November gelb", J[4].gelb > .8 && J[3].gelb < .1, J);
      const farbe = await p.evaluate(() => { const q = document.querySelector(".sz-sf"), c = document.createElement("canvas"); c.width = 40; c.height = 40; const x = c.getContext("2d"); x.drawImage(q, 0, q.height * .5, q.width * .1, q.height * .4, 0, 0, 40, 40); const D = x.getImageData(0, 0, 40, 40).data, s = [0, 0, 0]; for (let i = 0; i < D.length; i += 4) for (let k = 0; k < 3; k++) s[k] += D[i + k]; return s; }); ok("im Juli ist das Schilf grün", farbe[1] > farbe[0] * 1.08 && farbe[1] > farbe[2] * 1.08, farbe); await p.context().close();
    },
    async () => {   // Vögel eines Tages: nur Arten fürs Schilf, Schwimmer im Wasser, Sitzende am Halm
      const p = await auf("2027-05-15T09:00:00+02:00"); const r = await p.evaluate(() => { const V = SzVoegel, fremd = new Set(), ort = {}, nass = [], st = Szene.zustand(); let unendlich = 0; for (const k of V.KANAL) for (let i = 0; i < 24; i++) { const n = Math.floor((Date.now() / 1000 - (k.v || 0)) / k.d) + i, B = V.besuch(k, n); for (const m of B.M) { if (!V.imSchilf(m.id)?.[0]) fremd.add(m.id); for (const s of m.S) { const z = s.z(s.d / 2); if (!z) continue; if (!isFinite(z.x + z.y + z.s)) unendlich++; if (z.nass) nass.push(z.y); if (z.sitzt) ort[z.halt?.sorte || "kachel"] = (ort[z.halt?.sorte || "kachel"] || 0) + 1; } } } return { fremd: [...fremd], ort, unendlich, nass: nass.length, oben: Math.min(...nass) - st.wl, unten: st.hoch - Math.max(...nass) }; });
      ok("Lagen sind Zahlen", !r.unendlich, r); ok("Schwimmer liegen auf dem Wasser", r.nass > 50 && r.oben > 8 && r.unten > 0, r); ok("Vögel sitzen am Schilf", (r.ort.halm || 0) + (r.ort.rispe || 0) + (r.ort.knick || 0) > 20, r); ok("nur Arten des Schilfs", !r.fremd.length, r.fremd); await p.context().close();
    },
    ...[[360, 740], [768, 1024], [1180, 820], [2560, 1440]].map(g => async () => { const p = await auf("2027-10-06T12:00:00+02:00", g); const r = await p.evaluate(() => { const q = document.querySelector(".sz-sf"), s = Szene.zustand(); return { b: Math.abs(q.getBoundingClientRect().width - s.breit), n: SzSchilf.halme().length, quer: document.documentElement.scrollWidth - innerWidth }; }); ok(g.join("×") + ": Schilf füllt die Breite, nichts ragt hinaus", r.b < 1 && r.n > 300 && r.quer <= 0, r); await p.context().close(); }),
    async () => {
      const bild = p => p.evaluate(() => { const c = document.createElement("canvas"); c.width = 160; c.height = 60; const x = c.getContext("2d"); x.drawImage(document.querySelector(".sz-sf"), 0, 0, 160, 60); return [...x.getImageData(0, 0, 160, 60).data]; }), anders = (a, b) => a.reduce((n, v, i) => n + (Math.abs(v - b[i]) > 6), 0);
      const p = await auf("2027-07-20T11:00:00+02:00", undefined, { reducedMotion: "reduce", szene: { voegel: false, tiere: false } }), a = await bild(p); await p.waitForTimeout(900); ok("wenig Bewegung: Schilf steht still", !anders(a, await bild(p)) && new Set(a).size > 20); await p.context().close();
    },
    async () => { const p = await auf("2027-07-20T11:00:00+02:00", undefined, { vor: () => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (t, ...a) { return /webgl/.test(t) ? null : g.call(this, t, ...a); }; } }); ok("ohne WebGL: Seite steht, kein Schilf im Vordergrund", !await p.locator(".sz-sf").count()); await p.screenshot({ path: (process.env.AUS || "/tmp") + "/schilf-ohne-webgl.png" }); await p.context().close(); },
    async () => { const p = await auf("2027-07-20T11:00:00+02:00"); await p.evaluate(() => { Szene.E.ort = "see"; Szene.zeichne(); }); await p.waitForTimeout(1500); ok("anderer Ort gewählt: Schilf ist weg", !await p.locator(".sz-sf").count()); await p.context().close(); },
    async () => {   // Kein Flackern: Tiere kommen nie direkt aus einem großen Bilderblatt und nie leer auf die Grafikkarte
      const p = await auf("2026-12-30T16:12:00+01:00", undefined, { szene: { menge: 5 } }), r = await p.evaluate(() => new Promise(f => {
        const C = CanvasRenderingContext2D.prototype, d = C.drawImage, G = WebGL2RenderingContext.prototype, x = G.texImage2D, r = { blatt: 0, n: 0, leer: 0 };
        C.drawImage = function (q, ...a) { if (this.canvas.x && q.naturalWidth) r.blatt++; return d.call(this, q, ...a); };
        G.texImage2D = function (...a) { const c = a.at(-1); if (c?.x) { r.n++; const D = c.x.getImageData(0, 0, c.width, c.height).data; if (!D.some((v, i) => i % 4 === 3 && v > 8)) r.leer++; } return x.apply(this, a); }; setTimeout(() => f(r), 6000); }));
      ok("Tiere flackern nicht", r.n > 20 && !r.blatt && !r.leer, r); await p.context().close();
    },
    async () => {   // Dasselbe für Biber und Otter: einen Auftritt suchen, dann genau dorthin
      let p = await auf("2026-12-30T17:00:00+01:00", undefined, { szene: { menge: 5 } }); await p.waitForTimeout(1500);
      const wann = await p.evaluate(() => { const W = {}, t = Szene.jetzt().getTime() / 1000; for (const k of SzTiere.kanaele()) for (let i = 1; i < 120; i++) { const b = SzTiere.auftritt(k.n, Math.floor(t / SzTiere.DAUER) + i); for (const m of b.M) if (!W[m.id]) for (let u = 5; u < SzTiere.DAUER; u += 3) { const z = SzTiere.lage(m, u), q = SzTiere.lage(m, u + 6); if (z?.b === "schwimmen" && q?.b === "schwimmen" && !z.ring && Math.abs(z.x - 720) < 300 && Math.abs(q.x - 720) < 300) { W[m.id] = b.ms + u * 1000; break; } } } return W; }); await p.context().close();
      ok("Biber und Otter kommen ins Schilf", wann.biber && wann.otter, wann);
      for (const [id, ms] of Object.entries(wann)) { const p = await auf(new Date(ms).toISOString(), undefined, { szene: { menge: 5 } }), r = await p.evaluate(id => new Promise(f => {
        const C = CanvasRenderingContext2D.prototype, d = C.drawImage, alt = SzSchilf.setzeTiere, mal = {}, r = { n: 0, leer: 0, karte: 0, blatt: 0 };
        C.drawImage = function (q, ...a) { if (/tiere\//.test(q.src || "") && a.length > 4) { const k = q.src + a.slice(0, 4); if ((mal[k] = (mal[k] || 0) + 1) > 1) r.blatt++; } return d.call(this, q, ...a); };
        SzSchilf.setzeTiere = (L, g) => { if (g === "tiere") for (const e of L) if (e.m.id === id) { r.n++; if (!e.c.x) r.karte++; else if (!e.c.x.getImageData(0, 0, e.c.width, e.c.height).data.some((v, i) => i % 4 === 3 && v > 8)) r.leer++; } return alt(L, g); }; let w = 0; const h = setInterval(() => { if (r.n >= 12 || ++w > 80) { clearInterval(h); f(r); } }, 250); }), id);
        ok(id + " flackert nicht", r.n > 2 && !r.leer && !r.karte && !r.blatt, r); await p.context().close(); }
    },
    async () => {   // Libellen und Zwergmaus: nach Monat, immer mit gültiger Lage
      for (const [zeit, da, nie] of [["2027-07-15T13:00:00+02:00", /libelle|jungfer/, null], ["2027-01-15T13:00:00+01:00", null, /./]]) { const p = await auf(zeit, undefined, { szene: { voegel: false, menge: 5 } }); await p.waitForTimeout(2500); const L = await p.evaluate(() => SzSchilfKlein.stand()); if (da) ok("im Juli fliegen Libellen", L.some(l => da.test(l.id)) && L.every(l => isFinite(l.x + l.y + l.z) && l.z > 1), L); if (nie) ok("im Januar keine", !L.length, L); await p.context().close(); }
    }
  ];
  const wahl = process.argv.slice(2).map(Number), L = wahl.length ? teile.filter((_, i) => wahl.includes(i)) : teile;   // einzelne Teile: node … 0 2
  for (let i = 0; i < L.length; i += 2) await Promise.all(L.slice(i, i + 2).map(f => f().catch(e => ok("Teil läuft durch", false, e.message.slice(0, 300)))));
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles gut"); process.exit(schlecht ? 1 : 0);
})();
