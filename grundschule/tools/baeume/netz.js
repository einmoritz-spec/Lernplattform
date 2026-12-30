/* Bäume als Netz für Blender: node netz.js <zielordner> [jahreszeit,…] [art …]   schreibt <art>-<jahreszeit>.ply (binär)
   Maße in Metern, y nach oben (in Blender: Forward -Z, Up Y), Fuß bei 0/0/0. Je Punkt: Lage, Normale, Farbe (sRGB, 0 bis 255), art: 0 Holz, 1 Blatt (lässt Licht durch), 2 Nadel, 3 Schnee. Blätter und Nadeln sind Rauten aus vier Punkten.
   Die Netze gehören nicht ins Repo (bis 40 MB), sie entstehen jederzeit neu und immer gleich. */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [, , ziel, jahre = "sommer", ...wahl] = process.argv; if (!ziel) throw new Error("Zielordner fehlt"); fs.mkdirSync(ziel, { recursive: true }); const b = await chromium.launch(), p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", e.message)); await p.goto("file://" + path.join(__dirname, "seite.html"));
  for (const j of jahre.split(",")) for (const id of wahl.length ? wahl : await p.evaluate(() => Object.keys(ALPENARTEN))) {
    const r = await p.evaluate(([id, j]) => { const B = ALPENARTEN[id][1](j); if (!B) return null; const N = B.fertig(), n = N.D.length / 11, m = N.I.length / 3, A = new ArrayBuffer(n * 28 + m * 13), V = new DataView(A), s = x => Math.max(0, Math.min(255, Math.round(Math.max(0, x) ** (1 / 2.2) * 255))); let o = 0;
      for (let i = 0; i < n; i++) { const k = i * 11; for (let e = 0; e < 6; e++, o += 4) V.setFloat32(o, N.D[k + e], true); for (let e = 6; e < 9; e++) V.setUint8(o++, s(N.D[k + e])); const t = N.D[k + 9]; V.setUint8(o++, t === 0 ? 0 : t === 1 ? 1 : t < 2 ? 2 : 3); }
      for (let i = 0; i < m; i++) { V.setUint8(o++, 3); for (let e = 0; e < 3; e++, o += 4) V.setInt32(o, N.I[i * 3 + e], true); } let t = ""; const U = new Uint8Array(A); for (let i = 0; i < U.length; i += 32768) t += String.fromCharCode(...U.subarray(i, i + 32768)); return { n, m, d: btoa(t), h: N.e[1] }; }, [id, j]); if (!r) continue;
    const kopf = `ply\nformat binary_little_endian 1.0\nelement vertex ${r.n}\n${["x", "y", "z", "nx", "ny", "nz"].map(x => "property float " + x).join("\n")}\n${["red", "green", "blue", "art"].map(x => "property uchar " + x).join("\n")}\nelement face ${r.m}\nproperty list uchar int vertex_indices\nend_header\n`, A = Buffer.concat([Buffer.from(kopf), Buffer.from(r.d, "base64")]); fs.writeFileSync(path.join(ziel, `${id}-${j}.ply`), A); console.log(id, j, r.n + " Punkte", r.m + " Dreiecke", r.h.toFixed(1) + " m", (A.length / 1048576).toFixed(1) + " MB");
  } await b.close();
})();
