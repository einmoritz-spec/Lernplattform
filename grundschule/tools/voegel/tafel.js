/* Mehrere Arten auf einer Übersicht: node tafel.js <bild.png> <art> [art …]. Je Art Ruhe, Kopf, Flug, von oben, von unten und rechts die Größe in der App */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const [, , aus, ...ids] = process.argv, b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] }), p = await b.newPage(); p.on("pageerror", e => console.log("FEHLER", e.message)); p.on("console", m => console.log(m.text()));
  await p.goto("file://" + path.join(__dirname, "seite.html")); for (const f of require("./laden.js").dateien(ids)) await p.addScriptTag({ path: f });
  const url = await p.evaluate(ids => {
    const sp = 3, w = 660, h = 420, C = document.createElement("canvas"); C.width = w * sp; C.height = h * Math.ceil(ids.length / sp); const x = C.getContext("2d"); x.fillStyle = "#c3d0d2"; x.fillRect(0, 0, C.width, C.height); x.font = "15px sans-serif"; x.imageSmoothingQuality = "high"; const B = new Buehne(1000);
    ids.forEach((id, i) => {
      const X = i % sp * w, Y = Math.floor(i / sp) * h, a = ARTEN[id]; if (!a) return console.log("fehlt", id); try {
        const v = new Vogel(a), L = a.laenge, H = a.haltungen, R = a.wasser ? H.ruhe : H.sitz || H.ruhe, z = (n, o, X, Y, G) => x.drawImage(klein(B.male(v.bauen(n), o), G), X, Y), lang = a.stamm ? { kipp: a.stamm } : {}, g = a.gleiten || { arm: 8, hand: -4, pfeil: 2, pfeilHand: 12, biegung: .04 }, s = a.offen ? 2 * (a.offen.arm + a.offen.hand + a.offen.hs[1]) : L * 2, m = a.steil ? [-L * .08, -L * .12] : undefined;
        z(R, { cm: L * 1.2, gier: -14, neig: 6, ...lang, ...(m ? { mitte: m } : {}) }, X, Y, 400); const k = v.kopf; z(H.ruhe, { cm: k.r * 5.6, gier: -8, drehpunkt: [k.x + k.r * .6, k.y, 0] }, X + 400, Y, 190);
        z({ ...H.flug, fluegel: schlag(.12, a.schlag) }, { cm: Math.max(L * 1.35, s * .8), gier: -14, neig: -5 }, X + 400, Y + 185, 130); z({ ...H.flug, fluegel: g }, { cm: s * 1.1, neig: 55, gier: 25 }, X + 530, Y + 185, 130); z({ ...H.flug, fluegel: g }, { cm: s * 1.1, neig: -58, gier: 20 }, X + 470, Y + 295, 130);
        const q = 70 * (L / 55) ** (L < 55 ? .8 : .62) * 1.2; z(R, { cm: L * 1.2, gier: -14, neig: 6, ...lang }, X + 595, Y + 60, Math.round(q)); x.fillStyle = "#223"; x.fillText(id, X + 8, Y + 18);
      } catch (e) { console.log(id, e.message, (e.stack || "").split("\n")[1]); }
    }); return C.toDataURL("image/jpeg", .9);
  }, ids); fs.writeFileSync(aus, Buffer.from(url.split(",")[1], "base64")); await b.close();
})();
