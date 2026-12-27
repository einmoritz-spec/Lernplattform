/* Rechnet den Film „Sonnensturm“ fürs Magnetfeld-Modell (modelle/magnetfeld/sturm-quer.webm und sturm-hoch.webm). Nach jeder Änderung am Aussehen oder Ablauf neu laufen lassen.
   Vorher im Repo-Ordner: python3 -m http.server 8765, dann: node grundschule/tools/modell_magnetfeld_film.js quer|hoch [Helfer, Standard 2]   (braucht playwright und ffmpeg mit libvpx-vp9) */
const { chromium } = require("playwright"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const art = process.argv[2], N = +process.argv[3] || 2, BPS = 30, S = 42, dichte = { quer: 1.25, hoch: 1.4 }[art], alle = BPS * S;   // S wie FILM in magnetfeld.js
(async () => {
  if (!dichte) throw Error("quer oder hoch?"); const ordner = fs.mkdtempSync(path.join(os.tmpdir(), "sturm-"));
  await Promise.all(Array.from({ length: N }, async (_, k) => {
    const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: 400, height: 300 } });
    await p.goto("http://localhost:8765/grundschule/modelle/magnetfeld/"); await p.waitForFunction(() => window.modell); await p.evaluate(async () => { modell.steh(true); await modell.fertig; modell.steh(true); });
    for (let i = k; i < alle; i += N) { const d = await p.evaluate(([a, f, t, d]) => modell.filmbild(a, f, t, d).toDataURL("image/jpeg", .96), [art, i / (alle - 1), 5 + i / BPS, dichte]); fs.writeFileSync(path.join(ordner, String(i).padStart(4, "0") + ".jpg"), Buffer.from(d.slice(23), "base64")); }
    await b.close();
  }));
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-framerate", BPS, "-i", path.join(ordner, "%04d.jpg"), "-c:v", "libvpx-vp9", "-crf", "42", "-b:v", "0", "-g", BPS, "-row-mt", "1", "-cpu-used", "3", "-pix_fmt", "yuv420p", path.join(__dirname, `../modelle/magnetfeld/sturm-${art}.webm`)], { stdio: "inherit" });
  fs.rmSync(ordner, { recursive: true });
})();
