/* 3D-Modell „Berge und Karte“.  berge(feld) baut es in ein beliebig großes Feld und gibt { weg, lage, foto, … } zurück (Anleitung: plan/MODELLE.md).

   Links steht die Landschaft, rechts entsteht daraus die Karte: Berg (Blick von oben), Linien (Wasser steigt, jeder Wasserstand hinterlässt eine Höhenlinie),
   Schichten (gleiche Höhe, gleiche Farbe), Karte (die Landschaft wird flach gedrückt). Dazu vier Rätsel.
   Tippen auf Berg oder Karte zeigt dieselbe Stelle auf beiden. Ziehen dreht, zwei Finger zoomen.
   Maße: Der Ausschnitt ist 1 × 1 groß, x nach Osten, z nach Süden. Berg und Karte sind dieselbe Fläche aus zwei Blickwinkeln, deshalb passen sie immer genau.
   Schrift, Fähnchen und Rätselkarten liegen auf einer eigenen Zeichenfläche darüber. Gezeichnet wird nur, wenn sich etwas ändert. */
import * as T from "../three-klein.js";
import { N, LAND, lade, huegel, hoehe, spanne, stufen, linien, zahlen, NAEHE, zweiPunkte, zweiWege, dreiKarten } from "./land.js";

const RAD = Math.PI / 180, GRUND = "#0a1626", LINIE = "#8a4b1f", PAPIER = "#f6f2e6", FARBEN = [0x8fc27a, 0xc9dc8e, 0xf3e6a0, 0xe8c07c, 0xcf9560, 0xa86f4a], ROT = "#e5322d";
const ANSICHT = [["berg", "Berg"], ["linien", "Linien"], ["schichten", "Schichten"], ["karte", "Karte"], ["raetsel", "Rätsel"]];
const RAETSEL = [["finden", "Wo steht die Fahne?"], ["hoeher", "Welcher Punkt liegt höher?"], ["steil", "Welcher Weg ist steiler?"], ["passt", "Welche Karte passt zum Berg?"]];
const REGLER = { linien: "Wasserstand", schichten: "Schichten", karte: "Vom Berg zur Karte" };
const zeichen = d => `<svg class="z" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, pf = d => `<path d="${d}"/>`;
const BILD = {
  echt: zeichen(pf("M2 20 9 6l4 7 2-3 7 10zM19 3v6M17 5l2-2 2 2M17 7l2 2 2-2")), info: zeichen('<circle cx="12" cy="12" r="9"/>' + pf("M12 11v5M12 7.700v.1")),
  start: zeichen('<path class="v" d="M8 5.500v13l11-6.500z"/>'), halt: zeichen('<path class="v" d="M7 5h4v14H7zM13 5h4v14h-4z"/>'),
  finden: zeichen(pf("M6 21V4M6 4h12l-3 4 3 4H6")), hoeher: zeichen(pf("M7 20V9M4 12l3-3 3 3M17 20V4M14 7l3-3 3 3")), steil: zeichen(pf("M3 20h18L16 5zM3 20 14 9")), passt: zeichen('<ellipse cx="12" cy="12" rx="9" ry="8"/><ellipse cx="13" cy="12" rx="5.500" ry="4.500"/><ellipse cx="14" cy="12" rx="2" ry="1.500"/>'),
};
const weich = t => t * t * (3 - 2 * t), misch = (a, b, t) => a + (b - a) * t, klemme = (v, a, b) => Math.min(b, Math.max(a, v)), fmt = z => String(Math.round(z));
const rgb = f => [f >> 16 & 255, f >> 8 & 255, f & 255].map(v => v / 255);
/* Farbe einer Höhe, 0 bis 1 auf der Farbleiste */
const farbe = t => { const u = klemme(t, 0, 1) * 5, i = Math.min(4, u | 0), a = rgb(FARBEN[i]), b = rgb(FARBEN[i + 1]); return `rgb(${a.map((v, k) => Math.round(misch(v, b[k], u - i) * 255))})`; };

/* ---------- Grafikprogramme ---------- */
const GEMEINSAM = `uniform float mass, basis, schritt, wasser, grenze, null0;
  float stufeVon(float h) { return max(null0, floor(h / schritt + 1e-4) * schritt); }`;
/* art 0: Gelände, 1: Schichten, 2: Rand des Geländes, 3: Wasser */
const VS = art => `${GEMEINSAM}
  ${art === 1 ? "attribute vec4 ort; attribute vec2 wand;" : art === 3 ? "attribute vec3 ort; attribute float seite;" : art === 2 ? "attribute vec4 ort; attribute vec2 wand;" : "attribute vec3 ort; attribute vec2 hang; attribute float see;"}
  varying vec3 vN; varying float vH, vY, vSee, vWand; varying vec2 vP, vHang;
  void main() {
    vP = ort.xy; vHang = vec2(0.); vSee = 0.; vWand = 0.; float y = ort.z; vH = ort.z; vN = vec3(0., 1., 0.);
    ${art === 0 ? "vN = normalize(vec3(-hang.x * mass, 1., -hang.y * mass)); vSee = see; vHang = hang;" : ""}
    ${art === 1 ? "vH = ort.w; y = min(ort.z, grenze); vWand = dot(wand, wand) > .1 ? 1. : 0.; if (vWand > .5) vN = vec3(wand.x, 0., wand.y);" : ""}
    ${art === 2 ? "vH = ort.w; vWand = 1.; vN = vec3(wand.x, 0., wand.y);" : ""}
    ${art === 3 ? "vWand = seite; y = ort.z < -1e4 ? wasser : seite > .5 ? min(ort.z, wasser) : wasser;" : ""}
    vY = y; gl_Position = projectionMatrix * modelViewMatrix * vec4(ort.x - .5, (y - basis) * mass, ort.y - .5, 1.);
  }`;
const FS = art => `precision highp float; ${GEMEINSAM}
  uniform sampler2D foto; uniform float bunt, stufig, luft, linie, dicke, schatten, papier, seeda; uniform vec2 spanne; uniform vec3 farben[6], linienfarbe;
  varying vec3 vN; varying float vH, vY, vSee, vWand; varying vec2 vP, vHang;
  vec3 ton(float h) { float u = clamp((h - spanne.x) / (spanne.y - spanne.x), 0., 1.) * 5.; vec3 c = farben[0]; for (int i = 0; i < 5; i++) c = mix(c, farben[i + 1], clamp(u - float(i), 0., 1.)); return c; }
  void main() {
    ${art === 3 ? `gl_FragColor = vWand > .5 ? vec4(.20, .52, .80, .62) : vec4(.30, .64, .90, .60); #include <keins>` : `
    vec3 n = normalize(vN), c; float hell = .52 + .62 * max(dot(n, normalize(vec3(-.55, .75, .38))), 0.);
    ${art === 0 ? `c = mix(vec3(.965, .95, .90), ton(min(stufeVon(vH), ceil(grenze / schritt - 1e-3) * schritt)), bunt); c = mix(c, texture2D(foto, vP).rgb, luft);
    c = mix(c, vec3(.42, .68, .90), smoothstep(.35, .65, vSee) * seeda);
    c *= mix(1., hell, schatten);
    if (vH < wasser) c = mix(c, vec3(.10, .33, .58), papier > .5 ? .0 : .35 + .4 * clamp((wasser - vH) / (schritt * 5.), 0., 1.));
    if (papier > .5 && vH < wasser) c = mix(c, vec3(.66, .84, .96), .8);
    float px = max(length(vec2(dot(vHang, dFdx(vP)), dot(vHang, dFdy(vP)))), 1e-6), nr = floor(vH / schritt + .5) * schritt, d = abs(vH - nr) / px;
    if (nr > null0 - schritt * .5 && nr <= linie) c = mix(c, linienfarbe, 1. - smoothstep(dicke - .5, dicke + .5, d));` : ""}
    ${art === 1 ? `float s = min(vY, grenze); c = ton(vWand > .5 ? ceil(s / schritt - 1e-3) * schritt : ceil(s / schritt - 1e-3) * schritt); if (vWand > .5) c *= .80; else c *= 1. - .16 * smoothstep(.72, 1., fract(vH / schritt)) * step(vH, grenze);
    c *= mix(1., hell, schatten);` : ""}
    ${art === 2 ? `float oben = stufig > .5 ? min(stufeVon(vH), grenze) : vH; if (vY > oben + 1e-3) discard;
    c = bunt > .5 && luft < .5 ? (vY < null0 ? vec3(.62, .55, .46) : ton(ceil(vY / schritt - 1e-3) * schritt) * (stufig > .5 ? .80 - .2 * (1. - smoothstep(.02, .02 + 1.5 * fwidth(vY / schritt), abs(fract(vY / schritt + .5) - .5))) : .80)) : mix(vec3(.36, .27, .20), vec3(.52, .41, .30), clamp(1. - (oben - vY) / (schritt * 3.), 0., 1.)); c *= .62 + .4 * max(dot(n, normalize(vec3(-.55, .3, .75))), 0.);` : ""}
    gl_FragColor = vec4(c, 1.);`}
  }`.replace("#include <keins>", "");

/* ---------- Flächen ---------- (setDrawRange: three.js zählt sonst über „position“, das es hier nicht gibt) */
let netzIdx = null;
function gelaende({ h, wasser }) {
  const ort = new Float32Array(N * N * 3), hang = new Float32Array(N * N * 2), see = new Float32Array(N * N), w = (i, j) => h[klemme(j, 0, N - 1) * N + klemme(i, 0, N - 1)];
  for (let j = 0, k = 0; j < N; j++) for (let i = 0; i < N; i++, k++) {
    ort.set([i / (N - 1), j / (N - 1), h[k]], k * 3); hang.set([(w(i + 1, j) - w(i - 1, j)) * (N - 1) / 2, (w(i, j + 1) - w(i, j - 1)) * (N - 1) / 2], k * 2);
    let s = 0; for (let b = -1; b < 2; b++) for (let a = -1; a < 2; a++) s += wasser[klemme(j + b, 0, N - 1) * N + klemme(i + a, 0, N - 1)] || 0; see[k] = s / 9;
  }
  if (!netzIdx) { const l = new Uint32Array((N - 1) * (N - 1) * 6); let q = 0; for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = j * N + i; l.set([a, a + N, a + 1, a + 1, a + N, a + N + 1], q); q += 6; } netzIdx = l; }
  const g = new T.BufferGeometry(); g.setAttribute("ort", new T.BufferAttribute(ort, 3)); g.setAttribute("hang", new T.BufferAttribute(hang, 2)); g.setAttribute("see", new T.BufferAttribute(see, 1)); g.setIndex(new T.BufferAttribute(netzIdx, 1)); return g;
}
/* Wie aus Pappe: Jede Schicht reicht so weit wie ihre Höhenlinie. Jedes Dreieck wird an den Linien zerschnitten, an jedem Schnitt steht eine Wand */
function schichten(h, schritt, null0) {
  let ort = new Float32Array(1 << 21), wand = new Float32Array(1 << 20), n = 0;
  const punkt = (x, z, y, H, wx, wz) => { if ((n + 1) * 4 > ort.length) { const a = new Float32Array(ort.length * 2), b = new Float32Array(wand.length * 2); a.set(ort); b.set(wand); ort = a; wand = b; } ort[n * 4] = x; ort[n * 4 + 1] = z; ort[n * 4 + 2] = y; ort[n * 4 + 3] = H; wand[n * 2] = wx; wand[n * 2 + 1] = wz; n++; };
  const teile = (p, H, ueber) => { const aus = []; for (let i = 0; i < p.length; i++) { const a = p[i], b = p[(i + 1) % p.length], da = (a[2] >= H) === ueber, db = (b[2] >= H) === ueber; if (da) aus.push(a); if (da !== db) { const t = (H - a[2]) / (b[2] - a[2]); aus.push([misch(a[0], b[0], t), misch(a[1], b[1], t), H, 1]); } } return aus; };
  const deckel = (p, y) => { for (let i = 1; i < p.length - 1; i++) for (const q of [p[0], p[i], p[i + 1]]) punkt(q[0], q[1], y, q[2], 0, 0); };
  const band = v => Math.max(null0, Math.floor(v / schritt) * schritt);
  const dreieck = (a, b, c) => {
    const lo = band(Math.min(a[2], b[2], c[2])), hi = band(Math.max(a[2], b[2], c[2])); let p = [a, b, c];
    for (let H = lo; H < hi; H += schritt) {
      const o = H + schritt, unten = teile(p, o, false), oben = teile(p, o, true), s = oben.filter(q => q[3]); if (unten.length > 2) deckel(unten, H);
      if (s.length === 2) { const [u, v] = s, m = unten.find(q => !q[3]) || a; let nx = v[1] - u[1], nz = u[0] - v[0]; const l = Math.hypot(nx, nz); if (l > 1e-9) { nx /= l; nz /= l; if ((m[0] - u[0]) * nx + (m[1] - u[1]) * nz < 0) { nx = -nx; nz = -nz; } for (const [q, y] of [[u, H], [v, H], [v, o], [u, H], [v, o], [u, o]]) punkt(q[0], q[1], y, o, nx, nz); } }
      p = oben.map(q => [q[0], q[1], q[2]]); if (p.length < 3) return;
    }
    deckel(p, hi);
  };
  const ecke = (i, j) => [i / (N - 1), j / (N - 1), h[j * N + i]];
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++) { const a = ecke(i, j), b = ecke(i + 1, j), c = ecke(i, j + 1), d = ecke(i + 1, j + 1); dreieck(a, c, b); dreieck(b, c, d); }
  const g = new T.BufferGeometry(); g.setAttribute("ort", new T.BufferAttribute(ort.slice(0, n * 4), 4)); g.setAttribute("wand", new T.BufferAttribute(wand.slice(0, n * 2), 2)); g.setDrawRange(0, n); return g;
}
/* Schnittkante rundum: vom Boden bis zum Gelände; mit wasser: vom Gelände bis zum Wasserspiegel samt Spiegel */
const RAND = [[i => i, () => N - 1, 0, 1], [() => N - 1, i => N - 1 - i, 1, 0], [i => N - 1 - i, () => 0, 0, -1], [() => 0, i => i, -1, 0]];
function kante(h, boden, hoch) {   // hoch überall gleich, sonst blitzen zwischen den Stücken Punkte durch
  const ort = [], wand = []; for (const [fx, fz, nx, nz] of RAND) for (let i = 0; i < N - 1; i++) { const [a, b] = [i, i + 1].map(k => { const x = fx(k), z = fz(k); return [x / (N - 1), z / (N - 1), h[z * N + x]]; }); for (const [p, y] of [[a, boden], [b, boden], [b, hoch], [a, boden], [b, hoch], [a, hoch]]) { ort.push(p[0], p[1], y, p[2]); wand.push(nx, nz); } }
  const g = new T.BufferGeometry(); g.setAttribute("ort", new T.Float32BufferAttribute(ort, 4)); g.setAttribute("wand", new T.Float32BufferAttribute(wand, 2)); g.setDrawRange(0, wand.length / 2); return g;
}
function wasserform(h) {
  const ort = [], seite = [], OBEN = -1e5; for (const [x, z] of [[0, 0], [0, 1], [1, 1], [0, 0], [1, 1], [1, 0]]) { ort.push(x, z, OBEN); seite.push(0); }
  for (const [fx, fz] of RAND) for (let i = 0; i < N - 1; i++) { const [a, b] = [i, i + 1].map(k => { const x = fx(k), z = fz(k); return [x / (N - 1), z / (N - 1), h[z * N + x]]; }); for (const [p, y] of [[a, a[2]], [b, b[2]], [b, OBEN], [a, a[2]], [b, OBEN], [a, OBEN]]) { ort.push(p[0], p[1], y); seite.push(1); } }
  const g = new T.BufferGeometry(); g.setAttribute("ort", new T.Float32BufferAttribute(ort, 3)); g.setAttribute("seite", new T.Float32BufferAttribute(seite, 1)); g.setDrawRange(0, seite.length); return g;
}
/* Wiese, Wald und Fels für erfundene Berge */
function gemalt(h, oben) {
  const n = 512, c = document.createElement("canvas"); c.width = c.height = n; const x = c.getContext("2d"), d = x.createImageData(n, n); let z = 7; const zuf = () => (z = z * 16807 % 2147483647) / 2147483647;
  const gitter = Array.from({ length: 33 * 33 }, zuf), rau = (u, v) => { const i = u | 0, j = v | 0, a = weich(u - i), b = weich(v - j), g = (p, q) => gitter[(q & 31) * 33 + (p & 31)]; return misch(misch(g(i, j), g(i + 1, j), a), misch(g(i, j + 1), g(i + 1, j + 1), a), b); };
  for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++, k += 4) {
    const u = i / n, v = j / n, H = hoehe(h, u, v) / oben, r = rau(u * 9, v * 9) * .6 + rau(u * 22, v * 22) * .4, wald = klemme((r - .5 + (.35 - Math.abs(H - .4)) * .5) * 9, 0, 1), f = misch(misch(1, .55, wald), 1, 0) * (.93 + zuf() * .14), fels = klemme((H - .86 + (r - .5) * .2) * 9, 0, 1) * .75;
    const g = [misch(128, 74, wald), misch(168, 122, wald), misch(84, 62, wald)]; for (let q = 0; q < 3; q++) d.data[k + q] = misch(g[q] * (.86 + .14 * f) * (.92 + zuf() * .1), [168, 160, 146][q], fels); d.data[k + 3] = 255;
  }
  x.putImageData(d, 0, 0); return c;
}
const bildLaden = u => new Promise((ok, nein) => { const b = new Image(); b.onload = () => ok(b); b.onerror = () => nein(new Error("Bild fehlt: " + u)); b.src = u; });

export function berge(feld, { stand = null, beiRege = null, beiRuhe = null, nur = "" } = {}) {
  const allein = RAETSEL.some(r => r[0] === nur) ? nur : "", el = document.createElement("div"); el.className = "bh";
  el.innerHTML = `<canvas class="bh-3d" tabindex="0" role="img" aria-label="Landschaft und Karte. Pfeiltasten drehen."></canvas><canvas class="bh-schrift" aria-hidden="true"></canvas>
    <div class="bh-oben"><div class="bh-ansicht" role="group" aria-label="Ansicht">${ANSICHT.map(([k, t]) => `<button data-a="${k}">${t}</button>`).join("")}</div></div>
    <div class="bh-schalter"></div>
    <div class="bh-unten"><div class="bh-wert" aria-live="polite"></div><div class="bh-regler"><button class="bild" data-lauf></button><input type="range" min="0" max="1" step="any"></div><div class="bh-ort" role="group" aria-label="Landschaft">${Object.entries(LAND).map(([k, l]) => `<button data-o="${k}">${l.t}</button>`).join("")}</div><div class="bh-antwort"></div></div>
    <div class="bh-info" hidden><button data-zu aria-label="Schließen">×</button><p><b>Linien:</b> Das Wasser steigt. An jedem Wasserstand bleibt am Ufer eine Linie. Alle Punkte auf einer Linie liegen gleich hoch.</p><p>Liegen die Linien eng beieinander, ist es steil. Liegen sie weit auseinander, ist es flach.</p><p>Tippe auf den Berg oder die Karte, dann siehst du dieselbe Stelle auf beiden.</p><p class="bh-hoch"></p><small>Höhen: produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved. Die für das Copernicus-Programm zuständigen Stellen haften nicht für die Nutzung der Daten.</small><small>Satellitenbilder: enthält veränderte Copernicus-Sentinel-Daten 2018 und 2019.</small></div><div class="bh-lade" hidden></div>`;
  if (allein) el.querySelector(".bh-oben").hidden = true;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $(".bh-3d"), schrift = $(".bh-schrift"), S = schrift.getContext("2d"), lade3 = $(".bh-lade"), zeile = $(".bh-wert"), regler = $(".bh-regler input");
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches; let R;
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade3.hidden = false; lade3.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".bh-unten").hidden = $(".bh-oben").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.autoClear = false;

  /* ---------- Szene ---------- */
  const Z = { ansicht: "berg", ort: "brocken", wie: { linien: 0, schichten: 0, karte: 0 }, echt: false, raetsel: allein || "finden", laeuft: false };
  let B = { az: -24, ho: 28, ab: 1 }, L = null, A = null, punkt = null, spruch = null, hoch = 1;   // hoch: 1 = überhöht, 0 = echte Höhe
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(26, 1, .05, 40), oben = new T.PerspectiveCamera(); oben.matrixAutoUpdate = false;
  const U = { mass: { value: 1 }, basis: { value: 0 }, schritt: { value: 100 }, wasser: { value: -1e6 }, grenze: { value: 1e6 }, null0: { value: 0 }, foto: { value: null }, bunt: { value: 0 }, stufig: { value: 0 }, luft: { value: 1 }, linie: { value: -1e6 }, dicke: { value: 1 }, schatten: { value: 1 }, papier: { value: 0 }, seeda: { value: 0 }, spanne: { value: new T.Vector2() }, farben: { value: FARBEN.map(f => new T.Vector3(...rgb(f))) }, linienfarbe: { value: new T.Vector3() } };
  const stoff = [0, 1, 2, 3].map(a => new T.ShaderMaterial({ uniforms: U, vertexShader: VS(a), fragmentShader: FS(a), side: T.DoubleSide, transparent: a === 3, depthWrite: a !== 3, polygonOffset: a === 2, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }));
  const flaeche = stoff.map((s, i) => { const m = new T.Mesh(new T.BufferGeometry(), s); m.frustumCulled = false; m.visible = false; m.renderOrder = i; szene.add(m); return m; });
  const lager = new Map(); let auftrag = 0, laedt = false;   // schon geladene Landschaften
  async function hole(id) {
    if (lager.has(id)) return lager.get(id); const d = LAND[id]; const [g, b] = await Promise.all([lade(id, import.meta.url), d.form ? null : bildLaden(new URL(id + ".webp", import.meta.url).href)]);
    const l = fertig(d, g, b); lager.set(id, l); return l;
  }
  function fertig(d, g, b) {
    const [a, c] = spanne(g.h), null0 = Math.floor(a / d.schritt) * d.schritt, st = stufen(g.h, d.schritt), t = new T.Texture(b || gemalt(g.h, c)); t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.colorSpace = T.NoColorSpace; t.flipY = false; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.needsUpdate = true;
    const boden = null0 - (c - null0) * .07;
    return { ...d, ...g, min: a, max: c, null0, boden, stufen: st, bild: t, zahlen: zahlen(g.h, d.schritt, d.orte.flatMap(o => [[o[1], o[2]], [o[1] + .08, o[2]]])), formen: [gelaende(g), null, kante(g.h, boden, c + 1), wasserform(g.h)] };
  }
  const wegDamit = l => { l.bild.dispose(); l.formen.forEach(f => f?.dispose()); };
  function setze(l) { L = l; flaeche.forEach((m, i) => { if (l.formen[i]) m.geometry = l.formen[i]; }); U.basis.value = l.boden; U.schritt.value = l.schritt; U.null0.value = l.null0; U.foto.value = l.bild; U.spanne.value.set(...l.f); }
  const mitSchichten = () => { if (!L.formen[1]) L.formen[1] = schichten(L.h, L.schritt, L.null0); flaeche[1].geometry = L.formen[1]; };
  const melde = (t, nochmal) => { lade3.hidden = !t; lade3.innerHTML = t ? `<span>${t}${nochmal ? "<br><button>Noch einmal versuchen</button>" : ""}</span>` : ""; lade3.querySelector("button")?.addEventListener("click", nochmal); };
  async function zeigeOrt(id, danach) {
    const nr = ++auftrag; Z.ort = id; laedt = true; const spaet = setTimeout(() => { if (nr === auftrag && !tot) melde("Die Landschaft lädt …"); }, 250);
    try { const l = await hole(id); if (nr !== auftrag || tot) return; setze(l); melde(""); danach?.(); leiste(); neu(); }
    catch (e) { console.error(e); if (nr === auftrag && !tot) { L = null; melde(navigator.onLine === false ? "Ohne Internet lässt sich die Landschaft nicht laden." : "Die Landschaft lässt sich gerade nicht laden.", () => zeigeOrt(id, danach)); neu(); } }
    finally { clearTimeout(spaet); if (nr === auftrag) laedt = false; }
  }

  /* ---------- Was zu sehen ist ---------- */
  const t = () => Z.ansicht === "karte" ? Z.wie.karte : Z.ansicht === "raetsel" && A?.gross ? A.flach : 0;   // 1 = flache Karte
  const gross = () => Z.ansicht === "karte" || (Z.ansicht === "raetsel" && !!A?.gross);                  // nur ein großes Bild
  /* Wasser: Der Regler geht bis knapp über den Gipfel, ganz am Ende läuft das Wasser ab und alle Linien sind da */
  const spiegel = () => { const k = Z.wie.linien; return k >= 1 ? -1e6 : misch(L.min - (L.max - L.min) * .02, L.max + L.schritt * .15, Math.min(1, k / .97)); };
  const linieBis = () => Z.wie.linien >= 1 ? 1e6 : spiegel();
  const schichtBis = () => misch(L.null0, L.stufen.at(-1) ?? L.null0, Z.wie.schichten);
  const mass = f => misch(1, L.ueber, hoch) * Math.max(1 - f, .0015) / (L.km * 1000);
  /* Uniforms und Sichtbares für ein Bild; karte: der Blick von oben */
  function richte(karte, px) {
    const a = Z.ansicht, r = a === "raetsel", set = (o) => { for (const k in o) U[k].value = o[k]; }, f = karte ? 0 : t(), w = a === "linien" ? spiegel() : -1e6;
    set({ mass: mass(karte ? 1 : f), papier: karte ? 1 : 0, schatten: karte ? 0 : 1 - weich(f) * .92, dicke: px, wasser: w, grenze: 1e6, linie: -1e6, bunt: 0, stufig: 0, luft: 1, seeda: 0 });
    U.linienfarbe.value.set(...(karte || gross() ? rgb(0x8a4b1f) : a === "linien" || r ? [1, .93, .55] : rgb(0x8a4b1f)));
    if (a === "berg") { if (karte) set({ luft: 1 }); }
    if (a === "linien") set({ linie: linieBis(), luft: karte ? 0 : 1, seeda: karte ? 1 : 0 });
    if (a === "schichten") set(karte ? { luft: 0, bunt: 1, grenze: schichtBis(), linie: schichtBis() + 1e-3, seeda: Z.wie.schichten >= 1 ? 1 : 0 } : { luft: 0, bunt: 1, stufig: 1, grenze: schichtBis() });
    if (a === "karte") set({ luft: 0, bunt: 1, linie: 1e6, seeda: 1 });
    if (r) set(gross() ? { luft: 0, bunt: 1 - weich(f), linie: 1e6, seeda: 1 } : karte ? { luft: 0, bunt: 1, linie: 1e6, seeda: 1 } : { luft: 1, linie: Z.raetsel === "finden" ? 1e6 : -1e6 });
    const stufig = a === "schichten" && !karte; if (stufig) mitSchichten();
    flaeche[0].visible = !stufig; flaeche[1].visible = stufig; flaeche[2].visible = !karte; flaeche[3].visible = a === "linien" && !karte && w > L.min;
  }

  /* ---------- Aufteilung: Berg und Karte ---------- */
  const rand = { o: 0, u: 0, r: 0 }; let F = { berg: { x: 0, y: 0, b: 1, h: 1 }, karte: null, wahl: null }, W = 1, H = 1;
  function teileAuf() {
    const x0 = 8, y0 = rand.o, b = Math.max(80, W - 8 - rand.r - x0), h = Math.max(80, H - rand.o - rand.u), quer = b > h * 1.15, luecke = 12, wahl = Z.ansicht === "raetsel" && Z.raetsel === "passt";
    F = { berg: { x: x0, y: y0, b, h }, karte: null, wahl: null }; if (gross()) return;
    if (wahl) {
      const spalte = Math.min((h - 2 * luecke) / 3, b * .4), reihe = quer ? Math.min(h * .9, (b * .56 - 2 * luecke) / 3) : Math.min((b - 2 * luecke) / 3, h * .4), hochkant = quer && spalte > reihe, s = Math.max(hochkant ? spalte : reihe, 40), breit = hochkant ? s : 3 * s + 2 * luecke;
      if (quer) { F.berg.b = b - breit - 16; F.wahl = [0, 1, 2].map(i => hochkant ? { x: x0 + b - s, y: y0 + (h - 3 * s - 2 * luecke) / 2 + i * (s + luecke), b: s, h: s } : { x: x0 + b - breit + i * (s + luecke), y: y0 + (h - s) / 2, b: s, h: s }); }
      else { F.berg.h = h - s - 12; F.wahl = [0, 1, 2].map(i => ({ x: x0 + (b - breit) / 2 + i * (s + luecke), y: y0 + h - s - 2, b: s, h: s })); }
      return;
    }
    const s = quer ? Math.min(h - 12, b * .46) : Math.min(b - 8, h * .52);
    if (quer) { F.karte = { x: x0 + b - s - 4, y: y0 + (h - s) / 2, b: s, h: s }; F.berg.b = b - s - 18; }
    else { F.karte = { x: x0 + (b - s) / 2, y: y0 + h - s - 4, b: s, h: s }; F.berg.h = h - s - 12; }
  }

  /* ---------- Blick ---------- */
  const v = new T.Vector3(), ziel = new T.Vector3(); let schwung = { x: 0, y: 0 }, flug = null;
  const START = { az: -24, ho: 28, ab: 1 };
  /* So nah, dass der ganze Block in sein Feld passt, für die gerade gezeigte Richtung */
  function blick(P) {
    const f = weich(t()), az = misch(((B.az + 540) % 360 + 360) % 360 - 180, 0, f) * RAD, ho = misch(B.ho, 90, f) * RAD, m = mass(t()), y0 = 0, y1 = (L.max - L.boden) * m, tan = Math.tan(kam.fov * RAD / 2), asp = P.b / P.h;
    const vor = [Math.cos(ho) * Math.sin(az), Math.sin(ho), Math.cos(ho) * Math.cos(az)], re = [Math.cos(az), 0, -Math.sin(az)], ob = [-Math.sin(ho) * Math.sin(az), Math.cos(ho), -Math.sin(ho) * Math.cos(az)], dot = (a, p) => a[0] * p[0] + a[1] * p[1] + a[2] * p[2];
    const ecken = []; for (const x of [-.5, .5]) for (const z of [-.5, .5]) for (const y of [y0, y1 * .55]) ecken.push([x, y, z]); { const g = L.gipfel ||= hoechster(L.h); ecken.push([g[0] - .5, y1 * 1.12, g[1] - .5]); }
    let d = 3; ziel.set(0, y1 * .3, 0); const platz = gross() ? .94 : .97;
    for (let i = 0; i < 14; i++) { let l = 1e9, r = -1e9, u = 1e9, o = -1e9; for (const e of ecken) { const p = [e[0] - ziel.x, e[1] - ziel.y, e[2] - ziel.z], w = d - dot(vor, p), a = dot(re, p) / w, b = dot(ob, p) / w; l = Math.min(l, a); r = Math.max(r, a); u = Math.min(u, b); o = Math.max(o, b); }
      const k = Math.max((r - l) / 2 / (tan * asp), (o - u) / 2 / tan) / platz; v.set(...re).multiplyScalar((l + r) / 2 * d); ziel.add(v); v.set(...ob).multiplyScalar((u + o) / 2 * d); ziel.add(v); d = Math.max(d * misch(1, k, .85), .6); }
    d *= misch(B.ab, 1, f); kam.position.set(...vor).multiplyScalar(d).add(ziel); kam.up.set(...ob); kam.lookAt(ziel); kam.aspect = asp; kam.near = Math.max(d - 2.2, .03); kam.far = d + 2.2; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
  }
  function hoechster(h) { let k = 0; for (let i = 0; i < h.length; i++) if (h[i] > h[k]) k = i; return [k % N / (N - 1), (k / N | 0) / (N - 1)]; }
  /* Blick genau von oben, ohne Perspektive: Norden oben */
  function vonOben() { oben.projectionMatrix.set(2, 0, 0, 0, 0, 2, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 1); oben.projectionMatrixInverse.copy(oben.projectionMatrix).invert(); oben.matrixWorld.set(1, 0, 0, 0, 0, 0, 1, 1, 0, -1, 0, 0, 0, 0, 0, 1); oben.matrixWorldInverse.copy(oben.matrixWorld).invert(); oben.matrixWorldAutoUpdate = false; }
  vonOben();
  /* Ort in der Landschaft → Bildpunkt im Feld */
  const inBerg = (x, z, hin = 0) => { v.set(x - .5, (hoehe(L.h, x, z) - L.boden) * mass(t()) + hin, z - .5).project(kam); return [F.berg.x + (v.x + 1) / 2 * F.berg.b, F.berg.y + (1 - v.y) / 2 * F.berg.h]; };
  const inKarte = (x, z) => [F.karte.x + x * F.karte.b, F.karte.y + z * F.karte.h];
  /* Liegt ein Berg davor? */
  function frei(x, z) { const m = mass(t()), y = (hoehe(L.h, x, z) - L.boden) * m + .006, k = kam.position, dx = k.x - (x - .5), dy = k.y - y, dz = k.z - (z - .5), l = Math.hypot(dx, dz) || 1; for (let i = 1; i <= 90; i++) { const s = i * .008 / Math.max(l, .2), a = x + dx * s, b = z + dz * s; if (a < 0 || a > 1 || b < 0 || b > 1 || s > 1) return true; if ((hoehe(L.h, a, b) - L.boden) * m > y + dy * s) return false; } return true; }
  /* Bildpunkt → Ort in der Landschaft */
  function triff(px, py) {
    if (!L) return null; const K = F.karte; if (K && px >= K.x && px <= K.x + K.b && py >= K.y && py <= K.y + K.h) return { x: (px - K.x) / K.b, z: (py - K.y) / K.h, karte: true };
    const P = F.berg; if (px < P.x || px > P.x + P.b || py < P.y || py > P.y + P.h) return null;
    v.set((px - P.x) / P.b * 2 - 1, 1 - (py - P.y) / P.h * 2, .5).unproject(kam); const o = kam.position, r = v.sub(o).normalize(), m = mass(t()), da = s => (hoehe(L.h, o.x + r.x * s + .5, o.z + r.z * s + .5) - L.boden) * m;
    if (r.y > -1e-4 && r.y >= 0) return null; let vor = null; for (let s = kam.near; s < kam.far; s += .003) { const x = o.x + r.x * s + .5, z = o.z + r.z * s + .5; if (x < 0 || x > 1 || z < 0 || z > 1) continue; if (o.y + r.y * s <= da(s)) { if (vor === null && o.y + r.y * s < da(s) - .03) return null; return { x, z }; } vor = s; } return null;
  }

  /* ---------- Schrift, Fähnchen, Rätselkarten ---------- */
  let druck = false; const gr = () => W >= 1500 && H >= 800 ? 1.35 : 1;
  function text(s, x, y, { g = 13, f = "#fff", rand = GRUND, dreh = 0, fett = 800, an = "center", a = 1 } = {}) { S.save(); S.globalAlpha = a; S.translate(x, y); S.rotate(dreh); S.font = `${fett} ${g * gr()}px Nunito, system-ui, sans-serif`; S.textAlign = an; S.textBaseline = "middle"; S.lineJoin = "round"; S.lineWidth = 3.5 * gr(); S.strokeStyle = rand; if (rand) S.strokeText(s, 0, 0); S.fillStyle = f; S.fillText(s, 0, 0); S.restore(); }
  function fahne(x, y, { f = ROT, t = "", l = 34, a = 1 } = {}) { const k = gr(); l *= k; S.save(); S.globalAlpha = a; S.lineCap = "round"; S.strokeStyle = "#fff"; S.lineWidth = 4.5 * k; S.beginPath(); S.moveTo(x, y); S.lineTo(x, y - l); S.stroke(); S.strokeStyle = "#222"; S.lineWidth = 2 * k; S.stroke(); S.beginPath(); S.moveTo(x, y - l); S.lineTo(x + 20 * k, y - l + 7 * k); S.lineTo(x, y - l + 14 * k); S.closePath(); S.fillStyle = f; S.strokeStyle = "#fff"; S.lineWidth = 1.5 * k; S.fill(); S.stroke(); S.beginPath(); S.arc(x, y, 3 * k, 0, 7); S.fillStyle = "#222"; S.fill(); S.stroke(); S.restore(); if (t) text(t, x, y - l - 11 * k, { a }); }
  function kreis(x, y, t, f = "#1f57b8") { const k = gr(); S.save(); S.beginPath(); S.arc(x, y, 13 * k, 0, 7); S.fillStyle = f; S.strokeStyle = "#fff"; S.lineWidth = 2.5 * k; S.fill(); S.stroke(); S.restore(); text(t, x, y + k, { g: 16, rand: "" }); }
  function dreieck(x, y) { const k = gr(); S.beginPath(); S.moveTo(x, y - 6 * k); S.lineTo(x + 6 * k, y + 5 * k); S.lineTo(x - 6 * k, y + 5 * k); S.closePath(); S.fillStyle = "#3a2413"; S.strokeStyle = "#fff"; S.lineWidth = 1.5 * k; S.stroke(); S.fill(); }
  /* Rahmen, Nordpfeil, Maßstab, Namen und Höhenzahlen; hin: Ort → Bildpunkt, s: Kantenlänge */
  function beschrifte(hin, s, { bis = 1e6, namen = true, hell = false, papier = "" } = {}) {
    const g = klemme(s / 34, 10.5, 14), [x0, y0] = hin(0, 0), [x1, y1] = hin(1, 1), besetzt = [];
    if (!hell) for (const z of L.zahlen) if (z.H <= bis) { const [x, y] = hin(z.x, z.z); text(fmt(z.H), x, y, { g: g * .92, f: LINIE, rand: papier || farbe((z.H - L.f[0]) / (L.f[1] - L.f[0])), dreh: z.w }); }
    if (namen) for (const [n, x, z, h] of L.orte) {
      if (s < 250 && !(h > 0 && n === L.orte[0][0])) continue; const [a, b] = hin(x, z), berg = typeof h === "number", see = h === "w"; if (berg) dreieck(a, b);
      const o = { g: berg ? g : g * .95, f: see ? "#1f5f9e" : "#1c2633", rand: "#ffffffd9", fett: berg ? 800 : 600 }; S.font = `${o.fett} ${o.g * gr()}px Nunito, system-ui, sans-serif`; const br = S.measureText(n).width / 2 + 6; text(n, klemme(a, x0 + br, x1 - br), b + (berg ? 15 : 0) * gr(), o); if (berg && s >= 250) text(fmt(h) + " m", a, b + 29 * gr(), { ...o, g: g * .9 });
    }
    S.strokeStyle = druck ? "#444" : "#fff"; S.lineWidth = 2; S.strokeRect(x0, y0, x1 - x0, y1 - y0);
    const k = gr(), nx = x1 - 16 * k, ny = y0 + 34 * k; S.beginPath(); S.moveTo(nx, ny - 26 * k); S.lineTo(nx + 6 * k, ny - 10 * k); S.lineTo(nx, ny - 14 * k); S.lineTo(nx - 6 * k, ny - 10 * k); S.closePath(); S.fillStyle = "#1c2633"; S.strokeStyle = "#fff"; S.lineWidth = 2; S.stroke(); S.fill(); text("N", nx, ny, { g: 12, f: "#1c2633", rand: "#ffffffd9" });
    const strecke = L.km > 5 ? 2 : .2, l = (x1 - x0) * strecke / L.km, sx = x0 + 10 * k, sy = y1 - 9 * k; S.lineWidth = 5 * k; S.strokeStyle = "#ffffffd9"; S.beginPath(); S.moveTo(sx, sy); S.lineTo(sx + l, sy); S.stroke(); S.lineWidth = 2 * k; S.strokeStyle = "#1c2633"; S.beginPath(); S.moveTo(sx, sy - 4 * k); S.lineTo(sx, sy); S.lineTo(sx + l, sy); S.lineTo(sx + l, sy - 4 * k); S.stroke(); text(strecke < 1 ? strecke * 1000 + " m" : strecke + " km", sx + l / 2, sy - 9 * k, { g: 11, f: "#1c2633", rand: "#ffffffd9" });
  }
  function weg2(w, hin, f, name) { const k = gr(), p = Array.from({ length: 15 }, (_, i) => hin(misch(w.von[0], w.nach[0], i / 14), misch(w.von[1], w.nach[1], i / 14))), e = p[14], a = Math.atan2(e[1] - p[12][1], e[0] - p[12][0]); for (const [b, c] of [[8, "#fff"], [4.5, f]]) { S.lineWidth = b * k; S.strokeStyle = c; S.lineCap = S.lineJoin = "round"; S.beginPath(); p.forEach((q, i) => i ? S.lineTo(...q) : S.moveTo(...q)); for (const d of [-.6, .6]) { S.moveTo(...e); S.lineTo(e[0] - Math.cos(a + d) * 13 * k, e[1] - Math.sin(a + d) * 13 * k); } S.stroke(); } kreis(...p[0], name, f); }
  const AFARBE = { A: "#1f57b8", B: "#b3301f" };
  /* kleine Karten für „Welche Karte passt?“, einmal gezeichnet */
  function kleineKarte(form, s) { const c = document.createElement("canvas"); c.width = c.height = s; const x = c.getContext("2d"), l = LAND.uebung, { h } = huegel(form); x.fillStyle = PAPIER; x.fillRect(0, 0, s, s); x.lineWidth = Math.max(1.5, s / 170); x.strokeStyle = LINIE; for (const H of stufen(h, l.schritt)) for (const z of linien(h, H, 4)) { x.beginPath(); for (let i = 0; i < z.length; i += 2) x.lineTo(z[i] * s, z[i + 1] * s); x.stroke(); } return c; }
  function beschrifteAlles() {
    const d = gesetzt; S.setTransform(d, 0, 0, d, 0, 0); S.clearRect(0, 0, W, H); if (!L) return; const a = Z.ansicht, r = a === "raetsel", K = F.karte, flach = t() > .985, hell = druck ? { f: "#1c2633", rand: "#ffffffd9" } : {};
    if (K) { beschrifte(inKarte, K.b, { bis: a === "linien" ? linieBis() : a === "schichten" ? schichtBis() + .5 : 1e6, hell: a === "berg", papier: a !== "linien" ? "" : Z.wie.linien < 1 ? "#dcebf0" : PAPIER, namen: !r && a !== "linien" && a !== "schichten" || a === "linien" && Z.wie.linien >= 1 || a === "schichten" && Z.wie.schichten >= 1 }); }
    if (gross() && flach) { const [x0] = inBerg(0, 0), [x1] = inBerg(1, 0); beschrifte((x, z) => inBerg(x, z), x1 - x0, { namen: !r, papier: r ? PAPIER : "" }); }
    if (!flach) { const p = inBerg(.5, 0, .0), n = B.ho < 80; if (n) text("N", p[0], p[1] - 14 * gr(), { g: 13, ...hell, a: frei(.5, .01) ? .9 : .25 }); }
    if (!r && !(gross() && flach) && !(a === "linien" && Z.wie.linien < 1)) for (const [n, x, z, h] of L.orte) if (h > 0 && n === L.orte[0][0] && !(a === "schichten" && Z.wie.schichten < 1) && !(punkt && Math.hypot(punkt.x - x, punkt.z - z) < .03)) { const p = inBerg(x, z), f = frei(x, z) ? 1 : .3; S.globalAlpha = f; dreieck(...p); S.globalAlpha = 1; text(`${n} ${fmt(h)} m`, p[0], p[1] - 18 * gr(), { ...hell, a: f }); }
    if (punkt && !r) { const p = inBerg(punkt.x, punkt.z); if (!(a === "schichten" && Z.wie.schichten < 1)) fahne(...p, { a: frei(punkt.x, punkt.z) ? 1 : .35 }); if (K) fahne(...inKarte(punkt.x, punkt.z), { l: 26 }); }
    if (r && A) {
      if (Z.raetsel === "finden") { const p = inBerg(...A.ort); fahne(...p, { a: frei(...A.ort) ? 1 : .35 }); if (A.fertig) { const q = inKarte(...A.ort); if (!A.gut) { const g = inKarte(...A.tipp); S.strokeStyle = "#1c2633"; S.lineWidth = 2; S.setLineDash([5, 5]); S.beginPath(); S.moveTo(...g); S.lineTo(...q); S.stroke(); S.setLineDash([]); fahne(...g, { f: "#8b95a3", l: 24 }); } fahne(...q); } }
      if (Z.raetsel === "hoeher") for (const n of ["A", "B"]) kreis(...inBerg(...A[n.toLowerCase()]), n, AFARBE[n]);
      if (Z.raetsel === "steil") for (const n of ["A", "B"]) weg2(A[n], inBerg, AFARBE[n], n);
      if (Z.raetsel === "passt" && F.wahl) F.wahl.forEach((P, i) => { const form = A.wahl[i], s = Math.round(P.b * d); A.bilder ||= []; if (A.bilder[i]?.width !== s) A.bilder[i] = kleineKarte(form, s); S.drawImage(A.bilder[i], P.x, P.y, P.b, P.h); const richtig = A.fertig && form === A.form, falsch = A.fertig && i === A.gewaehlt && !richtig; S.lineWidth = richtig || falsch ? 6 : 2; S.strokeStyle = richtig ? "#38c77f" : falsch ? "#ff7f6e" : druck ? "#444" : "#fff"; S.strokeRect(P.x, P.y, P.b, P.h); kreis(P.x + 17 * gr(), P.y + 17 * gr(), "ABC"[i], "#1c2633"); });
    }
  }
  /* Nahe am Gipfel zählt die amtliche Höhe, sonst auf 10 m gerundet (Übungsberg: 1 m) */
  const gipfelBei = p => L.orte.find(o => o[3] > 0 && Math.hypot(o[1] - p.x, o[2] - p.z) < .022), hoehenText = p => { const g = gipfelBei(p); if (g) return `${g[0]}: ${fmt(g[3])} m`; const h = hoehe(L.h, p.x, p.z); return L.km > 5 ? `etwa ${fmt(Math.round(h / 10) * 10)} m hoch` : `${fmt(h)} m hoch`; };

  /* ---------- Rätsel ---------- */
  function frage() {
    spruch = null; punkt = null; halte(); const art = Z.raetsel;
    if (art === "passt") { auftrag++; laedt = false; melde(""); const d = LAND.uebung; A = { ...dreiKarten(A?.form), fertig: false }; const alt = lager.get("raetsel"), l = fertig(d, huegel(A.form), null); if (alt) wegDamit(alt); lager.set("raetsel", l); setze(l); return nachFrage(); }
    A = null; zeigeOrt(Z.ort, () => {
      if (Z.ansicht !== "raetsel" || Z.raetsel !== art) return;
      if (art === "finden") { teileAuf(); blick(F.berg); let o; for (let i = 0; i < 400; i++) { o = [misch(.12, .88, Math.random()), misch(.14, .88, Math.random())]; if (frei(...o) && !(i < 200 && Math.abs(o[0] - .5) + Math.abs(o[1] - .5) < .1)) break; } A = { ort: o, fertig: false }; }
      if (art === "hoeher") A = { ...zweiPunkte(L.h, L.schritt), gross: true, flach: 1, fertig: false };
      if (art === "steil") A = { ...zweiWege(L.h, L.schritt), gross: true, flach: 1, fertig: false };
      nachFrage();
    });
  }
  const nachFrage = () => { B = { ...START, ...(Z.raetsel === "passt" ? { az: 0, ho: 36 } : {}) }; flug = null; leiste(); messeRand(); neu(); };
  function antworte(w) {
    if (!A || A.fertig) return; A.fertig = true; const art = Z.raetsel, ja = b => b ? "Richtig!" : "Leider nein.";
    if (art === "finden") { A.tipp = [w.x, w.z]; A.gut = Math.hypot(w.x - A.ort[0], w.z - A.ort[1]) < NAEHE; spruch = [A.gut ? "Richtig!" : "Leider nein. Hier steht die Fahne.", A.gut]; }
    if (art === "hoeher") { const m = h => fmt(L.km > 5 ? Math.round(h / 10) * 10 : h) + " m"; spruch = [`${ja(w === A.richtig)} A: ${m(A.ha)}, B: ${m(A.hb)}`, w === A.richtig]; }
    if (art === "steil") spruch = [`${ja(w === A.richtig)} Bei ${A.richtig} liegen die Linien enger.`, w === A.richtig];
    if (art === "passt") { A.gewaehlt = w; const g = A.wahl[w] === A.form; spruch = [g ? "Richtig!" : `Leider nein. Karte ${"ABC"[A.wahl.indexOf(A.form)]} passt.`, g]; }
    if (A.gross) { A.hebt = true; B.ho = 48; if (ruhig) { A.flach = 0; A.hebt = false; } } leiste(); messeRand(); neu();
  }

  /* ---------- Bedienung ---------- */
  const knopf = (d, z, name, an) => `<button ${d} class="bild" aria-label="${name}" title="${name}" ${an === undefined ? "" : `aria-pressed="${!!an}"`}>${BILD[z]}</button>`;
  function melden() {
    let s = "", art = ""; const a = Z.ansicht; if (spruch) [s, art] = [spruch[0], spruch[1] ? "gut" : "nein"];
    else if (a === "raetsel") s = Z.raetsel === "finden" ? "Wo steht die Fahne? Tippe auf die Karte." : RAETSEL.find(r => r[0] === Z.raetsel)[1];
    else if (L && a === "linien" && Z.laeuft || L && a === "linien" && !punkt && Z.wie.linien < 1) s = `Wasser bis ${fmt(klemme(spiegel(), L.min, L.max))} m`;
    else if (punkt && L) s = hoehenText(punkt);
    else if (L && a === "schichten") s = `Jede Schicht ist ${L.schritt} m dick`; else if (L && a === "linien") s = `Von Linie zu Linie: ${L.schritt} m`;
    zeile.className = "bh-wert " + art; if (zeile.textContent !== s) zeile.textContent = s || "\u00a0";
  }
  function leiste() {
    const a = Z.ansicht, r = a === "raetsel"; el.dataset.ansicht = a; el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a)); el.querySelectorAll("[data-o]").forEach(b => b.setAttribute("aria-pressed", b.dataset.o === Z.ort));
    $(".bh-schalter").innerHTML = (r && !allein ? RAETSEL.map(([k, n]) => knopf(`data-r="${k}"`, k, n, Z.raetsel === k)).join("") : "") + (r ? "" : knopf('data-s="echt"', "echt", "Echte Höhe", Z.echt)) + knopf('data-s="info"', "info", "So geht es");
    $(".bh-regler").hidden = !(a in REGLER); if (a in REGLER) { regler.setAttribute("aria-label", REGLER[a]); regler.value = Z.wie[a]; laufKnopf(); }
    $(".bh-ort").hidden = r && (Z.raetsel === "passt" || !!A?.fertig);
    $(".bh-antwort").innerHTML = !r || !A ? "" : A.fertig ? '<button class="haupt" data-w="neu">Weiter</button>' : A.gross ? '<button class="haupt" data-w="A">A</button><button class="haupt" data-w="B">B</button>' : Z.raetsel === "passt" ? [0, 1, 2].map(i => `<button class="haupt" data-w="${i}">${"ABC"[i]}</button>`).join("") : ""; $(".bh-antwort").hidden = !$(".bh-antwort").innerHTML;
    if (L) $(".bh-hoch").textContent = `Der Berg ist ${fmtk(L.ueber)}-mal so hoch gezeichnet, wie er wirklich ist. Mit dem Bergknopf siehst du die echte Höhe.${L.form ? " Diesen Berg gibt es nicht wirklich." : ""}`; melden();
  }
  const fmtk = z => String(z).replace(".", ","), laufKnopf = () => { const b = $("[data-lauf]"), an = Z.laeuft; if (b.dataset.an === String(an)) return; b.dataset.an = an; b.innerHTML = BILD[an ? "halt" : "start"]; b.setAttribute("aria-label", an ? "Anhalten" : "Abspielen"); b.title = an ? "Anhalten" : "Abspielen"; };
  const halte = () => { Z.laeuft = false; laufKnopf(); };
  function spiele() { const a = Z.ansicht; if (!(a in REGLER)) return; if (Z.wie[a] >= 1) Z.wie[a] = 0; if (ruhig) { Z.wie[a] = 1; leiste(); return neu(); } Z.laeuft = true; laufKnopf(); neu(); }
  function zeige(a, { los = true } = {}) {
    const war = Z.ansicht; halte(); Z.ansicht = a; spruch = null; $(".bh-info").hidden = true; A = a === "raetsel" ? A : null; flug = null;
    if (a === "raetsel") return frage();
    const weiter = () => { if (los && a in REGLER) { Z.wie[a] = 0; spiele(); } }; if (war === "raetsel") B = { ...START };
    if (!L || war === "raetsel") zeigeOrt(Z.ort, weiter); else weiter(); leiste(); messeRand(); neu();
  }
  $(".bh-ansicht").onclick = e => { const a = e.target.closest("[data-a]")?.dataset.a; if (a) zeige(a); };
  $(".bh-ort").onclick = e => { const o = e.target.closest("[data-o]")?.dataset.o; if (!o || (o === Z.ort && L)) return; punkt = null; Z.ort = o; if (Z.ansicht === "raetsel") return frage(); halte(); zeigeOrt(o, () => { if (Z.ansicht in REGLER) { Z.wie[Z.ansicht] = 0; spiele(); } }); leiste(); };
  $("[data-lauf]").onclick = () => { if (Z.laeuft) { halte(); neu(); } else spiele(); };
  regler.addEventListener("input", () => { halte(); Z.wie[Z.ansicht] = +regler.value > .995 ? 1 : +regler.value; punkt = null; melden(); neu(); }); regler.addEventListener("keydown", e => e.stopPropagation());
  $(".bh-info [data-zu]").onclick = () => { $(".bh-info").hidden = true; };
  $(".bh-schalter").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.s === "info") { const i = $(".bh-info"); i.hidden = !i.hidden; return; } if (b.dataset.s === "echt") { Z.echt = !Z.echt; if (ruhig) hoch = Z.echt ? 0 : 1; leiste(); neu(); } if (b.dataset.r) { Z.raetsel = b.dataset.r; A = null; frage(); leiste(); } const k = Object.keys(b.dataset)[0]; $(`.bh-schalter [data-${k}="${b.dataset[k]}"]`)?.focus({ preventScroll: true }); };
  $(".bh-antwort").onclick = e => { const w = e.target.closest("[data-w]")?.dataset.w; if (!w) return; if (w === "neu") frage(); else antworte(Z.raetsel === "passt" ? +w : w); };
  function tippe(cx, cy) {
    const r = lw.getBoundingClientRect(), x = cx - r.left, y = cy - r.top; if (!L) return;
    if (Z.ansicht === "raetsel") {
      if (!A || A.fertig) return; if (Z.raetsel === "passt") { const i = F.wahl?.findIndex(P => x >= P.x && x <= P.x + P.b && y >= P.y && y <= P.y + P.h) ?? -1; if (i >= 0) antworte(i); return; }
      if (Z.raetsel === "finden") { const p = triff(x, y); if (p?.karte) antworte(p); return; } const n = ["A", "B"].find(n => { const q = Z.raetsel === "steil" ? A[n].von : A[n.toLowerCase()], [a, b] = inBerg(...q); return Math.hypot(a - x, b - y) < 30; }); if (n) antworte(n); return;
    }
    const p = triff(x, y); punkt = p ? { x: p.x, z: p.z } : null; if (punkt) { const g = gipfelBei(punkt); if (g) punkt = { x: g[1], z: g[2] }; } melden(); neu();
  }

  /* Drehen und zoomen; ist die Karte flach, gibt es nichts zu drehen */
  const hand = new Map(); let spreiz = 0, bewegt = 0, einer = true, tippZeit = 0, tippOrt = [0, 0];
  const grenzen = () => { B.ab = klemme(B.ab, .3, 1.8); B.ho = klemme(B.ho, 8, 89); }, starr = () => t() > .95;
  const drehe = (x, y) => { if (starr()) return; const m = Math.min(.45, 260 / H); B.az -= x * m; B.ho += y * m; grenzen(); neu(); }, zoome = f => { if (starr()) return; flug = null; B.ab *= f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { lw.setPointerCapture(e.pointerId); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); schwung.x = schwung.y = 0; if (hand.size === 1) { bewegt = 0; einer = true; } if (hand.size === 2) { spreiz = weite(); einer = false; } });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) return; const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); bewegt += Math.abs(x) + Math.abs(y); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp });
    if (hand.size === 1 && bewegt < 8 || starr()) return; flug = null; el.classList.add("dreht");
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); return; } if (hand.size === 1) { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (!hand.size) el.classList.remove("dreht"); if (e.timeStamp - h.t > 70 || hand.size || bewegt < 8) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 8 && !hand.size && einer) { if (e.timeStamp - tippZeit < 330 && Math.hypot(e.clientX - tippOrt[0], e.clientY - tippOrt[1]) < 30 && !starr() && Z.ansicht !== "raetsel") { flug = { von: { ...B, az: ((B.az + 540) % 360 + 360) % 360 - 180 }, t: 0 }; tippZeit = 0; } else { tippZeit = e.timeStamp; tippOrt = [e.clientX, e.clientY]; tippe(e.clientX, e.clientY); } } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(klemme(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => { const q = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key]; if (q) { flug = null; drehe(...q); } else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else return; e.preventDefault(); e.stopPropagation(); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); melde("Die Grafik wurde unterbrochen. Bitte die Seite neu laden."); });

  /* ---------- Zeichnen nur bei Bedarf (wie ../stellenwerte) ---------- */
  let id = 0, tot = false, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, gesetzt = 0, langsam = 0, bilder = 0, regt = null, ruheBei = "";
  function neu() { if (!id && !tot) id = requestAnimationFrame(schritt); }
  const setzeDichte = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); schrift.width = Math.round(W * d); schrift.height = Math.round(H * d); } };
  const DAUER = { linien: 11000, schichten: 7000, karte: 5000 };
  function schritt(zeit) {
    id = 0; if (tot) return; const lief = zuletzt > 0, dt = lief ? Math.min(zeit - zuletzt, 60) : 16; zuletzt = zeit; let rege = hand.size > 0;
    if (Z.laeuft && L) { rege = true; const a = Z.ansicht; Z.wie[a] = Math.min(1, Z.wie[a] + dt / DAUER[a]); regler.value = Z.wie[a]; if (Z.wie[a] >= 1) halte(); melden(); }
    if (A?.hebt) { rege = true; A.flach = Math.max(0, A.flach - dt / 2200); if (!A.flach) A.hebt = false; }
    const hz = Z.echt ? 0 : 1; if (hoch !== hz) { rege = true; hoch = klemme(hoch + Math.sign(hz - hoch) * dt / 900, 0, 1); }
    if (flug) { rege = true; flug.t += dt; const k = ruhig ? 1 : Math.min(flug.t / 800, 1); for (const s of ["az", "ho", "ab"]) B[s] = misch(flug.von[s], START[s], weich(k)); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 320); schwung.x *= b; schwung.y *= b; }
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 24) { if (++langsam > 8) { dichte = Math.max(.6, dichte * .82); langsam = 0; glatt = 17; } } else langsam = 0; }
    male(rege);
    if (rege) { if (!regt) { regt = true; beiRege?.(); } neu(); } else { zuletzt = 0; if (beiRuhe && L) { const l = lage(), k = JSON.stringify(l); if (regt !== false || k !== ruheBei) { regt = false; ruheBei = k; beiRuhe(l); } } else regt = false; }
  }
  const teilbild = (P, k) => { const y = H - P.y - P.h; R.setViewport(P.x, y, P.b, P.h); R.setScissor(P.x, y, P.b, P.h); R.setScissorTest(true); R.render(szene, k); };
  function male(rege) {
    setzeDichte(rege ? Math.min(dichte, voll) : voll); R.setScissorTest(false); R.setClearColor(druck ? 0xffffff : 0x0a1626, 1); R.clear(); bilder++;
    if (L) { teileAuf(); const px = Math.max(.9, gesetzt * .75) * gr(); blick(F.berg); richte(false, gross() && t() > .5 ? px * .9 : px * .9); teilbild(F.berg, kam); if (F.karte) { richte(true, px * .8); teilbild(F.karte, oben); } } beschrifteAlles();
  }

  /* Was gerade zu sehen ist. wieder() prüft jeden Wert, weil der Stand aus einer Sicherung oder einem Link kommen kann. Rätsel beginnen neu */
  const r3 = x => Math.round(x * 1000) / 1000;
  const lage = () => ({ ansicht: Z.ansicht, ort: Z.ort, ...(Z.ansicht in REGLER ? { wie: r3(Z.wie[Z.ansicht]) } : {}), echt: Z.echt, raetsel: Z.raetsel, az: r3(B.az), ho: r3(B.ho), ab: r3(B.ab), ...(punkt && Z.ansicht !== "raetsel" ? { px: r3(punkt.x), pz: r3(punkt.z) } : {}), ...(Z.ansicht === "raetsel" && A ? { aufgabe: [A.ort, A.a, A.b, A.A?.von, A.B?.von, A.form, A.wahl].flat().filter(x => x !== undefined).map(x => typeof x === "number" ? r3(x) : x).join("-") + (A.fertig ? "f" : "") } : {}) });
  function wieder(l) {
    if (!l || typeof l !== "object") l = {}; const zahl = (w, a, b) => Number.isFinite(w) && w >= a && w <= b; if (Object.hasOwn(LAND, l.ort)) Z.ort = l.ort; if (typeof l.echt === "boolean") { Z.echt = l.echt; hoch = Z.echt ? 0 : 1; } if (RAETSEL.some(r => r[0] === l.raetsel)) Z.raetsel = l.raetsel;
    const a = ANSICHT.some(a => a[0] === l.ansicht) ? l.ansicht : "berg"; if (a in REGLER) Z.wie[a] = zahl(l.wie, 0, 1) ? l.wie : 1; Z.ansicht = a; if (a === "raetsel") return frage();
    if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, 0, 90)) B.ho = l.ho; if (zahl(l.ab, .01, 10)) B.ab = l.ab; grenzen(); if (zahl(l.px, 0, 1) && zahl(l.pz, 0, 1)) punkt = { x: l.px, z: l.pz }; leiste(); zeigeOrt(Z.ort);
  }
  /* Bild ohne Knöpfe auf weißem Grund, zugeschnitten auf Berg und Karte */
  async function foto() {
    for (let i = 0; i < 200 && (!L || laedt) && !tot; i++) await new Promise(ok => setTimeout(ok, 50)); if (!L) throw new Error("kein Bild"); halte(); hoch = Z.echt ? 0 : 1; if (A?.hebt) { A.hebt = false; A.flach = 0; }
    druck = true; let c; try { male(false); const d = gesetzt, x = 0, y = Math.max(0, F.berg.y - 2), b = Math.min(W, F.berg.x + Math.max(F.berg.b, ...[F.karte, ...(F.wahl || [])].filter(Boolean).map(P => P.x + P.b - F.berg.x)) + 8), u = Math.min(H, Math.max(...[F.berg, F.karte, ...(F.wahl || [])].filter(Boolean).map(P => P.y + P.h)) + 6);
      c = document.createElement("canvas"); c.width = Math.round((b - x) * d); c.height = Math.round((u - y) * d); const g = c.getContext("2d"); for (const q of [lw, schrift]) g.drawImage(q, x * d, y * d, c.width, c.height, 0, 0, c.width, c.height); } finally { druck = false; male(false); }
    return new Promise((ok, nein) => c.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92));
  }
  function messeRand() { const s = $(".bh-schalter"), quer = getComputedStyle(s).flexDirection === "row"; rand.o = ($(".bh-oben").hidden ? 10 : $(".bh-oben").offsetHeight) + (quer ? s.offsetHeight : 0) + 2; rand.u = $(".bh-unten").offsetHeight + 4; rand.r = quer ? 8 : s.offsetWidth + 12; neu(); }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5.5e6 / (W * H))); dichte = voll; gesetzt = 0; messeRand(); male(false); });
  const rw = new ResizeObserver(() => messeRand()); W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight);
  if (allein) { Z.ansicht = "raetsel"; frage(); } else wieder(stand); leiste(); ro.observe(el); rw.observe($(".bh-unten"));
  document.fonts?.load("800 14px Nunito", "1").then(() => { if (!tot) neu(); }).catch(() => {});

  return { el, Z, lage, wieder, foto, zeige, halt: () => { halte(); schwung.x = schwung.y = 0; if (A?.hebt) { A.hebt = false; A.flach = 0; } hoch = Z.echt ? 0 : 1; neu(); }, aufgabe: () => Z.ansicht === "raetsel" ? Z.raetsel : "", stelle: w => { halte(); Z.wie[Z.ansicht] = w; leiste(); neu(); }, bilder: () => bilder, ruht: () => !id && !laedt && !!L, raetselStand: () => A, land: () => L, punkt: () => punkt, felder: () => F, inBerg, inKarte,
    weg() { tot = true; auftrag++; cancelAnimationFrame(id); ro.disconnect(); rw.disconnect(); lager.forEach(wegDamit); stoff.forEach(s => s.dispose()); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
