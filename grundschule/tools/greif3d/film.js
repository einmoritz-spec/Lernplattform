/* Filme und Kontaktbögen einer Art mit Ast, Schatten und weichem Hintergrund.
     node film.js <id> --bogen <ordner> [szene ...] [--bilder 12] [--px 320] [--von s] [--bis s]   je Szene ein Kontaktbogen
     node film.js <id> <film.mp4> [szene ...] [--breite 1280] [--hoehe 720] [--behalten]            Bilder rechnen, dann mit ffmpeg zu H.264, 30 je Sekunde
   Ohne Szenen: alle beim Bogen, die Liste FOLGE beim Film. DATEN=/ordner nimmt die Modelldatei von dort. NODE_PATH=$(npm root -g) für playwright. */
"use strict";
const http = require("http"), fs = require("fs"), path = require("path"), os = require("os"), { spawnSync } = require("child_process"), { chromium } = require("playwright"), Art = require("./arten.js");
const arg = process.argv.slice(2), nimm = (n, s) => { const i = arg.indexOf(n); return i < 0 ? s : arg.splice(i, 2)[1]; }, da = n => { const i = arg.indexOf(n); return i >= 0 && !!arg.splice(i, 1); };
const bogen = nimm("--bogen"), N = +nimm("--bilder", 12), px = +nimm("--px", 320), von = nimm("--von"), bis = nimm("--bis"), breite = +nimm("--breite", 1280), hoehe = +nimm("--hoehe", 720), behalten = da("--behalten"), id = Art.kennung(arg), ziel = bogen ? null : arg.shift();
/* tu: Tätigkeit und Zusatz · versetzt: mitten in den Flug · ab: Sekunden Vorlauf · d: Dauer · blick: Grad um, Grad von oben, Mitte zum Vogel, halbe Höhe · mit: Kamera folgt */
const SITZ = [-3, 16.5, 0], SZENEN = {
  ruhen: { tu: ["ruhen"], d: 6, blick: [30, 4, SITZ, 24] }, schauen: { tu: ["schauen"], d: 9, blick: [40, 4, SITZ, 24] }, suchen: { tu: ["suchen"], d: 7, blick: [35, 2, SITZ, 24] }, peilen: { tu: ["peilen"], d: 4, blick: [25, 2, SITZ, 24] },
  putzbrust: { tu: ["putzen", "brust"], d: 7, blick: [40, 4, SITZ, 24] }, putzschulter: { tu: ["putzen", "schulter"], saat: 5, d: 7, blick: [70, 6, SITZ, 24] }, putzruecken: { tu: ["putzen", "ruecken"], saat: 5, d: 7, blick: [-20, 14, SITZ, 24] }, putzfluegel: { tu: ["putzen", "fluegel"], saat: 5, d: 7, blick: [115, 2, [0, 16.5, 0], 27] },
  schuetteln: { tu: ["schuetteln"], d: 4.6, blick: [50, 4, SITZ, 24] }, strecken: { tu: ["strecken", 1], d: 5.6, blick: [30, 4, [-4, 13, 0], 32] }, streckenlinks: { tu: ["strecken", -1], d: 5.6, blick: [-35, 10, [-4, 13, 0], 34] }, bein: { tu: ["bein"], d: 8, blick: [70, 2, SITZ, 24] },
  haengen: { tu: ["haengen"], d: 8.5, blick: [80, 3, [0, 15, 0], 34] }, lockern: { tu: ["lockern"], d: 6, blick: [-35, 8, SITZ, 24] }, rufen: { tu: ["rufen"], d: 3.4, blick: [25, 0, [2, 26, 0], 12] }, schwanz: { tu: ["schwanz"], d: 2.6, blick: [-50, 10, SITZ, 26] },
  abflug: { tu: ["fliegen"], d: 1.9, blick: [28, 4, [0, 20, 0], 48], mit: 1 }, steigen: { tu: ["fliegen"], ab: 2.36, d: .72, blick: [35, -4, [0, 18, 0], 46], mit: 1 }, ruderseite: { tu: ["fliegen"], ab: 2.36, d: .37, blick: [4, 4, [0, 18, 0], 46], mit: 1 }, rudervorn: { tu: ["fliegen"], ab: 2.36, d: .37, blick: [84, 0, [0, 18, 0], 50], mit: 1 },
  segeln: { tu: ["kreisen"], ab: 14, d: 6, blick: [-125, -28, [0, 18, 0], 50], mit: 1 }, kreisen: { tu: ["kreisen"], ab: 4.8, d: 9, blick: [60, -30, [0, 18, 0], 52], mit: 1 }, ruetteln: { tu: ["ruetteln", { runden: 0 }], ab: 13.8, d: 1.3, blick: [215, 0, [0, 17, 0], 48], mit: 1 },
  anflug: { versetzt: "anflug", d: 3.2, blick: [62, 2, [0, 16, 0], 52], mit: 1 }, landung: { versetzt: "anflug", ab: .75, d: 2.3, blick: [50, 5, [0, 17, 0], 50], mit: 1 }, landseite: { versetzt: "anflug", ab: .75, d: 2.3, blick: [8, 4, [0, 17, 0], 44], mit: 1 }
};
const FOLGE = ["schauen", "peilen", "rufen", "putzschulter", "strecken", "schuetteln", "haengen", "abflug", "steigen", "kreisen", "ruetteln", "landung", "schauen"];
const namen = arg.length ? arg : bogen ? Object.keys(SZENEN) : FOLGE; for (const n of namen) if (!SZENEN[n]) { console.error("Szene fehlt: " + n + "\nEs gibt: " + Object.keys(SZENEN).join(" ")); process.exit(1); }
if (!bogen && !ziel) { console.error("Ziel fehlt: node film.js film.mp4"); process.exit(1); }

const BIN = fs.readFileSync(Art.datei(id)), KOPF = JSON.parse(BIN.subarray(4, 4 + BIN.readUInt32LE(0))), weit = Math.max(1, KOPF.spannweite_cm / KOPF.g / 122); /* große Spannweite: Flugszenen weiter weg */ for (const S of Object.values(SZENEN)) if (S.mit) S.blick[3] *= weit;
const { seite } = require("./buehne.js"); /* läuft im Browser */
(async () => {
  const t0 = Date.now(), W = bogen ? px : breite, H = bogen ? px : hoehe, HTML = `<!doctype html><meta charset=utf8><body style="margin:0"><script src="/js/greif3d.js"></script><script src="/js/greif3d-leben.js"></script><script>${seite};window.bereit=(async()=>{const A=window.A=seite(${W},${H});await A.laden();return "ok"})()</script>`;
  const s = http.createServer((q, r) => { const u = q.url.split("?")[0]; if (u === "/") { r.setHeader("content-type", "text/html; charset=utf-8"); return r.end(HTML); } try { r.end(u === "/modell.bin" ? BIN : fs.readFileSync(path.join(__dirname, u.startsWith("/js/") ? "../.." + u : u))); } catch { r.statusCode = 404; r.end(); } }).listen(0, "127.0.0.1");
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage(); p.on("console", m => { if (!/Driver|404/.test(m.text())) console.log(m.text()); }); p.on("pageerror", e => console.log(e.message));
  await p.goto(`http://127.0.0.1:${s.address().port}/`); await p.evaluate(() => window.bereit);
  if (bogen) { fs.mkdirSync(bogen, { recursive: true });
    for (const n of namen) { const S = SZENEN[n], a = von === undefined ? 0 : +von, e = bis === undefined ? S.d : +bis; const u = await p.evaluate(([S, n, a, e, N, px]) => { const sp = Math.min(N, 6), K = document.createElement("canvas"); K.width = sp * px; K.height = Math.ceil(N / sp) * px; const g = K.getContext("2d"); A.szene(S); for (let i = 0; i < N; i++) { const t = a + (e - a) * i / (N - 1 || 1); A.bis(t); const w = A.bild(), x = i % sp * px, y = Math.floor(i / sp) * px; g.drawImage(A.c, x, y); g.fillStyle = "#fff"; g.font = "13px sans-serif"; g.fillText(`${n} ${t.toFixed(2)} s ${w || ""}`, x + 5, y + 15); } return K.toDataURL("image/png"); }, [S, n, a, e, N, px]); const f = path.join(bogen, n + ".png"); fs.writeFileSync(f, Buffer.from(u.split(",")[1], "base64")); console.log(f); }
  } else { const O = fs.mkdtempSync(path.join(os.tmpdir(), "greiffilm-")); let k = 0;
    for (const n of namen) { const S = SZENEN[n], z = Math.round(S.d * 30); await p.evaluate(S => A.szene(S), S); for (let i = 0; i < z; i++) { const u = await p.evaluate(t => { A.bis(t); A.bild(); return A.c.toDataURL("image/png"); }, i / 30); fs.writeFileSync(path.join(O, String(k++).padStart(5, "0") + ".png"), Buffer.from(u.split(",")[1], "base64")); } console.log(`${n}: ${z} Bilder, ${((Date.now() - t0) / 1000).toFixed(0)} s`); }
    fs.mkdirSync(path.dirname(path.resolve(ziel)), { recursive: true }); const f = spawnSync(process.env.FFMPEG || "ffmpeg", ["-y", "-loglevel", "error", "-framerate", "30", "-i", path.join(O, "%05d.png"), "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "18", "-r", "30", "-movflags", "+faststart", ziel], { stdio: "inherit" });
    if (f.error || f.status) { console.error("ffmpeg fehlt oder scheitert (FFMPEG=/pfad setzen). Bilder liegen in " + O); process.exitCode = 1; } else { if (!behalten) fs.rmSync(O, { recursive: true }); console.log(ziel + (behalten ? " · Bilder in " + O : "")); }
  }
  await b.close(); s.close();
})().catch(e => { console.error(e.message); process.exit(1); });
