/* Ansehen beim Bauen: node zeigen.js <art> <bild.png>            Ruhe groß, Kopf nah, von vorn und hinten, Gangarten, Haltungen, Größe in der App
   node zeigen.js <art> <bild.png> <haltung>   eine Haltung groß aus drei Richtungen
   node zeigen.js <art> <bild.png> kopf        Körper und Kopf aus mehreren Richtungen
   node zeigen.js <art> <bild.png> alle        alle Einzelbilder, die in die App kommen (bilder.js) */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [, , id, aus, nur] = process.argv, b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage();
  p.on("pageerror", e => console.log("FEHLER", e.message, (e.stack || "").split("\n").slice(1, 4).join("\n"))); p.on("console", m => /GL Driver/.test(m.text()) || console.log(m.text()));
  await p.goto("file://" + path.join(__dirname, "seite.html")); const stamm = id.split("-")[0]; for (const f of fs.readdirSync(path.join(__dirname, "arten")).filter(f => f === stamm + ".js" || f.startsWith(stamm + "_"))) await p.addScriptTag({ path: path.join(__dirname, "arten", f) });
  const url = await p.evaluate(async ([id, nur]) => {
    const a = TIERE[id], t0 = performance.now(), v = new Tier(a), t1 = performance.now(), B = new Buehne(1500, FS_FELL), L = v.L, C = document.createElement("canvas"), W = 1500; C.width = W; C.height = nur ? 1000 : 1560; const x = C.getContext("2d"), grund = () => { x.fillStyle = "#b7c4ae"; x.fillRect(0, 0, W, C.height); x.fillStyle = "#223"; x.font = "15px sans-serif"; }; grund();
    const H = a.haltungen, zeig = (h, o, X, Y, G, t, linie) => { const n = v.bauen(h), c = B.male(n, { neig: 5, ...o }); x.imageSmoothingQuality = "high"; if (linie) { const y = Y + G / 2 + (n.mitte[1] * Math.cos((o.neig ?? 5) * Math.PI / 180)) * G / o.cm; x.strokeStyle = "rgba(0,0,0,.25)"; x.beginPath(); x.moveTo(X, y); x.lineTo(X + G, y); x.stroke(); } x.drawImage(klein(c, G), X, Y); if (t) { x.fillStyle = "#223"; x.fillText(t, X + 8, Y + 18); } };
    const cm = L * 1.12, k = a.gelenke.kopf, kr = a.kopfMass || a.kopf[1][2];
    if (nur === "alle") { const l = bilderliste(a, v), g = 215; C.height = Math.ceil(l.length / 7) * g; grund(); l.forEach((q, i) => zeig(q.haltung, { cm: cm * 1.35, ...q.blick }, i % 7 * g, Math.floor(i / 7) * g, g, q.id, true)); }
    else if (nur === "kopf") { const h = voll(a, H.ruhe || {}), dp = a.kopfMitte || [k[0] + kr * 1.1, k[1], 0], w = kr * (a.kopfWeite || 5.4); C.height = 1240; grund(); zeig(h, { cm, gier: 0 }, 0, 0, 900, a.name, true); zeig(h, { cm: w, drehpunkt: dp }, 900, 0, 600, "Kopf"); [[-38, "schräg"], [-88, "vorn"]].forEach(([g, t], i) => zeig(h, { cm: w, drehpunkt: dp, gier: g, neig: 3 }, 900 + i * 320, 610, 310, t)); [[-90, "vorn"], [-45, "schräg"], [90, "hinten"]].forEach(([g, t], i) => zeig(h, { cm: cm * .9, gier: g }, 900 + i * 200, 930, 300, t)); ["schritt0", "trab2", "liegen", "sitzen"].map(n => bilderliste(a, v).find(q => q.id === n)).filter(Boolean).forEach((q, i) => zeig(q.haltung, { cm: cm * 1.2 }, i * 225, 900, 225, q.id, true)); }
    else if (nur) { const h = voll(a, H[nur] || {}); zeig(h, { cm: cm * 1.1 }, 0, 0, 1000, nur, true); zeig(voll(a, h), { cm: cm * 1.1, gier: 40 }, 1000, 0, 500); zeig(voll(a, h), { cm: cm * 1.1, gier: -50 }, 1000, 500, 500); }
    else {
      zeig(H.ruhe || {}, { cm }, 0, 0, 800, a.name, true); zeig(H.ruhe || {}, { cm: kr * 6.4, drehpunkt: [k[0] + kr * 1.1, k[1], 0] }, 800, 0, 700, "Kopf"); zeig({ gier: -75 }, { cm: kr * 6.8, drehpunkt: [k[0] + kr * .2, k[1], 0] }, 1150, 1010, 300, "Kopf zum Betrachter"); [[90, "von vorn"], [-90, "von hinten"], [40, "schräg"]].forEach(([g, t], i) => zeig(H.ruhe || {}, { cm, gier: -g }, 800 + i * 200, 700, 200, t));
      let Y = 830; for (const g of Object.keys(a.gang || {}).slice(0, 3)) { for (let i = 0; i < 6; i++) zeig(gang(a.gang[g].art || g, i / 6, a.gang[g], a.gang[g].basis), { cm: cm * 1.2 }, i * 185, Y, 185, i ? "" : g, true); Y += 170; }
      Object.entries(H).filter(e => e[0] !== "ruhe").slice(0, 7).forEach(([n, h], i) => zeig(voll(a, h), { cm: cm * 1.15 }, i * 212, 1330, 212, n, true)); const px = 100; zeig(H.ruhe || {}, { cm }, 1380, 720, px); zeig(H.ruhe || {}, { cm }, 1440, 830, px * .6);
    }
    console.log("Aufbau", Math.round(t1 - t0), "ms, gesamt", Math.round(performance.now() - t0), "ms, Punkte", v.P.length); return C.toDataURL();
  }, [id, nur]); fs.writeFileSync(aus, Buffer.from(url.split(",")[1], "base64")); await b.close();
})();
