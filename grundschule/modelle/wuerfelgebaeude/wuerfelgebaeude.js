/* 3D-Modell „Würfelgebäude“.  wuerfelgebaeude(feld) baut es in ein beliebig großes Feld und gibt { weg, lage, foto, … } zurück (Anleitung: plan/MODELLE.md).

   Drei Ansichten: Bauen (mit Bauplan, der mitzählt), Ansichten (von allen Seiten, dahinter die passenden Bilder als Wände), Rätsel.
   Tippen setzt einen Würfel, „Wegnehmen“, Rechtsklick oder langes Drücken nimmt einen weg. Ziehen dreht, zwei Finger zoomen.
   Maße: Einheit = Kante eines Würfels. Von einer Seite gesehen wird der Blickwinkel fast null, dann bleiben nur noch Quadrate übrig.
   Gezeichnet wird nur, wenn sich etwas ändert (wie bei ../stellenwerte). */
import * as T from "../three-klein.js";
import { quader } from "../stellenwerte/stellenwerte.js";
import { HOCH, SEITEN, leer, kopie, summe, text, lies, groesse, ansicht, gleich, aufgabe, pruefe, zufallsbau } from "./bau.js";

const RAD = Math.PI / 180, HINTERGRUND = 0x0a1626, HOLZ = 0xf0b45c, FARBE = { oben: 0xffcf3f, vorne: 0x3f86f0, seite: 0xe8544c }, CSS = { vorne: "#3f86f0", hinten: "#3f86f0", rechts: "#e8544c", links: "#e8544c" };
const ANSICHT = [["bauen", "Bauen"], ["seiten", "Ansichten"], ["raetsel", "Rätsel"]];
const RAETSEL = [["plan", "Welcher Bauplan passt?"], ["bauen", "Baue nach dem Bauplan"], ["ansicht", "Von wo sieht es so aus?"], ["zaehlen", "Wie viele Würfel sind es?"], ["ansichtbau", "Baue nach zwei Ansichten"]];
const BLICK = { vorne: 0, rechts: 90, hinten: 180, links: -90 };
const zeichen = d => `<svg class="z" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`, p = d => `<path d="${d}"/>`, schrift = (t, g = 11) => `<text class="v" x="12" y="${12 + g * .36}" font-size="${g}" font-weight="800" text-anchor="middle">${t}</text>`;
const WUERFEL = "m12 4 7 4v8l-7 4-7-4V8zM5 8l7 4 7-4M12 12v8";
const BILD = {
  plan: zeichen(p("M4 4h16v16H4zM4 12h16M12 4v16")), zahl: zeichen(schrift("123", 12)), auf: zeichen(p("m12 3 8 4-8 4-8-4zM4 12l8 4 8-4M4 17l8 4 8-4")), leer: zeichen(p("M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13")), info: zeichen('<circle cx="12" cy="12" r="9"/>' + p("M12 11v5M12 7.700v.1")),
  zufall: zeichen(p("M5 5h14v14H5z") + '<g class="v"><circle cx="9" cy="9" r="1.500"/><circle cx="15" cy="9" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="9" cy="15" r="1.500"/><circle cx="15" cy="15" r="1.500"/></g>'),
  dazu: zeichen(p("M12 5v14M5 12h14")), weg: zeichen(p("M5 12h14")), "r-plan": zeichen(p("M4 4h16v16H4zM4 12h16M12 4v16")), "r-bauen": zeichen(p(WUERFEL)), "r-ansicht": zeichen(p("M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z") + '<circle cx="12" cy="12" r="3"/>'), "r-zaehlen": zeichen(schrift("123", 12)), "r-ansichtbau": zeichen(p("M3 19V9h4v10zM7 19v-6h4v6zM14 19v-6h3.500v6zM17.500 19V5H21v14z")),
};
const weich = t => t * t * (3 - 2 * t), misch = (a, b, t) => a + (b - a) * t, klemme = (v, a, b) => Math.min(b, Math.max(a, v));

/* Kleine Bilder in den Leisten */
const planHtml = (h, tipp) => `<span class="wue-gitter" style="--n:${h.length}">${h.map((z, r) => z.map((v, s) => tipp ? `<button data-r="${r}" data-c="${s}" aria-label="Feld ${r * h.length + s + 1}: ${v}">${v || ""}</button>` : `<i>${v || ""}</i>`).join("")).join("")}</span>`;
const seiteHtml = (a, f) => { const hoch = Math.max(3, ...a); return `<span class="wue-gitter bild2" style="--n:${a.length};--f:${f}">${Array.from({ length: hoch }, (_, i) => a.map(v => `<i${v >= hoch - i ? ' class="an"' : ""}></i>`).join("")).join("")}</span>`; };

/* Würfel in Holz oder mit einer Farbe je Blickrichtung, dazu eine feine dunkle Kante, damit gleich hohe Nachbarn unterscheidbar bleiben */
function wuerfelStoff(bunt, flach) {
  const m = new T.MeshStandardMaterial({ color: HOLZ, roughness: .62 });
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { bunt, flach, cOben: { value: new T.Color(FARBE.oben) }, cVorne: { value: new T.Color(FARBE.vorne) }, cSeite: { value: new T.Color(FARBE.seite) } });
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vOrt; varying vec3 vRicht;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvOrt = position; vRicht = normal;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vOrt; varying vec3 vRicht; uniform float bunt, flach; uniform vec3 cOben, cVorne, cSeite;").replace("#include <color_fragment>", `#include <color_fragment>
      { vec3 a = abs(normalize(vRicht)), q = abs(vOrt); vec3 c = a.y > max(a.x, a.z) ? cOben : a.z > a.x ? cVorne : cSeite; diffuseColor.rgb = mix(diffuseColor.rgb, c, bunt);
        float zweite = max(min(q.x, q.y), min(max(q.x, q.y), q.z)), px = fwidth(zweite); diffuseColor.rgb *= 1. - .5 * smoothstep(.462 - px, .474 + px, zweite); }`)
      .replace("#include <opaque_fragment>", "outgoingLight = mix(outgoingLight, diffuseColor.rgb, bunt * flach);\n#include <opaque_fragment>");   // genau von einer Seite: reine Farbflächen wie auf der Wand
  };
  return m;
}

/* Teile, die sich einzeln teilen lassen: nur → [Ansicht, Rätsel] (js/modelle.js, aufgaben) */
const NUR = { frei: ["bauen"], seiten: ["seiten"], ...Object.fromEntries(RAETSEL.map(([k]) => ["r-" + k, ["raetsel", k]])) };
export function wuerfelgebaeude(feld, { stand = null, beiRege = null, beiRuhe = null, nur = "" } = {}) {
  const allein = Object.hasOwn(NUR, nur) ? NUR[nur] : null, el = document.createElement("div"); el.className = "wue";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Würfelgebäude. Pfeiltasten drehen."></canvas>
    <div class="wue-oben"><div class="wue-ansicht" role="group" aria-label="Ansicht">${ANSICHT.map(([k, t]) => `<button data-a="${k}">${t}</button>`).join("")}</div></div>
    <div class="wue-plan" hidden></div><div class="wue-schalter"></div>
    <div class="wue-unten"><div class="wue-wert" aria-live="polite"></div><div class="wue-wahl"></div></div>
    <div class="wue-info" hidden><button data-zu aria-label="Schließen">×</button><p>Tippe auf den Boden oder auf einen Würfel, dann kommt einer dazu. Mit − nimmst du Würfel weg, auch mit Rechtsklick oder langem Drücken.</p><p>Der Bauplan zeigt das Gebäude von oben. Die Zahl sagt, wie viele Würfel übereinander stehen. Tippen geht auch dort.</p></div><div class="wue-lade" hidden></div>`;
  if (allein) el.querySelector(".wue-oben").hidden = true;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), lade = $(".wue-lade"), wahl = $(".wue-wahl"), zeile = $(".wue-wert"), planEl = $(".wue-plan");
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let R;
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.hidden = false; lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".wue-unten").hidden = $(".wue-oben").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.setClearColor(HINTERGRUND, 1); R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap;

  /* ---------- Szene ---------- */
  const Z = { ansicht: "bauen", raetsel: "plan", seite: "", plan: true, zahl: false, auf: false, weg: false };
  const SCHRAEG = { az: 32, ho: 30, ab: 1, fl: 0 };
  let B = { ...SCHRAEG }, h = [[2, 1, 1], [1, 0, 0], [1, 0, 0]], frei = null, A = null, spruch = null, auf = 0;
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(28, 1, .1, 200), brett = new T.Group(); szene.add(brett);
  szene.add(new T.HemisphereLight(0xffffff, 0xa9b6cc, 1.7));
  const licht = new T.DirectionalLight(0xfff4e2, 1.9); licht.castShadow = true; licht.shadow.mapSize.set(1024, 1024); licht.shadow.radius = 4; licht.position.set(4, 11, 7); Object.assign(licht.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 26 }); licht.shadow.normalBias = .03; licht.shadow.bias = -.0004; szene.add(licht);
  const weg = new Set(), merke = x => { weg.add(x); return x; }, bunt = { value: 0 }, flach = { value: 0 };
  const FORM = merke(quader([1, 1, 1], .035)), STOFF = merke(wuerfelStoff(bunt, flach)), brettStoff = merke(new T.MeshStandardMaterial({ color: 0xf3f1ea, roughness: .8 }));
  const geist = new T.Mesh(FORM, merke(new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .32, depthWrite: false }))); geist.visible = false; szene.add(geist);
  const N = () => h.length, ort = (r, s, y) => [s - (N() - 1) / 2, (y + .5) * 1 + y * auf * .75, r - (N() - 1) / 2];

  /* ---------- Bauunterlage und Wände ---------- */
  let gebaut = "", eigen = [], stock = 3;   // stock: Stockwerke auf den Wänden
  const waende = {};
  const leinwand = (b, l, m) => { const c = document.createElement("canvas"); c.width = Math.round(b * m); c.height = Math.round(l * m); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); return [c, t]; };
  const flaeche = (b, l, t) => { const m = new T.Mesh(new T.PlaneGeometry(b, l), new T.MeshBasicMaterial({ map: t, transparent: true })); eigen.push(m); return m; };
  function baueBrett() {
    const alle = Z.ansicht === "seiten" || (Z.ansicht === "raetsel" && Z.raetsel === "ansicht"), k = [N(), alle, Z.raetsel === "ansichtbau" && Z.ansicht === "raetsel", Math.max(3, ...h.flat())].join(); if (k === gebaut) return; gebaut = k; stock = Math.max(3, ...h.flat());
    for (const m of eigen) { m.parent?.remove(m); m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } eigen = []; brett.children.slice().forEach(m => { brett.remove(m); m.geometry.dispose(); });
    const n = N(), b = n + 1.5, unten = new T.Mesh(quader([b, .3, b], .12), brettStoff); unten.position.y = -.156; unten.receiveShadow = true; brett.add(unten);
    const m = 170, [c, t] = leinwand(b, b, m), x = c.getContext("2d"); x.translate(c.width / 2, c.height / 2); x.lineJoin = "round";
    x.fillStyle = "#dfe6ee"; x.fillRect(-n / 2 * m, -n / 2 * m, n * m, n * m); x.strokeStyle = "#8795a8"; x.lineWidth = m * .03; for (let i = 0; i <= n; i++) { const q = (i - n / 2) * m; x.beginPath(); x.moveTo(q, -n / 2 * m); x.lineTo(q, n / 2 * m); x.moveTo(-n / 2 * m, q); x.lineTo(n / 2 * m, q); x.stroke(); }
    x.textAlign = "center"; x.textBaseline = "middle"; x.font = `800 ${m * .42}px Nunito, system-ui, sans-serif`;
    /* vorne unten im Bild, dann gegen den Uhrzeigersinn: rechts, hinten, links */
    SEITEN.forEach((s, i) => { if (!alle && s !== "vorne" && !(s === "rechts" && Z.raetsel === "ansichtbau" && Z.ansicht === "raetsel")) return; x.save(); x.rotate(-i * Math.PI / 2); x.fillStyle = "#33445c"; x.fillText(s, 0, (n / 2 + .375) * m); x.restore(); });
    const f = new T.Mesh(new T.PlaneGeometry(b, b), new T.MeshStandardMaterial({ map: t, roughness: .85, transparent: true, polygonOffset: true, polygonOffsetFactor: -1 })); eigen.push(f); f.rotation.x = -Math.PI / 2; f.position.y = .001; f.receiveShadow = true; brett.add(f);
    /* Jede Wand steht der Seite gegenüber, deren Bild sie zeigt, und ist nur von innen zu sehen: Beim Drehen erscheinen immer die beiden passenden */
    for (const s of SEITEN) { const [, t] = leinwand(n + .4, stock + .9, 128), w = flaeche(n + .4, stock + .9, t), a = BLICK[s] * RAD, d = n / 2 + 1.25; w.rotation.y = a; w.position.set(-Math.sin(a) * d, (stock + .9) / 2 - .1, -Math.cos(a) * d); w.visible = false; waende[s] = w; szene.add(w); }
  }
  function maleWaende() {
    const an = Z.ansicht === "seiten"; for (const s of SEITEN) {
      const w = waende[s]; w.visible = an; if (!an) continue; const c = w.material.map.image, x = c.getContext("2d"), m = 128, n = N(), v = ansicht(h, s), f = CSS[s], q = (i, y) => [(.2 + i) * m, c.height - (y + 1.1) * m, m, m];
      x.clearRect(0, 0, c.width, c.height); x.fillStyle = "#15273d"; x.beginPath(); x.roundRect(0, 0, c.width, c.height, m * .14); x.fill();
      x.lineWidth = m * .022; for (let i = 0; i < n; i++) for (let y = 0; y < stock; y++) { const da = y < v[i]; x.fillStyle = f; if (da) x.fillRect(...q(i, y)); x.strokeStyle = da ? "#0a1626" : "#ffffff26"; x.strokeRect(...q(i, y)); }
      x.fillStyle = "#dbe5f2"; x.font = `800 ${m * .42}px Nunito, system-ui, sans-serif`; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText("von " + s, c.width / 2, m * .42); w.material.map.needsUpdate = true;
    }
  }

  /* ---------- Würfel ---------- */
  const da = new Map(); let fluege = new Set();   // „r,s,y“ → Würfel
  function fliegen(m, zu, { ms = 300, warte = 0, k = 1, danach = null } = {}) {
    for (const f of fluege) if (f.m === m) fluege.delete(f);
    if (ruhig) { m.position.set(...zu); m.scale.setScalar(k); danach?.(); return neu(); }
    fluege.add({ m, von: m.position.toArray(), zu, k0: m.scale.x, k1: k, t: -warte, ms, danach }); neu();
  }
  function bewege(dt) { for (const f of [...fluege]) { f.t += dt; const t = klemme(f.t / f.ms, 0, 1), w = f.k1 < .1 ? t : t * t; f.m.position.set(...f.von.map((a, i) => misch(a, f.zu[i], w))); f.m.scale.setScalar(misch(f.k0, f.k1, Math.min(1, t * 1.6))); if (t === 1) { fluege.delete(f); f.danach?.(); } } }
  const eile = () => { for (let i = 0; i < 9 && fluege.size; i++) bewege(1e5); };
  function lege({ schnell = false } = {}) {
    if (schnell) eile(); baueBrett(); const soll = new Set(); let neue = 0;
    h.forEach((z, r) => z.forEach((v, s) => { for (let y = 0; y < v; y++) { const k = [r, s, y].join(); soll.add(k); if (da.has(k)) continue; const m = new T.Mesh(FORM, STOFF), zu = ort(r, s, y); m.castShadow = m.receiveShadow = true; m.userData = { r, s, y }; da.set(k, m); szene.add(m); if (schnell) m.position.set(...zu); else { m.position.set(zu[0], zu[1] + 3.2, zu[2]); m.scale.setScalar(.4); fliegen(m, zu, { warte: 45 * neue++ }); } } }));
    for (const [k, m] of da) if (!soll.has(k)) { da.delete(k); if (schnell) szene.remove(m); else fliegen(m, [m.position.x, m.position.y + 1.4, m.position.z], { ms: 200, k: .01, danach: () => szene.remove(m) }); }
    geist.visible = false; maleWaende(); planLeiste(); melden(); neu();
  }
  const stapeln = () => { for (const f of [...fluege]) if (f.k1 === 1) { f.t = f.ms; } bewege(0); for (const m of da.values()) m.position.set(...ort(m.userData.r, m.userData.s, m.userData.y)); };
  const neuesBrett = (g, schnell = true) => { for (const m of da.values()) szene.remove(m); da.clear(); fluege.clear(); h = g; lege({ schnell }); };
  const fest = () => Z.ansicht === "seiten" || (Z.ansicht === "raetsel" && (!["bauen", "ansichtbau"].includes(Z.raetsel) || !!A?.fertig));
  function aendere(r, s, d) { const v = h[r]?.[s]; if (v === undefined || fest() || v + d < 0 || v + d > HOCH) return false; h[r][s] += d; spruch = null; lege(); return true; }

  /* ---------- Rätsel ---------- */
  function frage() {
    spruch = null; Z.auf = false; auf = 0; const vor = A?.h; do { A = { ...aufgabe(Z.raetsel), fertig: false }; } while (vor && gleich(A.h, vor)); Z.weg = false;
    neuesBrett(["bauen", "ansichtbau"].includes(Z.raetsel) ? leer(3) : kopie(A.h)); Z.seite = ""; B = { ...SCHRAEG }; flug = null; leiste();
  }
  function antworte(w) {
    if (!A || A.fertig) return; const art = Z.raetsel;
    if (art === "bauen" || art === "ansichtbau") { const f = pruefe(art, A.h, h); if (f) { spruch = [f, "nein"]; return melden(); } A.fertig = true; spruch = ["Richtig!", "gut"]; return leiste(); }
    A.fertig = true; A.gewaehlt = w; const gut = art === "plan" ? gleich(A.wahl[w], A.h) : art === "ansicht" ? w === A.seite : +w === summe(A.h), wort = gut ? "Richtig! " : "Leider nein. ";
    spruch = [wort + (art === "plan" ? gut ? "" : "Der grüne Plan passt." : art === "ansicht" ? `So sieht es von ${A.seite} aus.` : `Es sind ${summe(A.h)} Würfel.`), gut ? "gut" : "nein"];
    if (art === "ansicht") seite(A.seite); if (art === "zaehlen") Z.auf = true; leiste(); neu();
  }

  /* ---------- Bedienung ---------- */
  const bild = (d, z, name, an) => `<button ${d} class="bild" aria-label="${name}" title="${name}" ${an === undefined ? "" : `aria-pressed="${!!an}"`}>${BILD[z]}</button>`;
  function melden() {
    const k = summe(h), [t, art = ""] = spruch || [Z.ansicht === "bauen" ? Z.zahl ? `${k} Würfel` : "" : Z.ansicht === "raetsel" ? RAETSEL.find(r => r[0] === Z.raetsel)[1] : ""];
    zeile.className = "wue-wert " + art; zeile.hidden = !t; if (zeile.textContent !== t) zeile.textContent = t; messeRand();
  }
  function planLeiste() {
    const r = Z.ansicht === "raetsel", mit = (t, x) => `<figure>${x}<figcaption>${t}</figcaption></figure>`;
    const s = Z.ansicht === "bauen" ? Z.plan ? mit("vorne", planHtml(h, true)) : "" : !r || !A ? "" : Z.raetsel === "bauen" ? mit("vorne", planHtml(A.h)) : Z.raetsel === "ansicht" ? mit("Ansicht", seiteHtml(ansicht(A.h, A.seite), "#dbe5f2")) : Z.raetsel === "ansichtbau" ? ["vorne", "rechts"].map(s => mit("von " + s, seiteHtml(ansicht(A.h, s), CSS[s]))).join("") : "";
    if (planEl.dataset.h === s) return; planEl.dataset.h = s; const f = document.activeElement?.closest?.(".wue-plan button")?.dataset; planEl.hidden = !s; planEl.innerHTML = s; if (f) planEl.querySelector(`[data-r="${f.r}"][data-c="${f.c}"]`)?.focus({ preventScroll: true });
  }
  function leiste() {
    el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === Z.ansicht)); el.dataset.ansicht = Z.ansicht; const a = Z.ansicht, baut = !fest();
    $(".wue-schalter").innerHTML = a === "bauen" ? bild('data-s="plan"', "plan", "Bauplan zeigen", Z.plan) + bild('data-s="zahl"', "zahl", "Anzahl zeigen", Z.zahl) + bild('data-s="auf"', "auf", "Stockwerke auseinander", Z.auf) + bild('data-s="zufall"', "zufall", "Zufälliges Gebäude") + bild('data-s="leer"', "leer", "Alles abräumen") + bild('data-s="info"', "info", "So geht es")
      : a === "seiten" ? "" : allein ? "" : RAETSEL.map(([k, t]) => bild(`data-r="${k}"`, "r-" + k, t, Z.raetsel === k)).join("");
    const pm = `<span class="wue-pm" role="group" aria-label="Werkzeug">${bild('data-w="dazu"', "dazu", "Würfel setzen", !Z.weg)}${bild('data-w="weg"', "weg", "Würfel wegnehmen", Z.weg)}</span>`;
    const knopf = (d, t, f = "") => `<button class="haupt ${f}" ${d}>${t}</button>`, art = Z.raetsel, x = A?.fertig, gut = (w, r) => !x ? "" : r ? "ja" : w === A.gewaehlt ? "falsch" : "blass";
    wahl.innerHTML = a === "bauen" ? pm + `<span class="wue-n" role="group" aria-label="Grundfläche">${[2, 3, 4].map(n => `<button data-n="${n}" aria-pressed="${N() === n}">${n} × ${n}</button>`).join("")}</span>`
      : a === "seiten" ? [...SEITEN, "oben"].map(s => `<button class="wue-s" data-v="${s}" aria-pressed="${Z.seite === s}" style="--f:${CSS[s] || "#ffcf3f"}">${s}</button>`).join("")
      : (art === "plan" ? `<span class="wue-plaene">${A.wahl.map((q, i) => `<button class="wue-karte ${gut(i, gleich(q, A.h))}" data-l="${i}" aria-label="Bauplan ${i + 1}">${planHtml(q)}</button>`).join("")}</span>` : art === "ansicht" ? SEITEN.map(s => knopf(`data-l="${s}"`, s, gut(s, s === A.seite))).join("") : art === "zaehlen" ? A.wahl.map(z => knopf(`data-l="${z}"`, z, gut(String(z), z === summe(A.h)))).join("") : baut ? pm + knopf('data-w="pruefen"', "Prüfen") : "") + (x ? knopf('data-w="neu"', "Weiter") : "");
    planLeiste(); melden();
  }
  function seite(s) { Z.seite = s; fliege(s === "" ? SCHRAEG : s === "oben" ? { az: 0, ho: 89.9, ab: 1, fl: 1 } : { az: BLICK[s], ho: 0, ab: 1, fl: 1 }, 1100); }
  function zeige(a) {
    Z.ansicht = a; Z.seite = ""; spruch = null; $(".wue-info").hidden = true; flug = null; sicht = null; bunt.value = a === "seiten" ? 1 : 0;
    if (a === "raetsel") { frei ??= kopie(h); return frage(); }
    A = null; if (a === "seiten") Z.auf = false; auf = Z.auf ? 1 : 0; B = { ...SCHRAEG }; neuesBrett(frei || h); frei = null; leiste(); neu();
  }
  $(".wue-ansicht").onclick = e => { const a = e.target.closest("[data-a]")?.dataset.a; if (a) zeige(a); };
  $(".wue-info [data-zu]").onclick = () => { $(".wue-info").hidden = true; };
  planEl.onclick = e => { const b = e.target.closest("button"); if (b) aendere(+b.dataset.r, +b.dataset.c, Z.weg ? -1 : 1); };
  planEl.oncontextmenu = e => { e.preventDefault(); const b = e.target.closest("button"); if (b) aendere(+b.dataset.r, +b.dataset.c, -1); };
  const nachher = (wo, d) => { const k = Object.keys(d)[0]; $(`${wo} [data-${k}="${d[k]}"]`)?.focus({ preventScroll: true }); };
  $(".wue-schalter").onclick = e => { const b = e.target.closest("button"); if (!b) return; const { s, r } = b.dataset;
    if (s === "info") { const i = $(".wue-info"); i.hidden = !i.hidden; return; }
    if (r) { Z.raetsel = r; A = null; frage(); }
    if (s === "plan" || s === "zahl") Z[s] = !Z[s]; if (s === "auf") { Z.auf = !Z.auf; neu(); }
    if (s === "leer") { h = leer(N()); Z.weg = false; lege(); } if (s === "zufall") { const n = N(), g = zufallsbau(n, n === 2 ? { von: 3, bis: 9 } : n === 4 ? { von: 10, bis: 26, hoch: 4 } : { von: 6, bis: 14 }); h = leer(n); lege(); h = g; lege(); }
    leiste(); nachher(".wue-schalter", b.dataset); };
  wahl.onclick = e => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
    if (d.n) { if (+d.n !== N()) neuesBrett(groesse(h, +d.n)); leiste(); } if (d.v) { seite(Z.seite === d.v ? "" : d.v); leiste(); }
    if (d.w === "dazu" || d.w === "weg") { Z.weg = d.w === "weg"; leiste(); } if (d.w === "neu") frage(); if (d.w === "pruefen") antworte(); if (d.l) antworte(Z.raetsel === "plan" ? +d.l : d.l);
    if (b.isConnected) return; if (A?.fertig) $("[data-w=neu]")?.focus({ preventScroll: true }); else nachher(".wue-wahl", d); };

  /* Antippen: oben drauf, neben eine Seite oder auf ein Feld der Unterlage. → [Zeile, Spalte] */
  const strahl = new T.Raycaster(), maus = new T.Vector2(), v1 = new T.Vector3();
  function ziele(x, y, nimm) {
    const q = lw.getBoundingClientRect(); maus.set((x - q.left) / q.width * 2 - 1, 1 - (y - q.top) / q.height * 2); szene.updateMatrixWorld(); strahl.setFromCamera(maus, kam); const t = strahl.intersectObjects([...da.values(), ...brett.children], false)[0]; if (!t) return null;
    if (t.object.userData.r === undefined) { const s = Math.floor(t.point.x + N() / 2), r = Math.floor(t.point.z + N() / 2); return nimm || h[r]?.[s] === undefined ? null : [r, s]; }
    const { r, s } = t.object.userData; if (nimm) return [r, s]; const f = v1.copy(t.point).sub(t.object.position), a = [Math.abs(f.x), Math.abs(f.y), Math.abs(f.z)]; if (a[1] >= a[0] && a[1] >= a[2]) return [r, s];
    const z = a[0] > a[2] ? [r, s + Math.sign(f.x)] : [r + Math.sign(f.z), s]; return h[z[0]]?.[z[1]] === undefined ? null : z;
  }
  const tippe = (x, y, nimm = Z.weg) => { if (fest()) return false; const z = ziele(x, y, nimm); return z ? aendere(...z, nimm ? -1 : 1) || true : false; };
  /* Vorschau mit der Maus: wo der nächste Würfel landet oder welcher wegkommt */
  function schwebe(e) {
    const vor = geist.visible && geist.position.toArray().join(), z = e && !fest() && e.pointerType === "mouse" && !hand.size ? ziele(e.clientX, e.clientY, Z.weg) : null, v = z && h[z[0]][z[1]] - (Z.weg ? 1 : 0); geist.visible = !!z && v >= 0 && v < HOCH;
    if (geist.visible) { geist.position.set(...ort(z[0], z[1], v)); geist.scale.setScalar(Z.weg ? 1.03 : .96); geist.material.color.set(Z.weg ? 0xff3b30 : 0xffffff); geist.material.opacity = Z.weg ? .55 : .32; } if (vor !== (geist.visible && geist.position.toArray().join())) neu();
  }

  /* ---------- Blick ---------- */
  let schwung = { x: 0, y: 0 }, flug = null, W = 1, H = 1, sicht = null;
  const hand = new Map(); let spreiz = 0, tippZeit = 0, bewegt = 0, ersterFinger = true, lang = 0, langWar = false;
  function fliege(z, ms = 800) { flug = { von: { ...B }, zu: { ...z }, t: 0, ms: ruhig ? 1 : ms }; flug.zu.az = B.az + ((z.az - B.az + 540) % 360 + 360) % 360 - 180; schwung.x = schwung.y = 0; neu(); }
  const grenzen = () => { B.ab = klemme(B.ab, .4, 2.2); B.ho = klemme(B.ho, 0, 89.9); };
  const drehe = (x, y) => { const m = Math.min(.5, 280 / H); B.az -= x * m; B.ho += y * m; grenzen(); if (Z.seite) { Z.seite = ""; if (Z.ansicht === "seiten") leiste(); } neu(); };
  const zoome = f => { flug = null; B.ab *= f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { if (e.button === 2) return; lw.setPointerCapture(e.pointerId); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); schwung.x = schwung.y = 0; clearTimeout(lang); schwebe(null);
    if (hand.size === 1) { bewegt = 0; ersterFinger = true; langWar = false; const { clientX: x, clientY: y } = e; if (e.pointerType !== "mouse") lang = setTimeout(() => { if (bewegt < 8 && hand.size === 1) langWar = tippe(x, y, true); }, 520); }
    if (hand.size === 2) { spreiz = weite(); ersterFinger = false; } });
  lw.addEventListener("pointermove", e => {
    const f = hand.get(e.pointerId); if (!f) return schwebe(e);
    const x = e.clientX - f.x, y = e.clientY - f.y, dt = Math.max(e.timeStamp - f.t, 1); bewegt += Math.abs(x) + Math.abs(y); Object.assign(f, { x: e.clientX, y: e.clientY, t: e.timeStamp });
    if (hand.size === 1 && bewegt < 8) return; clearTimeout(lang); flug = null; el.classList.add("dreht");
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); return; }
    if (hand.size === 1) { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  /* Schnelles Tippen zählt als mehrere Würfel, deshalb setzt ein Doppeltipp nur daneben den Blick zurück */
  const los = e => { clearTimeout(lang); const f = hand.get(e.pointerId); if (!f) return; hand.delete(e.pointerId); if (!hand.size) el.classList.remove("dreht"); if (e.timeStamp - f.t > 70 || hand.size || bewegt < 8) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 8 && !hand.size && ersterFinger && !langWar && !tippe(e.clientX, e.clientY)) { if (e.timeStamp - tippZeit < 330) { Z.seite = ""; fliege(SCHRAEG); leiste(); tippZeit = 0; } else tippZeit = e.timeStamp; } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los); lw.addEventListener("pointerleave", () => schwebe(null));
  lw.addEventListener("contextmenu", e => { e.preventDefault(); if (!hand.size && !langWar) tippe(e.clientX, e.clientY, true); });
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(klemme(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => { const q = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key]; if (q) { flug = null; drehe(...q); } else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else return; e.preventDefault(); e.stopPropagation(); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });
  function blick(dt) {
    const oh = Math.max(H - rand.o - rand.u, H * .3), br = Math.max(W - rand.l - rand.r, W * .4), n = N(), wand = Z.ansicht === "seiten", flach = B.fl, hoch = Math.max(2, ...h.flat()) * (1 + auf * .6);
    /* halbe Breite und Höhe dessen, was zu sehen sein soll: schräg der ganze Aufbau, von der Seite nur Gebäude und Schrift */
    const rs = wand ? n * .72 + 1.75 : n * .7 + .85, qx = misch(rs, n / 2 + .9, flach), qy = misch(wand ? n * .3 + stock * .5 + 1 : n * .42 + .55 + hoch * .42, wand && B.ho < 45 ? stock / 2 + .75 : n / 2 + .9, flach), my = misch(wand ? stock * .5 - .25 : hoch * .42 - .1, B.ho > 45 ? 0 : wand ? stock / 2 + .2 : n / 2 + .4, flach);
    const fov = misch(28, 1.5, flach) * RAD, f = Math.tan(fov / 2), z = Math.max(qy / (f * oh / H), qx / (f * br / H)), breite = z * f;   // breite: halbe Bildhöhe in Würfeln
    if (!sicht) sicht = { b: breite, y: my }; const w = ruhig || !dt ? 1 : 1 - Math.exp(-dt / 110); sicht.b = misch(sicht.b, breite, w); sicht.y = misch(sicht.y, my, w); const ruht = Math.abs(sicht.b - breite) < breite * .001 && Math.abs(sicht.y - my) < .003; if (ruht) sicht = { b: breite, y: my };
    const d = sicht.b * B.ab / f + misch(n * .5, 0, flach), a = B.az * RAD, k = B.ho * RAD; kam.fov = fov / RAD; kam.position.set(Math.cos(k) * Math.sin(a) * d, Math.sin(k) * d + sicht.y, Math.cos(k) * Math.cos(a) * d); kam.lookAt(0, sicht.y, 0);
    kam.aspect = W / H; kam.setViewOffset(W, H, (rand.r - rand.l) / 2, (rand.u - rand.o) / 2, W, H); kam.near = Math.max(.1, d - 16); kam.far = d + 20; kam.updateProjectionMatrix(); kam.updateMatrixWorld(); return !ruht;
  }

  /* ---------- Zeichnen nur bei Bedarf (wie ../stellenwerte) ---------- */
  const rand = { o: 0, u: 0, r: 0, l: 0 }; let id = 0, tot = false, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, gesetzt = 0, langsam = 0, schnell = 0, bilder = 0;
  function neu() { if (!id && !tot) id = requestAnimationFrame(schritt); }
  const setzeDichte = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot) return; const lief = zuletzt > 0, dt = lief ? Math.min(t - zuletzt, 60) : 16; zuletzt = t; let rege = hand.size > 0;
    if (fluege.size) { rege = true; bewege(dt); }
    if (auf !== +Z.auf) { rege = true; auf = ruhig ? +Z.auf : klemme(auf + Math.sign(Z.auf - auf) * dt / 500, 0, 1); stapeln(); }
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); for (const s of ["az", "ho", "ab", "fl"]) B[s] = misch(flug.von[s], flug.zu[s], w); if (k === 1) flug = null; }
    else {
      if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 320); schwung.x *= b; schwung.y *= b; }
      if (B.fl && !Z.seite) { rege = true; B.fl = ruhig ? 0 : Math.max(0, B.fl - dt / 350); }
    }
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 22) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.5, dichte * .82); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    if (male(rege, dt)) rege = true;
    if (rege) { if (!regt) { regt = true; beiRege?.(); } neu(); } else { zuletzt = 0; if (gesetzt < voll) male(false, 0); if (beiRuhe) { const l = lage(), k = JSON.stringify(l); if (regt !== false || k !== ruheBei) { regt = false; ruheBei = k; beiRuhe(l); } } else regt = false; }
  }
  function male(rege, dt) { setzeDichte(rege ? Math.min(dichte, voll) : voll); const w = blick(dt); flach.value = B.fl; if (Z.ansicht === "seiten") for (const s of SEITEN) { const m = waende[s], o = s === Z.seite ? 1 : 1 - B.fl; m.material.opacity = o; m.visible = o > .01; } R.render(szene, kam); bilder++; return w; }

  /* Was gerade zu sehen ist. wieder() prüft jeden Wert, weil der Stand aus einer Sicherung oder einem Link kommen kann. Rätsel beginnen neu */
  let regt = null, ruheBei = ""; const r3 = x => Math.round(x * 1000) / 1000;
  const lage = () => ({ ansicht: Z.ansicht, bau: text(frei || h), raetsel: Z.raetsel, seite: Z.seite, plan: Z.plan, zahl: Z.zahl, auf: Z.auf, az: r3(B.az), ho: r3(B.ho), ab: r3(B.ab), ...(Z.ansicht === "raetsel" ? { aufgabe: text(A.h) + "_" + text(h) + (A.fertig ? "f" : "") } : {}) });
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    h = lies(l.bau) || h; for (const k of ["plan", "zahl", "auf"]) if (typeof l[k] === "boolean") Z[k] = l[k]; if (RAETSEL.some(r => r[0] === l.raetsel)) Z.raetsel = l.raetsel;
    zeige(ANSICHT.some(a => a[0] === l.ansicht) ? l.ansicht : "bauen"); if (Z.ansicht === "raetsel") return;
    if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, 0, 90)) B.ho = l.ho; if (zahl(l.ab, .01, 10)) B.ab = l.ab; grenzen();
    if (Z.ansicht === "seiten" && (l.seite === "oben" || SEITEN.includes(l.seite))) { Z.seite = l.seite; B = l.seite === "oben" ? { az: 0, ho: 89.9, ab: B.ab, fl: 1 } : { az: BLICK[l.seite], ho: 0, ab: B.ab, fl: 1 }; } leiste();
  }
  const halt = () => { eile(); if (flug) { Object.assign(B, flug.zu); flug = null; } schwung.x = schwung.y = 0; auf = +Z.auf; stapeln(); neu(); };
  const foto = () => { halt(); geist.visible = false; sicht = null; male(false, 0); return new Promise((ok, nein) => lw.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92)); };
  function messeRand() {
    const s = $(".wue-schalter"), quer = getComputedStyle(s).flexDirection === "row", hoch = !planEl.hidden && getComputedStyle(planEl).getPropertyValue("--lage").trim() === "oben"; rand.o = ($(".wue-oben").hidden ? 10 : $(".wue-oben").offsetHeight) + (quer ? s.offsetHeight : 0) + (hoch ? planEl.offsetHeight + 4 : 0); rand.u = $(".wue-unten").offsetHeight + 6;
    rand.r = quer ? 8 : s.childElementCount ? s.offsetWidth + 14 : 12; rand.l = planEl.hidden || hoch ? quer ? 8 : 12 : planEl.offsetWidth + 24; neu();
  }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5.5e6 / (W * H))); dichte = voll; gesetzt = 0; messeRand(); sicht = null; male(false, 0); });
  W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight);
  if (allein) { if (allein[1]) Z.raetsel = allein[1]; zeige(allein[0]); } else { zeige("bauen"); if (stand) wieder(stand); }
  ro.observe(el);
  document.fonts?.load("800 40px Nunito", "v").then(() => { if (!tot) { gebaut = ""; baueBrett(); maleWaende(); neu(); } }).catch(() => {});

  const offen = () => Object.keys(NUR).find(k => NUR[k][0] === Z.ansicht && (!NUR[k][1] || NUR[k][1] === Z.raetsel)) || "";
  return { el, Z, lage, aufgabe: offen, wieder, foto, halt, zeige, seite: s => { seite(s); leiste(); }, setze: g => neuesBrett(kopie(g)), bau: () => kopie(h), raetselStand: () => A, anzahl: () => da.size, bilder: () => bilder, ruht: () => !id && !fluege.size,
    ort: (r, s, y, f = [0, 0, 0]) => { const o = ort(r, s, y); szene.updateMatrixWorld(); v1.set(o[0] + f[0] * .5, o[1] + f[1] * .5, o[2] + f[2] * .5).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; },
    weg() { tot = true; clearTimeout(lang); cancelAnimationFrame(id); ro.disconnect(); for (const m of eigen) { m.geometry.dispose(); m.material.map.dispose(); m.material.dispose(); } brett.children.forEach(m => m.geometry.dispose()); weg.forEach(x => x.dispose()); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
