/* Rechnet die Filme fürs Magnetfeld (modelle/magnetfeld/*.webm) und die Lage der Namen darin (schilder.json) aus dem 3D-Modell (drehen.js). Nach jeder Änderung am Aussehen oder Ablauf neu laufen lassen.
   Vorher im Repo-Ordner: python3 -m http.server 8765, dann: node grundschule/tools/modell_magnetfeld_film.js alle|wind-quer|… [Helfer, Standard 3] [nur-namen]   (braucht playwright und ffmpeg mit libvpx-vp9) */
const { chromium } = require("playwright"), fs = require("fs"), os = require("os"), path = require("path"), { execFileSync } = require("child_process");
const BPS = 30, ZIEL = path.join(__dirname, "../modelle/magnetfeld"), DICHTE = { quer: 1.25, hoch: 1.4 }, N = +process.argv[3] || 3, NUR = process.argv.includes("nur-namen");
/* Schleifen: am Ende eine Sekunde in den Anfang überblendet. 13 s = fünf Umläufe der Ströme im Sonnenwind */
const FILME = { sturm: { s: 42, o: { ansicht: "sturm" } }, wind: { s: 13, schleife: 1, o: { ansicht: "wind" } }, licht: { s: 12, schleife: 1, o: { ansicht: "licht" } }, sued: { s: 12, schleife: 1, o: { ansicht: "licht", sued: true } } };
(async () => {
  const datei = path.join(ZIEL, "schilder.json"), namen = fs.existsSync(datei) ? JSON.parse(fs.readFileSync(datei)) : {}, liste = process.argv[2] === "alle" ? Object.keys(FILME).flatMap(f => [f + "-quer", f + "-hoch"]) : [process.argv[2]];
  const b = await Promise.all(Array.from({ length: N }, () => chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] })));
  const p = await Promise.all(b.map(async x => { const p = await x.newPage({ viewport: { width: 400, height: 300 } }); await p.goto("http://localhost:8765/grundschule/modelle/magnetfeld/#drehen"); await p.waitForFunction(() => window.modell); await p.evaluate(async () => { modell.steh(true); await modell.fertig; modell.steh(true); }); return p; }));
  for (const n of liste) {
    const [f, art] = n.split("-"), F = FILME[f], alle = F.s * BPS, mehr = F.schleife ? BPS : 0, ordner = fs.mkdtempSync(path.join(os.tmpdir(), "magnetfilm-")), orte = [];
    await Promise.all(p.map(async (p, k) => { for (let i = k; i < alle + mehr; i += N) {
      const schild = F.schleife ? i === 0 : i % 7.5 < 1 && Math.round(Math.round(i / 7.5) * 7.5) === i; if (NUR && !schild) continue;
      const [d, s] = await p.evaluate(([o, art, t, d, s, nur]) => { const c = modell.filmbild(o, art, t, nur ? .2 : d); return [nur ? "" : c.toDataURL("image/jpeg", .96), s && modell.schilder(art)]; }, [f === "sturm" ? { ...F.o, film: i / (alle - 1) } : F.o, art, 5 + i / BPS, DICHTE[art], schild, NUR]);
      if (d) fs.writeFileSync(path.join(ordner, String(i).padStart(4, "0") + ".jpg"), Buffer.from(d.slice(23), "base64")); if (s) orte[Math.round(i / 7.5)] = s.map(x => x.map(y => typeof y === "number" ? Math.round(y * 1e4) / 1e4 : y)); } }));
    namen[n] = orte; if (!NUR) { const ein = ["-framerate", BPS, "-i", path.join(ordner, "%04d.jpg")];
      const filter = F.schleife ? ["-filter_complex", `[0]format=gbrap,split[a][b];[a]trim=start=0:end=${F.s},setpts=PTS-STARTPTS,fps=${BPS}[h];[b]trim=start=${F.s},setpts=PTS-STARTPTS,fade=out:st=0:d=1:alpha=1[e];[h][e]overlay=format=gbrp:eof_action=pass,scale=out_range=tv:out_color_matrix=bt709,format=yuv420p`] : [];
      execFileSync("ffmpeg", ["-y", "-loglevel", "error", ...ein, ...filter, "-c:v", "libvpx-vp9", "-crf", F.schleife ? "36" : "42", "-b:v", "0", "-g", BPS, "-row-mt", "1", "-cpu-used", "3", "-pix_fmt", "yuv420p", path.join(ZIEL, n + ".webm")], { stdio: "inherit" }); }
    fs.rmSync(ordner, { recursive: true }); fs.writeFileSync(datei, JSON.stringify(namen)); console.log(n);
  }
  await Promise.all(b.map(x => x.close()));
})();
