/* 3D-Modell „Magnetfeld, Sonnensturm und Polarlicht“.  magnetfeld(feld) baut es in ein beliebig großes Feld und gibt { weg, setze, … } zurück.
   Geöffnet wird es über „Magnetfeld“ in ../erde-mond/erde-mond.js; zurueck(ansicht) schaltet dorthin zurück. Aussehen der Leisten: erde-mond.css.

   Maße: Einheit = Erdradius, Erde im Nullpunkt, +X zur Sonne, +Y Norden der Erdbahn, +Z zur Morgenseite. Das Magnetfeld und alles weiter draußen ist im Maßstab O = 0,33 gezeichnet,
   damit Sonne, Magnetfeld und Erde wie in einem Schaubild zusammen zu sehen sind (Vorbild: NASA-Schaubild im DLR-Lernmodul „Der Sonnenwind“).
   Gerechnet: Feldlinien (Tsyganenko 1996, tools/modell_magnetfeld.py), Lage der Erde und ihrer Magnetachse zur Uhrzeit, Lage des Polarlichtovals (Starkov),
   Weg des Sonnenwinds um das Magnetfeld, Farben des Polarlichts nach Höhe, Sternenhimmel. Zeitlicher Ablauf: sturm.js, Schattierer: glsl.js.
   Verändert, steht auch hinter dem „i“: Größen und Abstände, Teilchen und Feldlinien sichtbar gemacht, Polarlicht heller und höher.

   Ein Bild entsteht in Schritten: Szene mit hohem Helligkeitsumfang, Polarlicht und Sonnenwolke als Volumen in kleinerer Auflösung, Überstrahlen, Ausgabe. */
import * as T from "../three-klein.js";
import { ECK, ERDE, WOLKEN, LUFT, SONNE } from "../erde-mond/flaechen.js";
import * as G from "./glsl.js";
import * as S from "./sturm.js";

const { RAD, klemm, misch, weich, kurve } = S, SCHIEFE = 23.44 * RAD, LAENGE = 356.3, WAHR = -.142;       // Sonne am 17. März 2015, Zeitgleichung in Stunden
const POL = [80.38, -72.61];                                                                               // geomagnetischer Pol 2015 (IGRF-14)
const BREITEN = 9, MLTS = 9, PUNKTE = 48, NL = BREITEN * MLTS, FILM = 42, O = S.O;                                   // FILM = Sekunden für den ganzen Sturm
const HIER = new URL("./", import.meta.url).href, BILDER = new URL("../erde-mond/bilder/", import.meta.url).href;
const ort = (lat, lon, r = 1) => new T.Vector3(Math.cos(lat * RAD) * Math.cos(lon * RAD) * r, Math.sin(lat * RAD) * r, -Math.cos(lat * RAD) * Math.sin(lon * RAD) * r);
/* Kamerafahrt durch den Sturm: Regler, Blickpunkt, Richtung (az 90 = Abendseite, Sonne links; 180 = Nachtseite), Höhe, halbe Bildhöhe und -breite */
const FAHRT = [[0, [12, 0, 0], 112, 8, 6.6, 9], [.08, [10, 0, 0], 106, 9, 6.8, 11], [.2, [4.5, 0, 0], 98, 10, 6.6, 13], [.32, [3, 0, 0], 98, 10, 6, 11], [.44, [-.5, 0, 0], 98, 11, 5.2, 8.6], [.56, [-1.6, 0, 0], 100, 12, 4.7, 7.8],
  [.68, [-1.6, 0, 0], 112, 17, 3.8, 6], [.79, [-.3, .3, 0], 146, 34, 1.9, 2.5], [.89, [-.1, .42, 0], 156, 48, 1.08, 1.4], [1, [-.12, .5, -.1], 150, 54, .82, 1.1]];
const ORTE = [["Island", 64.9, -18.6], ["Norwegen", 61.5, 9], ["Deutschland", 51.2, 10.4], ["Grönland", 71, -40], ["Finnland", 64, 26], ["Kanada", 61, -100], ["Alaska", 65, -152], ["Sibirien", 65, 100], ["Antarktis", -80, 40], ["Neuseeland", -43, 171], ["Tasmanien", -42, 146.6]];

const INFO = {
  wind: `<p><strong>Sonnenwind:</strong> Die Sonne pustet ständig winzige Teilchen ins All. Sie sind viel zu klein, um sie zu sehen.</p>
<p><strong>Schutzschild:</strong> Die Erde ist ein riesiger Magnet. Ihr Magnetfeld lenkt die meisten Teilchen um uns herum.</p>
<p><strong>Form:</strong> Auf der Sonnenseite wird das Magnetfeld zusammengedrückt. Auf der Nachtseite wird es zu einem langen Schweif gezogen.</p>`,
  sturm: `<p><strong>Sonnensturm:</strong> Manchmal schleudert die Sonne eine riesige Wolke ins All. Nach ein bis drei Tagen kann sie bei uns sein.</p>
<p><strong>Schutzschild:</strong> Das Magnetfeld der Erde lenkt die Wolke ab. Dabei wird es zusammengedrückt und hinten weit gedehnt.</p>
<p><strong>Polarlicht:</strong> Hinter der Erde schnappt das gedehnte Magnetfeld zurück, fast wie ein Gummiband. Das schleudert Teilchen zur Erde, rund um Nordpol und Südpol. Dort bringen sie die Luft zum Leuchten.</p>`,
  licht: `<p><strong>Polarlicht:</strong> Schnelle Teilchen aus dem Magnetfeld treffen auf die Luft. Die Luft leuchtet dann auf, ähnlich wie in einer Leuchtröhre.</p>
<p><strong>Farben:</strong> Grün und Rot kommen vom Sauerstoff, Violett und Rosa vom Stickstoff.</p>
<p><strong>Ring:</strong> Das Polarlicht leuchtet in einem Ring um jeden Magnetpol, im Norden und im Süden zugleich. Bei einem starken Sonnensturm wird der Ring größer. Dann sieht man es sogar in Deutschland, zum Beispiel am 17. März 2015.</p>` };
const INFO_ECHT = `<p><strong>Anders als in echt:</strong> Sonne, Erde und Abstände sind so gezeichnet, dass alles auf ein Bild passt. In echt ist die Sonne viel größer und viel weiter weg. Teilchen und Feldlinien sieht man in echt nicht. Das Polarlicht ist heller und höher gezeichnet.</p>
<p class="em-klein"><strong>Für Lehrkräfte:</strong> Vorbild ist der Sturm vom 15. bis 17. März 2015. Die Form des Magnetfelds ist gerechnet. Die Teilchen des Polarlichts kommen großteils aus dem Schweif, nicht direkt von der Sonne.</p>
<p class="em-klein"><strong>Quellen:</strong> <a href="https://www.dlr.de/de/next/schule-und-ausbildung/lernmodule/sonne/der-sonnenwind" target="_blank" rel="noopener">DLR_next, Der Sonnenwind</a>; <a href="https://www.swpc.noaa.gov/content/aurora-tutorial" target="_blank" rel="noopener">NOAA, Aurora Tutorial</a>; <a href="https://science.nasa.gov/heliophysics/focus-areas/magnetic-reconnection/" target="_blank" rel="noopener">NASA, Magnetic Reconnection</a>; <a href="https://www.dlr.de/de/forschung-und-transfer/themen/weltraumwetter/polarlichter-die-besonderheit-der-polregionen" target="_blank" rel="noopener">DLR, Polarlichter</a>; Sturm: <a href="https://doi.org/10.1186/s40623-016-0525-y" target="_blank" rel="noopener">Wu u. a. 2016</a>, <a href="https://www.spektrum.de/news/polarlichter-ueber-deutschland/1338108" target="_blank" rel="noopener">Spektrum 2015</a>; Ring: <a href="https://doi.org/10.1051/swsc/2011003" target="_blank" rel="noopener">Sigernes u. a. 2011</a>; Magnetpol: <a href="https://doi.org/10.1186/s40623-025-02360-0" target="_blank" rel="noopener">IGRF-14</a>. Feldlinien nach Tsyganenko (1996). Bilder: NASA Earth Observatory (Erde), NASA, SDO und STEREO (Sonne), NASA’s Scientific Visualization Studio (Sterne).</p>`;

/* Der Sonnensturm liegt fertig gerechnet als Film bei (tools/modell_magnetfeld_film.js), quer und hoch: So läuft er auch auf schwachen Geräten flüssig.
   Maße, für die gerechnet wurde: Breite, Höhe, Platz für die Leisten oben und unten */
const RAHMEN = { quer: { w: 1280, h: 720, o: 66, u: 96 }, hoch: { w: 480, h: 900, o: 66, u: 96 } };

/* stand, beiRege, beiRuhe, lage, foto, halt: siehe js/modelle.js. Teilchen und Polarlicht bewegen sich auch, wenn der Ablauf steht; halt() hält alles an, bis wieder jemand das Modell bedient. */
export function magnetfeld(feld, { stand = null, beiRege = null, beiRuhe = null, zurueck = null, tempo = false } = {}) {
  const el = document.createElement("div"); el.className = "em mg";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Drehbares Modell vom Magnetfeld der Erde"></canvas><video class="mg-film" muted playsinline preload="auto" aria-hidden="true"></video><div class="em-schilder" aria-hidden="true"></div>
    <div class="em-oben">${zurueck ? `<div class="em-ansicht" role="group" aria-label="Ansicht"><button data-z="sonne">Sonne</button><button data-z="erde">Erde</button><button data-z="mond">Mond</button><button data-z="alle">Zusammen</button><button aria-pressed="true">Magnetfeld</button></div>` : ""}
      <div class="em-ansicht${zurueck ? " em-modus" : ""}" role="group" aria-label="Was willst du sehen?"><button data-a="wind">Sonnenwind</button><button data-a="sturm">Sonnensturm</button><button data-a="licht">Polarlicht</button></div></div>
    <div class="em-unten"><div class="em-wert" aria-live="off"></div><div class="em-zeit" aria-live="off"><span></span></div>
      <div class="em-regler"><button class="em-lauf"></button><input type="range" min="0" max="1" step="0.001"></div><div class="em-schalter"></div></div>
    <button class="em-i" aria-label="Erklärung und Quellen" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg></button>
    <div class="em-info" hidden></div><button class="mg-start" aria-label="Sonnensturm abspielen" hidden></button><div class="em-lade">Das Modell wird geladen …</div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), lade = $(".em-lade"), regler = $("input"), info = $(".em-info");
  let R; try { R = new T.WebGLRenderer({ canvas: lw, antialias: false, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".em-unten").hidden = $(".em-oben").hidden = $(".em-i").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.autoClear = false; R.setClearColor(0x000000, 1); const gl = R.getContext(), hdr = !!(gl.getExtension("EXT_color_buffer_float") || gl.getExtension("EXT_color_buffer_half_float"));
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches, mobil = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 700, schwach = R.capabilities.maxTextureSize < 8192 || (navigator.deviceMemory || 8) < 4;
  const Z = { ansicht: "wind", wind: .12, uhr: 14, film: 0, nacht: 65.5, sued: false, namen: true, linien: false, laeuft: false };

  /* ---------- Szene ---------- */
  const u = v => ({ value: v }), punkt1 = (...f) => { const t = new T.DataTexture(new Uint8Array([...f, 255]), 1, 1); t.needsUpdate = true; return t; }, leer = punkt1(128, 128, 128), schwarz = punkt1(0, 0, 0);
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(32, 1, .01, 3000), sonne = new T.Vector3(1, 0, 0), plus = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
  let same = 11; const zufall = () => (same = same * 16807 % 2147483647) / 2147483647;
  const rau = (() => { const N = 256, w = Array.from({ length: N * N }, () => zufall() * 256), d = new Uint8Array(N * N * 4); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) d.set([w[y * N + x], w[(y + 17) % N * N + (x + 37) % N], 0, 255], (y * N + x) * 4); const t = new T.DataTexture(d, N, N); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = t.minFilter = T.LinearFilter; t.needsUpdate = true; return u(t); })();
  const mat = (vertexShader, fragmentShader, uniforms, mehr) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms: { ...uniforms, rau }, ...mehr }), dinge = [];
  const mesh = (g, m, eltern = szene, ordnung = 0) => { const x = new T.Mesh(g, m); x.renderOrder = ordnung; x.frustumCulled = false; eltern.add(x); dinge.push(g, m); return x; };
  const achse = u(new T.Vector3(0, 1, 0)), sU = u(sonne), eins = u(1), wolkenBild = u(schwarz), wAn = u(1), schatten = u(new T.Vector4()), kegel = u(new T.Vector2(0, 1)), kugel = new T.SphereGeometry(1, 128, 80);
  const erdeU = { sonne: sU, kraft: eins, achse, tag: u(schwarz), nacht: u(schwarz), wolken: wolkenBild, wasser: u(schwarz), no: u(leer), nn: u(leer), wAn, relief: u(1), schatten, kegel };
  const geneigt = new T.Group(), dreht = new T.Group(); geneigt.add(dreht); szene.add(geneigt);
  mesh(kugel, mat(ECK, ERDE, erdeU), dreht); mesh(kugel, mat(ECK, WOLKEN, { sonne: sU, kraft: eins, achse, wolken: wolkenBild, wAn, schatten, kegel }, { transparent: true, depthWrite: false }), dreht, 2).scale.setScalar(1.004);
  mesh(kugel, mat(ECK, LUFT, { sonne: sU, kraft: eins, achse, radius: u(1.045) }, { ...plus, side: T.BackSide }), szene, 1).scale.setScalar(1.045);
  achse.value.set(Math.sin(SCHIEFE) * Math.cos((LAENGE - 90) * RAD), Math.cos(SCHIEFE), Math.sin(SCHIEFE) * Math.sin((LAENGE - 90) * RAD)); geneigt.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), achse.value);
  const sonneHier = sonne.clone().applyQuaternion(geneigt.quaternion.clone().invert());

  /* Sonne: Kugel und Korona nur im Film, sonst als heller Punkt in der Ferne */
  const sonneU = { sonne: sU, kraft: eins, achse: u(new T.Vector3(0, 1, 0)), tag: u(schwarz), gluehen: u(0) }, ball = mesh(kugel, mat(ECK, SONNE, sonneU)); ball.position.set(S.SONNE_X * O, 0, 0); ball.scale.setScalar(S.SONNE_R * O);
  const koronaU = { mitte: u(ball.position), gross: u(S.SONNE_R * O * 3.4), zeit: u(0), kraft: u(1), blitz: u(0), herd: u(new T.Vector2()) }, flaeche = new T.PlaneGeometry(1, 1); mesh(flaeche, mat(G.KORONA_E, G.KORONA_F, koronaU, { ...plus, depthTest: false }), szene, 3); const korona = szene.children.at(-1);
  const c = document.createElement("canvas"); c.width = c.height = 256; { const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, "#fff"], [.05, "#fff"], [.085, "rgba(255,240,205,.5)"], [.2, "rgba(255,220,160,.13)"], [.5, "rgba(255,205,140,.03)"], [1, "rgba(255,200,130,0)"]].forEach(s => g.addColorStop(...s)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  const fern = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), ...plus })); szene.add(fern); dinge.push(fern.material, fern.material.map);

  /* Himmel */
  const himmelU = { bild: u(schwarz), kraft: u(1) }, sternU = { dichte: u(1), kraft: u(1) }; mesh(new T.SphereGeometry(1, 48, 24), mat(G.HIMMEL_E, G.HIMMEL_F, himmelU, { ...plus, side: T.DoubleSide, depthTest: true }), szene, -5);
  /* Streifen aus je vier Ecken: tut(i) liefert je Ding die gemeinsamen Werte */
  function streifen(n, namen, tut) {
    const g = new T.BufferGeometry(), a = namen.map(([, k]) => new Float32Array(n * 4 * k)), seite = new Float32Array(n * 4), ende = new Float32Array(n * 4), ix = new Uint32Array(n * 6);
    for (let i = 0; i < n; i++) { const w = tut(i); for (let e = 0; e < 4; e++) { const v = i * 4 + e; seite[v] = e & 1 ? 1 : -1; ende[v] = e >> 1; w.forEach((x, k) => a[k].set(x, v * x.length)); } ix.set([0, 1, 2, 2, 1, 3].map(x => x + i * 4), i * 6); }
    namen.forEach(([name, k], i) => g.setAttribute(name, new T.BufferAttribute(a[i], k))); g.setAttribute("seite", new T.BufferAttribute(seite, 1)); g.setAttribute("ende", new T.BufferAttribute(ende, 1)); g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 12), 3)); g.setIndex(new T.BufferAttribute(ix, 1)); return g;
  }

  /* Feldlinien: 6 Breiten, 8 Ortszeiten, je Nord- und Südhälfte */
  const netz = u(schwarz), bandU = { feld: u(new T.Vector2(1, 1)) }, zeit = u(0), gsm = u(new Matrix3()), linienU = { netz, s: u(0), tilt: u(0), dehnung: u(0), sturm: u(0), zeit, gsm };
  const feldU = { ...linienU, ...bandU, dicke: u(2), kraft: u(1), front: u(99), alle: u(0), flach: u(1), blickG: u(new T.Vector2(0, 1)), grenze: u(new T.Vector2(10, .57)) }, linienListe = []; for (const b of [0, 2, 4, 5, 6, 8]) for (let m = 0; m < MLTS; m += 2) for (const spiegel of m % (MLTS - 1) ? [1, -1] : [1]) for (const h of [0, 1]) linienListe.push([b * MLTS + m, h, m * 1.5, -spiegel]);
  { const g = new T.BufferGeometry(), n = linienListe.length * PUNKTE * 2, wo = new Float32Array(n * 4), pk = new Float32Array(n), se = new Float32Array(n), ix = []; let v = 0;
    for (const l of linienListe) for (let k = 0; k < PUNKTE; k++) { if (k) ix.push(v - 2, v - 1, v, v, v - 1, v + 1); for (const s of [-1, 1]) { wo.set(l, v * 4); pk[v] = k; se[v++] = s; } }
    g.setAttribute("position", new T.BufferAttribute(new Float32Array(n * 3), 3)); g.setAttribute("wo", new T.BufferAttribute(wo, 4)); g.setAttribute("punkt", new T.BufferAttribute(pk, 1)); g.setAttribute("seite", new T.BufferAttribute(se, 1)); g.setIndex(ix);
    mesh(g, mat(`#define MLTS ${MLTS}.\n` + G.FELD_E(NL), G.FELD_F, feldU, { ...plus, side: T.DoubleSide }), szene, 5); }
  const linien = szene.children.at(-1);

  /* Teilchen aus dem Schweif und Sonnenwind */
  const wenig = mobil || schwach, regenU = { ...linienU, ...bandU, dicke: u(2), kraft: u(0), schub: u(0), uhr: u(0), nah: u(1) };
  const regen = mesh(streifen(wenig ? 120 : 170, [["wo", 4], ["zufall", 4]], () => { const m = Math.floor(zufall() ** 1.4 * 4); return [[(1 + Math.floor(zufall() * 3)) * MLTS + m, zufall() < .5 ? 0 : 1, m * 1.5, zufall() < .5 ? 1 : -1], [zufall(), zufall(), zufall(), zufall()]]; }), mat(`#define MLTS ${MLTS}.\n` + G.REGEN_E(NL), G.TEIL_F, regenU, { ...plus, side: T.DoubleSide }), szene, 6);
  const windU = { ...bandU, dicke: u(2), uhr: u(0), mass: u(1), vorher: u(.2), stark: u(.2), front: u(-200), kraft: u(1), auge: u(new T.Vector3()) };
  const wind = (() => {         // drei Abstände von der Achse, je acht Richtungen
    const P = 72, g = new T.BufferGeometry(), ix = [], wo = [], nach = [], art = [], seite = []; let v = 0;
    [3, 8.5, 15].forEach((b, j) => { const w = S.strom(b, P); for (let k = 0; k < 8; k++) { const winkel = (k + (j % 2 ? .5 : 0)) * 45 * RAD, versatz = zufall(); w.forEach((p, i) => { const q = w[i + 1] || w[i].map((x, n) => 2 * x - w[i - 1][n]); if (i) ix.push(v - 2, v - 1, v, v, v - 1, v + 1); for (const s of [-1, 1]) { wo.push(p[0], p[1], winkel, p[2]); nach.push(q[0], q[1]); art.push(p[3], 0, versatz, i / (P - 1)); seite.push(s); v++; } }); } });
    for (let i = 1; i < art.length; i += 4) art[i] = wo[i + 2];      // Laufzeit für den Bildpunkt
    for (const [n, a, k] of [["wo", wo, 4], ["nach", nach, 2], ["art", art, 4], ["seite", seite, 1], ["position", new Array(v * 3).fill(0), 3]]) g.setAttribute(n, new T.BufferAttribute(new Float32Array(a), k)); g.setIndex(ix);
    return mesh(g, mat(G.STROM_E, G.STROM_F, windU, { ...plus, side: T.DoubleSide }), szene, 4); })();
  const haut = [0, 1].map(art => { const m = mesh(new T.PlaneGeometry(1, 1, 64, 40), mat(G.HAUT_E, G.HAUT_F, { art: u(art), r0: u(11), al: u(.56), zeit, kraft: u(1), sturm: u(0), front: u(99) }, { ...plus, side: T.BackSide }), szene, 3); return m; });

  /* ---------- Bildkette ---------- */
  const voll2 = new T.Scene(), kam2 = new T.PerspectiveCamera(), tafel = new T.Mesh(flaeche); tafel.frustumCulled = false; voll2.add(tafel);
  const ziel = (extra = {}) => new T.WebGLRenderTarget(4, 4, { type: hdr ? T.HalfFloatType : T.UnsignedByteType, depthBuffer: false, minFilter: T.LinearFilter, magFilter: T.LinearFilter, ...extra });
  const zSzene = ziel({ depthBuffer: true, samples: 0 }), zLicht = ziel(), zSchein = Array.from({ length: 4 }, () => ziel()), zHoch = Array.from({ length: 3 }, () => ziel()), zMuster = ziel({ generateMipmaps: true, minFilter: T.LinearMipmapLinearFilter, wrapS: T.RepeatWrapping });
  zMuster.setSize(1024, 256); const px = () => u(new T.Vector2());
  const strahlU = { kam: u(kam.position), inv: u(new T.Matrix4()), jitter: u(0) };
  const musterU = { oval: u(new Array(21).fill(0)), zeit, staerke: u(1), schub: u(0), sturm: u(0) }, musterM = mat(G.VOLL_E, G.MUSTER_F, musterU, { depthTest: false, depthWrite: false });
  const lichtU = { ...strahlU, muster: u(zMuster.texture), pol: u(new T.Vector3()), mittag: u(new T.Vector3()), abend: u(new T.Vector3()), ueber: u(1), kraft: u(1), rot: u(1), rauh: u(1), welche: u(0) }, lichtM = mat(G.VOLL_E, `#define STUFEN ${schwach || mobil ? 24 : 32}\n` + G.LICHT_F, lichtU, { ...plus, depthTest: false });
  const wolkeU = { ...strahlU, mitte: u(ball.position), dreh: u(new Matrix3()), hoch: u(30), zeit, kraft: u(1), rs: u(S.SONNE_R * O), grenze: u(new T.Vector2(3, .57)) }, wolkeM = mat(G.VOLL_E, `#define STUFEN ${schwach || mobil ? 18 : 26}\n` + G.WOLKE_F, wolkeU, { ...plus, depthTest: false });
  const kleinU = { bild: u(null), px: px(), ab: u(0) }, kleinM = mat(G.VOLL_E, G.KLEINER_F, kleinU, { depthTest: false, depthWrite: false }), grossU = { bild: u(null), bild2: u(null), px: px(), an: u(new T.Vector2(.42, .72)) }, grossM = mat(G.VOLL_E, G.GROSSER_F, grossU, { depthTest: false, depthWrite: false });
  const ausU = { bild: u(zSzene.texture), licht: u(zLicht.texture), schein: u(zHoch[0].texture), zeit, glanz: u(.55) }, ausM = mat(G.VOLL_E, G.AUSGABE_F, ausU, { depthTest: false, depthWrite: false }); dinge.push(musterM, lichtM, wolkeM, kleinM, grossM, ausM, flaeche);
  const male2 = (m, z) => { tafel.material = m; R.setRenderTarget(z); R.render(voll2, kam2); };
  /* Schleuderrichtung: vom Fleck auf der Sonne, der zur Kamera zeigt, zur Erde hin gebogen. Zeilen = Achsen der Wolke; die Schleife liegt schräg */
  const herd = new T.Vector3(-.86, -.2, -.47).normalize();

  /* ---------- Zustand → Szene ---------- */
  const T_ = () => Z.ansicht === "sturm" ? S.zeitBei(Z.film) : Z.ansicht === "licht" ? Z.nacht : Z.uhr, v1 = new T.Vector3(), v2 = new T.Vector3(), pol = lichtU.pol.value, mittag = lichtU.mittag.value, abend = lichtU.abend.value; let takt3 = S.teilsturm(0), sNun = 0;
  function erdeDrehen(t) {      // t = Stunden seit 15. März 3 Uhr MEZ
    dreht.rotation.y = Math.atan2(-sonneHier.z, sonneHier.x) - (15 - (3 + t + WAHR - 12) * 15) * RAD; geneigt.updateMatrixWorld(true);
    pol.copy(ort(...POL)).applyMatrix4(dreht.matrixWorld).normalize(); mittag.copy(sonne).addScaledVector(pol, -pol.x).normalize(); abend.crossVectors(pol, mittag);
    linienU.tilt.value = klemm(Math.asin(pol.x) / RAD / 10, -1.2, 1.2); v1.crossVectors(pol, sonne).normalize(); v2.crossVectors(sonne, v1); gsm.value.set(1, v1.x, v2.x, 0, v1.y, v2.y, 0, v1.z, v2.z);
  }
  function stelle() {
    const a = Z.ansicht, t = T_(), film = a === "sturm", s = film ? S.zustand(t) : a === "licht" ? 2.9 : Z.wind * 3, kp = film ? S.kpBei(t) : a === "licht" ? 8 : S.zustandKp(s), x = film ? S.front(t) : -99, stark = film ? weich(S.STOSS - .02, S.STOSS + .1, t) : s / 3; sNun = s;
    erdeDrehen(film ? S.ENDE - 2.5 * (1 - Z.film) : t); /* im Film dreht sich die Erde nur wenig: Sonst schaukelt das Magnetfeld mit der schiefen Achse mit */ takt3 = S.teilsturm(zeit.value); const { r0, a: al } = S.grenzeBei(s);
    linienU.s.value = Math.min(s, 2.999); linienU.dehnung.value = takt3.dehnung * weich(1.6, 2.8, s); linienU.sturm.value = stark;
    feldU.front.value = film ? x : 99; feldU.grenze.value.set(r0, al);
    windU.mass.value = r0 / 10; windU.front.value = film ? Math.max(x, -120) : -200; windU.vorher.value = .15; windU.stark.value = film ? misch(1, .75, weich(56, 60, t)) : misch(.1, 1, Z.wind);
    haut.forEach((h, i) => { const w = h.material.uniforms; w.r0.value = O * r0 * (i ? S.GRENZE.stoss : 1); w.al.value = i ? S.GRENZE.stossA : al; w.sturm.value = stark; w.front.value = film ? x * O : -99; });
    /* Sonnenwolke */
    ball.visible = korona.visible = a !== "licht" && !(film && Z.film > .84); fern.visible = !ball.visible;
    wolkeU.hoch.value = Math.max((S.SONNE_X - x) * O, S.SONNE_R * O + .3); wolkeU.grenze.value.set(r0 * O, al); wolkeU.kraft.value = film ? weich(0, .8, t) * misch(1.25, 1, weich(5, 45, t)) * weich(-46, -8, x) : 0;
    { const k = weich(0, 26, t), z1 = v1.copy(herd).lerp(v2.set(-1, 0, 0), k).normalize(), y1 = new T.Vector3(.0, .62, -.78).addScaledVector(z1, -(.62 * z1.y - .78 * z1.z)).normalize(), x1 = new T.Vector3().crossVectors(z1, y1); wolkeU.dreh.value.set(z1.x, z1.y, z1.z, y1.x, y1.y, y1.z, x1.x, x1.y, x1.z); }
    koronaU.zeit.value = zeit.value; koronaU.kraft.value = film ? 1 - weich(.79, .84, Z.film) : 1; koronaU.blitz.value = film ? Math.exp(-(((t - .5) / .5) ** 2)) * 1.1 + Math.exp(-t / 3) * .25 * weich(0, .3, t) : 0; ball.rotation.y = 1.2 + t / 24 / 27 * 6.283;
    /* Polarlicht */
    S.ovalWerte(kp).flat().forEach((w, i) => { musterU.oval.value[i] = w; }); musterU.staerke.value = misch(.6, 1.35, weich(1.5, 8, kp)); musterU.schub.value = takt3.schub * weich(.7, 2, s); musterU.sturm.value = weich(2, 8, kp); lichtU.rot.value = misch(.4, 1, weich(4, 8, kp));
    regenU.schub.value = weich(.5, 2.2, s) * (.16 + .84 * takt3.schub);
  }

  /* ---------- Blick ---------- */
  const B = { az: 0, ho: 0, ab: 1 }; let flug = null, W = 1, H = 1; const rand = { o: 0, u: 0 }, hoch = () => H > W * 1.05;
  const richtung = (az, ho) => new T.Vector3(Math.cos(ho * RAD) * Math.cos(az * RAD), Math.sin(ho * RAD), -Math.cos(ho * RAD) * Math.sin(az * RAD));
  const weiteFuer = (h, b) => { const t = Math.tan(kam.fov * RAD / 2), frei = Math.max(H - rand.o - rand.u, H * .4); return Math.max(h / (t * frei / H), b / (t * W / H)); };
  function lageNun() {          // Blickpunkt, Richtung, Abstand, oben
    if (Z.ansicht === "licht") {
      const n = Z.sued ? -1 : 1, w = (23.2 - 12) * 15 * RAD, br = 63 * RAD, p = pol.clone().multiplyScalar(n * Math.sin(br)).addScaledVector(mittag, Math.cos(br) * Math.cos(w)).addScaledVector(abend, Math.cos(br) * Math.sin(w)).normalize(), nord = pol.clone().multiplyScalar(n).addScaledVector(p, -n * pol.dot(p)).normalize(), ost = new T.Vector3().crossVectors(p, nord);
      const ho = klemm(26 + B.ho, 3, 88) * RAD, az = (24 + B.az) * RAD, r = p.clone().multiplyScalar(Math.sin(ho)).addScaledVector(nord, -Math.cos(ho) * Math.cos(az)).addScaledVector(ost, Math.cos(ho) * Math.sin(az)), d = weiteFuer(.2, hoch() ? .2 : .36) * B.ab;
      return { m: p.clone().multiplyScalar(1.005).addScaledVector(nord, .05), r, d, o: p };
    }
    let k; if (Z.ansicht === "sturm") { const i = j => FAHRT.map(x => [x[0], j(x)]), g = j => sanft(i(j), Z.film); k = [[0, 1, 2].map(n => g(x => x[1][n])), g(x => x[2]), g(x => x[3]), Math.exp(g(x => Math.log(x[4]))), Math.exp(g(x => Math.log(x[5])))]; if (hoch()) k[4] *= misch(.62, .82, weich(.75, .8, Z.film)); }
    else k = [[hoch() ? 1 : 4.2, 0, 0], 98, 10, 6.4, hoch() ? 6.5 : 12.8];
    return { m: new T.Vector3(...k[0]), r: richtung(k[1] + B.az, klemm(k[2] + B.ho, -88, 88)), d: weiteFuer(k[3], k[4]) * B.ab, o: new T.Vector3(0, 1, 0) };
  }
  /* weiche Kurve durch die Stützstellen der Kamerafahrt, ohne Überschwingen */
  function sanft(p, x) { let i = 0; while (i < p.length - 2 && x > p[i + 1][0]) i++; const st = j => j <= 0 || j >= p.length - 1 ? 0 : (() => { const a = (p[j][1] - p[j - 1][1]) / (p[j][0] - p[j - 1][0]), b = (p[j + 1][1] - p[j][1]) / (p[j + 1][0] - p[j][0]); return a * b <= 0 ? 0 : 2 * a * b / (a + b); })(), h = p[i + 1][0] - p[i][0], t = klemm((x - p[i][0]) / h, 0, 1), t2 = t * t, t3 = t2 * t; return (2 * t3 - 3 * t2 + 1) * p[i][1] + (t3 - 2 * t2 + t) * h * st(i) + (3 * t2 - 2 * t3) * p[i + 1][1] + (t3 - t2) * h * st(i + 1); }
  const jetztHo = () => Z.ansicht === "sturm" ? sanft(FAHRT.map(x => [x[0], x[3]]), Z.film) : 10;
  let jetztL = null;
  function blick(dt) {
    let l = lageNun(); if (flug) { flug.t = Math.min(flug.t + dt / 1.6, 1); const e = weich(0, 1, flug.t), a = flug.von; l = { m: a.m.clone().lerp(l.m, e), r: a.r.clone().lerp(l.r, e).normalize(), d: Math.exp(misch(Math.log(a.d), Math.log(l.d), e)), o: a.o.clone().lerp(l.o, e).normalize() }; if (flug.t === 1) flug = null; }
    jetztL = l; const p = kam.position.copy(l.m).addScaledVector(l.r, l.d), r = p.length(); if (r < 1.03) p.multiplyScalar(1.03 / r);
    kam.up.copy(l.o); kam.lookAt(l.m); kam.aspect = W / H; kam.setViewOffset(W, H, 0, (rand.u - rand.o) / 2, W, H); const boden = Math.max(p.length() - 1, .03); kam.near = Math.max(Math.min(boden * .4, l.d * .1), .004); kam.far = 4000; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    strahlU.inv.value.multiplyMatrices(kam.matrixWorld, kam.projectionMatrixInverse);
    /* aus der Nähe zählt das Licht, von weitem das Feld */
    const fernheit = weich(1.6, 6, p.length()), an = Z.ansicht === "licht" ? (Z.linien ? .5 : 0) : .25 + .75 * weich(3, 10, p.length()); feldU.kraft.value = an; linien.visible = an > .01;
    { const e = gsm.value.elements, h = l.r, y = h.y * e[4] + h.z * e[5], n = Math.hypot(h.x, y) || 1, q = Math.hypot(h.y, h.z); if (Z.ansicht === "sturm") { feldU.blickG.value.set(0, 1); feldU.flach.value = misch(.12, 1, weich(.1, .5, Math.abs(y / n))); } else { feldU.blickG.value.set(h.x / n, y / n); feldU.flach.value = 1; } feldU.alle.value = Z.ansicht === "licht" ? 1 : 0; windU.auge.value.set(weich(.25, .6, q), h.y / (q || 1), h.z / (q || 1)); }
    el.classList.toggle("verstellt", Math.abs(B.az) > 1 || Math.abs(B.ho) > 1 || Math.abs(B.ab - 1) > .03);
    windU.kraft.value = Z.ansicht === "licht" ? 0 : weich(8, 16, p.length()); wind.visible = windU.kraft.value > .01; haut.forEach(h => { h.material.uniforms.kraft.value = Z.ansicht === "licht" ? 0 : weich(8, 15, p.length()); h.visible = h.material.uniforms.kraft.value > .01; });
    regenU.kraft.value = Z.ansicht === "licht" ? (Z.linien ? .5 : 0) : misch(.35, 1, fernheit) * weich(2.4, 4.5, p.length()); regen.visible = regenU.kraft.value > .01 && regenU.schub.value > .02 && p.length() < 120;
    lichtU.ueber.value = kurve([[1.2, 1.15], [2.5, 1.35], [6, 2.4], [16, 5.5], [30, 7]], p.length()); lichtU.kraft.value = kurve([[1.2, .62], [2.2, .8], [3.2, 1.5], [8, 3.2], [20, 6]], p.length());
    himmelU.kraft.value = Z.ansicht === "licht" ? 1 : misch(.4, 1, weich(8, 3, p.length())); sternU.kraft.value = .9; fern.position.copy(p).addScaledVector(sonne, 900); fern.scale.setScalar(210);
    v1.copy(herd).multiplyScalar(S.SONNE_R * O).add(ball.position); const q = v2.copy(p).sub(ball.position).normalize(), x = new T.Vector3(0, 1, 0).cross(q).normalize(), y = new T.Vector3().crossVectors(q, x), h = v1.sub(ball.position).divideScalar(S.SONNE_R * O); koronaU.herd.value.set(h.dot(x), h.dot(y)); if (h.dot(q) < -.1) koronaU.blitz.value *= .25;
  }
  /* ---------- Film ---------- */
  const v = $(".mg-film"), start = $(".mg-start"), abb = { x: 0, y: 0, s: 1 }; let filmArt = "", filmDa = false, filmKaputt = false, filmAn = false, filmUrl = "", filmSeit = 0;
  v.muted = true; v.onerror = () => { if (filmUrl) { filmKaputt = true; filmDa = false; wach(); } }; v.onseeked = v.onended = () => wach();
  /* rechnet fn so, als wäre das Feld so groß wie der Film */
  function imRahmen(art, fn) { const alt = [W, H, rand.o, rand.u], r = RAHMEN[art]; [W, H, rand.o, rand.u] = [r.w, r.h, r.o, r.u]; try { return fn(); } finally { [W, H, rand.o, rand.u] = alt; } }
  async function filmHolen() {
    const art = hoch() ? "hoch" : "quer"; if (filmArt === art || filmKaputt) return; filmArt = art; filmDa = false; filmSeit = performance.now();   // kommt er acht Sekunden lang nicht an, rechnet solange das Modell selbst
    try { const r = await fetch(`${HIER}sturm-${art}.webm`); if (!r.ok) throw Error("Film " + r.status); const b = await r.blob(); if (tot || filmArt !== art) return; const neu = URL.createObjectURL(b); v.onloadeddata = () => { filmDa = true; wach(); }; if (filmUrl) URL.revokeObjectURL(filmUrl); filmUrl = neu; v.src = neu; v.load(); }
    catch (e) { console.warn(e); if (filmArt === art) { filmKaputt = true; wach(); } }
  }
  /* Film zeigen, solange niemand gedreht oder gezoomt hat; sonst rechnet das Modell selbst */
  const filmSoll = () => Z.ansicht === "sturm" && filmDa && !flug && !B.az && !B.ho && B.ab === 1, wartetAufFilm = () => performance.now() - filmSeit < 8000 && Z.ansicht === "sturm" && !filmDa && !filmKaputt && !B.az && !B.ho && B.ab === 1;
  function filmTakt() {
    if (Z.laeuft) { if (v.ended && Z.film > .99) { Z.film = 1; Z.laeuft = false; } else if (v.paused) { if (Math.abs(v.currentTime - Z.film * FILM) > .05) v.currentTime = Z.film * FILM; v.play().catch(e => { if (e.name !== "AbortError") { Z.laeuft = false; werte(); } }); } else if (!v.seeking) Z.film = Math.min(v.currentTime / FILM, 1); }
    else { if (!v.paused) v.pause(); if (!v.seeking && Math.abs(v.currentTime - Z.film * FILM) > .05) v.currentTime = Math.min(Z.film * FILM, v.duration - .02); }
    const r = RAHMEN[filmArt], s = Math.min(Math.max(W / r.w, H / r.h), Math.min(W / r.w, H / r.h) * 1.3); Object.assign(abb, { s, x: (W - r.w * s) / 2, y: (H - r.h * s) / 2 });
    Object.assign(v.style, { left: abb.x + "px", top: abb.y + "px", width: r.w * s + "px", height: r.h * s + "px" }); v.classList.toggle("seiten", abb.x > 1); v.classList.toggle("oben", abb.y > 1);
    imRahmen(filmArt, () => { stelle(); blick(0); schilderSetzen(); });
  }
  const hand = new Map(), schwung = { x: 0, y: 0 }; let spreiz = 0, tipp = 0, bewegt = 0;
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }, zoome = f => { B.ab = klemm(B.ab * f, Z.ansicht === "licht" ? .35 : .15, Z.ansicht === "licht" ? 4 : 1.6); wach(); };
  const drehe = (x, y) => { const m = Z.ansicht === "licht" ? .16 : .27; B.az -= x * m; B.ho = klemm(B.ho + y * m, -170, 170); const g = Z.ansicht === "licht" ? [26, 3, 88] : [jetztHo(), -25, 65]; B.ho = klemm(B.ho, g[1] - g[0], g[2] - g[0]); wach(); };
  const gerade = () => { flug = { t: ruhig ? 1 : 0, von: jetztL || lageNun() }; Object.assign(B, { az: 0, ho: 0, ab: 1 }); schwung.x = schwung.y = 0; wach(); };
  lw.addEventListener("pointerdown", e => { fest = false; schwung.x = schwung.y = 0; infoZeigen(false); lw.setPointerCapture(e.pointerId); el.classList.add("dreht"); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); if (hand.size === 1) bewegt = 0; if (hand.size === 2) spreiz = weite(); wach(); });
  lw.addEventListener("pointermove", e => { const h = hand.get(e.pointerId); if (!h) return; const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp }); bewegt += Math.abs(x) + Math.abs(y);
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); } else { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); } });
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (e.timeStamp - h.t > 70 || hand.size) schwung.x = schwung.y = 0; if (!hand.size) el.classList.remove("dreht"); if (e.type === "pointerup" && bewegt < 8 && !hand.size) { if (e.timeStamp - tipp < 330) { gerade(); tipp = 0; } else tipp = e.timeStamp; } };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); fest = false; zoome(Math.exp(klemm(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => { const d = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key]; if (d) drehe(...d); else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else if (e.key === "0") gerade(); else if (e.key === " ") lauf(); else return; fest = false; e.preventDefault(); e.stopPropagation(); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); if (tot) return; lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });

  /* ---------- Beschriftung ---------- */
  let schilder = [];
  function schilderBauen() {
    const l = !Z.namen ? [] : Z.ansicht === "licht" ? ORTE.map(([t, a, b]) => ({ t, ort: ort(a, b, 1.004) })) : [["Sonne", () => [S.SONNE_X * O, -S.SONNE_R * O * 1.12, 0]], ["Erde", () => [0, -1.45, 0]], ["Magnetfeld", () => [-3, 3.1, 0]], ["Sonnenwind", () => [8.6, 1.2, 0]], ["Sonnensturm", () => [(S.front(T_()) + 7) * O, 0, 0]]].filter(([t]) => Z.ansicht === "wind" ? t !== "Sonnensturm" : Z.film < .06 ? t === "Sonne" : t !== "Sonnenwind" && (t !== "Sonnensturm" || Z.film < .3)).map(([t, wo]) => ({ t, wo }));
    const k = l.map(x => x.t).join(); if (k === schilder.k) return; $(".em-schilder").replaceChildren(); schilder = l.map(x => { const s = document.createElement("div"); s.className = "em-schild" + (x.ort ? " ort" : ""); s.style.opacity = 0; s.innerHTML = `<i>${x.t}</i>`; $(".em-schilder").append(s); return { ...x, s, breit: s.firstElementChild.offsetWidth }; }); schilder.k = k;
  }
  function schilderSetzen() {
    schilderBauen(); for (const { s, wo, ort: o, breit } of schilder) {
      if (o) v1.copy(o).applyMatrix4(dreht.matrixWorld); else v1.set(...wo()); let a = !o ? 1 : klemm((v2.copy(kam.position).sub(v1).normalize().dot(v1) - .08) * 8, 0, 1); if (!o && (flug || kam.position.length() < 4.5)) a = 0;
      v1.project(kam); if (v1.z > 1 || Math.abs(v1.x) > 1.05 || Math.abs(v1.y) > .9) a = 0; s.style.opacity = a; if (!a) continue; const b = o ? 6 : breit / 2 + 6; if (o) s.classList.toggle("links", (v1.x + 1) / 2 * W + breit + 20 > W); const { x: ax, y: ay, s: as } = filmAn ? abb : { x: 0, y: 0, s: 1 }; s.style.transform = `translate(${klemm((v1.x + 1) / 2 * W * as + ax, b, el.clientWidth - b).toFixed(1)}px,${((1 - v1.y) / 2 * H * as + ay).toFixed(1)}px)`;
    }
  }

  /* ---------- Bedienung ---------- */
  const SPIEL = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>', HALT = '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>', NACHT = [63, 71.5];
  const setzt = (e, t) => { if (e.textContent !== t) e.textContent = t; };
  function werte() {
    const a = Z.ansicht, t = T_(), z1 = $(".em-zeit span");
    regler.value = a === "wind" ? Z.wind : a === "sturm" ? Z.film : (Z.nacht - NACHT[0]) / (NACHT[1] - NACHT[0]); regler.setAttribute("aria-label", { wind: "Stärke des Sonnenwinds", sturm: "Ablauf des Sonnensturms", licht: "Uhrzeit in der Nacht" }[a]);
    const wert = a === "wind" ? (Z.wind < .25 ? "Das Magnetfeld lenkt den Sonnenwind um die Erde" : Z.wind < .6 ? "Starker Sonnenwind drückt das Magnetfeld zusammen" : "Sonnensturm: Das Magnetfeld wird stark verformt") : a === "sturm" ? (Z.laeuft && bereit && wartetAufFilm() ? "Der Film wird geladen …" : S.SATZ(t)) : (Z.sued ? "Südlicht" : "Nordlicht") + ", vom Weltall aus gesehen"; setzt($(".em-wert"), wert);
    setzt(z1, a === "licht" ? S.uhr(t) : ""); $(".em-zeit").hidden = a !== "licht"; regler.setAttribute("aria-valuetext", a === "wind" ? wert : wert + ", " + S.uhr(t));
    const k = $(".em-lauf"), n = a === "wind" ? "Erde drehen" : "Abspielen"; if (k.dataset.l !== String(Z.laeuft)) { k.dataset.l = Z.laeuft; k.innerHTML = Z.laeuft ? HALT : SPIEL; } k.setAttribute("aria-label", Z.laeuft ? "Anhalten" : n); start.hidden = !(a === "sturm" && !Z.laeuft && bereit && (Z.film < .001 || Z.film > .999));
  }
  function leiste() {
    const a = Z.ansicht, kn = (k, t, an) => `<button data-s="${k}" aria-pressed="${!!an}">${t}</button>`; el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a));
    $(".em-schalter").innerHTML = (a === "licht" ? kn("sued", "Südpol", Z.sued) + kn("linien", "Feldlinien", Z.linien) : "") + kn("namen", "Namen", Z.namen) + `<button class="mg-gerade" data-s="gerade">Zurücksetzen</button>`;
    info.innerHTML = INFO[a] + INFO_ECHT; werte(); messeRand();
  }
  const lauf = () => { fest = false; Z.laeuft = !Z.laeuft; if (Z.laeuft && Z.ansicht === "sturm") { if (Z.film >= .999) Z.film = 0; if (!filmKaputt) { Object.assign(B, { az: 0, ho: 0, ab: 1 }); flug = null; schwung.x = schwung.y = 0; } } werte(); wach(); };
  start.innerHTML = SPIEL; $(".em-lauf").onclick = start.onclick = lauf;
  regler.oninput = () => { fest = false; const v = +regler.value; if (Z.ansicht === "wind") Z.wind = v; else { Z.laeuft = false; if (Z.ansicht === "sturm") Z.film = v; else Z.nacht = misch(...NACHT, v); } werte(); wach(); };
  $(".em-oben").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.z) zurueck(b.dataset.z); else if (b.dataset.a) zeige(b.dataset.a); };
  function zeige(a) { fest = false; const alt = Z.ansicht; Z.ansicht = a; if (a === "sturm") Z.film = 0; Z.laeuft = !ruhig && a !== "sturm"; /* Der Sturm wartet auf den Abspielknopf: Liefe er schon, hielte ein Tipp darauf ihn an */ leiste(); gerade(); if (alt === "sturm" || a === "sturm") flug = null; }
  $(".em-schalter").onclick = e => { const k = e.target.closest("[data-s]")?.dataset.s; if (!k) return; fest = false; if (k === "gerade") return gerade(); Z[k] = !Z[k]; leiste(); $(`[data-s="${k}"]`)?.focus({ preventScroll: true }); if (k === "sued") gerade(); wach(); };
  const infoZeigen = an => { info.hidden = !an; $(".em-i").setAttribute("aria-expanded", an); };
  $(".em-i").onclick = () => infoZeigen(info.hidden); el.addEventListener("keydown", e => { if (e.key === "Escape") infoZeigen(false); });

  /* ---------- Zeichnen ---------- */
  let id = 0, vorher = 0, tot = false, dichte = 1, voll = 1, glatt = 16, still = false, fest = false, bereit = false, bilder = 0, rege = null, schluessel = "", seit = 0, groesse = "", seitWechsel = 0, vorherMs = 0, umsonst = 0, fertigGeregelt = false, mess = null;
  const wach = () => { if (!id && !tot && !still && !document.hidden) { vorher = 0; id = requestAnimationFrame(takt); } };
  function zielGroesse() {
    const w = Math.max(2, Math.round(W * dichte)), h = Math.max(2, Math.round(H * dichte)), k = w + "x" + h; if (k === groesse) return; groesse = k; R.setPixelRatio(dichte); R.setSize(W, H, false); zSzene.setSize(w, h); const f = .36; zLicht.setSize(Math.ceil(w * f), Math.ceil(h * f));
    let a = w >> 1, b = h >> 1; zSchein.forEach((z, i) => { a = Math.max(2, a >> 1); b = Math.max(2, b >> 1); z.setSize(a, b); zHoch[i]?.setSize(a, b); }); bandU.feld.value.set(w / 2, h / 2);
  }
  /* Rechteck um eine Kugel, damit die teuren Volumen nicht für das ganze Bild gerechnet werden */
  function ausschnitt(m, radius) {
    const w = zLicht.width, h = zLicht.height, q = v2.copy(m).applyMatrix4(kam.matrixWorldInverse), z = -q.z; let a = 0, b = 0, c = w, d = h;
    if (z > radius * 1.3) { const e = kam.projectionMatrix.elements, n = z - radius, xs = [], ys = []; for (const s of [-1, 1]) for (const t of [n, z + radius]) { xs.push((e[0] * (q.x + s * radius) / t - e[8]) * .5 + .5); ys.push((e[5] * (q.y + s * radius) / t - e[9]) * .5 + .5); } a = klemm(Math.floor(Math.min(...xs) * w) - 1, 0, w - 1); c = klemm(Math.ceil(Math.max(...xs) * w) + 1, a + 1, w); b = klemm(Math.floor(Math.min(...ys) * h) - 1, 0, h - 1); d = klemm(Math.ceil(Math.max(...ys) * h) + 1, b + 1, h); }
    zLicht.scissor.set(a, b, c - a, d - b); zLicht.scissorTest = true;
  }
  function male(dt = 0) {
    if (!fest) { zeit.value += dt; windU.uhr.value += dt * 5 * (Z.ansicht === "sturm" ? S.tempoBei(T_()) : misch(1, 1.5, Z.wind)); regenU.uhr.value += dt; }
    stelle(); blick(dt); zielGroesse(); const d = klemm(Math.min(W * 1.2, H) / 520, .75, 2.2) * dichte; feldU.dicke.value = 3.4 * d; windU.dicke.value = 1.5 * d; regenU.dicke.value = 3 * d; sternU.dichte.value = Math.max(1, dichte * klemm(Math.min(W, H) / 700, .75, 1.6));
    if (tot) return; const nahDran = kam.position.length() < 12;
    /* Muster des Polarlichts: je Bild ein Viertel erneuern, so kostet jedes Bild gleich viel */
    const ganz = dt === 0 || !bilder; zMuster.scissorTest = !ganz; zMuster.scissor.set(ganz ? 0 : bilder % 4 * 256, 0, ganz ? 1024 : 256, 256); male2(musterM, zMuster); szene.updateMatrixWorld(); R.setRenderTarget(zSzene); R.clear(); R.render(szene, kam);
    /* Volumen nur jedes zweite Bild, im Bereich, in dem sie liegen */
    if (!(bilder % 2) || dt === 0 || nahDran) { const lichtDa = kam.position.length() < 60, wolkeDa = wolkeU.kraft.value > .003; R.setRenderTarget(zLicht); R.clear(); if (wolkeDa) { ausschnitt(ball.position, wolkeU.hoch.value * 1.14); male2(wolkeM, zLicht); } if (lichtDa) { ausschnitt(v1.set(0, 0, 0), 1 + .067 * lichtU.ueber.value); male2(lichtM, zLicht); } zLicht.scissorTest = false; }
    /* Überstrahlen: gleich auf ein Viertel, dann drei Stufen kleiner und zurück */
    const tupfen = (von, nach, ab) => { kleinU.bild.value = von.texture; kleinU.px.value.set(1 / von.width, 1 / von.height); kleinU.ab.value = ab; male2(kleinM, nach); };
    kleinM.blending = T.AdditiveBlending; kleinM.transparent = true; R.setRenderTarget(zSchein[0]); R.clear(); tupfen(zSzene, zSchein[0], 1); tupfen(zLicht, zSchein[0], 1); for (let i = 1; i < 4; i++) { R.setRenderTarget(zSchein[i]); R.clear(); tupfen(zSchein[i - 1], zSchein[i], 0); }
    let oben = zSchein[3]; for (let i = 2; i >= 0; i--) { grossU.bild.value = zSchein[i].texture; grossU.bild2.value = oben.texture; grossU.px.value.set(1 / oben.width, 1 / oben.height); male2(grossM, zHoch[i]); oben = zHoch[i]; }
    male2(ausM, null); schilderSetzen(); bilder++;
  }
  /* meldet Bewegung und Stillstand der Ansicht; true, solange noch etwas aussteht */
  const r3 = x => Math.round(x * 1000) / 1000, lage = () => { const l = { ansicht: Z.ansicht, wind: r3(Z.wind), uhr: r3(Z.uhr), film: r3(Z.film), nacht: r3(Z.nacht), sued: Z.sued, namen: Z.namen, linien: Z.linien, az: r3(B.az), ho: r3(B.ho), ab: r3(B.ab) }; return l; };
  function melden(t) {
    const k = JSON.stringify(lage()); if (k !== schluessel || flug || Z.laeuft) { schluessel = k; seit = t; if (!rege) { if (rege === false) beiRege?.(); rege = true; } return true; }
    if (rege && t - seit < 160) return true; if (rege) { rege = false; beiRuhe?.(lage()); } return false;
  }
  /* Der Stand kann aus einer Sicherung oder einem Link kommen: nur bekannte Werte nehmen */
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    if (["wind", "sturm", "licht"].includes(l.ansicht)) Z.ansicht = l.ansicht; for (const [k, a, b] of [["wind", 0, 1], ["uhr", 0, 1e5], ["film", 0, 1], ["nacht", ...NACHT]]) if (zahl(l[k], a, b)) Z[k] = l[k]; for (const k of ["sued", "namen", "linien"]) if (typeof l[k] === "boolean") Z[k] = l[k];
    Z.laeuft = false; leiste(); Object.assign(B, { az: 0, ho: 0, ab: 1 }); if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, -170, 170)) B.ho = l.ho; if (zahl(l.ab, .08, 6)) B.ab = l.ab; flug = null; wach();
  }
  /* das Bild ohne Leisten, so wie es gerade zu sehen ist */
  const foto = async () => { dichte = voll; male(0); const d = dichte, o = Math.round(rand.o * d), h = Math.round((H - rand.o - rand.u) * d), c = document.createElement("canvas"); c.width = lw.width; c.height = h; c.getContext("2d").drawImage(lw, 0, -o); return new Promise((ok, nein) => c.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92)); };
  /* Läuft es nicht flüssig, wird die Auflösung kleiner, nie wieder größer: Das Hin und Her würde selbst ruckeln. Bringt kleiner nichts (etwa Bildschirm mit 30 Bildern je Sekunde), bleibt es */
  const kleinste = () => Math.min(voll, Math.sqrt(1.5e5 / (W * H)));
  function regeln() {
    if (fertigGeregelt || glatt < 21) return; if (vorherMs && glatt > vorherMs * .93) { if (++umsonst > 1) { fertigGeregelt = true; return; } } else umsonst = 0;
    if (dichte <= kleinste()) { fertigGeregelt = true; return; } vorherMs = glatt; dichte = Math.max(kleinste(), dichte * klemm(Math.sqrt(16 / glatt), .6, .88)); seitWechsel = 0;
  }
  /* Beim Laden: drei Bilder zeichnen, die Zeit nehmen und gleich mit der passenden Auflösung anfangen */
  function eichen() { const l = new Uint8Array(4), m = () => { male(0); gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, l); }; dichte = voll; m(); const t = performance.now(); m(); m(); const ms = (performance.now() - t) / 2; if (ms > 11) dichte = klemm(voll * Math.sqrt(11 / ms), kleinste(), voll); glatt = 16; seitWechsel = 0; }
  function takt(t) {
    id = 0; if (tot) return; const dt = vorher ? Math.min((t - vorher) / 1000, .1) : 0, ms = vorher ? t - vorher : 0; vorher = t;
    if (ms && ms < 3000) { glatt = misch(glatt, ms, .15); if (++seitWechsel > 12) regeln(); }
    if (Z.laeuft) { if (Z.ansicht === "wind") Z.uhr += dt * .5; else if (Z.ansicht === "sturm") { if (!wartetAufFilm() && !filmSoll()) Z.film = Math.min(Z.film + dt / FILM, 1); if (Z.film === 1) Z.laeuft = false; } else { Z.nacht += dt * .08; if (Z.nacht >= NACHT[1]) { Z.nacht = NACHT[1]; Z.laeuft = false; } } werte(); }
    if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { drehe(schwung.x * ms, schwung.y * ms); const b = Math.exp(-ms / 420); schwung.x *= b; schwung.y *= b; }
    if (bereit) filmHolen(); const soll = bereit && filmSoll(); if (filmAn && !soll && Z.laeuft) { Z.laeuft = false; werte(); } if (!soll && !v.paused) v.pause();
    if (soll) { filmAn = true; filmTakt(); werte(); } else { filmAn = false; if (bereit) male(dt); } el.classList.toggle("film", soll); if (tempo) messen(); if ((melden(t) || (!ruhig && !fest && !filmAn) || hand.size) && !document.hidden && !still) id = requestAnimationFrame(takt);
  }
  function messen() { if (!mess) { mess = document.createElement("div"); mess.className = "em-tempo"; el.append(mess); } mess.textContent = `${Math.round(1000 / glatt)} Bilder/s\nAuflösung ${lw.width}×${lw.height} (${Math.round(dichte / voll * 100)} %)`; }
  const messeRand = () => { rand.o = $(".em-oben").offsetHeight - 16; rand.u = $(".em-unten").offsetHeight - 20; };
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); const alt = voll; voll = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt((mobil ? .8e6 : 1.3e6) / (W * H))); dichte = dichte === alt ? voll : Math.min(dichte, voll); fertigGeregelt = false; vorherMs = 0; messeRand(); wach(); }); ro.observe(el);
  const io = new IntersectionObserver(e => { still = !e[0].isIntersecting; if (still) v.pause(); wach(); }); io.observe(el);
  const sicht = () => { if (document.hidden) v.pause(); wach(); }; document.addEventListener("visibilitychange", sicht);

  /* ---------- Dateien: alle vor dem ersten Bild, denn jedes Nachladen hält den Film an ---------- */
  const texturen = new Set(), fein = "2k", tagFein = schwach || mobil ? "2k" : "4k";
  async function bild(adresse, zu, farbe) {
    const r = await fetch(adresse); if (!r.ok) throw Error(adresse + " " + r.status); const b = await createImageBitmap(await r.blob(), { imageOrientation: "flipY", colorSpaceConversion: "none", premultiplyAlpha: "none" }); while (hand.size && !tot) await new Promise(f => setTimeout(f, 120)); if (tot) return b.close();
    const t = new T.Texture(b); t.flipY = false; t.format = farbe ? T.RGBAFormat : T.RedFormat; t.colorSpace = farbe ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = Math.min(2, R.capabilities.getMaxAnisotropy()); t.unpackAlignment = 1; t.needsUpdate = true;
    R.initTexture(t); b.close(); const alt = zu.value; zu.value = t; texturen.add(t); if (texturen.delete(alt)) alt.dispose(); wach();
  }
  const roh = async n => { const r = await fetch(HIER + n); if (!r.ok) throw Error(n + " " + r.status); return r.arrayBuffer(); };
  async function linienHolen() {
    const p = await roh("feldlinien.bin"), zeilen = 4 * 2 * NL * 2, a = new Int16Array(p, 0, zeilen * PUNKTE * 3), zu = new Uint8Array(p, a.byteLength), f = new Float32Array(zeilen * PUNKTE * 4); if (tot) return;
    for (let z = 0; z < zeilen; z++) for (let k = 0; k < PUNKTE; k++) { const i = z * PUNKTE + k; for (let j = 0; j < 3; j++) f[i * 4 + j] = a[i * 3 + j] / 32767 * 80; f[i * 4 + 3] = zu[z >> 1] ? 1 : a[(z * PUNKTE + PUNKTE - 1) * 3] / 32767 * 80 < -45 ? 0 : 3; }   // Art der Linie: 1 = geschlossen, 0 = in den Schweif, 3 = in den Sonnenwind
    const t = new T.DataTexture(f, PUNKTE, zeilen, T.RGBAFormat, T.FloatType); t.needsUpdate = true; netz.value = t; dinge.push(t);
  }
  async function sterneHolen() {
    const p = await roh("sterne.bin"), n = p.byteLength / 10, a = new Int16Array(p, 0, n * 3), f = new Uint8Array(p, n * 6); if (tot) return; const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(Float32Array.from(a, x => x / 32767), 3)); g.setAttribute("farbe", new T.BufferAttribute(Float32Array.from(f, x => x / 255), 4));
    const q = new T.Points(g, mat(G.STERN_E, G.STERN_F, sternU, { ...plus, depthTest: true })); q.frustumCulled = false; q.renderOrder = -4; szene.add(q); dinge.push(g, q.material);
  }
  const LISTE = [["erde-nacht", erdeU.nacht, 0, tagFein], ["erde-tag", erdeU.tag, 1, tagFein], ["erde-wolken", wolkenBild, 0, fein], ["erde-wasser", erdeU.wasser, 0, fein], ["sonne", sonneU.tag, 0, fein], ["erde-ost", erdeU.no, 0, fein], ["erde-nord", erdeU.nn, 0, fein]];
  /* alle Schattierer einmal klein zeichnen, solange noch „wird geladen“ dasteht: Sonst stockt der Film, wenn einer zum ersten Mal gebraucht wird */
  function aufwaermen() { stelle(); blick(0); const an = szene.children.map(x => x.visible); szene.children.forEach(x => { x.visible = true; }); const k = lichtU.kraft.value; male2(musterM, zMuster); R.setRenderTarget(zSchein[3]); R.render(szene, kam); male2(wolkeM, zSchein[3]); male2(lichtM, zSchein[3]); szene.children.forEach((x, i) => { x.visible = an[i]; }); lichtU.kraft.value = k; }
  const fertig = (async () => {
    try { await Promise.all([linienHolen(), sterneHolen(), bild(HIER + "milchstrasse.webp", himmelU.bild, 1), ...LISTE.map(([n, z, f, s]) => bild(`${BILDER}${n}-${s}.webp`, z, f))]); } catch (e) { if (tot) return false; console.error(e); lade.textContent = "Die Daten für das Modell konnten nicht geladen werden."; return false; }
    if (tot) return false; aufwaermen(); eichen(); lade.hidden = true; bereit = true; el.dataset.stand = "fein"; filmHolen(); werte(); wach(); return true;
  })();
  W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); leiste(); if (stand) wieder(stand); else Z.laeuft = !ruhig; werte();

  return { el, Z, fertig, male, lage, wieder, foto, zeige, film: () => ({ an: filmAn, da: filmDa, kaputt: filmKaputt, art: filmArt }), filmbild: (art, f, t, d) => { Object.assign(Z, { ansicht: "sturm", film: f, laeuft: false }); Object.assign(B, { az: 0, ho: 0, ab: 1 }); flug = null; dichte = d; imRahmen(art, () => { zeit.value = regenU.uhr.value = t; windU.uhr.value = t * 5; male(0); }); return lw; }, halt: () => { Z.laeuft = false; v.pause(); fest = true; schwung.x = schwung.y = 0; werte(); }, setze: (o, b) => { Object.assign(Z, o); if (b) Object.assign(B, b); flug = null; leiste(); wach(); }, bilder: () => bilder, fein: () => { dichte = voll; fertigGeregelt = true; }, steh: an => { still = an; if (an) { cancelAnimationFrame(id); id = 0; } else wach(); },
    uhr: t => { zeit.value = t; regenU.uhr.value = t; windU.uhr.value = t * 5; }, pruefe: () => { stelle(); return { pol: pol.toArray(), tilt: linienU.tilt.value, s: linienU.s.value, ort: (a, b) => ort(a, b).applyMatrix4(dreht.matrixWorld).toArray(), mittag: mittag.toArray(), abend: abend.toArray(), kam: kam.position.toArray(), hdr }; },
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", sicht); v.onerror = v.onseeked = v.onended = v.onloadeddata = null; v.pause(); v.removeAttribute("src"); v.load(); if (filmUrl) URL.revokeObjectURL(filmUrl); texturen.forEach(t => t.dispose()); dinge.forEach(d => d.dispose()); [zSzene, zLicht, zMuster, ...zSchein, ...zHoch].forEach(z => z.dispose()); kugel.dispose(); leer.dispose(); schwarz.dispose(); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
/* three-klein kennt nur Matrix4; für 3×3 genügt, was three beim Hochladen liest */
function Matrix3() { this.isMatrix3 = true; this.elements = [1, 0, 0, 0, 1, 0, 0, 0, 1]; this.set = (a, b, c, d, e, f, g, h, i) => { this.elements = [a, d, g, b, e, h, c, f, i]; return this; }; }
