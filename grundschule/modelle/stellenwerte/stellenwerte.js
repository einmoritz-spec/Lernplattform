/* 3D-Modell „Stellenwerte“.  stellenwerte(feld) baut es in ein beliebig großes Feld und gibt { weg, lage, foto, … } zurück (Anleitung: plan/MODELLE.md).

   Drei Ansichten: Zahl legen (Stellenwerttafel mit Würfelmaterial, bündeln und entbündeln), Echte Größe (vom Einer bis zur Million), Rätsel.
   Tippen auf eine Spalte legt ein Teil dazu, Tippen auf ein Teil entbündelt es. Ziehen dreht, zwei Finger zoomen.
   Maße: Einheit = 1 cm = Kante eines Einers. Auf der Tafel „bis 1 000 000“ sind Tausender, Zehntausender und Hunderttausender zehnmal
   kleiner als in echt (sonst wäre die Tafel 30 Meter breit). Die feinen Linien auf den Teilen zählen immer echte Zentimeter.
   Gezeichnet wird nur, wenn sich etwas ändert (wie bei ../koerpernetze). */
import * as T from "../three-klein.js";
import { STELLEN, RAEUME, HOECHST, wert, zerlege, gebuendelt, fmt, spalten, zahlwort, summe, form, spaltenbreite, platz, imVerbund, zufallszahl, ungebuendelt, antworten } from "./stellen.js";

const RAD = Math.PI / 180, HINTERGRUND = 0x0a1626;
/* je Stelle: Farbe des Teils, dunkle Schriftfarbe, heller Spaltengrund */
const FARBE = [[0x3dbb68, "#1f7f42", "#e6f6ec"], [0x3f86f0, "#1f57b8", "#e6effd"], [0xe8544c, "#b32c25", "#fdeae8"], [0x1c7d43, "#14612f", "#d6eddf"], [0x2150b5, "#173d8f", "#d5e2f9"], [0xad2b26, "#8a1d19", "#f8d9d6"], [0x125a30, "#0f4a27", "#cbe5d5"]];
const ANSICHT = [["legen", "Zahl legen"], ["groesse", "Echte Größe"], ["raetsel", "Rätsel"]];
const RAETSEL = [["lesen", "Welche Zahl ist das?"], ["buendeln", "Erst bündeln, dann lesen"], ["legen", "Lege die Zahl"]];
const zeichen = d => `<svg class="z" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, p = d => `<path d="${d}"/>`, schrift = (t, g = 11) => `<text class="v" x="12" y="${12 + g * .36}" font-size="${g}" font-weight="800" text-anchor="middle">${t}</text>`;
const BILD = {
  ziffern: zeichen(schrift("123", 12)), summe: zeichen(p("M12 6v12M6 12h12")), wort: zeichen(schrift("abc", 12)), oben: zeichen(p("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z") + '<circle cx="12" cy="12" r="3"/>'),
  leer: zeichen(p("M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13")), info: zeichen('<circle cx="12" cy="12" r="9"/>' + p("M12 11v5M12 7.700v.1")), zufall: zeichen(p("M5 5h14v14H5z") + '<g class="v"><circle cx="9" cy="9" r="1.500"/><circle cx="15" cy="9" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="9" cy="15" r="1.500"/><circle cx="15" cy="15" r="1.500"/></g>'),
  auseinander: zeichen(p("M4 5h16M4 10h16M4 15h16M4 20h16")), kind: zeichen('<circle cx="12" cy="6" r="3"/>' + p("M7 21c0-7 1.500-10 5-10s5 3 5 10z")),
  "r-lesen": zeichen(p("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z") + '<circle cx="12" cy="12" r="3"/>'), "r-buendeln": zeichen(p("M4 5v14M8 5v14M12 5v14M15 12h6M18.500 9.500 21 12l-2.500 2.500")), "r-legen": zeichen(p("M4 20h16M12 4v11M8 11l4 4 4-4")),
};
const weich = t => t * t * (3 - 2 * t), misch = (a, b, t) => a + (b - a) * t, klemme = (v, a, b) => Math.min(b, Math.max(a, v));
/* wahre Größe eines Teils in cm (liegend) */
const masse = e => { const g = 10 ** Math.floor(e / 3); return [[g, g, g], [g, g, 10 * g], [10 * g, g, 10 * g]][form(e)]; };

/* Quader mit runden Kanten, Mitte im Ursprung */
function quader([x, y, z], r, fein = 3) {
  const h = [x / 2, y / 2, z / 2], pos = [], nor = [], idx = [], rund = Array.from({ length: fein + 1 }, (_, i) => Math.tan(i / fein * Math.PI / 4)), stufen = a => [...rund.map(t => -h[a] + r - r * t).reverse(), ...rund.map(t => h[a] - r + r * t)], n = 2 * fein + 2;
  for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
    const b = (a + 1) % 3, c = (a + 2) % 3, anfang = pos.length / 3;
    for (const v of stufen(c)) for (const u of stufen(b)) { const q = []; q[a] = s * h[a]; q[b] = u; q[c] = v; const i = q.map((w, k) => klemme(w, r - h[k], h[k] - r)), d = q.map((w, k) => w - i[k]), l = Math.hypot(...d); nor.push(...d.map(w => w / l)); pos.push(...i.map((w, k) => w + d[k] / l * r)); }
    for (let k = 0; k < n - 1; k++) for (let j = 0; j < n - 1; j++) { const p = anfang + k * n + j; idx.push(...(s > 0 ? [p, p + 1, p + n + 1, p, p + n + 1, p + n] : [p, p + n + 1, p + 1, p, p + n, p + n + 1])); }
  }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.Float32BufferAttribute(nor, 3)); g.setIndex(idx); g.computeBoundingSphere(); return g;
}
/* Einkerbungen: feine Linien jeden Zentimeter, kräftigere alle 10 und 100 cm. Zu dichte Linien verblassen, statt zu flimmern */
function kerben(stoff, [x, y, z]) {
  stoff.onBeforeCompile = s => {
    s.uniforms.halb = { value: new T.Vector3(x / 2, y / 2, z / 2) };
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOrt; varying vec3 vRicht;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOrt = position; vRicht = normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vOrt; varying vec3 vRicht; uniform vec3 halb;
      float linie(float q, float px, float s, float b, float ganz) { if (ganz < s * .5) return 0.; float f = abs(fract(q / s - .5) - .5) * s, w = max(b, px * .7); return (1. - smoothstep(w, w + px, f)) * smoothstep(2.5, 8., s / px) ; }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
      { vec3 q = vOrt + halb, px = max(fwidth(q), vec3(1e-5)), n = abs(normalize(vRicht)); float d = 0., h = 0.;
        for (int i = 0; i < 3; i++) { float m = 1. - smoothstep(.45, .8, n[i]), g = halb[i] * 2.;
          d = max(d, m * max(max(linie(q[i], px[i], 1., .022, g) * .42, linie(q[i], px[i], 10., .11, g) * .55), linie(q[i], px[i], 100., .5, g) * .6));
          h = max(h, m * linie(q[i] - .07, px[i], 1., .03, g) * .16); }
        diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(1.), h * (1. - d)), diffuseColor.rgb * .3, d); }`);
  };
  return stoff;
}

export { quader, kerben, masse, FARBE };   // für die Bilder aus tools/bilder_stellenwerte.js

/* Teile, die sich einzeln teilen lassen: nur → [Ansicht, Zahlenraum, Rätsel] (js/modelle.js, aufgaben) */
const NUR = { frei100: ["legen", 100], lesen100: ["raetsel", 100, "lesen"], buendeln100: ["raetsel", 100, "buendeln"], legen100: ["raetsel", 100, "legen"],
  frei1000: ["legen", 1000], lesen1000: ["raetsel", 1000, "lesen"], buendeln1000: ["raetsel", 1000, "buendeln"], legen1000: ["raetsel", 1000, "legen"],
  frei1000000: ["legen", 1000000], lesen1000000: ["raetsel", 1000000, "lesen"], buendeln1000000: ["raetsel", 1000000, "buendeln"], legen1000000: ["raetsel", 1000000, "legen"], groesse: ["groesse", 1000000] };
export function stellenwerte(feld, { stand = null, beiRege = null, beiRuhe = null, nur = "", klar = false } = {}) {
  const allein = Object.hasOwn(NUR, nur) ? NUR[nur] : null, el = document.createElement("div"); el.className = "sw";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Stellenwerttafel mit Würfelmaterial. Pfeiltasten drehen."></canvas><div class="sw-schilder"></div>
    <div class="sw-oben"><div class="sw-ansicht" role="group" aria-label="Ansicht">${ANSICHT.map(([k, t]) => `<button data-a="${k}">${t}</button>`).join("")}</div></div>
    <div class="sw-schalter"></div>
    <div class="sw-unten"><div class="sw-wert" aria-live="polite"></div><div class="sw-wahl"></div></div>
    <div class="sw-info" hidden><button data-zu aria-label="Schließen">×</button><p>Tippe auf eine Spalte, dann kommt ein Teil dazu. Mit − geht eins weg.</p><p>Liegen zehn oder mehr Teile in einer Spalte, erscheint „Bündeln“: Zehn werden zu einem Teil der nächsten Stelle.</p><p>Tippe auf eine Stange, eine Platte oder einen Tausender, dann zerfällt das Teil in zehn kleinere (entbündeln).</p><p>Bis 1 000 000 sind die Teile ab dem Tausender zehnmal kleiner gezeichnet. Wie groß sie im Vergleich wirklich sind, zeigt „Echte Größe“.</p></div><div class="sw-lade" hidden></div>`;
  if (allein) el.querySelector(".sw-oben").hidden = true;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), schilder = $(".sw-schilder"), lade = $(".sw-lade"), wahl = $(".sw-wahl"), zeile = $(".sw-wert");
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let R;
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, alpha: klar, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.hidden = false; lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".sw-unten").hidden = $(".sw-oben").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.setClearColor(HINTERGRUND, klar ? 0 : 1);   // klar: durchsichtiger Grund für tools/bilder_stellenwerte.js
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;

  /* ---------- Szene ---------- */
  const Z = { ansicht: "legen", raum: 1000, ziffern: true, summe: false, wort: false, oben: false, raetsel: "lesen", gross: 0, offen: false };
  let B = { az: 0, ho: 50, ab: 1 }, n = zerlege(347), A = null, spruch = null;
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(28, 1, .1, 200), brett = new T.Group(), reihe = new T.Group(); szene.add(brett, reihe);
  szene.add(new T.HemisphereLight(0xffffff, 0xa9b6cc, 1.55));
  const licht = new T.DirectionalLight(0xfff4e2, 2.1); licht.castShadow = true; licht.shadow.mapSize.set(2048, 2048); licht.shadow.radius = 4; szene.add(licht, licht.target);
  const weg = new Set(), merke = x => { weg.add(x); return x; };
  /* HELL: gelb wie der Knopf „Bündeln“, für die zehn Teile, die zusammengehören */
  const FORM = STELLEN.map((_, e) => merke(quader(masse(e), .045 * 10 ** Math.floor(e / 3)))), STOFF = STELLEN.map((_, e) => merke(kerben(new T.MeshStandardMaterial({ color: FARBE[e][0], roughness: .5 }), masse(e))));
  const HELL = STELLEN.map((_, e) => merke(kerben(new T.MeshStandardMaterial({ color: 0xffc21f, roughness: .5 }), masse(e))));
  const teil = e => { const m = new T.Mesh(FORM[e], STOFF[e]); m.castShadow = m.receiveShadow = true; m.userData.e = e; return m; };

  /* ---------- Bewegungen: jedes Teil fliegt für sich ---------- */
  let fluege = new Set(), uhren = new Set();
  const v1 = new T.Vector3(), v2 = new T.Vector3();
  function fliegen(m, zu, { ms = 420, warte = 0, bogen = 0, k = m.scale.x, von = null, danach = null } = {}) {
    for (const f of fluege) if (f.m === m) fluege.delete(f);
    if (ruhig) { m.position.set(...zu); m.scale.setScalar(k); danach?.(); neu(); return; }
    fluege.add({ m, von: von || m.position.toArray(), zu, k0: m.scale.x, k1: k, t: -warte, ms, bogen, danach }); neu();
  }
  const spaeter = (ms, f) => { if (ruhig) return f(); uhren.add({ t: ms, f }); neu(); };
  function schrittBewegung(dt) {
    for (const u of [...uhren]) if ((u.t -= dt) <= 0) { uhren.delete(u); u.f(); }
    for (const f of [...fluege]) { f.t += dt; const t = klemme(f.t / f.ms, 0, 1), w = weich(t); f.m.position.set(...f.von.map((a, i) => misch(a, f.zu[i], w) + (i === 1 ? Math.sin(Math.PI * t) * f.bogen : 0))); f.m.scale.setScalar(misch(f.k0, f.k1, w)); if (t === 1) { fluege.delete(f); f.danach?.(); } }
  }
  /* alles sofort ans Ziel */
  const eile = () => { for (let i = 0; i < 40 && (fluege.size || uhren.size); i++) schrittBewegung(1e4); };

  /* ---------- Die Stellenwerttafel ---------- */
  let sp = [], breit = true, plan = "", tafel = null, flaeche = null;
  const lager = Array.from({ length: 7 }, () => []);   // je Stelle die liegenden Teile { e, m, da }
  const klein = () => Z.raum === 1000000, gross = e => e === 6 || (e === 3 && !klein());
  const mass = e => (e < 3 ? 1 : klein() ? 10 ** Math.floor(e / 3) / 10 : 10 ** Math.floor(e / 3)) / 10 ** Math.floor(e / 3);
  const TIEFE = () => breit ? { o: n[3] ? -14 : -11.5, a: n[3] ? -9.5 : -7, b: 7, u: 13 } : { o: -20, a: -15.5, b: 15, u: 21.5 };
  function ordneSpalten() {
    const s = spalten(Z.raum, n); breit = Z.raum < 1e6 && W > H * 1.15; const k = [s, breit].join();
    if (k === plan) return false; plan = k; let x = 0; sp = s.map(e => { const b = spaltenbreite(e, breit && e === 2, gross(e)); if (klein() && e === 2) x += 1.4; const o = { e, b, x: x + b / 2 }; x += b; return o; }); sp.forEach(o => { o.x -= x / 2; }); sp.breite = x;
    if (tafel) { brett.remove(tafel, flaeche); for (const m of [tafel, flaeche]) { m.geometry.dispose(); } flaeche.material.map.dispose(); flaeche.material.dispose(); }
    const t = TIEFE(), b = x + 2.4, l = t.u - t.o + 1.6; tafel = new T.Mesh(quader([b, 1.2, l], .4), brettStoff); tafel.position.set(0, -.62, (t.u + t.o) / 2); tafel.receiveShadow = tafel.castShadow = true;
    const c = document.createElement("canvas"), m = Math.min(34, 3000 / b); c.width = Math.round(b * m); c.height = Math.round(l * m); const bild = new T.CanvasTexture(c); bild.colorSpace = T.SRGBColorSpace; bild.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); bild.minFilter = T.LinearMipmapLinearFilter;
    flaeche = new T.Mesh(new T.PlaneGeometry(b, l), new T.MeshStandardMaterial({ map: bild, roughness: .85, transparent: true })); flaeche.rotation.x = -Math.PI / 2; flaeche.position.set(0, -.012, (t.u + t.o) / 2); flaeche.receiveShadow = true; Object.assign(flaeche.userData, { c, m, b, l });
    brett.add(tafel, flaeche); return true;
  }
  const brettStoff = merke(new T.MeshStandardMaterial({ color: 0xf3f1ea, roughness: .8 }));
  function male2d() {
    const { c, m, b, l } = flaeche.userData, x = c.getContext("2d"), t = TIEFE(), X = v => (v + b / 2) * m, Y = v => (v - (t.u + t.o) / 2 + l / 2) * m, letzte = Math.max(...sp.map(o => n[o.e] ? o.e : 0));
    x.clearRect(0, 0, c.width, c.height); x.textAlign = "center"; x.textBaseline = "alphabetic";
    for (const o of sp) {
      const [, dunkel, hell] = FARBE[o.e], l0 = X(o.x - o.b / 2) + m * .14, w = o.b * m - m * .28, kasten = (y0, y1, f) => { x.fillStyle = f; x.beginPath(); x.roundRect(l0, Y(y0), w, Y(y1) - Y(y0), m * .6); x.fill(); };
      kasten(t.o, t.a - .3, dunkel); kasten(t.a, t.b, hell); kasten(t.b + .3, t.u, "#ffffff"); x.strokeStyle = dunkel; x.lineWidth = m * .12; x.stroke();
      x.fillStyle = "#fff"; x.font = `800 ${m * 3.6}px Nunito, system-ui, sans-serif`; x.fillText(STELLEN[o.e][0], X(o.x), Y((t.o + t.a - .3) / 2) + m * 1.28);
      const k = n[o.e]; if (!zifferDa() || (!k && o.e > letzte)) continue;
      x.fillStyle = k > 9 ? "#c2570c" : dunkel; x.font = `800 ${m * (k > 9 ? 4.6 : 5.6)}px Nunito, system-ui, sans-serif`; x.fillText(k, X(o.x), Y((t.b + .3 + t.u) / 2) + m * (k > 9 ? 1.62 : 1.98));
    }
    flaeche.material.map.needsUpdate = true;
  }
  const zifferDa = () => Z.ansicht === "raetsel" ? !!A?.fertig : Z.ziffern;
  const ortVon = (e, i) => { const o = sp.find(o => o.e === e), [x, y, z] = platz(e, i, breit, gross(e)); return [(o?.x || 0) + x, y, z]; };
  /* Alle Teile an ihren Platz; was fehlt, fällt herein, was zu viel ist, verschwindet */
  function lege({ schnell = false } = {}) {
    const neuGebaut = ordneSpalten();
    for (let e = 0; e < 7; e++) { const l = lager[e];
      while (l.length > n[e]) { const s = l.pop(); s.weg = true; if (s.m) fliegen(s.m, [s.m.position.x, s.m.position.y + 4, s.m.position.z], { ms: 260, k: .001, danach: () => brett.remove(s.m) }); }
      let i0 = 0; while (l.length < n[e]) { const s = { e, m: teil(e) }, zu = ortVon(e, l.length); s.m.scale.setScalar(mass(e)); l.push(s); brett.add(s.m); s.m.position.set(zu[0], zu[1] + 16, zu[2]); s.m.scale.setScalar(mass(e) * .3); fliegen(s.m, zu, { ms: 380, warte: 34 * i0++, k: mass(e) }); s.frisch = true; }
      l.forEach((s, i) => { s.i = i; if (s.frisch) { s.frisch = false; return; } if (!s.m) return; const zu = ortVon(e, i); if (v1.set(...zu).distanceTo(s.m.position) > .01 || [...fluege].some(f => f.m === s.m) || Math.abs(s.m.scale.x - mass(e)) > 1e-6) { if (neuGebaut) { for (const f of fluege) if (f.m === s.m) fluege.delete(f); s.m.position.set(...zu); s.m.scale.setScalar(mass(e)); } else fliegen(s.m, zu, { ms: 320, k: mass(e) }); } }); }
    if (schnell) eile();
    leuchte(); male2d(); melden(); knoepfeSpalten(); if (neuGebaut && B.ab === 1 && !Z.oben && Math.abs(B.az) < .01) schnell ? B = ziel() : fliege(ziel(), 600); neu();
  }
  const leuchte = () => lager.forEach((l, e) => l.forEach((s, i) => { if (s.m) s.m.material = n[e] > 9 && i < 10 && e < 6 ? HELL[e] : STOFF[e]; }));
  const darf = e => sp.some(o => o.e === e) && n[e] < HOECHST && wert(n) + 10 ** e <= Z.raum && !(Z.ansicht === "raetsel" && A?.fertig);
  const fest = () => Z.ansicht === "raetsel" && (Z.raetsel !== "legen" || !!A?.fertig);
  function dazu(e, k) { if (fest() || (k > 0 ? !darf(e) : !n[e])) return; n[e] += k; spruch = null; lege(); }

  /* Zehn Teile fliegen zusammen, werden eins und wandern in die nächste Spalte */
  /* Maßstab, in dem ein Teil genau so groß ist wie zehn der nächstkleineren auf der Tafel */
  const zeit = 620, verbund = e => 10 * mass(e - 1) * Math.min(...masse(e - 1)) / Math.max(...masse(e));
  function buendle(e) {
    if (n[e] < 10 || e > 5 || n[e + 1] >= HOECHST) return; const l = lager[e]; if (l.slice(0, 10).some(s => !s.m)) eile();
    const zehn = l.splice(0, 10), k = mass(e), o = sp.find(o => o.e === e), mitte = [o.x, 9, breit ? 0 : 1]; n[e] -= 10; n[e + 1]++; spruch = null;
    const s = { e: e + 1, m: null }; lager[e + 1].push(s);
    for (const [i, t] of zehn.entries()) { t.m.material = STOFF[e]; const v = imVerbund(e, i); fliegen(t.m, mitte.map((a, j) => a + v[j]), { ms: zeit, warte: i * 25, k, bogen: 1.5 }); }
    lege();
    spaeter(zeit + 300, () => { zehn.forEach(t => brett.remove(t.m)); for (const f of fluege) if (zehn.some(t => t.m === f.m)) fluege.delete(f); if (s.weg) return; s.m = teil(e + 1); s.m.position.set(...mitte); s.m.scale.setScalar(verbund(e + 1)); brett.add(s.m); fliegen(s.m, ortVon(e + 1, s.i), { ms: 700, k: mass(e + 1), bogen: 3 }); leuchte(); });
  }
  /* Ein Teil hebt ab, zerfällt in zehn, die zehn wandern eine Spalte nach rechts */
  function entbuendle(e, i = lager[e].length - 1) {
    if (e < 1 || !n[e] || n[e - 1] > HOECHST - 10) return false; const s = lager[e][i]; if (!s?.m) return false;
    lager[e].splice(i, 1); n[e]--; n[e - 1] += 10; spruch = null; const o = sp.find(o => o.e === e), k = mass(e - 1), mitte = [o.x, 9, breit ? 0 : 1], g = verbund(e), zehn = Array.from({ length: 10 }, () => ({ e: e - 1, m: null })); for (const t of zehn) t.i = lager[e - 1].push(t) - 1;   // der Platz steht sofort fest: Ohne Bewegungen („reduzierte Bewegung“) landen die Teile noch vor lege()
    s.m.material = STOFF[e]; const plan0 = plan; fliegen(s.m, mitte, { ms: 560, k: g, bogen: 1, danach: () => { brett.remove(s.m); zehn.forEach((t, j) => { if (t.weg) return; const v = imVerbund(e - 1, j); t.m = teil(e - 1); t.m.scale.setScalar(k); t.m.position.set(...mitte.map((a, q) => a + v[q])); brett.add(t.m); fliegen(t.m, ortVon(e - 1, t.i), { ms: zeit, warte: 160 + j * 30, bogen: 2 }); }); leuchte(); } });
    lege(); if (plan0 !== plan) { eile(); lege(); } return true;
  }
  function setzeZahl(z) { eile(); if (z > Z.raum) Z.raum = RAEUME.find(r => r >= z); n = zerlege(z); spruch = null; lege(); leiste(); }

  /* ---------- Echte Größe: alle Teile nebeneinander, maßstabsgetreu und aufrecht ---------- */
  const steht = e => { const [x, y, z] = masse(e); return form(e) === 0 ? [x, y, z] : form(e) === 1 ? [x, z, y] : [x, z, y]; };
  const stufen = []; let boden = null, figur = null, auf = 0, aufZiel = 0;
  function baueReihe() {
    let x = 0; for (let e = 0; e < 7; e++) { const [b, h, t] = steht(e), g = new T.Group(); x += e ? b * .55 + steht(e - 1)[0] * .5 : 0; g.position.set(x + b / 2, h / 2, -t / 2); x += b; stufen.push({ g, e, b, h, t, teile: [] }); reihe.add(g);
      if (!e) { const m = teil(0); g.add(m); stufen[e].teile.push({ m, v: [0, 0, 0] }); continue; }
      const u = e - 1, [ub, uh, ut] = steht(u), f = form(e);
      for (let k = 0; k < 10; k++) { const m = teil(u), d = k - 4.5; m.material = stufenStoff(e, u); if (form(u) !== 0) m.rotation.x = Math.PI / 2; const v = f === 1 ? [0, d * uh, 0] : f === 2 ? [d * ub, 0, 0] : [0, 0, d * ut]; g.add(m); stufen[e].teile.push({ m, v }); } }
    boden = new T.Mesh(merke(new T.PlaneGeometry(6000, 6000)), merke(new T.MeshStandardMaterial({ color: 0x1b3350, roughness: 1 }))); boden.rotation.x = -Math.PI / 2; boden.receiveShadow = true; reihe.add(boden);
    /* Spielfigur, 1,30 m */
    figur = new T.Group(); const holz = merke(new T.MeshStandardMaterial({ color: 0xe9c08a, roughness: .6 })), koerper = new T.Mesh(merke(new T.CylinderGeometry(9, 21, 92, 48)), holz), kopf = new T.Mesh(merke(new T.SphereGeometry(20, 48, 32)), holz), fuss = new T.Mesh(merke(new T.CylinderGeometry(21, 23, 5, 48)), holz);
    koerper.position.y = 51; kopf.position.y = 110; fuss.position.y = 2.5; for (const m of [koerper, kopf, fuss]) { m.castShadow = m.receiveShadow = true; figur.add(m); } figur.position.set(x + 55, 0, -30); reihe.add(figur);
  }
  const stufenStoffe = new Map(); function stufenStoff(e, u) { const k = e * 10 + u; if (!stufenStoffe.has(k)) stufenStoffe.set(k, merke(kerben(new T.MeshStandardMaterial({ color: FARBE[e][0], roughness: .5 }), masse(u)))); return stufenStoffe.get(k); }
  function faechern() { for (const s of stufen) { const a = s.e === Z.gross ? auf : 0; for (const { m, v } of s.teile) m.position.set(...v.map(q => q * (1 + a * (form(s.e) === 0 ? 1.1 : .35)))); s.g.position.y = s.h / 2 * (1 + (form(s.e) === 1 ? a * .35 : 0)); } }

  /* ---------- Rätsel ---------- */
  function frage() {
    eile(); spruch = null; let z; do { z = zufallszahl(Z.raum); } while (z === A?.z); A = { z, fertig: false };
    if (Z.raetsel === "legen") { n = zerlege(0); A.wort = Math.random() < .5; } else { n = Z.raetsel === "buendeln" ? ungebuendelt(z) : zerlege(z); A.wahl = antworten(n, Z.raum); }
    lege({ schnell: Z.raetsel !== "legen" }); leiste();
  }
  function antworte(w) {
    if (!A || A.fertig) return;
    if (Z.raetsel === "legen") {
      if (wert(n) !== A.z) { spruch = ["Das ist noch nicht die Zahl.", "nein"]; return melden(); }
      if (!gebuendelt(n)) { spruch = ["Stimmt! Du kannst noch bündeln.", "gut"]; return melden(); }
      A.fertig = true; spruch = [`Richtig! ${fmt(A.z)}`, "gut"];
    } else { A.fertig = true; A.gewaehlt = w; spruch = [(w === A.z ? "Richtig! " : "Leider nein. ") + `${summe(n)} = ${fmt(A.z)}`, w === A.z ? "gut" : "nein"]; if (!gebuendelt(n)) spruch[0] = (w === A.z ? "Richtig! " : "Leider nein. ") + `Das ist die Zahl ${fmt(A.z)}`; }
    male2d(); leiste(); neu();
  }

  /* ---------- Bedienung ---------- */
  const bild = (d, z, name, an) => `<button ${d} class="bild" aria-label="${name}" title="${name}" ${an === undefined ? "" : `aria-pressed="${!!an}"`}>${BILD[z]}</button>`;
  function melden() {
    const [t, art = ""] = spruch || [Z.ansicht === "legen" ? [Z.wort && zahlwort(wert(n), true), Z.summe && (summe(n) || "0")].filter(Boolean).join("  ·  ") : Z.ansicht === "groesse" ? GROSS[Z.gross] : Z.raetsel === "legen" && A ? `Lege ${A.wort ? zahlwort(A.z, true) : fmt(A.z)}` : "Welche Zahl ist das?"];
    zeile.className = "sw-wert " + art; zeile.hidden = !t; if (zeile.textContent !== t) zeile.textContent = t; const i = wahl.querySelector("input"); if (i && document.activeElement !== i) i.value = fmt(wert(n)); messeRand();
  }
  const GROSS = ["1 Einer: 1 cm breit", "1 Zehner = 10 Einer", "1 Hunderter = 10 Zehner", "1 Tausender = 10 Hunderter", "1 Zehntausender = 10 Tausender: 1 m hoch", "1 Hunderttausender = 10 Zehntausender", "1 Million = 10 Hunderttausender"];
  function leiste() {
    el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === Z.ansicht)); el.dataset.ansicht = Z.ansicht; const a = Z.ansicht;
    $(".sw-schalter").innerHTML = a === "legen" ? bild('data-s="ziffern"', "ziffern", "Ziffern zeigen", Z.ziffern) + bild('data-s="summe"', "summe", "Als Plusaufgabe zeigen", Z.summe) + bild('data-s="wort"', "wort", "Zahlwort zeigen", Z.wort) + bild('data-s="oben"', "oben", "Von oben", Z.oben) + bild('data-s="leer"', "leer", "Tafel leeren") + bild('data-s="info"', "info", "So geht es")
      : a === "groesse" ? bild('data-s="offen"', "auseinander", "In zehn Teile zerlegen", Z.offen) : allein ? "" : RAETSEL.map(([k, t]) => bild(`data-r="${k}"`, "r-" + k, t, Z.raetsel === k)).join("");
    const raum = allein ? "" : `<span class="sw-raum" role="group" aria-label="Zahlenraum">${RAEUME.map(r => `<button data-z="${r}" aria-pressed="${Z.raum === r}" aria-label="bis ${fmt(r)}">${fmt(r)}</button>`).join("")}</span>`;
    wahl.innerHTML = a === "legen" ? raum + `<span class="sw-zahl"><input inputmode="numeric" autocomplete="off" maxlength="9" aria-label="Zahl eingeben" value="${fmt(wert(n))}">${bild('data-w="zufall"', "zufall", "Zufallszahl")}</span>`
      : a === "groesse" ? STELLEN.map(([k, t], e) => `<button class="sw-stelle" data-g="${e}" aria-pressed="${Z.gross === e}" title="${t}" aria-label="${t}" style="--f:#${FARBE[e][0].toString(16).padStart(6, "0")}">${k}</button>`).join("")
      : (A?.fertig ? "" : raum) + `<span class="sw-antwort">${A?.fertig ? '<button class="haupt" data-w="neu">Weiter</button>' : Z.raetsel === "legen" ? '<button class="haupt" data-w="pruefen">Prüfen</button>' : (A?.wahl || []).map(z => `<button class="haupt" data-l="${z}">${fmt(z)}</button>`).join("")}</span>`;
    knoepfeSpalten(); melden();
  }
  /* Über den Spalten: − und + vorn, „Bündeln“ hinten, sobald zehn Teile liegen */
  let kn = [];
  function knoepfeSpalten() {
    const an = Z.ansicht !== "groesse", k = an ? [sp.map(o => o.e), fest(), sp.map(o => (n[o.e] > 9 && o.e < 6 && Z.ansicht === "legen") || (n[o.e] > 9 && Z.ansicht === "raetsel" && !A?.fertig))].join("|") : "g"; if (schilder.dataset.k !== k) {
      schilder.dataset.k = k; schilder.textContent = ""; kn = [];
      if (an) for (const o of sp) {
        const name = STELLEN[o.e][1]; if (!fest()) { const d = document.createElement("div"); d.className = "sw-pm"; d.innerHTML = `<button data-e="${o.e}" data-d="-1" aria-label="${name}: eins weg">−</button><button data-e="${o.e}" data-d="1" aria-label="${name}: eins dazu">+</button>`; schilder.append(d); kn.push({ d, o, art: "pm" }); }
        if (n[o.e] > 9 && o.e < 6 && !(Z.ansicht === "raetsel" && A?.fertig)) { const d = document.createElement("button"); d.className = "sw-buendel"; d.dataset.b = o.e; d.textContent = "Bündeln"; d.setAttribute("aria-label", `10 ${name} bündeln`); schilder.append(d); kn.push({ d, o, art: "b" }); }
      }
      if (!an) for (const s of stufen) { const d = document.createElement("div"); d.className = "sw-schild"; d.textContent = fmt(10 ** s.e); schilder.append(d); kn.push({ d, s, art: "s" }); }
      if (!an) { const d = document.createElement("div"); d.className = "sw-schild leise"; d.textContent = "1,30 m"; schilder.append(d); kn.push({ d, art: "f" }); }
      messeRand();
    }
    for (const { d, o, art } of kn) if (art === "pm") { d.children[0].disabled = !n[o.e]; d.children[1].disabled = !darf(o.e); }
  }
  function knoepfeSetzen() {
    const t = TIEFE(), hin = (x, y, z) => { v1.set(x, y, z).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H, v1.z < 1]; }, schief = Math.abs((B.az + 540) % 360 - 180) > 50;
    let eng = false;
    for (const { d, o, s, art } of kn) {
      let x, y, da = true;
      if (art === "pm") { [x, y] = hin(o.x, 0, t.u + .9); const a = hin(o.x - o.b / 2, 0, t.u)[0], b = hin(o.x + o.b / 2, 0, t.u)[0]; eng ||= Math.abs(b - a) < (W >= 1500 && H >= 800 ? 116 : 96); da = !schief; }
      else if (art === "b") { [x, y] = hin(o.x, 0, t.a - 2.5); da = !schief; }
      else if (art === "s") { const m = stufen[s.e]; [x, y, da] = hin(m.g.position.x, m.g.position.y + m.h / 2 * (1 + (form(s.e) === 1 && s.e === Z.gross ? auf * .35 : 0)), m.g.position.z); const g = Math.abs(hin(m.g.position.x - m.b / 2, m.h, 0)[0] - hin(m.g.position.x + m.b / 2, m.h, 0)[0]) * (form(s.e) === 1 ? 3 : 1); da = da && (s.e === Z.gross || (g > 34 && s.e < Z.gross)); y -= 6; }
      else { [x, y, da] = hin(figur.position.x, 132, figur.position.z); da = da && Z.gross > 4; }
      d.style.visibility = da && x > -40 && x < W + 40 ? "" : "hidden"; d.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,${art === "pm" ? "0" : art === "b" ? "-50%" : "-100%"})`;
    }
    if (kn[0]?.art === "pm" || kn[0]?.art === "b") { if (schilder.classList.contains("hoch") !== eng) { schilder.classList.toggle("hoch", eng); messeRand(); } }
  }
  function zeige(a) {
    eile(); Z.ansicht = a; spruch = null; Z.oben = false; $(".sw-info").hidden = true; brett.visible = a !== "groesse"; reihe.visible = a === "groesse"; if (a === "groesse" && !stufen.length) baueReihe();
    if (a === "raetsel") { frei ??= [...n]; frage(); } else { A = null; if (a === "legen" && frei) { n = frei; frei = null; n = wert(n) > Z.raum ? zerlege(BEISPIEL[Z.raum]) : n; } lege({ schnell: true }); }
    auf = aufZiel = a === "groesse" && Z.offen ? 1 : 0; if (a === "groesse") faechern(); leiste(); B = ziel(); flug = null; sicht = null; neu();
  }
  let frei = null; const BEISPIEL = { 100: 47, 1000: 347, 1000000: 243516 };
  function setzeRaum(r) { if (r === Z.raum) return; eile(); const z = wert(n); Z.raum = r; if (Z.ansicht === "raetsel") return frage(); n = z > r || (r === 1000000 && z < 1000) ? zerlege(BEISPIEL[r]) : zerlege(z); spruch = null; lege({ schnell: true }); leiste(); sicht = null; }
  $(".sw-ansicht").onclick = e => { const a = e.target.closest("[data-a]")?.dataset.a; if (a) zeige(a); };
  schilder.onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.b) { buendle(+b.dataset.b); lege(); } else dazu(+b.dataset.e, +b.dataset.d); };
  $(".sw-info [data-zu]").onclick = () => { $(".sw-info").hidden = true; };
  $(".sw-schalter").onclick = e => { const b = e.target.closest("button"); if (!b) return; const { s, r } = b.dataset;
    if (r) { Z.raetsel = r; A = null; frage(); }
    if (s === "ziffern" || s === "summe" || s === "wort") { Z[s] = !Z[s]; male2d(); melden(); neu(); }
    if (s === "oben") { Z.oben = !Z.oben; fliege(ziel()); }
    if (s === "leer") { eile(); n = zerlege(0); spruch = null; lege(); }
    if (s === "offen") { Z.offen = !Z.offen; aufZiel = Z.offen ? 1 : 0; neu(); }
    if (s === "info") { const i = $(".sw-info"); i.hidden = !i.hidden; return; }
    leiste(); const k = Object.keys(b.dataset)[0]; $(`.sw-schalter [data-${k}="${b.dataset[k]}"]`)?.focus({ preventScroll: true }); };
  wahl.onclick = e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.z) setzeRaum(+d.z); if (d.g) stufe(+d.g); if (d.l) antworte(+d.l);
    if (d.w === "zufall") setzeZahl(zufallszahl(Z.raum)); if (d.w === "neu") { B = { ...B }; frage(); } if (d.w === "pruefen") antworte();
    const k = Object.keys(d)[0]; wahl.querySelector(`[data-${k}="${d[k]}"]`)?.focus({ preventScroll: true }); };
  const lies = i => { const t = i.value.replace(/[\s.\u202f]/g, ""); if (/^\d{1,7}$/.test(t) && +t <= 1000000) { if (+t !== wert(n)) setzeZahl(+t); } else i.value = fmt(wert(n)); };
  wahl.addEventListener("change", e => { if (e.target.matches("input")) lies(e.target); });
  wahl.addEventListener("focusin", e => { if (e.target.matches("input")) e.target.select(); });
  wahl.addEventListener("keydown", e => { if (!e.target.matches("input")) return; e.stopPropagation(); if (e.key === "Enter") { e.target.blur(); } if (e.key === "Escape") { e.target.value = fmt(wert(n)); e.target.blur(); } });
  function stufe(e) { const vor = Z.gross; Z.gross = e; auf = 0; aufZiel = Z.offen ? 1 : 0; faechern(); B = { ...B, ab: 1 }; if (Math.abs(vor - e) && sicht) reise = { von: { m: sicht.m.clone(), r: sicht.r }, t: 0, ms: ruhig ? 1 : 900 + 450 * Math.abs(vor - e) }; leiste(); neu(); }

  /* Antippen */
  const strahl = new T.Raycaster(), maus = new T.Vector2();
  function treffer(x, y) { const r = lw.getBoundingClientRect(); maus.set((x - r.left) / r.width * 2 - 1, 1 - (y - r.top) / r.height * 2); szene.updateMatrixWorld(); strahl.setFromCamera(maus, kam); return strahl.intersectObjects(Z.ansicht === "groesse" ? stufen.flatMap(s => s.teile.map(t => t.m)) : [...lager.flatMap(l => l.filter(s => s.m).map(s => s.m)), ...(flaeche ? [flaeche] : [])], false)[0]; }
  function tippe(x, y) {
    const h = treffer(x, y); if (!h) return false;
    if (Z.ansicht === "groesse") { const s = stufen.find(s => s.teile.some(t => t.m === h.object)); if (s.e !== Z.gross) stufe(s.e); else if (s.e) { Z.offen = !Z.offen; aufZiel = Z.offen ? 1 : 0; leiste(); neu(); } return true; }
    if (Z.ansicht === "raetsel" && A?.fertig) return true;
    if (h.object !== flaeche) { const e = h.object.userData.e, i = lager[e].findIndex(s => s.m === h.object); if (i < 0) return true; if (e > 0) { if (sp.some(o => o.e === e - 1)) entbuendle(e, i); } else dazu(0, 1); return true; }
    const t = TIEFE(), o = sp.find(o => Math.abs(h.point.x - o.x) <= o.b / 2); if (o && h.point.z > t.o && h.point.z < t.u) dazu(o.e, 1); return true;
  }

  /* ---------- Blick ---------- */
  const ziel = () => Z.ansicht === "groesse" ? { az: -28, ho: 20, ab: 1 } : Z.oben ? { az: 0, ho: 89.9, ab: 1 } : { az: 0, ho: H > W * 1.15 ? 60 : n[3] || klein() ? 57 : 50, ab: 1 };
  let schwung = { x: 0, y: 0 }, flug = null, reise = null, W = 1, H = 1, sicht = null;
  const hand = new Map(); let spreiz = 0, tippZeit = 0, bewegt = 0, ersterFinger = true;
  const fliege = (z, ms = 800) => { flug = { von: { ...B }, zu: { ...z }, t: 0, ms: ruhig ? 1 : ms }; flug.zu.az = flug.von.az + ((z.az - flug.von.az + 540) % 360 + 360) % 360 - 180; schwung.x = schwung.y = 0; neu(); };
  const grenzen = () => { B.ab = klemme(B.ab, .3, 2.5); B.ho = klemme(B.ho, Z.ansicht === "groesse" ? 3 : 12, 89.9); };
  const drehe = (x, y) => { const m = Math.min(.45, 260 / H); B.az -= x * m; B.ho += y * m; grenzen(); if (Z.oben && B.ho < 84) { Z.oben = false; leiste(); } neu(); };
  const zoome = f => { flug = null; B.ab *= f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { lw.setPointerCapture(e.pointerId); wahl.querySelector("input")?.blur(); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); schwung.x = schwung.y = 0; if (hand.size === 1) { bewegt = 0; ersterFinger = true; } if (hand.size === 2) { spreiz = weite(); ersterFinger = false; } });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) return;
    const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); bewegt += Math.abs(x) + Math.abs(y); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp });
    if (hand.size === 1 && bewegt < 8) return; flug = null; el.classList.add("dreht");
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); return; }
    if (hand.size === 1) { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  /* Auf der Tafel zählt schnelles Tippen als mehrere Teile, deshalb setzt ein Doppeltipp nur daneben den Blick zurück */
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (!hand.size) el.classList.remove("dreht"); if (e.timeStamp - h.t > 70 || hand.size || bewegt < 8) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 8 && !hand.size && ersterFinger && !tippe(e.clientX, e.clientY)) { if (e.timeStamp - tippZeit < 330) { fliege(ziel()); tippZeit = 0; } else tippZeit = e.timeStamp; } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(klemme(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => { const q = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key]; if (q) { flug = null; drehe(...q); } else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else return; e.preventDefault(); e.stopPropagation(); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });
  function blick(dt) {
    const frei = Math.max(H - rand.o - rand.u, H * .3), breiteFrei = Math.max(W - rand.l - rand.r, W * .5), f = Math.tan(kam.fov * RAD / 2), ty = f * frei / H, tx = f * breiteFrei / H; let m, r, z = null;
    if (Z.ansicht === "groesse") { const s = stufen[Z.gross], a = 1 + (form(s.e) === 1 ? auf * .35 : 0); const q = Math.max(s.b, s.h * a, s.t * (1 + auf * (form(s.e) === 0 ? 1.1 : 0))), mitF = s.e > 4; m = v1.set(s.g.position.x + (mitF ? s.b * .42 : -q * .12), s.h * a * .5 * (mitF ? 1.12 : 1), s.g.position.z); r = q * (mitF ? .98 : .8); z = Math.max(r / ty, (mitF ? s.b * 1.12 : q * .78) / tx); }
    else {
      /* so nah, dass die ganze Tafel samt Türmen im freien Feld liegt, gerechnet für die Grundansicht */
      const g = ziel(), h = g.ho * RAD, t = TIEFE(), hoch = Math.max(1, ...lager.map((l, e) => l.length ? gross(e) ? 10 : form(e) === 2 ? Math.min(5, l.length) + (l.length > 10 ? 5 : 0) : 1 : 0)); m = v1.set(0, 0, (t.o + t.u) / 2 + .3); r = 1; z = 0; let oben = -1e9, unten = 1e9;
      const punkte = [[t.o - .8, 0], [t.u + .8, 0], [breit ? -4 : -10, hoch]];
      for (let i = 0; i < 24; i++) { z = z || 60; oben = -1e9; unten = 1e9; let w = 0; for (const [pz, py] of punkte) { const dz = pz - m.z, u = py * Math.cos(h) - dz * Math.sin(h), d = z - (py * Math.sin(h) + dz * Math.cos(h)); oben = Math.max(oben, u / d); unten = Math.min(unten, u / d); w = Math.max(w, (sp.breite / 2 + 1.2) / d); } const k = Math.max((oben - unten) / 2 / ty, w / tx); z *= misch(1, k, .8); m.z -= (oben + unten) / 2 * z * .5; }
    }
    if (!sicht) sicht = { m: m.clone(), r: z }; let ruht = true;
    if (reise) { reise.t += dt; const k = klemme(reise.t / reise.ms, 0, 1), w = weich(k), l = Math.exp(misch(Math.log(reise.von.r), Math.log(z), w)), s = Math.abs(z - reise.von.r) > 1e-3 ? (l - reise.von.r) / (z - reise.von.r) : w; sicht.r = l; sicht.m.copy(reise.von.m).lerp(m, s); if (k === 1) reise = null; ruht = false; }
    else { const w = ruhig ? 1 : 1 - Math.exp(-dt / 90); sicht.m.lerp(m, w); sicht.r = misch(sicht.r, z, w); ruht = sicht.m.distanceTo(m) < z * .0004 && Math.abs(sicht.r - z) < z * .0004; if (ruht) { sicht.m.copy(m); sicht.r = z; } }
    const d = sicht.r * B.ab, a = B.az * RAD, h = B.ho * RAD; kam.position.set(Math.cos(h) * Math.sin(a), Math.sin(h), Math.cos(h) * Math.cos(a)).multiplyScalar(d).add(sicht.m); if (kam.position.y < .2) kam.position.y = .2; kam.lookAt(sicht.m);
    kam.aspect = W / H; kam.setViewOffset(W, H, (rand.r - rand.l) / 2, (rand.u - rand.o) / 2, W, H); kam.near = d * .04; kam.far = d * 6 + 500; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    /* Licht und Schatten passen sich der Größe des Gezeigten an */
    const q = Z.ansicht === "groesse" ? sicht.r * f * 2.6 : Math.max(sp.breite / 2, 20) + 6, L = licht.shadow.camera; licht.target.position.copy(sicht.m); licht.position.copy(sicht.m).add(v2.set(-.42, 1, .5).multiplyScalar(q * 2)); Object.assign(L, { left: -q, right: q, top: q, bottom: -q, near: q * .2, far: q * 5 }); L.updateProjectionMatrix(); licht.shadow.normalBias = q * .0016; licht.shadow.bias = -.0004;
    return !ruht;
  }

  /* ---------- Zeichnen nur bei Bedarf (wie ../koerpernetze) ---------- */
  const rand = { o: 0, u: 0, r: 0, l: 0 }; let id = 0, tot = false, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, gesetzt = 0, langsam = 0, schnell = 0, bilder = 0;
  function neu() { if (!id && !tot) id = requestAnimationFrame(schritt); }
  const setzeDichte = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot) return; const lief = zuletzt > 0, dt = lief ? Math.min(t - zuletzt, 60) : 16; zuletzt = t; let rege = hand.size > 0;
    if (fluege.size || uhren.size) { rege = true; schrittBewegung(dt); }
    if (auf !== aufZiel) { rege = true; auf = ruhig ? aufZiel : klemme(auf + Math.sign(aufZiel - auf) * dt / 700, 0, 1); faechern(); }
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); for (const s of ["az", "ho", "ab"]) B[s] = misch(flug.von[s], flug.zu[s], w); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 320); schwung.x *= b; schwung.y *= b; }
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 22) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.5, dichte * .82); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    if (male(rege, dt)) rege = true;
    if (rege) { if (!regt) { regt = true; beiRege?.(); } neu(); } else { zuletzt = 0; if (gesetzt < voll) male(false, 0); if (beiRuhe) { const l = lage(), k = JSON.stringify(l); if (regt !== false || k !== ruheBei) { regt = false; ruheBei = k; beiRuhe(l); } } else regt = false; }
  }
  function male(rege, dt) { setzeDichte(rege ? Math.min(dichte, voll) : voll); const w = blick(dt); szene.updateMatrixWorld(); R.render(szene, kam); knoepfeSetzen(); bilder++; return w; }

  /* Was gerade zu sehen ist. wieder() prüft jeden Wert, weil der Stand aus einer Sicherung oder einem Link kommen kann. Rätsel beginnen neu */
  let regt = null, ruheBei = ""; const r3 = x => Math.round(x * 1000) / 1000;
  const lage = () => ({ ansicht: Z.ansicht, raum: Z.raum, teile: (frei || n).join("-"), ziffern: Z.ziffern, summe: Z.summe, wort: Z.wort, raetsel: Z.raetsel, gross: Z.gross, offen: Z.offen, az: r3(B.az), ho: r3(B.ho), ab: r3(B.ab), ...(Z.ansicht === "raetsel" ? { aufgabe: n.join("-") + (A?.fertig ? "f" : "") } : {}) });
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    if (RAEUME.includes(l.raum)) { Z.raum = l.raum; n = zerlege(BEISPIEL[l.raum]); }
    if (typeof l.teile === "string" && /^\d{1,2}(-\d{1,2}){6}$/.test(l.teile)) { const t = l.teile.split("-").map(Number); if (t.every(k => k <= HOECHST) && wert(t) <= Z.raum) n = t; }
    for (const k of ["ziffern", "summe", "wort", "offen"]) if (typeof l[k] === "boolean") Z[k] = l[k];
    if (RAETSEL.some(r => r[0] === l.raetsel)) Z.raetsel = l.raetsel; if (Number.isInteger(l.gross) && l.gross >= 0 && l.gross < 7) Z.gross = l.gross;
    zeige(ANSICHT.some(a => a[0] === l.ansicht) ? l.ansicht : "legen"); if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, 0, 90)) B.ho = l.ho; if (zahl(l.ab, .01, 10)) B.ab = l.ab; grenzen(); Z.oben = Z.ansicht === "legen" && B.ho > 88; leiste();
  }
  const foto = () => { eile(); auf = aufZiel; if (stufen.length) faechern(); reise = null; sicht = null; male(false, 0); return new Promise((ok, nein) => lw.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), klar ? "image/png" : "image/jpeg", .92)); };
  /* Freier Platz für die Tafel zwischen den Leisten; unter der Tafel brauchen − und + ihren Platz */
  function messeRand() {
    const s = $(".sw-schalter"), quer = getComputedStyle(s).flexDirection === "row", pm = kn.find(k => k.art === "pm")?.d.offsetHeight || 0; rand.o = ($(".sw-oben").hidden ? 10 : $(".sw-oben").offsetHeight) + (quer ? s.offsetHeight : 0); rand.u = $(".sw-unten").offsetHeight + (Z.ansicht === "groesse" ? 6 : pm + 4);
    rand.r = quer ? 6 : s.childElementCount ? s.offsetWidth + 12 : 8; rand.l = quer ? 6 : Math.min(rand.r, W * .05); neu();
  }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5.5e6 / (W * H))); dichte = voll; gesetzt = 0; lege({ schnell: true }); knoepfeSpalten(); sicht = null; if (!hand.size && B.ab === 1 && Math.abs(B.az) < .01 && !Z.oben) B = ziel(); male(false, 0); messeRand(); });
  W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight);
  if (allein) { [Z.ansicht, Z.raum] = allein; if (allein[2]) Z.raetsel = allein[2]; n = zerlege(BEISPIEL[Z.raum]); if (allein[0] === "groesse") Z.gross = 0; zeige(Z.ansicht); } else { zeige("legen"); if (stand) wieder(stand); }
  ro.observe(el);
  document.fonts?.load("800 40px Nunito", "1").then(() => { if (!tot) { male2d(); neu(); } }).catch(() => {});

  const aufgabe = () => Object.keys(NUR).find(k => NUR[k][0] === Z.ansicht && (Z.ansicht === "groesse" || NUR[k][1] === Z.raum) && (!NUR[k][2] || NUR[k][2] === Z.raetsel)) || "";
  return { el, Z, lage, aufgabe, wieder, foto, halt: eile, zeige, setzeZahl, dazu, buendle: e => { buendle(e); lege(); }, entbuendle, stufe, antworte, n: () => [...n], raetselStand: () => A, liegt: () => lager.map(l => l.filter(s => s.m).length), bilder: () => bilder, ruht: () => !id && !fluege.size,
    ort: (e, i = 0) => { szene.updateMatrixWorld(); v1.copy(lager[e][i].m.position).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; }, spalte: e => { const o = sp.find(o => o.e === e); v1.set(o.x, 0, TIEFE().a + .8).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; },
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); weg.forEach(x => x.dispose()); if (tafel) { tafel.geometry.dispose(); flaeche.geometry.dispose(); flaeche.material.map.dispose(); flaeche.material.dispose(); } R.dispose(); R.forceContextLoss(); el.remove(); } };
}
