/* Themenbilder aus dem 3D-Modell „Stellenwerte“: gleiche Teile, gleiche Farben, durchsichtiger Grund.
   Schreibt bilder/mathe/wuerfelmaterial.webp, stellenwerttafel.webp (bis HT) und stellenwerttafel-1000.webp (H Z E).
   Die alten Zeichnungen tausenderbuch.svg und stellenwerttafel.svg bleiben liegen, weil gespeicherte Arbeitsblätter sie noch zeigen.
   Vorher im Repo-Ordner: python3 -m http.server 8765 – dann: node grundschule/tools/bilder_stellenwerte.js */
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
const BASIS = "http://localhost:8765/grundschule/", ZIEL = path.join(__dirname, "../bilder/mathe"), B = 1440, H = 960;

(async () => {
  const b = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] }), p = await b.newPage({ viewport: { width: B, height: H } });
  p.on("pageerror", e => { console.error(e.stack); process.exitCode = 1; });
  await p.goto(BASIS + "modelle/stellenwerte/"); await p.waitForFunction(() => window.modell?.ruht()); await p.evaluate(() => document.fonts.load("800 40px Nunito", "1"));
  const schreibe = (name, url) => { const d = Buffer.from(url.split(",")[1], "base64"); fs.writeFileSync(path.join(ZIEL, name + ".webp"), d); console.log(name, Math.round(d.length / 1024) + " kB"); };

  /* Stellenwerttafel: das Modell selbst, ohne Leisten, auf den Inhalt zugeschnitten */
  const tafel = (teile, raum, ho) => p.evaluate(async ({ teile, raum, ho, B, H }) => {
    const { stellenwerte } = await import("./stellenwerte.js"), feld = document.createElement("div"); feld.style.cssText = `position:fixed;inset:0;width:${B}px;height:${H}px`; document.body.append(feld);
    const s = document.createElement("style"); s.textContent = ".sw-oben,.sw-unten,.sw-schalter,.sw-schilder{display:none!important}"; document.head.append(s);
    const m = stellenwerte(feld, { klar: true, stand: { ansicht: "legen", raum, teile, az: 0, ho, ab: 1 } }); await new Promise(r => setTimeout(r, 900)); m.wieder({ ansicht: "legen", raum, teile, az: 0, ho, ab: 1.05 });
    const bild = await createImageBitmap(await m.foto()); m.weg(); feld.remove(); s.remove(); return zuschneiden(bild, B, H);
  }, { teile, raum, ho, B, H });
  await p.evaluate(() => { window.zuschneiden = (bild, B, H) => {
    const a = new OffscreenCanvas(bild.width, bild.height), g = a.getContext("2d"); g.drawImage(bild, 0, 0); const d = g.getImageData(0, 0, a.width, a.height).data; let l = a.width, r = 0, o = a.height, u = 0;
    for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) if (d[(y * a.width + x) * 4 + 3] > 8) { l = Math.min(l, x); r = Math.max(r, x); o = Math.min(o, y); u = Math.max(u, y); }
    const w = r - l + 1, h = u - o + 1, k = Math.min(B * .97 / w, H * .97 / h), c = document.createElement("canvas"); c.width = B; c.height = H; const q = c.getContext("2d"); q.imageSmoothingQuality = "high"; q.drawImage(bild, l, o, w, h, (B - w * k) / 2, (H - h * k) / 2, w * k, h * k); return c.toDataURL("image/webp", .88); }; });
  schreibe("stellenwerttafel", await tafel("3-5-2-7-0-4-0", 1000000, 64));
  schreibe("stellenwerttafel-1000", await tafel("7-4-3-0-0-0-0", 1000, 60));

  /* Material: zwei Platten, vier Stangen, fünf Würfel, aufrecht hingestellt */
  schreibe("wuerfelmaterial", await p.evaluate(async ({ B, H }) => {
    const T = await import("../three-klein.js"), { quader, kerben, masse, FARBE } = await import("./stellenwerte.js"), lw = document.createElement("canvas");
    const R = new T.WebGLRenderer({ canvas: lw, antialias: true, alpha: true }); R.setPixelRatio(2); R.setSize(B, H, false); R.setClearColor(0, 0); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;
    const szene = new T.Scene(), kam = new T.PerspectiveCamera(20, B / H, .1, 300), licht = new T.DirectionalLight(0xfff4e2, 2.1); szene.add(new T.HemisphereLight(0xffffff, 0xa9b6cc, 1.55), licht);
    licht.position.set(-9, 30, 17); licht.castShadow = true; licht.shadow.mapSize.set(4096, 4096); licht.shadow.radius = 6; Object.assign(licht.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 90 }); licht.shadow.normalBias = .04;
    /* Boden, auf dem nur der Schatten zu sehen ist */
    const boden = new T.Mesh(new T.PlaneGeometry(90, 90), new T.MeshStandardMaterial({ color: 0xffffff, roughness: 1, transparent: true })); boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true;
    const hell = licht.position.clone().normalize().y * 2.1 / Math.PI; boden.material.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace("#include <opaque_fragment>", `gl_FragColor = vec4(.07, .1, .17, .36 * (1. - smoothstep(.03, .93, reflectedLight.directDiffuse.r / ${hell.toFixed(4)})));`).replace("#include <colorspace_fragment>", ""); }; szene.add(boden);
    const teil = (e, x, y, z, rx = 0) => { const m = new T.Mesh(quader(masse(e), .045), kerben(new T.MeshStandardMaterial({ color: FARBE[e][0], roughness: .5 }), masse(e))); m.position.set(x, y, z); m.rotation.x = rx; m.castShadow = m.receiveShadow = true; szene.add(m); };
    teil(2, -7, 5, 1.6, Math.PI / 2); teil(2, -5.6, 5, -1.6, Math.PI / 2);
    for (let i = 0; i < 4; i++) teil(1, 2.4 + i * 1.45, 5, 1, Math.PI / 2);
    for (const [x, z] of [[9.4, 0], [10.9, 0], [12.4, 0], [9.9, 2], [11.4, 2]]) teil(0, x, .5, z);
    kam.position.set(17, 25, 58); kam.lookAt(.6, 4, 0); kam.updateMatrixWorld(); szene.updateMatrixWorld(); R.render(szene, kam);
    const c = document.createElement("canvas"); c.width = B * 2; c.height = H * 2; const g = c.getContext("2d"); g.drawImage(lw, 0, 0); g.textAlign = "center"; g.textBaseline = "middle"; g.font = "800 150px Nunito";
    for (const [e, t, x] of [[2, "H", -6.6], [1, "Z", 4.5], [0, "E", 10.9]]) { const v = new T.Vector3(x, 0, 1.5).project(kam); const X = (v.x + 1) * B, Y = H * 1.63; g.fillStyle = "#" + new T.Color(FARBE[e][0]).getHexString(); g.beginPath(); g.roundRect(X - 105, Y - 95, 210, 190, 46); g.fill(); g.fillStyle = "#fff"; g.fillText(t, X, Y + 8); }
    R.dispose(); return zuschneiden(await createImageBitmap(c), B, H);
  }, { B, H }));
  await b.close();
})();
