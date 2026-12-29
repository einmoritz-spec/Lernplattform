/* Ansehen beim Bauen: node zeigen.js <art> <bild.png> [breite]
   node zeigen.js <art> <bild.png> alle      alle Einzelbilder für die Startseite (bilder.js)
   node zeigen.js <art> <bild.png> <haltung> eine Haltung groß aus drei Richtungen
   ohne Zusatz: zeigt Ruhe groß, Kopf nah, Kopfdrehungen, Flug von der Seite und von unten, dazu die Größe auf der Startseite */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [, , id, aus, nur] = process.argv, b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage();
  p.on("pageerror", e => { console.log("FEHLER", e.message, (e.stack || "").split("\n").slice(1, 4).join("\n")); }); p.on("console", m => console.log(m.text()));
  await p.goto("file://" + path.join(__dirname, "seite.html")); const stamm = id.split("-")[0]; for (const f of ["allgemein.js", "_kleid.js", stamm + ".js", ...fs.readdirSync(path.join(__dirname, "arten")).filter(f => f.startsWith(stamm + "_"))]) if (fs.existsSync(path.join(__dirname, "arten", f))) await p.addScriptTag({ path: path.join(__dirname, "arten", f) });
  const url = await p.evaluate(async ([id, nur]) => {
    const a = ARTEN[id], t0 = performance.now(), v = new Vogel(a), B = new Buehne(1600), L = a.laenge, C = document.createElement("canvas"), W = 1500, H = nur ? 1000 : 1330; C.width = W; C.height = H; const x = C.getContext("2d"); x.fillStyle = "#b9c8cc"; x.fillRect(0, 0, W, H); x.fillStyle = "#223"; x.font = "15px sans-serif";
    const h = a.haltungen, zeig = (n, o, X, Y, G, t) => { const c = B.male(v.bauen(n), o); x.imageSmoothingQuality = "high"; x.drawImage(klein(c, G), X, Y); if (t) x.fillText(t, X + 8, Y + 18); };
    const k = v.kopf, kn = v.bauen(h.ruhe);
    if (nur === "alle") { const l = bilderliste(a).filter(q => !/^k/.test(q.id) || q.id.slice(1) % 7 === 0), g = 230, s = a.offen ? (a.offen.arm + a.offen.hand + a.offen.hs[1]) * 2 + 4 : L; C.height = Math.ceil(l.length / 6) * g; x.fillStyle = "#b9c8cc"; x.fillRect(0, 0, W, C.height); x.fillStyle = "#223"; l.forEach((q, i) => { const X = i % 6 * 250, Y = Math.floor(i / 6) * g; zeig(q.haltung, { ...q.blick, cm: /^[fk]/.test(q.id) || q.id === "w10" ? Math.max(L * 1.25, s * (/^k/.test(q.id) ? 1.05 : .8)) : L * 1.25 }, X, Y, g, q.id); }); console.log("ms", Math.round(performance.now() - t0)); return C.toDataURL(); }
    if (nur) { zeig(h[nur] || h.ruhe, { cm: L * 1.15 }, 0, 0, 1000, nur); zeig(h[nur] || h.ruhe, { cm: L * 1.15, gier: 35 }, 1000, 0, 500); zeig(h[nur] || h.ruhe, { cm: L * 1.15, gier: -50 }, 1000, 500, 500); console.log("ms", Math.round(performance.now() - t0)); return C.toDataURL(); }
    zeig(h.ruhe, { cm: L * 1.12 }, 0, 0, 820, a.name + " Ruhe"); zeig(h.ruhe, { cm: k.r * (a.nah || 5.2), drehpunkt: [k.x + k.r * .6, k.y, 0] }, 820, 0, 680, "Kopf");
    zeig({ ...h.ruhe, gier: 38 }, { cm: L * 1.1 }, 0, 800, 270, "gier 38"); zeig({ ...h.ruhe, gier: -45 }, { cm: L * 1.1 }, 250, 800, 270, "gier -45"); zeig(h.ruhe, { cm: L * 1.1, gier: 40 }, 500, 800, 270, "Blick schräg vorn"); zeig(h.ruhe, { cm: L * 1.1, gier: -140 }, 750, 800, 270, "von hinten");
    if (a.offen) { const s = a.offen.arm * 2 + a.offen.hand * 2 + a.offen.hs[1] * 2; for (let i = 0; i < 6; i++) zeig({ ...h.flug, fluegel: schlag(i / 6, a.schlag) }, { cm: Math.max(L * 1.3, s * .85), neig: 4 }, i * 170, 1080, 230, i ? "" : "Flug"); zeig({ ...h.flug, fluegel: a.gleiten || { arm: 8, hand: -4, pfeil: 2, pfeilHand: 12, biegung: .04 } }, { cm: s * 1.08, neig: -58, gier: 20 }, 1040, 1010, 320, "von unten"); zeig({ ...h.flug, fluegel: a.gleiten || { arm: 8, hand: -4, pfeil: 2, pfeilHand: 12, biegung: .04 } }, { cm: s * 1.08, neig: 50, gier: 25 }, 1230, 700, 270, "von oben"); }
    const g = a.groesse || 60; [0, 1].forEach(i => zeig(h.ruhe, { cm: L * 1.12, gier: i * 30 }, 1050 + i * 80, 900, g)); console.log("ms", Math.round(performance.now() - t0), "Dreiecke", kn.I.length / 3); return C.toDataURL();
  }, [id, nur]); fs.writeFileSync(aus, Buffer.from(url.split(",")[1], "base64")); await b.close();
})();
