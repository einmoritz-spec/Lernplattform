/* Unterwasserprobe: NODE_PATH=$(npm root -g) node tauchbild.js <ziel.png> <id[:cm je Bild]> …   Schnitt durchs Wasser wie an einer Scheibe, das Tier taucht davor.
   Nur zum Beurteilen, die echte Flusslandschaft steht in js/szene-fluss.js. */
"use strict";
const fs = require("fs"), path = require("path"), { chromium } = require("playwright"), [ziel, ...L] = process.argv.slice(2), js = n => path.join(__dirname, "../../js", n);
(async () => {
  const b = await chromium.launch(), s = await b.newPage(); s.on("pageerror", e => console.log("Fehler", e.message)); for (const n of ["saeuger3d-knochen.js", "saeuger3d.js", "saeuger3d-leben.js"]) await s.addScriptTag({ path: js(n) });
  const D = L.map(x => { const [id, r = "250", t = "2.6"] = x.split(":"); return { r: +r, t: +t, d: fs.readFileSync(path.join(__dirname, "daten", id + ".bin")).toString("base64") }; });
  const u = await s.evaluate(async D => {
    const { M, v } = Saeuger3D, W = 1280, H = 720, Z = document.createElement("canvas"); Z.width = W; Z.height = H * D.length; const c = Z.getContext("2d");
    let q = 9; const r = () => (q = q * 16807 % 2147483647) / 2147483647, mi = (a, b, t) => a + (b - a) * t;
    for (let j = 0; j < D.length; j++) {
      const k = document.createElement("canvas"); k.width = W * 2; k.height = H * 2; const gl = k.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true }), B = Saeuger3D.bild(gl, Uint8Array.from(atob(D[j].d), x => x.charCodeAt()).buffer, {}); B.sonne = v.e([.25, .93, .35]); B.himmel = [.30, .46, .42]; B.grund = [.16, .20, .15];
      const leben = Saeuger3D.leben(3, { art: B.art, geruest: B.geruest, nass: true, pegel: 0, taucht: true, raum: { x: [-900, 900], z: [-30, 30] } }); leben.tu("tauchen"); let h; for (let t = 0; t < D[j].t; t += 1 / 60) h = leben.weiter(1 / 60);
      const w = h.dreh - .16, m = [h.x - 8 * Math.cos(h.dreh), h.y + B.art.gelenke.becken[1] - 1, h.z + 8 * Math.sin(h.dreh)], o = v.p(m, [Math.sin(w), .02, Math.cos(w)], D[j].r); gl.viewport(0, 0, W * 2, H * 2); gl.clearColor(0, 0, 0, 0); B.zeichne(h, { V: M.mal(M.linse(.33, W / H, 10, 900), M.blick(o, m)), auge: o }, { x: 0, y: 0, w: W * 2, h: H * 2, klar: true, vorher() { gl.clearColor(0, 0, 0, 0); gl.clear(16640); } });
      c.save(); c.translate(0, j * H); c.beginPath(); c.rect(0, 0, W, H); c.clip(); const wl = 96, G = c.createLinearGradient(0, wl, 0, H); G.addColorStop(0, "#9dbb9c"); G.addColorStop(.35, "#6f9a86"); G.addColorStop(1, "#3f6359"); c.fillStyle = "#cfdcc6"; c.fillRect(0, 0, W, wl); c.fillStyle = G; c.fillRect(0, wl, W, H);
      c.globalCompositeOperation = "soft-light"; for (let i = 0; i < 16; i++) { const x = r() * W * 1.2 - 100, b = 20 + r() * 80; const g = c.createLinearGradient(0, wl, 0, H * .9); g.addColorStop(0, `rgba(255,255,230,${.2 + r() * .3})`); g.addColorStop(1, "rgba(255,255,230,0)"); c.fillStyle = g; c.beginPath(); c.moveTo(x, wl); c.lineTo(x + b, wl); c.lineTo(x + b * 1.6 + 120, H); c.lineTo(x + 100, H); c.fill(); } c.globalCompositeOperation = "source-over";
      for (let i = 0; i < 420; i++) { const e = i / 420, y = H - 110 + e * 120 + r() * 8, g = mi(10, 46, e) * (.5 + r()), x = r() * W, f = mi(.55, 1, e) * (.75 + r() * .4), F = [[122, 118, 96], [98, 104, 90], [140, 128, 102], [86, 88, 80]][Math.floor(r() * 4)].map(z => z * f), K = c.createRadialGradient(x - g * .2, y - g * .35, g * .1, x, y, g); K.addColorStop(0, `rgb(${F.map(z => z * 1.25)})`); K.addColorStop(1, `rgb(${F.map(z => z * .62)})`); c.fillStyle = K; c.beginPath(); c.ellipse(x, y, g, g * (.45 + r() * .2), r() * .4 - .2, 0, 7); c.fill(); }
      c.fillStyle = "rgba(255,255,245,.75)"; c.beginPath(); c.moveTo(0, wl); for (let x = 0; x <= W; x += 8) c.lineTo(x, wl + Math.sin(x * .021) * 3 + Math.sin(x * .053) * 1.5); for (let x = W; x >= 0; x -= 8) c.lineTo(x, wl + 4 + Math.sin(x * .021) * 3 + Math.sin(x * .047) * 2); c.fill();
      c.drawImage(k, 0, 0, W, H); c.globalCompositeOperation = "source-atop"; c.fillStyle = "rgba(96,140,122,.13)"; c.fillRect(0, wl, W, H); c.globalCompositeOperation = "source-over";
      /* Luftblasen steigen aus dem Fell auf */ for (let i = 0; i < 46; i++) { const e = r(), x = W * (.62 - e * .55) + r() * 40, y = H * .5 - e * 190 * (.4 + r()) + r() * 40, g = 1 + r() * 3.4; if (y < wl + 6) continue; c.fillStyle = "rgba(235,250,245,.28)"; c.strokeStyle = "rgba(245,255,250,.7)"; c.lineWidth = .8; c.beginPath(); c.arc(x, y, g, 0, 7); c.fill(); c.stroke(); }
      c.restore();
    } return Z.toDataURL("image/png"); }, D);
  fs.writeFileSync(ziel, Buffer.from(u.split(",")[1], "base64")); await b.close(); console.log(ziel);
})();
