/* 3D-Modell „Eine Bohne wächst“.  bohne(feld) baut es in ein beliebig großes Feld und gibt { weg, lage, foto, … } zurück (Anleitung: plan/MODELLE.md).

   Ein Regler führt vom Samen (Tag 0) bis zu den reifen Hülsen (Tag 100). Der Boden ist aufgeschnitten, und zwar immer zur Kamera hin: Beim Drehen
   bleibt der Blick auf die Wurzeln frei. Dafür schreibt die Schnittfläche keine Tiefe, Wurzeln dahinter scheinen durch und werden nach hinten dunkler.
   Die Kamera geht mit dem Wachsen zurück (Tabelle BLICK). Gerechnet wird die Pflanze in pflanze.js, gezeichnet nur, wenn sich etwas ändert. */
import * as T from "../three-klein.js";
import { Netz, wachse, wurzeln, tagVon, reglerVon, kurve, phase, PHASEN, zufall, klemme, misch, stufe, ENDE } from "./pflanze.js";
import { erde, kruemel, wurzel, wurzelTiefe, haare, schale, STEINE } from "./glsl.js";
import * as Bild from "./bilder.js";

const RAD = Math.PI / 180, HINTERGRUND = 0x0a1626, R0 = 15, TIEF = 26, DAUER = 48000;
const weich = t => t * t * (3 - 2 * t);
/* Tag → unterer Rand, oberer Rand, halbe Breite, Mitte zur Seite (cm) */
const BT = [0, 3, 5, 7, 9, 13, 20, 31, 42, 58, 74, ENDE], BLICK = [[-5, -6.4, -8.4, -10, -11.5, -14.5, -19.5, -25, -27, -27, -27, -27], [1, 1, 1.4, 3.6, 7.6, 12.5, 21, 31, 36, 36, 35, 33], [1.9, 2, 2.3, 3, 4.6, 7.5, 11.5, 15.5, 16.5, 16.5, 16.5, 16], [.5, .45, .3, .2, .1, 0, 0, 0, 0, 0, 0, 0]].map(y => kurve(BT, y));
const zeichen = d => `<svg class="z" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, p = d => `<path d="${d}"/>`;
const BILD = {
  start: zeichen('<path class="v" d="M8 5v14l11-7z"/>'), stopp: zeichen('<path class="v" d="M7 5h4v14H7zM13 5h4v14h-4z"/>'),
  namen: zeichen('<circle class="v" cx="5" cy="17" r="2.200"/>' + p("M6.500 15.500 11 9h10M11 5h8")), offen: zeichen(p("M12 12.500C6 14.500 3 11 4 7.500S10 4 12 8c2-4 7-4 8-.5s-2 7-8 5zM12 12.500V20")), lineal: zeichen(p("M8 2h8v20H8zM8 6h4M8 10h3M8 14h4M8 18h3")), info: zeichen('<circle cx="12" cy="12" r="9"/>' + p("M12 11v5M12 7.700v.1")),
};
const TITEL = { namen: "Namen", offen: "In die Bohne schauen", lineal: "Lineal", info: "Erklärung" };

export function bohne(feld, { stand = null, beiRege = null, beiRuhe = null } = {}) {
  const el = document.createElement("div"); el.className = "bo";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Wachsende Bohne mit Blick unter die Erde. Pfeiltasten drehen."></canvas><div class="bo-namen"><svg aria-hidden="true"></svg></div>
    <div class="bo-schalter">${Object.entries(TITEL).map(([k, t]) => `<button data-s="${k}" aria-label="${t}" title="${t}" ${k === "info" ? "" : 'aria-pressed="false"'}>${BILD[k]}</button>`).join("")}</div>
    <div class="bo-unten"><div class="bo-wert"></div><div class="bo-regler"><button class="bo-lauf" aria-label="Wachsen lassen">${BILD.start}</button><input type="range" min="0" max="1" step="0.001" value="0" aria-label="Tage seit der Aussaat"></div></div>
    <div class="bo-info" hidden><button data-zu aria-label="Schließen">×</button><p>Das ist eine Buschbohne. Die ersten Tage dauern am Regler länger, weil da so viel geschieht.</p><p>In der Bohne liegt der Keimling schon bereit. Er lebt zuerst vom Vorrat in den beiden dicken Keimblättern. Sind die Laubblätter da, fallen die leeren Keimblätter ab.</p><p>Bei der Feuerbohne ist das anders: Ihre Keimblätter bleiben in der Erde.</p><p>Die Tage sind ungefähre Werte. Wie schnell eine Bohne wächst, hängt von Wärme, Wasser, Licht und Sorte ab.</p><p>An den Wurzeln sitzen Knöllchen. Bakterien darin holen Stickstoff aus der Luft, das düngt die Bohne.</p><p>Rohe Bohnen sind giftig, erst Kochen macht sie essbar.</p></div><div class="bo-lade" hidden></div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), regler = $("input"), lade = $(".bo-lade"), namen = $(".bo-namen"), svg = $(".bo-namen svg"), zeile = $(".bo-wert"), ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let R; try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.hidden = false; lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".bo-unten").hidden = $(".bo-schalter").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.setClearColor(HINTERGRUND, 1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;

  /* ---------- Szene ---------- */
  const weg = new Set(), merke = x => { weg.add(x); return x; }, szene = new T.Scene(), kam = new T.PerspectiveCamera(26, 1, .1, 500);
  szene.add(new T.HemisphereLight(0xf4f8ff, 0x8a7a66, 1.75));
  const licht = new T.DirectionalLight(0xfff1d8, 2.5); licht.castShadow = true; licht.shadow.mapSize.set(2048, 2048); licht.shadow.radius = 5; licht.shadow.intensity = .62; szene.add(licht, licht.target);
  const bild = (c, farbe) => { const t = merke(new T.CanvasTexture(c)); if (farbe) t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.minFilter = T.LinearMipmapLinearFilter; return t; };
  const rau = merke(new T.DataTexture(Bild.rauschen(), 256, 256, T.RGBAFormat, T.UnsignedByteType)); rau.wrapS = rau.wrapT = T.RepeatWrapping; rau.minFilter = rau.magFilter = T.LinearFilter; rau.needsUpdate = true;
  const z = zufall(8), steine = Array.from({ length: STEINE }, (_, i) => { const a = z() * 6.283, r = 2 + Math.sqrt(z()) * 12; return new T.Vector4(Math.cos(a) * r, -1.6 - z() * 23, Math.sin(a) * r, .45 + z() * z() * 1.5); });
  const U = { rau: { value: rau }, schnitt: { value: new T.Vector2(0, 1) }, huegel: { value: 0 }, tag: { value: 0 }, riss: { value: 0 }, welk: { value: 0 }, steine: { value: steine } };

  /* Boden: Oberfläche, Rand und die Schnittfläche, die sich mit der Kamera dreht */
  const erdstoff = art => merke(erde(new T.MeshStandardMaterial({ roughness: 1 }), U, art));
  function scheibe() { const pos = [], nor = [], idx = [], ringe = 34, ecken = 96; for (let j = 0; j <= ringe; j++) for (let i = 0; i < ecken; i++) { const r = R0 * (j / ringe) ** 1.4, a = i / ecken * 2 * Math.PI; pos.push(Math.cos(a) * r, 0, Math.sin(a) * r); nor.push(0, 1, 0); if (j < ringe) { const k = j * ecken + i, n = j * ecken + (i + 1) % ecken; idx.push(k, n, k + ecken, n, n + ecken, k + ecken); } } return geo(pos, nor, idx); }
  function geo(pos, nor, idx) { const g = merke(new T.BufferGeometry()); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setIndex(idx); return g; }
  const mantel = merke(new T.CylinderGeometry(R0, R0, TIEF, 96, 1, true)); mantel.translate(0, -TIEF / 2, 0); const flaeche = merke(new T.PlaneGeometry(R0 * 2, TIEF, 160, 1)); flaeche.translate(0, -TIEF / 2, 0);
  const schnittStoff = erdstoff("schnitt"); schnittStoff.depthWrite = false; const schnitt = new T.Mesh(flaeche, schnittStoff); schnitt.renderOrder = -2;
  for (const m of [new T.Mesh(scheibe(), erdstoff("oben")), new T.Mesh(mantel, erdstoff("rand")), schnitt]) { m.receiveShadow = true; m.frustumCulled = false; szene.add(m); }
  { /* Krümel */
    const pos = [], nor = [], mi = [], idx = [], kugel = new T.SphereGeometry(1, 6, 4), kp = kugel.attributes.position.array, kn = kugel.attributes.normal.array, ki = kugel.index.array;
    for (let k = 0; k < 420; k++) { const nah = k < 110, r = nah ? .25 + z() * 1.9 : 1.5 + Math.sqrt(z()) * (R0 - 1.9), a = z() * 6.283, g = nah ? .05 + z() * .13 : .06 + z() * z() * .34, n = pos.length / 3, w = [1, .7, 1].map(x => x * (.75 + z() * .5)), ph = z() * 9; for (let i = 0; i < kp.length; i += 3) { const f = g * (1 + .22 * Math.sin(kp[i] * 5 + ph) * Math.cos(kp[i + 2] * 4 + ph)); pos.push(kp[i] * f * w[0], kp[i + 1] * f * w[1], kp[i + 2] * f * w[2]); nor.push(kn[i], kn[i + 1], kn[i + 2]); mi.push(Math.cos(a) * r, g, Math.sin(a) * r); } for (const i of ki) idx.push(n + i); }
    kugel.dispose(); const g = geo(pos, nor, idx); g.setAttribute("mitte", new T.Float32BufferAttribute(mi, 3)); const m = new T.Mesh(g, merke(kruemel(new T.MeshStandardMaterial({ color: 0x4b3726, roughness: 1 }), U))); m.frustumCulled = false; m.receiveShadow = true; szene.add(m);
  }
  /* Wurzeln */
  const W0 = wurzeln(); {
    const g = merke(new T.BufferGeometry()); g.setAttribute("position", new T.BufferAttribute(W0.pos, 3)); g.setAttribute("normal", new T.BufferAttribute(W0.nor, 3)); g.setAttribute("w", new T.BufferAttribute(W0.w, 4)); g.setIndex(W0.idx);
    const m = new T.Mesh(g, merke(wurzel(new T.MeshStandardMaterial({ roughness: .8 }), U))); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; m.renderOrder = -1; m.customDepthMaterial = merke(new T.ShaderMaterial({ ...wurzelTiefe, uniforms: U })); szene.add(m);
    const h = merke(new T.BufferGeometry()); h.setAttribute("position", new T.Float32BufferAttribute(W0.haare.pos, 3)); h.setAttribute("weg", new T.Float32BufferAttribute(W0.haare.nor, 3)); h.setAttribute("tg", new T.Float32BufferAttribute(W0.haare.w, 1));
    const l = new T.LineSegments(h, merke(new T.ShaderMaterial({ ...haare, uniforms: U, transparent: true, depthWrite: false }))); l.frustumCulled = false; szene.add(l);
  }
  /* Pflanze: vier Netze, für jeden Tag neu gefüllt */
  const [adern, hoehe] = Bild.blatt(), haut = bild(Bild.sprenkel(), true), normal = bild(Bild.normalen(hoehe, 3.2)); normal.colorSpace = T.NoColorSpace;
  const netze = { gruen: new Netz(15200), blatt: new Netz(5400), schale: new Netz(760), samen: new Netz(8300) }, stoffe = {
    gruen: new T.MeshStandardMaterial({ vertexColors: true, roughness: .62, side: T.DoubleSide }), blatt: new T.MeshStandardMaterial({ vertexColors: true, map: bild(adern, true), normalMap: normal, roughness: .6, side: T.DoubleSide, emissive: 0x22360f }),
    schale: schale(new T.MeshStandardMaterial({ map: haut, roughness: .38, side: T.DoubleSide }), U), samen: new T.MeshStandardMaterial({ map: haut, roughness: .38 }) };
  const gitter = {}; for (const [k, n] of Object.entries(netze)) {
    const g = merke(new T.BufferGeometry()); g.setAttribute("position", new T.BufferAttribute(n.pos, 3)); g.setAttribute("normal", new T.BufferAttribute(n.nor, 3)); if (stoffe[k].vertexColors) g.setAttribute("color", new T.BufferAttribute(n.far, 3)); const m = new T.Mesh(g, merke(stoffe[k])); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; szene.add(m); gitter[k] = { g, m };
  }
  /* Lineal, steht rechts hinter der Pflanze */
  const CM = 40, holz = new T.Mesh(merke(new T.PlaneGeometry(3, CM)), new T.MeshStandardMaterial({ roughness: .7 })); holz.geometry.translate(0, CM / 2, 0); holz.visible = false; holz.receiveShadow = true; merke(holz.material); szene.add(holz);
  function linealBild() { holz.material.map?.dispose(); holz.material.map = bild(Bild.lineal(CM), true); holz.material.needsUpdate = true; }

  /* ---------- Zustand ---------- */
  const Z = { p: 0, namen: false, offen: false, lineal: false }; let B = { az: -14, ho: 13, ab: 1 }, laeuft = false, auf = 0, orte = {}, gebaut = "", reglerZiel = null;
  const tag = () => tagVon(Z.p);
  function baue() {
    const d = tag(), k = d.toFixed(4) + "|" + auf.toFixed(3); if (k === gebaut) return; gebaut = k; orte = wachse(netze, d, weich(auf));
    for (const [n, { g }] of Object.entries(gitter)) { const q = netze[n]; for (const a of ["position", "normal", "color"]) if (g.attributes[a]) g.attributes[a].needsUpdate = true; if (!g.index) { g.setAttribute("uv", new T.BufferAttribute(q.uv, 2)); g.setIndex(q.idx); } }
    gitter.samen.m.visible = d > 88; U.tag.value = d; U.riss.value = stufe(2.2, 3, d) * .1 + stufe(3, 5.4, d) * .3; U.welk.value = stufe(6, 16, d); U.huegel.value = .42 * stufe(4.9, 6.2, d) * (1 - .75 * stufe(8, 14, d));
    const i = phase(d), t = Math.floor(d + .05), cm = Math.round(orte.hoehe); zeile.innerHTML = `<b>${t === 0 ? "Aussaat" : "Tag " + t}${Z.lineal && cm > 0 ? ` · ${cm} cm` : ""}</b>${auf > .5 ? "So sieht es in der Bohne aus." : PHASEN[i][1]}`; regler.setAttribute("aria-valuetext", `Tag ${t}: ${PHASEN[i][1]}`);
  }
  /* Bohne wieder zu: Der Blick geht zurück, sonst wäre die große Pflanze später abgeschnitten */
  const zu = () => { if (!Z.offen) return; Z.offen = false; if (B.ab < 1) fliege({ ...B, ab: 1 }); };
  function setze(p) { Z.p = klemme(p); if (Z.offen && Z.p > .1) { zu(); schalter(); } if (document.activeElement !== regler || laeuft || +regler.value !== Z.p) regler.value = Z.p; neu(); }
  function spiele(an) { if (an && Z.p >= 1) Z.p = 0; if (an) { zu(); auf = 0; } laeuft = an; reglerZiel = null; const b = $(".bo-lauf"); b.innerHTML = an ? BILD.stopp : BILD.start; b.setAttribute("aria-label", an ? "Anhalten" : "Wachsen lassen"); schalter(); neu(); }
  function schalter() { el.querySelectorAll("[data-s]").forEach(b => { if (b.dataset.s !== "info") b.setAttribute("aria-pressed", !!Z[b.dataset.s]); }); namen.hidden = !Z.namen; holz.visible = Z.lineal; if (Z.lineal && !holz.material.map) linealBild(); gebaut = ""; }
  $(".bo-schalter").onclick = e => { const s = e.target.closest("button")?.dataset.s; if (!s) return; const i = $(".bo-info"); if (s === "info") { i.hidden = !i.hidden; return; } i.hidden = true;
    if (s === "offen" && Z.offen) zu(); else Z[s] = !Z[s]; if (s === "offen" && Z.offen) { if (laeuft) spiele(false); Z.offen = true; if (Z.p > .08) reglerZiel = 0; fliege({ az: 0, ho: 8, ab: .62 }); } schalter(); neu(); };
  $("[data-zu]").onclick = () => { $(".bo-info").hidden = true; };
  $(".bo-lauf").onclick = () => spiele(!laeuft);
  regler.addEventListener("input", () => { if (laeuft) spiele(false); reglerZiel = null; setze(+regler.value); });
  regler.addEventListener("keydown", e => { const q = { ArrowLeft: -.01, ArrowDown: -.01, ArrowRight: .01, ArrowUp: .01, PageUp: .1, PageDown: -.1 }[e.key]; if (!q) return; e.preventDefault(); e.stopPropagation(); if (laeuft) spiele(false); reglerZiel = null; setze(Z.p + q); });

  /* ---------- Drehen und Zoomen (wie ../stellenwerte) ---------- */
  let W = 1, H = 1, flug = null, schwung = { x: 0, y: 0 }, spreiz = 0, bewegt = 0, tippZeit = 0; const hand = new Map();
  const grenzen = () => { B.ab = klemme(B.ab, .22, 1.8); B.ho = klemme(B.ho, 1, 75); };
  const fliege = (zu, ms = 800) => { flug = { von: { ...B }, zu: { ...zu }, t: 0, ms: ruhig ? 1 : ms }; flug.zu.az = B.az + ((zu.az - B.az + 540) % 360 + 360) % 360 - 180; schwung.x = schwung.y = 0; neu(); };
  const drehe = (x, y) => { const m = Math.min(.45, 260 / H); B.az -= x * m; B.ho += y * m; grenzen(); neu(); }, zoome = f => { flug = null; B.ab *= f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { lw.setPointerCapture(e.pointerId); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); schwung.x = schwung.y = 0; if (hand.size === 1) bewegt = 0; if (hand.size === 2) spreiz = weite(); });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) return; const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); bewegt += Math.abs(x) + Math.abs(y); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp });
    if (hand.size === 1 && bewegt < 6) return; flug = null; el.classList.add("dreht");
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); return; }
    if (hand.size === 1) { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (!hand.size) el.classList.remove("dreht"); if (e.timeStamp - h.t > 70 || hand.size || bewegt < 6) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 6 && !hand.size) { if (e.timeStamp - tippZeit < 330) { fliege({ az: -14, ho: 13, ab: 1 }); tippZeit = 0; } else tippZeit = e.timeStamp; } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(klemme(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => { const q = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key]; if (q) { flug = null; drehe(...q); } else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else return; e.preventDefault(); e.stopPropagation(); });
  lw.addEventListener("webglcontextlost", e => { if (tot) return; e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });

  /* ---------- Blick ---------- */
  const rand = { o: 0, u: 0, r: 0, l: 0 }, v1 = new T.Vector3(), rechts = new T.Vector3(), v2 = new T.Vector3();
  function blick() {
    const d = tag(), [u, o, b, x] = BLICK.map(f => f(d)), f = Math.tan(kam.fov * RAD / 2), frei = Math.max(H - rand.o - rand.u, H * .3), breit = Math.max(W - rand.l - rand.r, W * .5), a = B.az * RAD, h = B.ho * RAD, ort = misch(4.2, 13.500, stufe(6, 30, d)), halb = Z.lineal ? Math.max(b, ort + 1.7) : b;
    const r = Math.max((o - u) / 2 / (f * frei / H), halb / (f * breit / H)) * 1.03, q = r * B.ab, my = (o + u) / 2;
    /* näher herangeholt: der Blick wandert dorthin, wo gerade etwas geschieht */
    const nah = stufe(1, .3, B.ab), ziel = v1.set(x * Math.cos(a), misch(my, d < 6 ? -2.6 : d < 40 ? misch(2, o * .55, stufe(6, 30, d)) : o * .55, nah), -x * Math.sin(a));
    kam.position.set(Math.cos(h) * Math.sin(a), Math.sin(h), Math.cos(h) * Math.cos(a)).multiplyScalar(q).add(ziel); kam.lookAt(ziel); kam.aspect = W / H; kam.setViewOffset(W, H, (rand.r - rand.l) / 2, (rand.u - rand.o) / 2, W, H); kam.near = q * .05; kam.far = q * 4 + 80; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    U.schnitt.value.set(Math.sin(a), Math.cos(a)); schnitt.rotation.y = a; rechts.set(Math.cos(a), 0, -Math.sin(a));
    const g = klemme((o - u) / 34, .16, 1); holz.position.copy(rechts).multiplyScalar(ort).addScaledVector(v1.set(Math.sin(a), 0, Math.cos(a)), -.15); holz.rotation.y = a;
    /* Licht kommt immer von links vorn, sonst läge die Schnittfläche im Dunkeln */
    const s = (o - u) * .62 / Math.max(1, .55 / Math.max(B.ab, .3)); licht.target.position.set(0, nah > .5 ? ziel.y : my, 0); licht.position.copy(licht.target.position).addScaledVector(rechts, -s * 1.5).addScaledVector(v1.set(Math.sin(a), 0, Math.cos(a)), s * 1.9); licht.position.y += s * 1.9; const L = licht.shadow.camera; Object.assign(L, { left: -s, right: s, top: s, bottom: -s, near: s * .3, far: s * 6 }); L.updateProjectionMatrix(); licht.shadow.normalBias = .012 * g + s * .0006; licht.shadow.bias = -.0006;
  }

  /* ---------- Namen ---------- */
  function wurzelOrt(d, von) { const { g, gb } = W0.orte.haupt; let i = gb.findIndex(t => t > d); if (i < 0) i = gb.length; return g[Math.max(1, Math.floor(i * von))].p; }
  /* was der Kamera am nächsten ist, wird am wenigsten verdeckt */
  const vorn = l => l.reduce((a, b) => !a || kam.position.distanceToSquared(v1.set(...b)) < kam.position.distanceToSquared(v2.set(...a)) ? b : a, null);
  function schilder() {
    const d = tag(), l = [], dazu = (t, q) => q && l.push([t, q]);
    if (auf > .5) { dazu("Keimling", orte.keimling); dazu("Keimblatt", orte.keimblatt2); }
    else if (d < 4.8) dazu("Samenschale", orte.schale);
    if (d > 2.9) dazu(d < 14 ? "Keimwurzel" : "Hauptwurzel", wurzelOrt(d, .55)); if (d > 4 && d < 8.4) dazu("Wurzelhaare", wurzelOrt(d, .86));
    if (d > 9) { const { g, gb } = W0.orte.seite, i = gb.findLastIndex(t => t < d); if (i > 2) dazu("Seitenwurzel", g[Math.floor(i * .7)].p); } if (d > 26) dazu("Knöllchen", vorn(W0.orte.knollen.filter(k => d > k.t + 6).map(k => k.p)));
    if (d > 4.7 && d < 16) dazu("Keimstängel", d < 7 ? orte.bogen : orte.keimstaengel); if (d >= 5 && d < 18.3) dazu("Keimblatt", orte.keimblatt || orte.keimblatt2);
    if (d > 9.4) dazu("Laubblatt", vorn(orte.laubblaetter) || orte.laubblatt1); if (d >= 16) dazu("Stängel", orte.staengel); if (d < 54) dazu("Blüte", vorn(orte.blueten)); if (d > 53) dazu("Hülse", vorn(orte.samen.length ? orte.huelsen.filter(h => !orte.samen.some(s => Math.hypot(s[0] - h[0], s[1] - h[1], s[2] - h[2]) < 2)) : orte.huelsen)); dazu("neue Bohne", vorn(orte.samen));
    return l;
  }
  const texte = [];
  function schilderSetzen() {
    if (!Z.namen) return; const l = schilder().map(([t, q]) => { v1.set(...q).project(kam); return { t, x: (v1.x + 1) / 2 * W, y: (1 - v1.y) / 2 * H }; }).filter(s => s.x > 0 && s.x < W && s.y > 0 && s.y < H);
    v1.set(0, 0, 0).project(kam); const mx = (v1.x + 1) / 2 * W; while (texte.length < l.length) { const s = document.createElement("span"); namen.append(s); texte.push(s); } texte.forEach((s, i) => { s.hidden = i >= l.length; if (l[i] && s.textContent !== l[i].t) s.textContent = l[i].t; });
    l.forEach((s, i) => { s.el = texte[i]; s.b = s.el.offsetWidth; s.h = s.el.offsetHeight; }); l.sort((a, b) => a.x - b.x); const halb = Math.ceil(l.length / 2); l.forEach((s, i) => { s.s = s.x < mx - 20 && i < halb + 1 ? -1 : s.x > mx + 20 && i >= halb - 1 ? 1 : i < halb ? -1 : 1; });
    const ab = Math.min(W * .3, H * .34), oben = rand.o + 6, unten = H - rand.u - 8; let pf = "";
    for (const s of [-1, 1]) { const q = l.filter(a => a.s === s).sort((a, b) => a.y - b.y); let y = -1e9; for (const a of q) { a.ty = Math.max(a.y, y, oben + a.h / 2); y = a.ty + a.h + 4; } y = unten; for (const a of q.reverse()) { a.ty = Math.min(a.ty, y - a.h / 2); y = a.ty - a.h / 2 - 4; }
      for (const a of q) { const x = s < 0 ? klemme(Math.min(mx - ab, a.x - 26), a.b + rand.l + 4, W) : klemme(Math.max(mx + ab, a.x + 26), 0, W - a.b - rand.r - 4); a.el.style.transform = `translate(${(s < 0 ? x - a.b : x).toFixed(1)}px,${(a.ty - a.h / 2).toFixed(1)}px)`; pf += `<path d="M${(x - s * 6).toFixed(1)} ${a.ty.toFixed(1)}L${a.x.toFixed(1)} ${a.y.toFixed(1)}"/><circle cx="${a.x.toFixed(1)}" cy="${a.y.toFixed(1)}" r="3"/>`; } }
    svg.innerHTML = pf;
  }

  /* ---------- Zeichnen nur bei Bedarf ---------- */
  let id = 0, tot = false, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, gesetzt = 0, langsam = 0, schnell = 0, bilder = 0, regt = null, ruheBei = "";
  function neu() { if (!id && !tot) id = requestAnimationFrame(schritt); }
  const setzeDichte = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot) return; const lief = zuletzt > 0, dt = lief ? Math.min(t - zuletzt, 60) : 16; zuletzt = t; let rege = hand.size > 0;
    if (laeuft) { rege = true; setze(Z.p + dt / DAUER); if (Z.p >= 1) spiele(false); }
    if (reglerZiel !== null) { rege = true; const w = ruhig ? 1 : 1 - Math.exp(-dt / 220), n = misch(Z.p, reglerZiel, w); const zu = reglerZiel; setzeStill(Math.abs(n - zu) < .002 ? zu : n); if (Z.p === zu) reglerZiel = null; }
    const ziel = Z.offen && Z.p <= .1 ? 1 : 0; if (auf !== ziel) { rege = true; auf = ruhig ? ziel : klemme(auf + Math.sign(ziel - auf) * dt / (ziel ? 1100 : 500)); }
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); for (const s of ["az", "ho", "ab"]) B[s] = misch(flug.von[s], flug.zu[s], w); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 320); schwung.x *= b; schwung.y *= b; }
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 24) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.5, dichte * .82); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    male(rege);
    if (rege) { if (!regt) { regt = true; beiRege?.(); } neu(); } else { zuletzt = 0; if (gesetzt < voll) male(false); if (beiRuhe) { const l = lage(), k = JSON.stringify(l); if (regt !== false || k !== ruheBei) { regt = false; ruheBei = k; beiRuhe(l); } } else regt = false; }
  }
  const setzeStill = p => { Z.p = klemme(p); regler.value = Z.p; };
  function male(rege) { setzeDichte(rege ? Math.min(dichte, voll) : voll); baue(); blick(); szene.updateMatrixWorld(); R.render(szene, kam); schilderSetzen(); bilder++; }

  /* Was gerade zu sehen ist. wieder() prüft jeden Wert, weil der Stand aus einer Sicherung oder einem Link kommen kann */
  const r3 = x => Math.round(x * 1000) / 1000, lage = () => ({ p: r3(Z.p), namen: Z.namen, offen: Z.offen, lineal: Z.lineal, az: r3(B.az), ho: r3(B.ho), ab: r3(B.ab) });
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    if (zahl(l.tag, 0, ENDE)) Z.p = reglerVon(l.tag); if (zahl(l.p, 0, 1)) Z.p = l.p; for (const k of ["namen", "offen", "lineal"]) if (typeof l[k] === "boolean") Z[k] = l[k]; if (Z.p > .1) Z.offen = false; auf = Z.offen ? 1 : 0;
    if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, 0, 90)) B.ho = l.ho; if (zahl(l.ab, .01, 10)) B.ab = l.ab; grenzen(); regler.value = Z.p;
  }
  const halt = () => { if (laeuft) spiele(false); reglerZiel = null; schwung.x = schwung.y = 0; };
  const foto = () => { halt(); male(false); return new Promise((ok, nein) => lw.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92)); };
  function messe() { const s = $(".bo-schalter"), quer = getComputedStyle(s).flexDirection === "row"; rand.o = quer ? s.offsetHeight + 10 : 8; rand.u = $(".bo-unten").offsetHeight + 4; rand.r = quer ? 4 : s.offsetWidth + 8; rand.l = quer ? 4 : Math.min(rand.r, W * .05); }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(3.6e6 / (W * H))); dichte = voll; gesetzt = 0; baue(); messe(); male(false); neu(); });
  wieder(stand); schalter(); ro.observe(el);
  document.fonts?.load("800 40px Nunito", "1").then(() => { if (!tot) { if (holz.material.map) linealBild(); messe(); neu(); } }).catch(() => {});

  return { el, Z, B: () => B, lage, wieder: l => { halt(); wieder(l); schalter(); neu(); }, foto, halt, setze: p => { halt(); setze(p); }, tag, orte: () => orte, ruht: () => !id, bilder: () => bilder,
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); weg.forEach(x => x.dispose()); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
