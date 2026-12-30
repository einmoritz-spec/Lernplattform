/* Fluss auf der Startseite: steht in jeder Jahreszeit und auf jedem Gerät, nur das Wasser bewegt sich. Aufruf: node startseite_fluss_test.js [http://localhost:8765] */
const { chromium } = require("playwright"), URL0 = (process.argv[2] || "http://localhost:8765") + "/grundschule/index.html"; let fehler = 0;
const ok = (g, t, x) => { if (!g) fehler++; console.log((g ? "ok     " : "FEHLER ") + t, g ? "" : JSON.stringify(x ?? "")); }, G = { d: [1440, 900, "breit"], t: [820, 1180, "tablet"], h: [390, 844, "hoch"] };
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const auf = async (zeit, typ, { ruhig = false, ort = "fluss", sperre } = {}) => {
    const c = await b.newContext({ viewport: { width: G[typ][0], height: G[typ][1] }, isMobile: typ !== "d", hasTouch: typ !== "d", serviceWorkers: "block", reducedMotion: ruhig ? "reduce" : "no-preference", timezoneId: "Europe/Berlin", locale: "de-DE" }), p = await c.newPage(); p.fehler = []; p.bilder = [];
    p.on("pageerror", e => p.fehler.push(e.message)); p.on("console", m => /Fluss:|WebGL|GL_/.test(m.text()) && m.type() === "error" && p.fehler.push(m.text().slice(0, 300))); p.on("response", r => { const m = r.url().match(/bilder\/fluss\/([\w-]+\.\w+)/); if (m) p.bilder.push([m[1], r.status()]); });
    await p.addInitScript(([z, ort]) => { const D = Date, off = new D(z) - D.now(); window.Date = class extends D { constructor(...a) { a.length ? super(...a) : super(D.now() + off); } static now() { return D.now() + off; } }; localStorage.setItem("gsp.szene", JSON.stringify({ zeit: true, jahr: true, feste: false, blumen: false, voegel: false, tiere: false, ort })); }, [zeit, ort]);
    if (sperre) await p.route("**/bilder/fluss/*", r => r.abort()); await p.goto(URL0); await p.waitForFunction(() => document.querySelector("#szHimmel.da"), null, { timeout: 60000 }); await p.waitForTimeout(1200); return p;
  };
  const wand = p => p.evaluate(() => [...document.querySelectorAll(".sz-fu")].map(c => { const r = c.getBoundingClientRect(); return [Math.round(r.top), Math.round(r.bottom), Math.round(r.width), c.width * c.height]; }));
  const T = [
    ...[["2027-01-20T13:00", "winter"], ["2027-04-25T08:00", "fruehling"], ["2027-07-10T22:50", "sommer"], ["2027-10-20T17:30", "herbst"]].flatMap(([z, j]) => Object.keys(G).map(typ => async () => {
      const p = await auf(z, typ, { ruhig: true }), w = await wand(p), n = `${G[typ][2]}-${j}`; ok(!p.fehler.length && p.bilder.length === 3 && p.bilder.every(([a, s]) => a.startsWith(n) && s === 200), `${n}: lädt genau seine drei Bilder, keine Fehler`, [p.fehler, p.bilder]);
      ok(w.length === 2 && w[1][0] > w[0][0] && Math.abs(w[1][1] - w[0][1]) < 2 && w[1][3] <= 1.65e6, `${n}: Land und Wasserstreifen liegen richtig`, w); await p.context().close(); })),
    async () => { const p = await auf("2027-07-10T14:00", "d"), l = () => p.evaluate(() => { SzFluss.male(performance.now()); return [...document.querySelectorAll(".sz-fu")].map(c => { const k = document.createElement("canvas"); k.width = 60; k.height = 30; const x = k.getContext("2d"); x.drawImage(c, 0, 0, 60, 30); return x.getImageData(0, 0, 60, 30).data.join(); }); }); const a = await l(); await p.waitForTimeout(1500); const c = await l(); ok(a[0] === c[0] && a[1] !== c[1], "Wasser bewegt sich, das Land steht still"); await p.context().close(); },
    async () => { const p = await auf("2027-07-10T14:00", "d", { ort: "see" }); ok(!p.bilder.length && !(await wand(p)).length, "andere Landschaft lädt nichts vom Fluss", p.bilder); await p.context().close(); },
    async () => { const p = await auf("2027-07-10T14:00", "d", { sperre: true }); ok(!p.fehler.length, "Bilder laden nicht: Startseite steht trotzdem", p.fehler); await p.context().close(); },
  ];
  await Promise.all([0, 1].map(async () => { while (T.length) { const t = T.shift(); try { await t(); } catch (e) { ok(false, e.message.split("\n")[0]); } } })); await b.close(); console.log(fehler ? fehler + " Fehler" : "alles in Ordnung"); process.exit(fehler ? 1 : 0);
})();
