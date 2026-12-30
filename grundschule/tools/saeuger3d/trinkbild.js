/* Trinkprobe: NODE_PATH=$(npm root -g) node trinkbild.js <ziel.png> <id[:cm Abstand[:Sekunde[:Blickwinkel]]]> …   Das Tier steht auf der Kiesbank und trinkt, darunter der Wasserspiegel.
   Nur zum Beurteilen, die echte Flusslandschaft steht in js/szene-fluss.js. Gibt zu jedem Bild die Höhe der Nase über dem Wasser aus. */
"use strict";
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), [ziel, ...L] = process.argv.slice(2), js = n => path.join(__dirname, "../../js", n), PEGEL = -1.5;
(async () => {
  const b = await chromium.launch(), s = await b.newPage(); s.on("pageerror", e => console.log("Fehler", e.message)); for (const n of ["saeuger3d-knochen.js", "saeuger3d.js", "saeuger3d-leben.js"]) await s.addScriptTag({ path: js(n) });
  const D = L.map(x => { const [id, r = "420", t = "6", w = ".12"] = x.split(":"); return { id, r: +r, t: +t, w: +w, d: fs.readFileSync(path.join(__dirname, "daten", id + ".bin")).toString("base64") }; });
  const u = await s.evaluate(async ([D, PEGEL]) => {
    const { M, v } = Saeuger3D, W = 1000, H = 760, sp = Math.min(2, D.length), Z = document.createElement("canvas"), log = []; Z.width = W * sp; Z.height = H * Math.ceil(D.length / sp); const c = Z.getContext("2d");
    let q = 9; const r = () => (q = q * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < D.length; j++) {
      const k = document.createElement("canvas"); k.width = W * 2; k.height = H * 2; const gl = k.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }), B = Saeuger3D.bild(gl, Uint8Array.from(atob(D[j].d), x => x.charCodeAt()).buffer, {}); B.sonne = v.e([.35, .8, .5]);
      const leben = Saeuger3D.leben(3, { art: B.art, geruest: B.geruest, trinkt: { pegel: PEGEL } }); leben.tu("trinken"); let h; for (let t = 0; t < D[j].t; t += 1 / 60) h = leben.weiter(1 / 60);
      const g = B.geruest, n = g.punkt(g.rechne(h), "kopf", leben.plan.NASE); log.push(`${D[j].id} t=${D[j].t} Nase ${(n[1] - PEGEL).toFixed(2)} über dem Wasser, trinkt ${h.trinkt ? h.trinkt[2].toFixed(2) : 0}`);
      const hoch = B.art.gelenke.becken[1], w = h.dreh + D[j].w, m = [h.x + hoch * .35 * Math.cos(h.dreh), hoch * .55, h.z - hoch * .35 * Math.sin(h.dreh)], o = v.p(m, [Math.sin(w), .10, Math.cos(w)], D[j].r), P = M.mal(M.linse(.33, W / H, 10, 1600), M.blick(o, m));
      const kl = p => [0, 1, 2, 3].map(i => P[i] * p[0] + P[4 + i] * p[1] + P[8 + i] * p[2] + P[12 + i]), bs = a => [(a[0] / a[3] * .5 + .5) * W, (.5 - a[1] / a[3] * .5) * H], pr = p => bs(kl(p));
      gl.viewport(0, 0, W * 2, H * 2); B.zeichne(h, { V: P, auge: o }, { x: 0, y: 0, w: W * 2, h: H * 2, klar: true, vorher() { gl.clearColor(0, 0, 0, 0); gl.clear(16640); } });
      c.save(); c.translate(j % sp * W, Math.floor(j / sp) * H); c.beginPath(); c.rect(0, 0, W, H); c.clip(); const G = c.createLinearGradient(0, 0, 0, H); G.addColorStop(0, "#c9d8bd"); G.addColorStop(1, "#8fa886"); c.fillStyle = G; c.fillRect(0, 0, W, H);
      /* Kiesbank bis kurz vor die Vorderläufe, davor Wasser */
      const ufer = h.pfoten[0].x + hoch * .16, V = (x, y, z) => { const [a, d] = [Math.cos(h.dreh), -Math.sin(h.dreh)]; return kl([a * x - d * z, y, d * x + a * z]); }, flaeche = (Q, f) => { /* an der Kamera abschneiden */ const P = []; Q.forEach((p, i) => { const n = Q[(i + 1) % Q.length], g = 20; if (p[3] > g) P.push(bs(p)); if (p[3] > g !== n[3] > g) { const e = (g - p[3]) / (n[3] - p[3]); P.push(bs(p.map((x, j) => x + (n[j] - x) * e))); } }); c.fillStyle = f; c.beginPath(); P.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p)); c.fill(); }, R = hoch * 7, N = R;
      flaeche([V(-R * 2, 0, -R), V(ufer, 0, -R), V(ufer, 0, N), V(-R * 2, 0, N)], "#a59d88"); flaeche([V(ufer, PEGEL, -R), V(R * 3, PEGEL, -R), V(R * 3, PEGEL, N), V(ufer, PEGEL, N)], "#6f9a8f"); flaeche([V(ufer, 0, -R), V(ufer, 0, N), V(ufer, PEGEL, N), V(ufer, PEGEL, -R)], "#6d6757");
      for (let i = 0; i < 6000; i++) { const x = ufer + 1.5 - r() * R, z = -R + r() ** .6 * (R + N), p = V(x, x > ufer ? PEGEL : 0, z); if (p[3] < 20) continue; const [px, py] = bs(p), e = (2 + r() * 5) * D[j].r / p[3], f = .7 + r() * .5; c.fillStyle = `rgb(${165 * f},${157 * f},${138 * f})`; c.beginPath(); c.ellipse(px, py, e, e * .5, 0, 0, 7); c.fill(); }
      if (h.trinkt) for (let i = 1; i < 5; i++) { c.strokeStyle = `rgba(240,250,245,${.6 * h.trinkt[2] / i})`; c.lineWidth = 1.6; c.beginPath(); for (let a = 0; a <= 6.3; a += .1) c.lineTo(...pr([h.trinkt[0] + Math.cos(a) * i * hoch * .05, PEGEL, h.trinkt[1] + Math.sin(a) * i * hoch * .05])); c.stroke(); }
      c.drawImage(k, 0, 0, W, H); c.restore();
    } return [Z.toDataURL("image/png"), log]; }, [D, PEGEL]);
  console.log(u[1].join("\n")); fs.writeFileSync(ziel, Buffer.from(u[0].split(",")[1], "base64")); await b.close();
})();
