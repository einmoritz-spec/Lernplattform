/* Vögel der Startseite (js/szene-voegel.js). Aufruf: python3 -m http.server 8765 (im Hauptordner), dann NODE_PATH=… node grundschule/tools/test/startseite_voegel_test.js
   Rechnet ganze Tage durch: kein Vogel springt oder taucht mitten im Bild auf, jede Art passt zum Monat, neu geladen ist es dasselbe Bild. Dazu Schalter, wenig Bewegung, Antippen */
const { chromium } = require("playwright"); let schlecht = 0; const ok = (b, t, z = "") => { console.log(b ? "ok    " : "FEHLER", t, b ? "" : z); if (!b) schlecht++; };
const ZEIT = t => { const D = Date, o = new D(t) - D.now(); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + o); } static now() { return D.now() + o; } }; };
(async () => {
  const b = await chromium.launch(), auf = async (typ, zeit, extra = {}, szene) => { const c = await b.newContext({ viewport: typ === "h" ? { width: 390, height: 844 } : { width: 1440, height: 900 }, isMobile: typ === "h", hasTouch: typ === "h", serviceWorkers: "block", timezoneId: "Europe/Berlin", locale: "de-DE", ...extra }), p = await c.newPage(); p.fehler = []; p.on("pageerror", e => p.fehler.push(e.message)); p.on("console", m => /Vögel/.test(m.text()) && p.fehler.push(m.text())); await p.addInitScript(ZEIT, zeit); if (szene) await p.addInitScript(s => localStorage.setItem("gsp.szene", s), JSON.stringify(szene)); await p.goto("http://localhost:8765/grundschule/index.html#/"); await p.waitForSelector("#szHimmel.da", { timeout: 60000 }); await p.waitForTimeout(1500); return p; };
  const pruefe = async (typ, tag) => {
    const p = await auf(typ, tag + "T10:00"), r = await p.evaluate(() => {
      const V = SzVoegel, F = new Set(), B = innerWidth, h0 = new Date(), Z = new Set(), mo = h0.getMonth() + 1; h0.setHours(4, 0, 0, 0); let paare = 0;
      for (const k of V.KANAL) for (let ms = +h0; ms < +h0 + 20 * 36e5; ms += k.d * 1000) {
        const e = V.besuch(k, Math.floor((ms / 1000 - (k.v || 0)) / k.d)); if (e.M.some(m => m.f === "m") && e.M.some(m => m.f === "w")) paare++;
        for (const m of e.M) {
          Z.add(m.id); if (!V.ART[m.id].m.includes(mo)) F.add("falscher Monat " + m.id); if (m.schwarm) continue; let v = null; const drin = z => z.x > -30 && z.x < B + 30 && z.y > -30;
          m.S.forEach((s, i) => { for (let u = 0; ; u += .07) { const q = Math.min(u, s.d), z = s.z(q); if (z && !(isFinite(z.x + z.y + z.s) && m.b.F[z.fr])) F.add(`kaputt ${m.id} ${z.fr}`); if (!!z !== !!v) { const w = z || v; if (drin(w) && !(w.sink > 5 || w.unter > 5)) F.add(`${z ? "erscheint" : "verschwindet"} ${k.n} ${m.id} ${w.fr} Stück ${i}`); } else if (z && v && drin(z)) { if (Math.hypot(z.x - v.x, z.y - v.y) > (z.luft !== v.luft || z.nass !== v.nass ? 60 : 38)) F.add(`springt ${k.n} ${m.id} ${v.fr}>${z.fr} Stück ${i}`); if (Math.abs(z.s - v.s) > .08) F.add(`Größe springt ${k.n} ${m.id}`); } v = z; if (q >= s.d) break; } });
          if (v && drin(v)) F.add(`endet im Bild ${k.n} ${m.id}`);
        }
      } return { F: [...F].slice(0, 8), n: Z.size, paare };
    }); ok(!r.F.length && !p.fehler.length, `${typ === "h" ? "Handy" : "Computer"} ${tag}: ruhige Auftritte, ${r.n} Arten, ${r.paare} Mal Paare`, JSON.stringify([r.F, p.fehler])); ok(r.n > 9, `${tag}: genug Vielfalt`, r.n); await p.context().close();
  };
  const TAGE = ["2027-01-14", "2027-04-11", "2027-05-12", "2027-07-20", "2027-10-14", "2027-12-20"], alle = TAGE.flatMap(t => [["d", t], ["h", t]]);
  await Promise.all([0, 1, 2, 3].map(async i => { for (let j = i; j < alle.length; j += 4) await pruefe(...alle[j]); }));
  await Promise.all([
    (async () => { const lies = p => p.evaluate(() => { const T = +new Date(2027, 4, 12, 10, 7); return JSON.stringify(SzVoegel.KANAL.map(k => { const e = SzVoegel.besuch(k, Math.floor((T / 1000 - (k.v || 0)) / k.d)); return e.M.map(m => { const u = (T - e.ms) / 1000, s = m.S.findLast(s => s.a <= u), z = s?.z(Math.min(u - s.a, s.d)); return [m.id, m.f, z && Math.round(z.x), z && Math.round(z.y)]; }); })); }), a = await auf("h", "2027-05-12T10:06"), x = await lies(a); await a.reload(); await a.waitForSelector("#szHimmel.da"); await a.waitForTimeout(1500); ok(x === await lies(a) && x.length > 80, "neu geladen: dieselben Vögel am selben Ort"); await a.context().close(); })(),
    (async () => { const p = await auf("d", "2027-05-12T10:00", {}, { voegel: false }); ok(await p.evaluate(() => !SzVoegel.sicht().length && !SzVoegel.bilder.size), "Schalter aus: keine Vögel, nichts geladen"); await p.context().close(); })(),
    (async () => { const p = await auf("d", "2027-05-12T10:00", { reducedMotion: "reduce" }), l = () => p.evaluate(() => JSON.stringify(SzVoegel.sicht().map(s => [s.id, Math.round(s.x0)]))), a = await l(); await p.waitForTimeout(1200); ok(a === await l(), "wenig Bewegung: Vögel stehen still", a); await p.context().close(); })(),
    (async () => { const p = await auf("h", "2027-05-12T09:00"); let schild = ""; for (let i = 0; i < 12 && !schild; i++) { const z = await p.evaluate(() => { const s = SzVoegel.sicht().find(s => s.x0 > 0 && s.x1 < innerWidth && s.y0 > 60 && !document.elementFromPoint((s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2)?.closest("a,button")); return s && [(s.x0 + s.x1) / 2, (s.y0 + s.y1) / 2]; }); if (z) await p.touchscreen.tap(...z); await p.waitForTimeout(500); schild = await p.evaluate(() => document.querySelector("#smSchild b")?.textContent || ""); } ok(schild, "Handy: Antippen zeigt den Namen"); await p.context().close(); })()
  ]);
  await b.close(); console.log(schlecht ? schlecht + " Fehler" : "alles in Ordnung"); process.exit(schlecht ? 1 : 0);
})();
