/* Backt die Bilder für das Wenden im Flug: node wenden.js [art …]   (ohne Angabe: alle Arten mit Flügeln, schneller geht es mit vier Aufrufen nebeneinander, je ein Teil der Arten)
   Je Art entsteht ../../bilder/voegel/<id>-d.webp mit dem ganzen Flügelschlag in mehreren Richtungen, dazu ein Eintrag in wende.json:
   { f, r: [Gier je Richtung], b: { "<Richtung>.<Schlagbild 0–7, 8 = Gleiten>": [x, y, breite, hoehe, ankerX, ankerY] }, s Stempel, g Blattgröße }
   Gier: 0 nach rechts, 90 vom Betrachter weg, −90 auf ihn zu. Gewöhnliche Flugbilder stehen bei −14. Nach Änderungen am Modell nach backen.js laufen lassen. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path"), ZIEL = path.join(__dirname, "../../bilder/voegel"), { dateien } = require("./laden.js");
(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const seite = async () => { const p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", e.message)); await p.goto("file://" + path.join(__dirname, "seite.html")); for (const f of dateien()) await p.addScriptTag({ path: f }); return p; };
  const p0 = await seite(), alle = await p0.evaluate(() => Object.keys(ARTEN).filter(i => ARTEN[i].offen)), wahl = process.argv.slice(2), offen = alle.filter(i => !wahl.length || wahl.includes(i)); await p0.close();
  const datei = path.join(ZIEL, "wende.json"), schreib = (id, d) => { const I = fs.existsSync(datei) ? JSON.parse(fs.readFileSync(datei)) : {}; I[id] = d; const neu = datei + process.pid; fs.writeFileSync(neu, JSON.stringify(Object.fromEntries(Object.entries(I).sort(([a], [b]) => a < b ? -1 : 1)))); fs.renameSync(neu, datei); };
  await Promise.all(Array.from({ length: Math.min(+process.env.SEITEN || 1, offen.length) }, async () => {
    while (offen.length) {
      const id = offen.shift(), p = await seite(), t = Date.now();
      const r = await p.evaluate(id => {
        const a = ARTEN[id], L = a.laenge, v = new Vogel(a), B = new Buehne(1200), F = L >= 42 ? .66 : .8, q = 70 * (L / 55) ** (L < 55 ? .8 : .62) * misch(2.9, 2.2, klemm(L / 90)) / L, sw = 2 * (a.offen.ort[2] + a.offen.arm + a.offen.hand + a.offen.hs[1]), cm = Math.max(L * 1.9, sw * 1.25), z = Math.round(cm * q * F), G = L >= 42 ? [8, 29, 50, 70, 90, -33, -52, -71, -90] : [12, 38, 64, 90, -39, -64, -90];
        const T = [], gl = a.gleiten || { arm: 9, hand: -5, pfeil: 2, pfeilHand: 14, biegung: .05 };
        for (let i = 0; i < 9; i++) { const netz = v.bauen({ ...a.haltungen.flug, fluegel: i < 8 ? schlag(i / 8, a.schlag) : gl }); G.forEach((g, j) => {
          const c0 = klein(B.male(netz, { gier: g, neig: -5, mitte: [0, 0], cm }), z), c = document.createElement("canvas"); c.width = c.height = z; const x = c.getContext("2d"); x.drawImage(c0, 0, 0); const D = x.getImageData(0, 0, z, z).data; let x0 = z, y0 = z, x1 = 0, y1 = 0; for (let y = 0; y < z; y++) for (let X = 0; X < z; X++) if (D[(y * z + X) * 4 + 3] > 10) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (y < y0) y0 = y; if (y > y1) y1 = y; }
          T.push({ n: j + "." + i, c, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1, ax: +(z / 2 - x0).toFixed(1), ay: +(z / 2 - y0).toFixed(1), rand: x0 < 1 || y0 < 1 || x1 > z - 2 || y1 > z - 2 }); }); }
        const W = Math.min(1400, Math.max(256, Math.ceil(Math.sqrt(T.reduce((s, m) => s + (m.w + 2) * (m.h + 2), 0)) * 1.12), ...T.map(m => m.w + 2))); let X = 0, Y = 0, H = 0; const O = [...T].sort((m, n) => n.h - m.h); for (const m of O) { if (X + m.w + 2 > W) { X = 0; Y += H; H = 0; } m.X = X + 1; m.Y = Y + 1; X += m.w + 2; H = Math.max(H, m.h + 2); }
        const C = document.createElement("canvas"); C.width = W; C.height = Y + H; const x = C.getContext("2d"); for (const m of O) x.drawImage(m.c, m.x0, m.y0, m.w, m.h, m.X, m.Y, m.w, m.h);
        return { u: C.toDataURL("image/webp", .82), rand: T.filter(m => m.rand).map(m => m.n), d: { f: F, r: G, b: Object.fromEntries(T.map(m => [m.n, [m.X, m.Y, m.w, m.h, m.ax, m.ay]])), g: [W, Y + H] } };
      }, id);
      const A = Buffer.from(r.u.split(",")[1], "base64"); fs.writeFileSync(path.join(ZIEL, id + "-d.webp"), A); r.d.s = require("crypto").createHash("md5").update(A).digest("hex").slice(0, 6); schreib(id, r.d); console.log(id, r.d.g.join("×"), Math.round(A.length / 1024) + " KB", r.rand.length ? "RAND " + r.rand : "", Math.round((Date.now() - t) / 1000) + " s"); await p.close();
    }
  })); await b.close();
})();
