/* 3D-Modell „Körpernetze“.  koerpernetze(feld, { tempo }) baut es in ein beliebig großes Feld und gibt { weg, setze, … } zurück.

   Vier Ansichten: Körper (sechs Körper auf- und zufalten), Würfelnetze (alle elf), Selbst bauen (Quadrate legen, falten, alle elf finden), Rätsel.
   Antippen klappt eine einzelne Fläche, der Regler faltet alles zugleich, Ziehen dreht, zwei Finger zoomen.
   Maße: Einheit = ein Kästchen der Matte. Das Netz liegt auf y = 0 und faltet sich nach oben, seine Unterseite wird außen.
   Die Pappe ist an jeder Kante auf Gehrung geschnitten, deshalb schließen die Körper ohne Lücke. Mantel von Zylinder und Kegel
   werden ohne Dehnung gebogen: Jeder Zwischenstand ließe sich mit echtem Papier legen.
   Gezeichnet wird nur, wenn sich etwas ändert; in Bewegung sinkt bei Bedarf die Auflösung (wie bei ../erde-mond). */
import * as T from "../three-klein.js";
import { NETZE, KEINE, KOERPER, wuerfelnetz, drehe, kennung, nachbarn, zusammen, achse, hin, kanten, einruecken } from "./netze.js";

const RAD = Math.PI / 180, DICK = .045, MATTE = [18, 13];
const BUNT = [0xff6257, 0xffc52e, 0x35cfa0, 0x4bb8ff, 0xa883ff, 0xff8fc4], PAARE = [0xff6257, 0xffc52e, 0x4bb8ff], WEISS = 0xf6f1e6, ROT = 0xff3b30, GRUEN = 0x3ddc84;
const KANTENFARBE = [0xe6382c, 0xf0a000, 0x12a150, 0x1583e0, 0x7d4be0, 0xe0409a, 0x4a5568];
const AUGEN = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, 1], [-1, 1], [1, -1]], 5: [[-1, -1], [1, 1], [-1, 1], [1, -1], [0, 0]], 6: [[-1, -1], [-1, 0], [-1, 1], [1, -1], [1, 0], [1, 1]] };
const ANSICHT = [["koerper", "Körper"], ["netze", "Würfelnetze"], ["bauen", "Selbst bauen"], ["raetsel", "Rätsel"]];
const RAETSEL = [["wuerfel", "Würfel oder nicht?"], ["gegen", "Was liegt gegenüber?"], ["koerper", "Welcher Körper?"]];
/* Bedient wird fast nur mit Bildern, damit wenig Schrift vom Modell ablenkt (Wunsch von Moritz, 26.12.2026). Der Name steht im title und für Vorleseprogramme im aria-label. */
const zeichen = d => `<svg class="z" viewBox="0 0 24 24" aria-hidden="true">${d.replace(/~([^~]+)~/g, '<path d="$1"/>')}</svg>`, satt = d => `<path class="v" d="${d}"/>`;
const BILD = {
  wuerfel: "~M4 8l8-4 8 4v8l-8 4-8-4z~~M4 8l8 4 8-4M12 12v8~", quader: "~M2 10l6-3h14v7l-6 3H2z~~M2 10h14l6-3M16 10v7~", prisma: "~M2 18l5-10 5 10zM7 8h10l5 10H12~", pyramide: "~M12 3L3 17l10 4 8-6zM12 3l1 18~", zylinder: "~M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6~<ellipse cx=\"12\" cy=\"6\" rx=\"7\" ry=\"3\"/>", kegel: "~M12 3L5 18M12 3l7 15~<ellipse cx=\"12\" cy=\"18\" rx=\"7\" ry=\"3\"/>",
  zu: "~M4 8l8-4 8 4v8l-8 4-8-4z~~M4 8l8 4 8-4M12 12v8~", auf: "~M9 3h6v6h6v6h-6v6H9v-6H3V9h6zM9 9h6v6H9z~",
  gegen: satt("M3 5h5v14H3zM16 5h5v14h-5z") + "~M10 12h4~", kanten: "~M5 5h14v14H5z~" + satt("M3 3h4v18H3zM17 3h4v18h-4z"), augen: "~M4 4h16v16H4z~" + [[8, 8], [16, 8], [12, 12], [8, 16], [16, 16]].map(([x, y]) => `<circle class="v" cx="${x}" cy="${y}" r="1.7"/>`).join(""),
  namen: "~M5 19L12 5l7 14M7.5 14h9~", oben: "~M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z~<circle cx=\"12\" cy=\"12\" r=\"3\"/>", leer: "~M5 12a7 7 0 1 0 2.5-5.300M5 4v4h4~",
  "r-wuerfel": "~M4 8l8-4 8 4v8l-8 4-8-4z~~M10 10.500a2 2 0 1 1 2.5 2v1.500M12.5 16.500v.1~", "r-gegen": satt("M12 3l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3-5.6-3.2-5.6 3.2 1.3-6.300L3 9.600l6.3-.7z"), "r-koerper": "~M3 20h8v-8H3zM13 20l4.5-8 4.5 8z~<circle cx=\"12\" cy=\"6\" r=\"3.5\"/>" };
const weich = t => t * t * (3 - 2 * t), misch = (a, b, t) => a + (b - a) * t, eins = v => Math.max(0, Math.min(1, v)), zufall = l => l[Math.floor(Math.random() * l.length)];
const winzig = z => { const b = Math.max(...z.map(c => c[0])) + 1, h = Math.max(...z.map(c => c[1])) + 1, g = 5; return `<svg viewBox="${(b - g) / 2} ${(h - g) / 2} ${g} ${g}" aria-hidden="true" style="fill:currentColor;stroke:none">${z.map(([x, y]) => `<rect x="${x + .06}" y="${y + .06}" width=".88" height=".88" rx=".1"/>`).join("")}</svg>`; };

/* ---------- Geometrie ---------- */
const geo = (p, uv) => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); if (uv) g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.computeVertexNormals(); return g; };
const uhr = p => p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - b[0] * a[1]; }, 0) < 0 ? p : null;
/* Pappstück: unten Vieleck p, oben um w eingerückt */
function pappe(p, w) {
  let q = einruecken(p, w); if (!uhr(p)) { p = [...p].reverse(); q = [...q].reverse(); }
  const o = [], n = p.length, t = (a, ya, b, yb, c, yc) => o.push(a[0], ya, a[1], b[0], yb, b[1], c[0], yc, c[1]);
  for (let i = 1; i < n - 1; i++) { t(q[0], DICK, q[i], DICK, q[i + 1], DICK); t(p[0], 0, p[i + 1], 0, p[i], 0); }
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; t(p[i], 0, p[j], 0, q[j], DICK); t(p[i], 0, q[j], DICK, q[i], DICK); }
  return geo(o, o.filter((_, i) => i % 3 !== 1).map(v => v * .5));
}
/* Flache Auflage (Augen, Kantenstreifen) auf beiden Seiten der Pappe */
function auflage(vielecke) {
  const o = []; for (const { p, q } of vielecke) for (const [v, y, um] of [[q || p, DICK + .004, 0], [p, -.004, 1]]) { const r = uhr(v) ? v : [...v].reverse(); for (let i = 1; i < r.length - 1; i++) for (const c of um ? [0, i + 1, i] : [0, i, i + 1]) o.push(r[c][0], y, r[c][1]); }
  return geo(o);
}
/* Schmale Leiste genau auf den Außenkanten von p, von der Matte bis knapp über die Pappe */
function umriss(p, b = .021) {
  const rand = d => einruecken(p, p.map(() => d)), a = rand(-b), i = rand(b), h = DICK + .005, o = [], vier = (...q) => [0, 1, 2, 0, 2, 3].forEach(k => o.push(...q[k]));
  p.forEach((_, e) => { const f = (e + 1) % p.length, P = (v, k, y) => [v[k][0], y, v[k][1]]; for (const y of [-.004, h]) vier(P(a, e, y), P(a, f, y), P(i, f, y), P(i, e, y)); for (const v of [a, i]) vier(P(v, e, -.004), P(v, f, -.004), P(v, f, h), P(v, e, h)); });
  return geo(o);
}
const rund = (x, z, r, n = 24) => Array.from({ length: n }, (_, i) => [x + Math.cos(i / n * 2 * Math.PI) * r, z + Math.sin(i / n * 2 * Math.PI) * r]);
/* Mantel: u läuft quer (Bogen), v längs. Liefert den Punkt außen und die Richtung nach innen */
function mantelPunkt(m, t, u, v, w, w0 = 0) {
  if (m.art === "zylinder") {
    const x = (u - .5) * 2 * Math.PI * m.r, z = (v - .5) * (m.h - 2 * w), k = t / m.r, a = x * k;
    return k < 1e-4 ? [[x, 0, z], [0, 1, 0]] : [[Math.sin(a) / k, (1 - Math.cos(a)) / k, z], [-Math.sin(a), Math.cos(a), 0]];
  }
  const ganz = 2 * Math.PI * m.r / m.s, f = misch(1, m.s / m.r, t), sa = 1 / f, ca = Math.sqrt(Math.max(0, 1 - sa * sa)), phi = (u - .5) * ganz * f, l = w0 + v * (m.s - w - w0), c = Math.cos(phi), s = Math.sin(phi);
  /* Achse A = (0, sa, ca), quer U = (0, −ca, sa): Die mittlere Mantellinie bleibt auf der Matte liegen */
  const d = [sa * s, ca * sa - sa * c * ca, ca * ca + sa * c * sa], i = [-ca * s, sa * sa + ca * c * ca, sa * ca - ca * c * sa];
  return [[d[0] * l, d[1] * l, m.z0 + d[2] * l], i];
}
const NU = 96;
function mantel(m) {
  const flach = Array.from({ length: NU + 1 }, (_, i) => i / NU), g = new T.BufferGeometry(), n = (NU + 1) * 2, pos = new Float32Array(n * 4 * 3 + 24), nor = new Float32Array(pos.length), uv = [], idx = [];
  const vier = (a, b, c, d) => idx.push(a, b, c, a, c, d);
  for (let i = 0; i < NU; i++) { const a = i * 2; vier(a, a + 1, a + 3, a + 2); vier(n + a, n + a + 2, n + a + 3, n + a + 1); for (const r of [2 * n, 3 * n]) { r === 2 * n ? vier(r + a, r + a + 2, r + a + 3, r + a + 1) : vier(r + a, r + a + 1, r + a + 3, r + a + 2); } }
  vier(4 * n, 4 * n + 1, 4 * n + 3, 4 * n + 2); vier(4 * n + 4, 4 * n + 6, 4 * n + 7, 4 * n + 5);
  for (let i = 0; i < pos.length / 3; i++) uv.push(0, 0);
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
  const P = g.getAttribute("position"), N = g.getAttribute("normal"), U = g.getAttribute("uv");
  const w = m.art === "zylinder" ? DICK : DICK * Math.tan(Math.acos(-m.r / m.s) / 2), spitz = m.art === "kegel" ? DICK * Math.sqrt(m.s ** 2 - m.r ** 2) / m.r : 0;   // innen endet die Pappe vor der Spitze
  g.biege = t => {
    flach.forEach((u, i) => { for (const v of [0, 1]) {
      const [a, ein] = mantelPunkt(m, t, u, v, 0), [f] = mantelPunkt(m, 0, u, v, 0), [b0] = mantelPunkt(m, t, u, v, w, spitz), b = b0.map((c, k) => c + ein[k] * DICK), j = i * 2 + v;
      P.setXYZ(j, ...a); N.setXYZ(j, ...ein.map(c => -c)); P.setXYZ(n + j, ...b); N.setXYZ(n + j, ...ein); U.setXY(j, f[0] * .5, f[2] * .5); U.setXY(n + j, f[0] * .5, f[2] * .5);
      const r = (v ? 3 : 2) * n + i * 2, [c0] = mantelPunkt(m, t, u, .5, 0), l = Math.hypot(...a.map((q, k) => q - c0[k])) || 1; [a, b].forEach((q, k) => { P.setXYZ(r + k, ...q); N.setXYZ(r + k, ...a.map((q, k) => (q - c0[k]) / l)); });
    } });
    [0, 1].forEach(e => { const [a0] = mantelPunkt(m, t, e, .5, 0), [a1] = mantelPunkt(m, t, e ? .99 : .01, .5, 0), l = Math.hypot(...a0.map((q, k) => q - a1[k])) || 1, o = a0.map((q, k) => (q - a1[k]) / l);
      for (const v of [0, 1]) for (const s of [0, 1]) { const von = (s ? n : 0) + (e ? NU * 2 : 0) + v, zu = 4 * n + e * 4 + v * 2 + s; P.setXYZ(zu, P.getX(von), P.getY(von), P.getZ(von)); N.setXYZ(zu, ...o); } });
    P.needsUpdate = N.needsUpdate = U.needsUpdate = true; g.computeBoundingSphere();
  };
  g.biege(0); return g;
}

/* Teile, die sich einzeln teilen lassen: nur → [Ansicht, Rätsel]. Dann fehlt alles, womit man woandershin käme (js/modelle.js, aufgaben) */
const NUR = { koerper: ["koerper"], netze: ["netze"], finden: ["bauen"], wuerfel: ["raetsel", "wuerfel"], gegen: ["raetsel", "gegen"], raten: ["raetsel", "koerper"] };
/* stand, beiRege, beiRuhe, lage, foto, halt: für Tafel und Mediathek, siehe js/modelle.js */
export function koerpernetze(feld, { tempo = false, stand = null, beiRege = null, beiRuhe = null, nur = "" } = {}) {
  const allein = Object.hasOwn(NUR, nur) ? NUR[nur] : null, el = document.createElement("div"); el.className = "kn";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Körpernetz zum Falten. Pfeiltasten drehen, Leertaste faltet."></canvas><div class="kn-schilder" aria-hidden="true"></div>
    <div class="kn-oben"><div class="kn-ansicht" role="group" aria-label="Ansicht">${ANSICHT.map(([k, t]) => `<button data-a="${k}">${t}</button>`).join("")}</div></div>
    <div class="kn-schalter"></div>
    <div class="kn-unten"><div class="kn-wert" aria-live="polite"></div>
      <div class="kn-regler"><button class="kn-lauf"></button><input type="range" min="0" max="1" step="any" value="0" aria-label="Falten"></div>
      <div class="kn-wahl"></div></div><div class="kn-lade" hidden></div>`;
  if (allein) el.querySelector(".kn-oben").hidden = true;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), schilder = $(".kn-schilder"), lade = $(".kn-lade"), regler = $("input"), wahl = $(".kn-wahl"), wert = $(".kn-wert");
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let R;
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.hidden = false; lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".kn-unten").hidden = $(".kn-oben").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.setClearColor(0x0a1626, 1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;

  /* ---------- Szene: Schneidematte, Licht ---------- */
  const Z = { ansicht: "koerper", koerper: "wuerfel", netz: 0, farbe: "bunt", namen: false, oben: false, raetsel: "wuerfel" };
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(30, 1, .1, 120), ding = new T.Group(), mal = new T.Group(); szene.add(ding, mal);
  szene.add(new T.HemisphereLight(0xffffff, 0xb9c4d6, 2));
  const licht = new T.DirectionalLight(0xfff4e2, 2); licht.position.set(-3, 10, 5.5); licht.castShadow = true; licht.shadow.mapSize.set(2048, 2048); licht.shadow.radius = 5; licht.shadow.bias = -.0006; licht.shadow.normalBias = .012;
  Object.assign(licht.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 24 }); szene.add(licht);
  const weg = new Set(), merke = x => { weg.add(x); return x; };
  const leinwand = (b, h, f) => { const c = document.createElement("canvas"); c.width = b; c.height = h; f(c.getContext("2d")); const t = merke(new T.CanvasTexture(c)); t.colorSpace = T.SRGBColorSpace; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); return t; };
  { const k = 110, [b, h] = MATTE; const bild = leinwand(b * k, h * k, x => {
      x.fillStyle = "#14416b"; x.beginPath(); x.roundRect(6, 6, b * k - 12, h * k - 12, 60); x.fill();
      for (let i = 1; i < b; i++) for (const [j, s, a] of [[0, 2.5, .2], [.5, 1.2, .07]]) { x.fillStyle = `rgba(190,222,255,${a})`; x.fillRect((i + j) * k - s / 2, k * .5, s, (h - 1) * k); }
      for (let i = 1; i < h; i++) for (const [j, s, a] of [[0, 2.5, .2], [.5, 1.2, .07]]) { x.fillStyle = `rgba(190,222,255,${a})`; x.fillRect(k * .5, (i + j) * k - s / 2, (b - 1) * k, s); }
      x.strokeStyle = "rgba(190,222,255,.3)"; x.lineWidth = 4; x.strokeRect(k * .5, k * .5, (b - 1) * k, (h - 1) * k); });
    bild.minFilter = T.LinearMipmapLinearFilter;
    const m = new T.Mesh(merke(new T.PlaneGeometry(b, h)), merke(new T.MeshStandardMaterial({ map: bild, roughness: .92, transparent: true }))); m.rotation.x = -Math.PI / 2; m.position.set(b % 2 ? 0 : .5, -.012, h % 2 ? 0 : .5); m.receiveShadow = true; szene.add(m); }
  /* feine Papierkörnung */
  let z0 = 11; const wuerfeln = () => (z0 = (z0 * 16807) % 2147483647) / 2147483647, korn = new Uint8Array(128 * 128 * 4); for (let i = 0; i < korn.length; i += 4) { korn[i] = korn[i + 1] = korn[i + 2] = 110 + wuerfeln() * 90; korn[i + 3] = 255; }
  const papier = merke(new T.DataTexture(korn, 128, 128)); papier.wrapS = papier.wrapT = T.RepeatWrapping; papier.magFilter = T.LinearFilter; papier.minFilter = T.LinearMipmapLinearFilter; papier.generateMipmaps = true; papier.needsUpdate = true;
  const strich = merke(new T.LineBasicMaterial({ color: 0x0a1626, transparent: true, opacity: .3 })), schwarz = merke(new T.MeshStandardMaterial({ color: 0x1a2233, roughness: .6 })), rahmen = merke(new T.MeshBasicMaterial({ color: 0x000000, side: T.DoubleSide }));
  const lueckenstrich = merke(new T.LineBasicMaterial({ color: 0xffd84d }));
  const platz = merke(new T.MeshBasicMaterial({ transparent: true, depthWrite: false, map: leinwand(128, 128, x => { x.strokeStyle = "#fff"; x.lineWidth = 5; x.setLineDash([14, 10]); x.beginPath(); x.roundRect(8, 8, 112, 112, 14); x.stroke(); x.setLineDash([]); x.lineWidth = 9; x.lineCap = "round"; x.beginPath(); x.moveTo(64, 44); x.lineTo(64, 84); x.moveTo(44, 64); x.lineTo(84, 64); x.stroke(); }), opacity: .62 })), platzForm = merke(new T.PlaneGeometry(.94, .94));
  const sternBild = leinwand(256, 256, x => { x.fillStyle = "#1a2233"; x.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 48 : 112, a = i * Math.PI / 5 - Math.PI / 2; x.lineTo(128 + Math.cos(a) * r, 132 + Math.sin(a) * r); } x.fill(); });
  const sternStoff = merke(new T.MeshStandardMaterial({ map: sternBild, transparent: true, roughness: .8, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })), sternForm = merke(new T.PlaneGeometry(.66, .66));

  /* ---------- Das liegende Netz ---------- */
  let N = null, teile = [], mitte = [new T.Vector3(), new T.Vector3()], radius = [3, 1.2];
  const M1 = new T.Matrix4(), M2 = new T.Matrix4(), v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3();
  function leere(g) { for (const o of [...g.children]) { leere(o); if (o.userData.eigen) { o.geometry.dispose(); o.material.dispose?.(); } else if (o.userData.form) o.geometry.dispose(); g.remove(o); } }
  function lege(netz, t = 0) {
    leere(ding); N = netz; teile = []; const fl = netz.flaechen, K = kanten(fl);
    N.paare = K.paare;
    fl.forEach((F, i) => {
      const w = F.p.map((_, k) => DICK * Math.tan((F.p.length > 9 ? F.winkel : K.winkel(i, k) ?? Math.PI / 2) / 2)), m = new T.Mesh(pappe(F.p, F.p.length > 9 ? w[0] : w), new T.MeshStandardMaterial({ roughness: .78, bumpMap: papier, bumpScale: .35 }));
      m.castShadow = m.receiveShadow = true; m.matrixAutoUpdate = false; m.userData = { eigen: true, i };
      const r = new T.LineLoop(geo(F.p.flatMap(q => [q[0], -.001, q[1]])), strich); r.userData.form = true; m.add(r);
      ding.add(m); teile.push({ i, F, m, w, t, achse: F.winkel ? achse(F) : null, fall: 0, form: F.form, mitte: [F.p.reduce((s, q) => s + q[0], 0) / F.p.length, F.p.reduce((s, q) => s + q[1], 0) / F.p.length] });
    });
    if (N.rund) { const m = new T.Mesh(mantel(N.rund), new T.MeshStandardMaterial({ roughness: .78, bumpMap: papier, bumpScale: .35 })); m.castShadow = m.receiveShadow = true; m.userData = { eigen: true, i: fl.length }; ding.add(m); teile.push({ i: fl.length, m, t, rund: true, form: N.rund.form, gebogen: -1 }); }
    /* Mitte und Größe, offen und geschlossen, für die Kamera */
    [0, 1].forEach(t => { const p = teile.flatMap(x => x.rund ? [0, .25, .5, .75, 1].flatMap(u => [0, 1].map(v => mantelPunkt(N.rund, t, u, v, 0)[0])) : x.F.p.map(q => hin(fl, x.i, [q[0], 0, q[1]], t))), min = [0, 1, 2].map(k => Math.min(...p.map(q => q[k]))), max = [0, 1, 2].map(k => Math.max(...p.map(q => q[k])));
      mitte[t].set(...min.map((a, k) => (a + max[k]) / 2)); radius[t] = Math.max(...p.map(q => Math.hypot(...q.map((c, k) => c - mitte[t].getComponent(k))))); });
    faerbe(); schildern(); zeigeRegler(); neu();
  }
  /* Farbe und Auflagen je nach Schalter */
  function faerbe() {
    const g = Z.ansicht === "raetsel", farbe = g ? (Z.raetsel === "gegen" && !A?.fertig ? "weiss" : "bunt") : farben().some(f => f[0] === Z.farbe) ? Z.farbe : "bunt", gesehen = [];
    for (const x of teile) {
      for (const o of [...x.m.children]) if (o.userData.auf) { x.m.remove(o); if (o.userData.form) o.geometry.dispose(); if (o.userData.stoff) o.material.dispose(); }
      let c = BUNT[x.i % 6]; if (N.rund) c = x.rund ? BUNT[1] : BUNT[x.i * 2];
      if (farbe === "gegen") { const p = Math.min(x.i, x.F.gegen); let k = gesehen.indexOf(p); if (k < 0) k = gesehen.push(p) - 1; c = PAARE[k]; }
      if (["weiss", "kanten", "augen"].includes(farbe)) c = WEISS;
      if (A && g && x.i === A.antwort) c = GRUEN; else if (A && g && A.falsch === x.i) c = ROT;
      if (x.F?.doppelt && x.rot) c = ROT;
      x.m.material.color.setHex(c); x.m.material.emissive.setHex(x.F?.doppelt && x.rot ? 0x5a0000 : 0);
      const auf = (form, stoff, eigen) => { const o = new T.Mesh(form, stoff); o.receiveShadow = true; o.userData = { auf: true, form: eigen, stoff: eigen && stoff !== schwarz }; x.m.add(o); return o; };
      /* Dünner schwarzer Rahmen auf den Außenkanten der Fläche, die beim Falten liegen bleibt (Wunsch von Moritz, 26.12.2026). Zylinder und Kegel rollen, dort liegt keine */
      if (x === boden() && (g || Z.ansicht === "bauen")) auf(umriss(x.F.p), rahmen, true).userData.stoff = false;
      if (farbe === "augen" && x.F.auge) auf(auflage(AUGEN[x.F.auge].map(([a, b]) => ({ p: rund(x.mitte[0] + a * .25, x.mitte[1] + b * .25, .095) }))), schwarz, true);
      if (farbe === "kanten") N.paare.forEach((paar, k) => { for (const [i, e] of paar) if (i === x.i) {
        const n = x.F.p.length, q = einruecken(x.F.p, x.w), b = x.F.p.map((_, j) => j === e ? .15 : 0), streif = v => { const s = einruecken(v, b); return [v[e], v[(e + 1) % n], s[(e + 1) % n], s[e]]; };
        auf(auflage([{ p: streif(x.F.p), q: streif(q) }]), new T.MeshStandardMaterial({ color: KANTENFARBE[k % 7], roughness: .7 }), true); } });
      if (g && Z.raetsel === "gegen" && x.i === A?.stern) for (const y of [DICK + .006, -.006]) { const s = auf(sternForm, sternStoff); s.rotation.x = -Math.PI / 2; s.position.set(x.mitte[0], y, x.mitte[1]); }
    }
    neu();
  }
  const boden = () => N?.rund ? null : teile.find(x => !x.achse);
  const farben = () => N?.art === "wuerfel" ? (Z.ansicht === "bauen" && !(N.faltung.gut) ? [["bunt", "Bunt"]] : [["bunt", "Bunt"], ["gegen", "Gegenüberliegende Flächen"], ["kanten", "Welche Kanten treffen sich?"], ["augen", "Spielwürfel"]]) : Z.koerper === "quader" ? [["bunt", "Bunt"], ["gegen", "Gegenüberliegende Flächen"], ["kanten", "Welche Kanten treffen sich?"]] : N?.rund ? [["bunt", "Bunt"]] : [["bunt", "Bunt"], ["kanten", "Welche Kanten treffen sich?"]];
  const anteil = () => teile.length ? teile.filter(x => x.rund || x.achse).reduce((s, x, _, l) => s + x.t / l.length, 0) : 0;
  function stelle() {
    for (const x of teile) {
      if (x.rund) { if (x.gebogen !== x.t) { x.m.geometry.biege(x.t); x.gebogen = x.t; } continue; }
      const M = x.m.matrix; M.identity();
      for (let y = x; y; y = teile[y.F.eltern]) { if (!y.achse) continue; const { o, v } = y.achse, w = y.F.winkel * y.t * (y.F.doppelt ? .9 : 1); v1.set(...v); v2.set(...o); M1.makeRotationAxis(v1, w); v3.copy(v2).applyMatrix4(M1); M1.setPosition(v2.x - v3.x, v2.y - v3.y, v2.z - v3.z); M.premultiply(M1); }
      if (x.fall) M.premultiply(M2.makeTranslation(0, x.fall, 0));
      x.m.matrixWorldNeedsUpdate = true;
    }
  }

  /* ---------- Bewegungen: Klappen, Ruckeln, Fallen ---------- */
  let laufend = [], ablauf = 0;
  const bewege = (ms, f, art) => new Promise(ok => { laufend.push({ t: 0, ms: ruhig ? 1 : ms, f, ok, art }); neu(); });
  const halte = () => { const l = laufend; laufend = []; ablauf++; for (const b of l) { if (b.art !== "klapp") b.f(1); b.ok(false); } ding.position.x = 0; };
  async function falten(zu, ms = 3000) { const von = teile.map(x => x.t), l = teile, w = Math.max(...von.map(t => Math.abs(t - zu)), 0); return w < 1e-4 ? true : bewege(ms * (.35 + .65 * w), k => { l.forEach((x, i) => { x.t = k === 1 ? zu : misch(von[i], zu, weich(k)); }); werteRegler(); }, "klapp"); }
  /* Fertig gefaltet bleibt der Körper ruhig stehen (Wunsch von Moritz, 26.12.2026). Nur ein falsches Netz ruckelt kurz. */
  const ruetteln = () => bewege(500, k => { ding.position.x = Math.sin(k * 25) * .06 * (1 - k); });
  const istZu = () => teile.length > 0 && teile.every(x => (!x.achse && !x.rund) || x.t > .999), istAuf = () => teile.every(x => x.t < .001);
  async function geschlossen() { ergebnis(); if (N.faltung && !N.faltung.gut) await ruetteln(); }
  async function ganz(zu) { halte(); const ich = ablauf; if (Z.ansicht === "bauen") { Z.oben = !zu; schalte(); fliege(ziel(), 2600); } if (zu) loesche(); else { mal.visible = false; schalte(); } const ok = await falten(zu ? 1 : 0); if (!ok || ich !== ablauf) return false; zeigeRegler(); if (zu) await geschlossen(); else aufgeklappt(); return ich === ablauf; }
  function aufgeklappt() { teile.forEach(x => { x.rot = false; }); faerbe(); loesche(); if (Z.ansicht === "bauen") plaetze(); melden(); }
  const loesche = () => leere(mal);

  /* ---------- Ansichten ---------- */
  let zellen = [[0, 0]]; const gefunden = new Map(); let frisch = null, A = null, spruch = null;
  const melden = () => { const [t, art = ""] = spruch || [standard()]; wert.className = "kn-wert " + art; wert.hidden = !t; if (wert.textContent !== t) wert.textContent = t; messeRand(); };
  const standard = () => Z.ansicht === "koerper" ? KOERPER[Z.koerper].name + (Z.namen ? `: ${KOERPER[Z.koerper].zahlen}` : "") : Z.ansicht === "raetsel" ? { wuerfel: "Wird das ein Würfel?", gegen: "Was liegt gegenüber vom Stern?", koerper: "Welcher Körper wird das?" }[Z.raetsel] : allein ? gefunden.size === 11 ? "Alle 11 Würfelnetze gefunden!" : gefunden.size ? `${gefunden.size} von 11 Würfelnetzen gefunden` : "Finde alle 11 Würfelnetze" : "";
  /* Was nach dem Falten eines selbst gebauten Netzes oder im Rätsel dasteht */
  const warum = () => N.faltung.block ? "Vier Quadrate im Block" : N.faltung.doppelt.length === 1 ? "Zwei Flächen übereinander" : "Flächen übereinander";
  function ergebnis() {
    const f = N.faltung;
    if (f && !f.gut) { teile.forEach(x => { x.rot = x.F.doppelt; }); faerbe(); if (Z.ansicht !== "koerper") N.luecken.forEach(({ n, mitte: m }) => { const a = [n[1], n[2], n[0]].map(Math.abs), b = [n[2], n[0], n[1]].map(Math.abs), e = [[-1, -1], [1, -1], [1, 1], [-1, 1]].flatMap(([s, t]) => m.map((c, k) => c + (a[k] * s + b[k] * t) * .47)), l = new T.LineLoop(geo(e), lueckenstrich); l.userData.form = true; mal.add(l); }); mal.visible = true; }
    if (Z.ansicht === "bauen") {
      if (f.gut) { const k = kennung(zellen), alt = gefunden.has(k); if (!alt) { gefunden.set(k, zellen.map(c => [...c])); frisch = k; } spruch = [gefunden.size === 11 ? "Alle 11 Würfelnetze gefunden!" : alt ? "Schon gefunden, nur gedreht oder gespiegelt" : `Würfelnetz! ${gefunden.size} von 11`, "gut"]; waehle(); frisch = null; }
      else if (f.doppelt.length) spruch = [`Kein Würfel: ${warum()}`, "nein"];
      else spruch = [zellen.length === 5 ? "Schachtel ohne Deckel" : `Noch ${6 - zellen.length} Quadrate`];
    }
    melden();
  }
  function plaetze() { loesche(); if (zellen.length >= 6) return; for (const [x, y] of nachbarn(zellen)) { if (Math.abs(x) > 7 || Math.abs(y) > 5) continue; const m = new T.Mesh(platzForm, platz); m.rotation.x = -Math.PI / 2; m.position.set(x, .002, y); m.userData.zelle = [x, y]; mal.add(m); } mal.visible = true; neu(); }
  function baue(neueZelle) { halte(); spruch = null; if (!istAuf()) { Z.oben = true; fliege(ziel(), 700); } lege(wuerfelnetz(zellen, { mittig: false })); plaetze(); leiste(); if (neueZelle) { const x = teile[zellen.length - 1]; x.fall = .9; bewege(260, k => { x.fall = .9 * (1 - k * k); }); } }
  async function wechsle(netz) {   // von Netz zu Netz über den fertigen Würfel
    halte(); spruch = null; const ich = ablauf;
    if (N?.art === "wuerfel" && !ruhig) { if (!await falten(1, 1500) || ich !== ablauf) return; lege(netz, 1); leiste(); await falten(0, 2600); } else { lege(netz); leiste(); }
    if (ich === ablauf) zeigeRegler();
  }
  function zeige(a) { halte(); loesche(); spruch = null; A = null; const vor = Z.ansicht; Z.ansicht = a; Z.oben = a === "bauen" || a === "raetsel";
    if (a === "bauen") baue(); else if (a === "raetsel") frage(); else { lege(a === "netze" ? wuerfelnetz(NETZE[Z.netz]) : KOERPER[Z.koerper].netz()); leiste(); }
    fliege(ziel(), vor === a ? 1 : 700); }
  let letzte = "";
  function frage() {
    halte(); loesche(); spruch = null; let netz, art = Z.raetsel, l; A = { fertig: false };
    if (art === "koerper") { do { A.loesung = zufall(Object.keys(KOERPER)); } while (A.loesung === letzte); letzte = A.loesung; netz = KOERPER[A.loesung].netz(); }
    else { const ja = art === "gegen" || Math.random() < .5; do { l = zufall(ja ? NETZE : KEINE.filter(z => z.length === 6 && (Math.random() < .25 || !blockig(z)))); } while (kennung(l) === letzte); letzte = kennung(l); netz = wuerfelnetz(drehe(l, zufall([0, 1, 2, 3]), Math.random() < .5)); A.loesung = ja; if (art === "gegen") A.stern = zufall([0, 1, 2, 3, 4, 5]); }
    lege(netz); leiste();
  }
  const blockig = z => z.some(([x, y]) => [[1, 0], [0, 1], [1, 1]].every(([a, c]) => z.some(q => q[0] === x + a && q[1] === y + c)));
  async function antworte(w) {
    if (!A || A.fertig) return; const richtig = Z.raetsel === "gegen" ? N.flaechen[A.stern].gegen === w : w === A.loesung; A.fertig = true;
    if (Z.raetsel === "gegen") { A.antwort = N.flaechen[A.stern].gegen; if (!richtig) A.falsch = w; }
    const dazu = Z.raetsel === "koerper" ? KOERPER[A.loesung].name : Z.raetsel === "gegen" ? (richtig ? "" : "Die grüne Fläche liegt gegenüber") : A.loesung ? "Das ist ein Würfelnetz" : warum();
    spruch = [(richtig ? "Richtig!" : "Leider nein.") + (dazu ? " " + dazu : ""), richtig ? "gut" : "nein"];
    faerbe(); leiste(); Z.oben = false; schalte(); fliege(ziel(), 2600); await ganz(true);
  }

  /* ---------- Bedienung ---------- */
  const knopf = (d, inhalt, an, k = "", name = "") => `<button ${d} class="${k}" ${name ? `aria-label="${name}" title="${name}"` : ""} ${an === undefined ? "" : `aria-pressed="${!!an}"`}>${inhalt}</button>`, bild = (d, z, name, an) => knopf(d, zeichen(BILD[z]), an, "bild", name);
  function waehle() {
    const a = Z.ansicht, stand = wahl.scrollLeft; let h = "";
    if (a === "koerper") h = Object.entries(KOERPER).map(([k, K]) => bild(`data-k="${k}"`, k, K.name, Z.koerper === k)).join("");
    if (a === "netze") h = NETZE.map((z, i) => knopf(`data-n="${i}"`, winzig(z), Z.netz === i, "bild", `Würfelnetz ${i + 1}`)).join("");
    if (a === "bauen") { const g = [...gefunden]; h = g.length ? NETZE.map((_, i) => g[i] ? knopf(`data-g="${i}"`, winzig(drehe(g[i][1], 0)), kennung(zellen) === g[i][0], "bild" + (frisch === g[i][0] ? " neu" : ""), `Gefundenes Netz ${i + 1}`) : `<button class="bild leer" disabled aria-label="Noch nicht gefunden"></button>`).join("") : ""; }
    if (a === "raetsel") h = A?.fertig ? knopf('data-w="neu"', "Weiter", undefined, "haupt") : Z.raetsel === "wuerfel" ? knopf('data-w="ja"', "Ja", undefined, "haupt") + knopf('data-w="nein"', "Nein", undefined, "haupt") : Z.raetsel === "koerper" ? Object.entries(KOERPER).map(([k, K]) => bild(`data-w="${k}"`, k, K.name)).join("") : "";
    wahl.innerHTML = h; wahl.hidden = !h; wahl.scrollLeft = stand; const an = wahl.querySelector("[aria-pressed=true], .neu"); if (an && wahl.scrollWidth > wahl.clientWidth) wahl.scrollLeft = an.offsetLeft - wahl.offsetLeft - wahl.clientWidth / 2 + an.offsetWidth / 2;
  }
  function schalte() {
    const a = Z.ansicht, f = farben().slice(1);
    $(".kn-schalter").innerHTML = a === "raetsel" ? allein ? "" : RAETSEL.map(([k, t]) => bild(`data-r="${k}"`, "r-" + k, t, Z.raetsel === k)).join("")
      : f.map(([k, t]) => bild(`data-f="${k}"`, k, t, Z.farbe === k)).join("") + (a === "koerper" ? bild('data-s="namen"', "namen", "Namen der Flächen", Z.namen) : "") + bild('data-s="oben"', "oben", "Von oben", Z.oben) + (a === "bauen" && zellen.length > 1 ? bild('data-s="leer"', "leer", "Neu anfangen") : "");
  }
  function leiste() { el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === Z.ansicht)); waehle(); schalte(); zeigeRegler(); melden(); messeRand(); }
  function werteRegler() { const t = anteil(); if (!zieht) regler.value = t; regler.setAttribute("aria-valuetext", t < .001 ? "offenes Netz" : t > .999 ? "fertig gefaltet" : `${Math.round(t * 100)} Prozent gefaltet`); }
  function zeigeRegler() { $(".kn-regler").hidden = Z.ansicht === "raetsel" && !A?.fertig; laufKnopf(anteil() <= .5); werteRegler(); }
  const laufKnopf = zu => { const b = $(".kn-lauf"), t = zu ? "Falten" : "Aufklappen"; if (b.title !== t) { b.title = t; b.setAttribute("aria-label", t); b.innerHTML = zeichen(BILD[zu ? "zu" : "auf"]); } };
  let zieht = false;
  $(".kn-lauf").onclick = () => { if (Z.ansicht === "raetsel" && !A?.fertig) return; const zu = $(".kn-lauf").title === "Falten"; laufKnopf(!zu); ganz(zu); };
  regler.oninput = () => { const v = +regler.value, war = istZu(), offen = istAuf(); zieht = true; if (laufend.length) halte(); teile.forEach(x => { x.t = v; }); if (offen && v > 0) loesche(); if (war && v < .999) { loesche(); teile.forEach(x => { x.rot = false; }); if (Z.ansicht !== "raetsel") spruch = null; faerbe(); melden(); } if (!war && istZu()) geschlossen(); if (!offen && istAuf()) aufgeklappt(); zeigeRegler(); neu(); };
  regler.onchange = () => { zieht = false; };
  $(".kn-ansicht").onclick = e => { const a = e.target.closest("[data-a]")?.dataset.a; if (a) zeige(a); };
  wahl.onclick = e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.k) { Z.koerper = d.k; halte(); loesche(); spruch = null; lege(KOERPER[d.k].netz(), 0); leiste(); fliege(ziel(), 700); }
    if (d.n) { Z.netz = +d.n; loesche(); wechsle(wuerfelnetz(NETZE[Z.netz])); leiste(); }
    if (d.g) { zellen = [...gefunden.values()][+d.g].map(c => [...c]); baue(); }
    if (d.w) { if (d.w === "neu") { frage(); Z.oben = true; fliege(ziel(), 700); } else antworte(Z.raetsel === "wuerfel" ? d.w === "ja" : d.w); }
    const s = Object.keys(d)[0]; if (s) wahl.querySelector(`[data-${s}="${d[s]}"]`)?.focus({ preventScroll: true }); };
  $(".kn-schalter").onclick = e => { const b = e.target.closest("button"); if (!b) return; const { f, r, s } = b.dataset;
    if (f) { Z.farbe = Z.farbe === f ? "bunt" : f; faerbe(); }
    if (r) { Z.raetsel = r; frage(); Z.oben = true; fliege(ziel(), 500); }
    if (s === "namen") { Z.namen = !Z.namen; melden(); neu(); }
    if (s === "oben") { Z.oben = !Z.oben; fliege(ziel()); }
    if (s === "leer") { zellen = [[0, 0]]; baue(); }
    schalte(); const k = Object.keys(b.dataset)[0]; $(`.kn-schalter [data-${k}="${b.dataset[k]}"]`)?.focus({ preventScroll: true }); };
  /* Antippen */
  const strahl = new T.Raycaster(), maus = new T.Vector2();
  function treffer(x, y) { const r = lw.getBoundingClientRect(); maus.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); szene.updateMatrixWorld(); strahl.setFromCamera(maus, kam); return strahl.intersectObjects([...teile.map(t => t.m), ...(mal.visible ? mal.children.filter(o => o.isMesh) : [])], false)[0]?.object; }
  function tippe(x, y) {
    const o = treffer(x, y); if (!o) return false;
    if (Z.ansicht === "raetsel" && !A?.fertig) { if (Z.raetsel === "gegen" && o.userData.i !== A.stern) antworte(o.userData.i); return true; }
    if (Z.ansicht === "bauen") {
      if (o.userData.zelle) { zellen.push(o.userData.zelle); baue(true); }
      else if (!istAuf()) ganz(false);
      else if (zellen.length > 1) { const rest = zellen.filter((_, i) => i !== o.userData.i); if (zusammen(rest)) { zellen = rest; baue(); } else { spruch = ["So fällt das Netz auseinander"]; melden(); ruetteln(); } }
      return true;
    }
    const t = teile[o.userData.i]; if (!t.achse && !t.rund) return true;
    if (laufend.length) halte(); const von = t.t, zu = von > .5 ? 0 : 1, war = istZu();
    if (war) { loesche(); teile.forEach(x => { x.rot = false; }); faerbe(); }
    bewege(1400, k => { t.t = k === 1 ? zu : misch(von, zu, weich(k)); zeigeRegler(); }, "klapp").then(ok => { if (ok && istZu()) geschlossen(); }); return true;
  }

  /* ---------- Blick: drehen, zoomen, ausrollen ---------- */
  /* Kegel von der Seite, sonst dorthin, wo beim falschen Netz die Lücke bleibt */
  const seite = () => { if (N?.rund?.art === "kegel" && (Z.ansicht !== "raetsel" || A?.fertig)) return -68; const l = Z.ansicht === "koerper" || Z.ansicht === "netze" ? null : N?.faltung?.doppelt.length && N.luecken.find(l => !l.n[1]); return l ? Math.atan2(l.n[0], l.n[2]) / RAD - 24 : START.az; };
  const START = { az: -24, ho: 46, ab: 1 }, ziel = () => Z.oben ? { az: 0, ho: 89.9, ab: 1 } : { ...START, az: seite() };
  let B = { ...START }, schwung = { x: 0, y: 0 }, flug = null, W = 1, H = 1, sicht = null;
  const hand = new Map(); let spreiz = 0, tippZeit = 0, bewegt = 0, ersterFinger = true;
  const fliege = (z, ms = 800) => { flug = { von: { ...B }, zu: { ...z }, t: 0, ms: ruhig ? 1 : ms }; flug.zu.az = flug.von.az + ((z.az - flug.von.az + 540) % 360 + 360) % 360 - 180; schwung.x = schwung.y = 0; neu(); };
  const grenzen = () => { B.ab = Math.min(Math.max(B.ab, .4), 2.2); B.ho = Math.min(Math.max(B.ho, 5), 89.9); };
  const drehe2 = (x, y) => { const m = Math.min(.45, 260 / H); B.az -= x * m; B.ho += y * m; grenzen(); if (Z.oben && B.ho < 84) { Z.oben = false; schalte(); } neu(); };
  const zoome = f => { flug = null; B.ab *= f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { lw.setPointerCapture(e.pointerId); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); schwung.x = schwung.y = 0; if (hand.size === 1) { bewegt = 0; ersterFinger = true; } if (hand.size === 2) { spreiz = weite(); ersterFinger = false; } });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) { if (e.pointerType === "mouse" && !laufend.length) lw.classList.toggle("tippbar", !!treffer(e.clientX, e.clientY)); return; }
    const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); bewegt += Math.abs(x) + Math.abs(y); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp });
    if (hand.size === 1 && bewegt < 8) return; flug = null; el.classList.add("dreht");
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe2(x / 2, y / 2); return; }
    if (hand.size === 1) { drehe2(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (!hand.size) el.classList.remove("dreht"); if (e.timeStamp - h.t > 70 || hand.size || bewegt < 8) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 8 && !hand.size && ersterFinger && !tippe(e.clientX, e.clientY)) { if (e.timeStamp - tippZeit < 330) { fliege(ziel()); tippZeit = 0; } else tippZeit = e.timeStamp; } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => { const p = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
    if (p) { flug = null; drehe2(...p); } else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else if (e.key === " ") $(".kn-lauf").click(); else return; e.preventDefault(); e.stopPropagation(); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });
  function blick() {
    /* Mitte und Abstand wandern beim Falten vom Netz zum Körper mit; beim Bauen bleibt der Ausschnitt gleich groß */
    const t = weich(eins(anteil())), bau = Z.ansicht === "bauen", m = v1.copy(mitte[0]).lerp(mitte[1], t), r = (bau ? misch(Math.max(3, radius[0] + 1), 1.9, t) : misch(radius[0], Math.max(radius[1] * 1.3, radius[0] * .52), t)) + (N.rund ? .5 : .25) * Math.sin(Math.PI * t);
    if (!sicht) sicht = { m: m.clone(), r }; const w = ruhig ? 1 : .16; sicht.m.lerp(m, w); sicht.r = misch(sicht.r, r, w); const ruht = sicht.m.distanceTo(m) < .003 && Math.abs(sicht.r - r) < .003; if (ruht) { sicht.m.copy(m); sicht.r = r; }
    const frei = Math.max(H - rand.o - rand.u, H * .35), f = Math.tan(kam.fov * RAD / 2), schraeg = misch(.86, 1.12, eins((B.ho - 46) / 40)), eng = Math.max(schraeg * H / frei, Math.max(schraeg, 1.02) * H / Math.max(W - 2 * rand.r, W * .5)), d = sicht.r * eng / f * B.ab, a = B.az * RAD, h = B.ho * RAD;
    kam.position.set(Math.cos(h) * Math.sin(a), Math.sin(h), Math.cos(h) * Math.cos(a)).multiplyScalar(d).add(sicht.m); kam.lookAt(sicht.m);
    kam.aspect = W / H; kam.setViewOffset(W, H, W < 700 ? 14 : 0, (rand.u - rand.o) / 2, W, H); kam.near = Math.max(.1, d - 14); kam.far = d + 22; kam.updateProjectionMatrix(); kam.updateMatrixWorld(); return !ruht;
  }

  /* ---------- Schilder mit den Namen der Flächen ---------- */
  let namen = []; const ort = new T.Vector3();
  function schildern() { schilder.textContent = ""; namen = teile.map(x => { const s = document.createElement("div"); s.className = "kn-schild"; s.textContent = x.form; s.style.opacity = 0; schilder.append(s); return { s, x }; }); }
  function schilderSetzen() {
    const an = Z.namen && Z.ansicht === "koerper"; schilder.hidden = !an; if (!an) return;
    /* Ein Name steht dort, wo man die Fläche gerade sieht: Der Blick darf auf dem Weg zu ihr nichts anderes treffen */
    const netze = teile.map(x => x.m), sichtbar = (p, m) => { strahl.set(kam.position, v3.copy(p).sub(kam.position).normalize()); return strahl.intersectObjects(netze, false)[0]?.object === m; };
    for (const { s, x } of namen) {
      let da = false;
      if (x.rund) { let best = 0; for (const u of x.t > .5 ? [.5, .4, .6, .3, .7, .2, .8, .1, .9, .02] : [.5]) { const [p, n] = mantelPunkt(N.rund, x.t, u, .55, 0); v1.set(...p).applyMatrix4(ding.matrixWorld); v2.set(...n).transformDirection(ding.matrixWorld); const b = Math.abs(v3.copy(kam.position).sub(v1).normalize().dot(v2)); if (b > best + .05 && sichtbar(v1, x.m)) { best = b; ort.copy(v1); da = true; } } }
      else { ort.set(x.mitte[0], DICK / 2, x.mitte[1]).applyMatrix4(x.m.matrixWorld); da = sichtbar(ort, x.m); }
      s.style.opacity = da ? 1 : 0; if (!da) continue;
      ort.project(kam); s.style.transform = `translate(${((ort.x + 1) / 2 * W).toFixed(1)}px,${((1 - ort.y) / 2 * H).toFixed(1)}px) translate(-50%,-50%)`;
    }
  }

  /* ---------- Zeichnen nur bei Bedarf (wie ../erde-mond) ---------- */
  const rand = { o: 0, u: 0, r: 0 }; let id = 0, tot = false, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, bilder = 0, gesetzt = 0, langsam = 0, schnell = 0;
  function neu() { if (!id && !tot) id = requestAnimationFrame(schritt); }
  const setzeDichte = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot) return; const lief = zuletzt > 0, dt = lief ? Math.min(t - zuletzt, 100) : 16; zuletzt = t; let rege = hand.size > 0;
    if (laufend.length) { rege = true; for (const b of [...laufend]) { b.t += Math.min(dt, 50); const k = Math.min(b.t / b.ms, 1); if (k === 1) laufend = laufend.filter(x => x !== b); b.f(k); if (k === 1) b.ok(true); } }
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); for (const s of ["az", "ho", "ab"]) B[s] = misch(flug.von[s], flug.zu[s], w); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe2(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 320); schwung.x *= b; schwung.y *= b; }
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 22) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.5, dichte * .82); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    if (male()) rege = true;
    if (tempo) messung(dt, rege);
    if (rege) { if (!bewegtSich) { bewegtSich = true; beiRege?.(); } neu(); } else { zuletzt = 0; if (gesetzt < voll) { setzeDichte(voll); male(); } if (beiRuhe) { const l = lage(), k = JSON.stringify(l); if (bewegtSich !== false || k !== ruheBei) { bewegtSich = false; ruheBei = k; beiRuhe(l); } } else bewegtSich = false; }
    function male() { setzeDichte(rege ? Math.min(dichte, voll) : voll); stelle(); const w = blick(); szene.updateMatrixWorld(); R.render(szene, kam); schilderSetzen(); bilder++; return w; }
  }
  /* Was gerade zu sehen ist. wieder() nimmt nur bekannte Werte, weil der Stand aus einer Sicherung kommen kann. Selbst Gebautes und Rätsel beginnen neu */
  let bewegtSich = null, ruheBei = ""; const r3 = x => Math.round(x * 1000) / 1000;
  const lage = () => ({ ansicht: Z.ansicht, koerper: Z.koerper, netz: Z.netz, farbe: Z.farbe, namen: Z.namen, falt: r3(anteil()), az: r3(B.az), ho: r3(B.ho), ab: r3(B.ab), ...(Z.ansicht === "bauen" || Z.ansicht === "raetsel" ? { bau: teile.map(x => r3(x.t)).join("/") + JSON.stringify(zellen ?? "").length } : {}) });
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    if (Object.hasOwn(KOERPER, l.koerper)) Z.koerper = l.koerper; if (/^[a-z]+$/.test(l.farbe)) Z.farbe = l.farbe; if (Number.isInteger(l.netz) && NETZE[l.netz]) Z.netz = l.netz;
    if (typeof l.namen === "boolean") Z.namen = l.namen; zeige(ANSICHT.some(a => a[0] === l.ansicht) ? l.ansicht : Z.ansicht);
    if ((l.ansicht === "koerper" || l.ansicht === "netze") && zahl(l.falt, 0, 1)) { halte(); teile.forEach(x => { x.t = l.falt; }); zeigeRegler(); }
    flug = null; B = ziel(); if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, -90, 90)) B.ho = l.ho; if (zahl(l.ab, .01, 10)) B.ab = l.ab; neu();
  }
  const aufnahme = () => { setzeDichte(voll); stelle(); blick(); szene.updateMatrixWorld(); R.render(szene, kam); return new Promise((ok, nein) => lw.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92)); };
  const messeRand = () => { rand.o = $(".kn-oben").offsetHeight * .85 || 14; rand.u = $(".kn-unten").offsetHeight - 10; rand.r = W < 700 ? 34 : 60; neu(); };
  let mess = null; function messung(dt, rege) { if (!mess) { mess = document.createElement("div"); mess.className = "kn-tempo"; el.append(mess); } mess.textContent = `${rege ? Math.round(1000 / (glatt || dt)) + " Bilder/s" : "steht still"}\nAuflösung ${Math.round(gesetzt * W)}×${Math.round(gesetzt * H)} (${Math.round(gesetzt / voll * 100)} %)`; }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5.5e6 / (W * H))); dichte = Math.min(dichte === 1 ? voll : dichte, voll); gesetzt = 0; messeRand(); });
  ro.observe(el);
  if (allein) { if (allein[1]) Z.raetsel = allein[1]; zeige(allein[0]); B = ziel(); flug = null; } else { zeige("koerper"); if (stand) wieder(stand); }

  const aufgabe = () => Object.keys(NUR).find(k => (NUR[k][0] === "bauen" || NUR[k][0] === "raetsel") && NUR[k][0] === Z.ansicht && (!NUR[k][1] || NUR[k][1] === Z.raetsel)) || "";
  return { el, Z, lage, aufgabe, wieder, foto: aufnahme, halt: halte, zeige, ganz, bilder: () => bilder, ruht: () => !id, teile: () => teile, gefunden, raetsel: () => A,
    setze: o => { Object.assign(Z, o); zeige(Z.ansicht); if ("oben" in o) Z.oben = o.oben; B = ziel(); flug = null; sicht = null; schalte(); neu(); },
    lege: z => { zellen = z.map(c => [...c]); baue(); }, blick: b => { flug = null; Object.assign(B, b); neu(); }, falte: t => { halte(); teile.forEach(x => { x.t = t; }); zeigeRegler(); neu(); },
    ort: i => { stelle(); szene.updateMatrixWorld(); const x = teile[i]; v1.set(x.mitte[0], DICK, x.mitte[1]).applyMatrix4(x.m.matrixWorld).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; },
    platz: (x, z) => { v1.set(x, 0, z).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; },
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); halte(); leere(ding); leere(mal); weg.forEach(x => x.dispose()); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
