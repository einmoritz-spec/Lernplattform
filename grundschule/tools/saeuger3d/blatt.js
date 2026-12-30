/* Startseitenbilder aus den 3D-Modellen: NODE_PATH=$(npm root -g) node blatt.js [blatt …]   (ohne Angabe: alle aus BLAETTER, SEITEN=n gleichzeitig, vorher node form.js <modell>)
   Schreibt bilder/tiere/<blatt>.webp und, wo p gesetzt ist, <blatt>-p.webp (großes Bild für die Sammlung). Die Beschreibung in index.json hat dieselbe Form wie bei tools/tiere/backen.js, dazu
   l: so viele cm über dem Anker liegt bei Wasserbildern die Wasserlinie. In den Blättern -tauch ist der Anker überall die Mitte des Beckens, dort passen zug und tauchen beim Überblenden aufeinander. Andere Einträge bleiben stehen.
   gang { name: [Bilder, cm je Umlauf, Sekunden je Umlauf] }
   q: Bildpunkte je cm Tier. Am Fluss sind es vorn 7,6, in der Mitte 4, hinten 2,1. */
"use strict";
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), js = n => path.join(__dirname, "../../js", n), ZIEL = path.join(__dirname, "../../bilder/tiere");
/* wege: [Bild, Tat, Sekunde, Zwischenbilder] oder [Bild, { Haltung dazu }, 0, Zwischenbilder]. gang: Name am Bildschirm -> Gangart im Baukasten. nass: Bild fürs Schwimmen, zug: Umlauf an der Oberfläche, tauch: Umlauf unter Wasser */
const guck = ["gucken", { kd: -.95, hals: -.25 }, 0, 6], wach = (h, n = 4) => ["wachsam", { kn: .12, hals0: h }, 0, n];
const BLAETTER = {
  "otter-fluss": { modell: "fischotter", cm: 70, q: 4.2, gang: { schritt: "gehen", galopp: "hoppeln" }, wege: [guck, wach(.45), ["aufrecht", "maennchen", 1.9, 9], ["putzen", "putzen", 2.2, 9]], nass: 1 },
  "biber-fluss": { modell: "biber", cm: 90, q: 4, gang: { schritt: "gehen" }, wege: [guck, ["schnuppern", { kn: .10, hals0: .25 }, 0, 4], ["sitzen", "knabbern", 1.5, 9]], nass: 1 },
  "waschbaer-fluss": { modell: "waschbaer", cm: 55, q: 4.2, gang: { schritt: "gehen" }, wege: [guck, ["tasten", "tasten", 1.6, 8], ["aufrecht", "aufrichten", 1.9, 9]] },
  nutria: { modell: "nutria", cm: 58, q: 4.2, p: 1, gang: { schritt: "gehen" }, wege: [guck, ["fressen", "knabbern", 1.5, 9], ["putzen", "putzen", 2.2, 9]], nass: 1 },
  schermaus: { modell: "schermaus", cm: 19, q: 7.6, p: 1, gang: { schritt: "gehen", sprung: "huschen" }, wege: [guck, ["fressen", "knabbern", 1.5, 8], ["maennchen", "maennchen", 1.6, 8]], nass: 1 },
  wasserspitzmaus: { modell: "wasserspitzmaus", cm: 9, q: 8.4, p: 1, gang: { schritt: "gehen", sprung: "huschen" }, wege: [guck, ["schnuppern", { kn: .16, hals0: .2 }, 0, 4], ["maennchen", "maennchen", 1.6, 8]], nass: 1 },
  "otter-tauch": { modell: "fischotter", cm: 70, q: 5.6, zug: 12, tauch: 16 }, "biber-tauch": { modell: "biber", cm: 90, q: 5, zug: 12, tauch: 16 }, "nutria-tauch": { modell: "nutria", cm: 58, q: 5.6, zug: 12, tauch: 16 },
  "schermaus-tauch": { modell: "schermaus", cm: 19, q: 7.6, zug: 12, tauch: 16 }, "wasserspitzmaus-tauch": { modell: "wasserspitzmaus", cm: 9, q: 8.4, zug: 12, tauch: 16 }
};
async function male([id, D, bin]) {
  const { M, v } = Saeuger3D, art0 = Uint8Array.from(atob(bin), x => x.charCodeAt()).buffer, k = document.createElement("canvas"); k.width = k.height = 64; const gl = k.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }), B = Saeuger3D.bild(gl, art0, {}), G = B.geruest, art = B.art, mst = art.massstab || 1, q = D.q * mst, warn = [];
  B.sonne = v.e([.30, .86, .52]); const neig = 5 * Math.PI / 180, MITTE = -2;
  /* Aufnahme: (x, y) der Punkt, der zum Anker wird, r halbe Breite in Einheiten des Modells */
  const nimm = (h, { x, y = 0, z = 0, gier = 0, r = 62, dichte = q, hoch = .32 }) => {
    const s = Math.round(r * 2 * dichte), f = Math.min(2, 4000 / s), S = Math.round(s * f); if (k.width !== S) k.width = k.height = S; const m = [x, y + r * hoch, z], o = v.p(m, [Math.sin(gier) * Math.cos(neig), Math.sin(neig), Math.cos(gier) * Math.cos(neig)], 600), V = M.mal(M.flach(r, 100, 1200), M.blick(o, m));
    gl.viewport(0, 0, S, S); B.zeichne(h, { V, auge: o }, { x: 0, y: 0, w: S, h: S, klar: true, vorher() { gl.clearColor(0, 0, 0, 0); gl.clear(16640); } });
    const c = document.createElement("canvas"); c.width = c.height = s; const t = c.getContext("2d", { willReadFrequently: true }); t.imageSmoothingQuality = "high"; t.drawImage(k, 0, 0, s, s); const d = t.getImageData(0, 0, s, s).data; let x0 = s, y0 = s, x1 = 0, y1 = 0; for (let Y = 0; Y < s; Y++) for (let X = 0; X < s; X++) if (d[(Y * s + X) * 4 + 3] > 10) { if (X < x0) x0 = X; if (X > x1) x1 = X; if (Y < y0) y0 = Y; if (Y > y1) y1 = Y; }
    const p = [0, 1].map(i => V[i] * x + V[4 + i] * y + V[8 + i] * z + V[12 + i]); return { c, x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1, ax: +((p[0] * .5 + .5) * s - x0).toFixed(1), ay: +((.5 - p[1] * .5) * s - y0).toFixed(1), rand: x0 < 1 || y0 < 1 || x1 > s - 2 || y1 > s - 2 };
  };
  const T = [], F = {}, wegv = {}, gang = {}, setz = (n, b) => { if (b.rand) warn.push(n); T.push({ id: n, ...b }); }, kopie = h => JSON.parse(JSON.stringify(h)), neu = w => Saeuger3D.leben(3, { art, geruest: G, still: true, raum: { x: [-9000, 9000], z: [-9000, 9000] }, ...w }), lauf = (L, s) => { let h; const n = Math.ceil(s * 240); for (let i = 0; i < n; i++) h = L.weiter(s / n); return h; };
  /* Das Tier schaut sich im Baukasten ständig um. Auf dem Blatt blickt es geradeaus, der Blick zur Kamera ist ein eigenes Bild (kd negativ: zu uns) */
  const offen = (h, kd = 0) => { h = kopie(h); h.kd = kd; h.lid = 0; h.blick = [0, 0]; /* nasses Fell liegt an, darf aber nicht in der Haut verschwinden, sonst wird es fleckig */ if (h.nass) h.straub += .20 * h.nass; return h; }; let ruhe = null, linie;
  if (D.wege) {
    ruhe = offen(lauf(neu(), 1.5)); ruhe.kn = Math.min(ruhe.kn, -.04); const X = ruhe.x + MITTE, da = { x: X, z: ruhe.z }; setz("ruhe", nimm(ruhe, da));
    for (const [n, tat, sek, zw] of D.wege) { wegv[n] = "ruhe"; const N = zw + 1;
      if (typeof tat === "string") { const L = neu(); lauf(L, 1.5); L.tu(tat); for (let i = 1; i <= N; i++) { const h = offen(lauf(L, sek / N), -.2 * i / N); if (L.tat !== tat) warn.push(n + " macht " + L.tat); setz(i === N ? n : n + "~" + i, nimm(h, da)); } }
      else for (let i = 1; i <= N; i++) { const e = i / N, u = e * e * (3 - 2 * e), h = kopie(ruhe); h.kd += (tat.kd || 0) * u; h.kn += (tat.kn || 0) * u; h.hals[1] += (tat.hals || 0) * u; h.hals[0] += (tat.hals0 || 0) * u; setz(i === N ? n : n + "~" + i, nimm(h, da)); } }
    for (let i = 1; i <= 4; i++) { const L = neu(), w = i * Math.PI / 8, h = offen(lauf(L, 1.5)); /* der Kopf dreht zuerst */ h.kd -= .16 * (4 - i); h.hals[1] -= .06 * (4 - i); setz("dreh" + i, nimm(h, { x: h.x + MITTE, z: h.z, gier: w })); }
    for (const [n, g] of Object.entries(D.gang || {})) { const L = neu(), GA = L.plan.GANG[g], N = g === "gehen" ? 14 : 12; /* höchstens so weit, wie der Baukasten den Weg vorausplant (15 s) */ L.tu(g, [GA.tempo * 9, 0, 0]); lauf(L, 2.2); const takt = GA.takt; let h = kopie(lauf(L, 1 / 120)); const x0 = h.x; const E = []; for (let i = 0; i < N; i++) { E.push(offen(h)); h = kopie(lauf(L, takt / N)); } const weg = h.x - x0; if (L.tat !== g) warn.push(g + " ist " + L.tat); E.forEach((h, i) => setz(n + i, nimm(h, { x: x0 + weg * i / N + MITTE, z: h.z }))); gang[n] = [N, +(weg * mst).toFixed(1), +takt.toFixed(2)]; }
  }
  const TIEF = 16, imNassen = (tat, N, name) => { const L = neu({ nass: true, pegel: 0, taucht: true, unten: tat === "tauchen", schleife: true }); L.tu(tat); lauf(L, 7); const um = 1 / L.plan.wasser.schlag; let h = kopie(lauf(L, 1 / 120)); const x0 = h.x; const E = []; for (let i = 0; i < N; i++) { E.push(offen(h)); h = kopie(lauf(L, um / N)); } const weg = h.x - x0; E.forEach((h, i) => setz(N === 1 ? name : name + i, nimm(h, { x: x0 + weg * i / N + MITTE, y: D.tauch ? h.y + art.gelenke.becken[1] : -TIEF, z: h.z, hoch: D.tauch ? 0 : .25 }))); if (N > 1) gang[name] = [N, +(weg * mst).toFixed(1), +um.toFixed(2)]; if (tat !== "tauchen") linie = +((D.tauch ? -(E[0].y + art.gelenke.becken[1]) : TIEF) * mst).toFixed(2); };
  if (D.nass) imNassen("schwimmen", 1, "schwimmen"); if (D.zug) imNassen("schwimmen", D.zug, "zug"); if (D.tauch) imNassen("tauchen", D.tauch, "tauchen");
  if (!ruhe) { T.unshift({ ...T[0], id: "ruhe" }); }
  const W = Math.max(512, Math.min(2000, Math.ceil(Math.sqrt(T.reduce((s, m) => s + (m.w + 2) * (m.h + 2), 0)) * 1.1)), ...T.map(m => m.w + 2)); let X = 0, Y = 0, H = 0; const O = [...T].sort((m, n) => n.h - m.h); for (const m of O) { if (X + m.w + 2 > W) { X = 0; Y += H; H = 0; } m.X = X + 1; m.Y = Y + 1; X += m.w + 2; H = Math.max(H, m.h + 2); }
  const C = document.createElement("canvas"); C.width = W; C.height = Y + H; const c = C.getContext("2d"); for (const m of O) c.drawImage(m.c, m.x0, m.y0, m.w, m.h, m.X, m.Y, m.w, m.h); for (const m of T) F[m.id] = [m.X, m.Y, m.w, m.h, m.ax, m.ay];
  let gross = null; if (D.p) { const g = nimm(ruhe, { x: ruhe.x + MITTE, z: ruhe.z, gier: 24 * Math.PI / 180, dichte: 1000 / 90 }), P = document.createElement("canvas"); P.width = g.w; P.height = g.h; P.getContext("2d").drawImage(g.c, g.x0, g.y0, g.w, g.h, 0, 0, g.w, g.h); gross = P.toDataURL("image/webp", .86); }
  return { blatt: C.toDataURL("image/webp", .84), gross, warn, n: T.length, d: { q: D.q, w: D.cm, v: wegv, gang, g: [W, Y + H], ...(linie !== undefined ? { l: linie } : {}), f: F } };
}
(async () => {
  const wahl = process.argv.slice(2), offen = Object.keys(BLAETTER).filter(i => !wahl.length || wahl.includes(i)), b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), md5 = x => require("crypto").createHash("md5").update(x).digest("hex").slice(0, 6), auf = u => Buffer.from(u.split(",")[1], "base64");
  const schreib = (id, d) => { const f = path.join(ZIEL, "index.json"), I = JSON.parse(fs.readFileSync(f)); I[id] = d; fs.writeFileSync(f, JSON.stringify(Object.fromEntries(Object.entries(I).sort(([a], [b]) => a < b ? -1 : 1)))); };
  await Promise.all(Array.from({ length: Math.min(+process.env.SEITEN || 3, offen.length) }, async () => { while (offen.length) {
    const id = offen.shift(), D = BLAETTER[id], t = Date.now(), p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", id, e.message)); for (const n of ["saeuger3d-knochen.js", "saeuger3d.js", "saeuger3d-leben.js"]) await p.addScriptTag({ path: js(n) });
    const r = await p.evaluate(male, [id, D, fs.readFileSync(path.join(__dirname, "daten", D.modell + ".bin")).toString("base64")]), A = auf(r.blatt); r.d.s = md5(A); fs.writeFileSync(path.join(ZIEL, id + ".webp"), A); if (r.gross) fs.writeFileSync(path.join(ZIEL, id + "-p.webp"), auf(r.gross)); schreib(id, r.d);
    console.log(id, r.n, "Bilder", r.d.g.join("×"), Math.round(A.length / 1024) + " KB", JSON.stringify(r.d.gang), r.d.l || "", r.warn.length ? "ACHTUNG " + r.warn.join() : "", Math.round((Date.now() - t) / 1000) + " s"); await p.close();
  } })); await b.close();
})();
