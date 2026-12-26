/* Gemeinsamer Betrachter für Modelle, die man auseinandernehmen kann (Körper, …).
   zerleg(feld, plan, { stand, beiRege, beiRuhe, tempo }) → { weg, lage, foto, halt, … } wie in plan/MODELLE.md.
   Bedienung: Ziehen dreht, zwei Finger oder Mausrad zoomen, Antippen nimmt ein Teil heraus und setzt es wieder ein, der Regler zieht alles auseinander.
   Dazu Namen, „Finde …“ und Einsetzen von Hand. Gezeichnet wird nur, wenn sich etwas bewegt.

   plan = { titel, dateien: [url], info: html, start, teile: { id: {…} }, ansichten: [{ k, t, teile: [id], geist: [id], az, ho, setzen }] }
     teile: t Name, a Artikel für „Finde …“, pl Mehrzahl, f Farbe, sch Farbe im Schatten, stoff Eintrag aus STOFF, w [x, hoch, vor] Weg beim Herausnehmen in mm,
            fest beim Einsetzen schon da, klar Deckkraft (0 bis 1) für Durchsichtiges wie die Hornhaut, zu [Farbe, Deckkraft] an seinem Platz (Durchsichtiges im dunklen Augeninneren), schmal: Auch ein schmaler Streifen (Schicht im Schnitt) bekommt seinen Namen,
            mit [id] hängt fest daran (Farbe mitF), wege { Ansicht: Weg } für eine Ansicht mit eigenem Weg, hoch Weg im Hochformat (Handy)
     gang, ms: Maschine, die läuft (dampfmaschine). Netze heißen dann Teil.Stoff.Gang, gang[n - 1] = { d, w, x, y } sind Fourierreihen über eine Umdrehung in ms.
     dazu(T, teile) → { stelle(phase, zeit), zeigt(an), weg() } ergänzt eigene Dinge wie Dampf
   Dateien: tools/modell_packen.py. Achsen dort in mm, x nach links aus Sicht der Person, y nach hinten, z nach oben. */
import * as T from "../three-klein.js";

const RAD = Math.PI / 180, misch = (a, b, t) => a + (b - a) * t, eins = x => Math.min(1, Math.max(0, x)), weich = t => t * t * (3 - 2 * t);
const STOFF = {
  feucht: { r: .42, k: .75, kr: .22, fein: 5.5, fleck: .16, tief: .5 }, blatt: { r: .5, k: .22, kr: .4, fein: 9, fleck: .05, tief: .3 }, schwamm: { r: .8, k: 0, kr: 1, fein: 24, fleck: .24, tief: 1.6 }, matt: { r: .6, k: .28, kr: .4, fein: 7, fleck: .14, tief: .5 },
  knochen: { r: .58, k: .1, kr: .5, fein: 4, fleck: .1, tief: .35 }, zahn: { r: .3, k: .8, kr: .15, fein: 3, fleck: .03, tief: .1 },
  eisen: { r: .42, k: .35, kr: .3, fein: 6, fleck: .07, tief: .12, m: .3, f: 0x8a97a6 }, messing: { r: .27, k: .2, kr: .2, fein: 5, fleck: .06, tief: .08, m: .75, f: 0xecc06c } };

/* ---------- Format aus tools/modell_packen.py lesen ---------- */
const flaeche = g => { const p = g.attributes.position.array, i = g.index.array; let s = 0; for (let k = 0; k < i.length; k += 3) { const a = 3 * i[k], b = 3 * i[k + 1], c = 3 * i[k + 2], x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], u = p[c] - p[a], v = p[c + 1] - p[a + 1], w = p[c + 2] - p[a + 2]; s += Math.hypot(y * w - z * v, z * u - x * w, x * v - y * u) / 2; } return s; };
async function lese(url) {
  const a = await fetch(url); if (!a.ok) throw new Error(url + " " + a.status);
  let roh = new Uint8Array(await a.arrayBuffer());
  if (roh[0] === 0x1f && roh[1] === 0x8b) roh = new Uint8Array(await new Response(new Blob([roh]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer());
  const n = new DataView(roh.buffer).getUint32(0, true), kopf = JSON.parse(new TextDecoder().decode(roh.subarray(4, 4 + n))); let o = 4 + n; const teile = {};
  const zz = x => (x >>> 1) ^ -(x & 1);
  for (const { n: name, v, f, lo, s, c } of kopf) {
    const m = 3 * v + 3 * f, a16 = i => roh[o + i] | roh[o + m + i] << 8, a8 = o + 2 * m, p = new Float32Array(3 * v), nr = new Int8Array(4 * v), sch = new Uint8Array(v), ix = new Uint16Array(3 * f), q = s / 4095 / 100;
    /* mm (x, y nach hinten, z hoch) → Dezimeter (x, hoch, nach vorn) */
    for (let k = 0, x = 0, y = 0, z = 0, nx = 0, ny = 0, nz = 0, h = 0; k < v; k++) {
      x += zz(a16(k)); y += zz(a16(v + k)); z += zz(a16(2 * v + k)); p[3 * k] = lo[0] / 100 + x * q; p[3 * k + 1] = lo[2] / 100 + z * q; p[3 * k + 2] = -lo[1] / 100 - y * q;
      nx += zz(roh[a8 + k]); ny += zz(roh[a8 + v + k]); nz += zz(roh[a8 + 2 * v + k]); nr[4 * k] = nx * 2; nr[4 * k + 1] = nz * 2; nr[4 * k + 2] = -ny * 2; h += zz(roh[a8 + 3 * v + k]); sch[k] = h * 4; }
    for (let k = 0, hoch = 0; k < 3 * f; k++) { const i = hoch - a16(3 * v + k); ix[k] = i; if (i === hoch) hoch++; }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p, 3)); g.setAttribute("normal", new T.BufferAttribute(nr, 4, true)); g.setAttribute("offen", new T.BufferAttribute(sch, 1, true)); g.setIndex(new T.BufferAttribute(ix, 1));
    g.computeBoundingBox(); g.computeBoundingSphere(); o = a8 + 4 * v;
    if (c) { const fa = new Uint8Array(4 * v); for (let j = 0; j < 3; j++) for (let k = 0, w = 0; k < v; k++) { w += zz(roh[o + j * v + k]); fa[4 * k + j] = w * 2; } g.setAttribute("farbe", new T.BufferAttribute(fa, 4, true)); o += 3 * v; }
    teile[name] = g;
  }
  return teile;
}

/* ---------- Oberfläche: Verdeckung je Punkt, feine Flecken und Unebenheiten ohne Bilddateien ---------- */
const RAUSCHEN = `
varying float vOffen; varying vec3 vO; uniform vec3 uTief; uniform vec4 uArt;
float zf(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float rausch(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(zf(i), zf(i + vec3(1,0,0)), f.x), mix(zf(i + vec3(0,1,0)), zf(i + vec3(1,1,0)), f.x), f.y), mix(mix(zf(i + vec3(0,0,1)), zf(i + vec3(1,0,1)), f.x), mix(zf(i + vec3(0,1,1)), zf(i + vec3(1,1,1)), f.x), f.y), f.z); }
`;
function haut(farbe, tief, art, bunt = false, klar = 0) {
  const s = STOFF[art] || STOFF.matt, m = new T.MeshPhysicalMaterial({ color: farbe, roughness: s.r, clearcoat: s.k, clearcoatRoughness: s.kr, metalness: s.m || 0 }), dunkel = new T.Color(tief ?? new T.Color(farbe).multiplyScalar(.3)), art4 = new T.Vector4(s.fein, s.fleck, s.tief, 0);
  m.onBeforeCompile = p => {
    p.uniforms.uTief = { value: dunkel }; p.uniforms.uArt = { value: art4 };
    p.vertexShader = p.vertexShader.replace("#include <common>", "#include <common>\nattribute float offen; varying float vOffen; varying vec3 vO;" + (bunt ? "attribute vec4 farbe; varying vec3 vF;" : "")).replace("#include <begin_vertex>", "#include <begin_vertex>\nvOffen = offen; vO = position;" + (bunt ? "vF = farbe.rgb;" : ""));
    p.fragmentShader = p.fragmentShader.replace("#include <common>", "#include <common>" + (bunt ? "\nvarying vec3 vF;" : "") + RAUSCHEN)
      .replace("#include <color_fragment>", `#include <color_fragment>
        ${bunt ? "diffuseColor.rgb = pow(min(vF * 1.12, 1.), vec3(2.1)); vec3 uTiefe = diffuseColor.rgb * diffuseColor.rgb * .5;" : "vec3 uTiefe = uTief;"}
        float gross = rausch(vO * uArt.x), klein = rausch(vO * uArt.x * 4.7 + 9.);
        diffuseColor.rgb *= 1. + (gross - .5) * 2. * uArt.y + (klein - .5) * uArt.y;
        diffuseColor.rgb = mix(uTiefe, diffuseColor.rgb, smoothstep(.0, .62, vOffen));`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
        { float hh = (gross * .6 + klein * .25) * .012 * uArt.z; vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition); vec3 r1 = cross(sy, normal), r2 = cross(normal, sx); float dt = dot(sx, r1); vec3 gr = sign(dt) * (dFdx(hh) * r1 + dFdy(hh) * r2); normal = normalize(max(abs(dt), 1e-9) * normal - gr); }`)
      .replace("#include <aomap_fragment>", `#include <aomap_fragment>
        float zu = .25 + .75 * vOffen; reflectedLight.indirectDiffuse *= zu; reflectedLight.indirectSpecular *= vOffen; clearcoatSpecularIndirect *= vOffen; clearcoatSpecularDirect *= vOffen;`);
  };
  m.customProgramCacheKey = () => bunt ? "zerleg-bunt" : "zerleg"; if (bunt || s.m) m.side = T.DoubleSide; if (klar) Object.assign(m, { transparent: true, opacity: klar, depthWrite: false }); return m;
}
/* Umgebung zum Spiegeln: ein dunkler Raum mit weichen Leuchtflächen */
function umgebung(R) {
  const s = new T.Scene(), weg = [], flaeche = (farbe, hell, b, h, x, y, z) => { const g = new T.PlaneGeometry(b, h), m = new T.MeshBasicMaterial({ color: new T.Color(farbe).multiplyScalar(hell), side: T.DoubleSide }), o = new T.Mesh(g, m); o.position.set(x, y, z); o.lookAt(0, 0, 0); s.add(o); weg.push(g, m); };
  const g = new T.SphereGeometry(20, 24, 16), m = new T.MeshBasicMaterial({ color: 0x39434f, side: T.BackSide }); s.add(new T.Mesh(g, m)); weg.push(g, m);
  flaeche(0xfff1dd, 9, 7, 5, -7, 8, 7); flaeche(0xdfeaff, 4, 4, 9, 11, 2, 3); flaeche(0xbcd4ff, 7, 5, 7, 5, 5, -11); flaeche(0xffe3d0, 3, 9, 3, -4, -9, 4); flaeche(0xbcd4ff, 5, 4, 8, -11, 1, -6);
  const p = new T.PMREMGenerator(R), z = p.fromScene(s, .035); p.dispose(); weg.forEach(x => x.dispose()); return z;
}

const Z = p => `<svg class="z" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const IC = { namen: Z('<path d="M4 7h9l5 5-5 5H4z"/><path d="M8 12h.01"/>'), finde: Z('<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>'), los: Z('<path class="v" d="M8 5v14l11-7z"/>'), halt: Z('<path class="v" d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/>'), setzen: Z('<path d="M12 3v9m-3.5-3.5L12 12l3.5-3.5"/><path d="M5 13v7h14v-7"/>'), info: Z('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  auf: Z('<path d="M9 9 4 4m0 4V4h4M15 9l5-5m-4 0h4v4M9 15l-5 5m0-4v4h4M15 15l5 5m0-4v4h-4"/>'), zu: Z('<path d="m4 4 5 5M9 5v4H5M20 4l-5 5m0-4v4h4M4 20l5-5m-4 0h4v4M20 20l-5-5m4 0h-4v4"/>') };

export function zerleg(feld, plan, { tempo = false, stand = null, beiRege = null, beiRuhe = null } = {}) {
  const el = document.createElement("div"); el.className = "zl"; el.dataset.stand = "laedt";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="${plan.titel}, 3D-Modell. Pfeiltasten drehen, Plus und Minus zoomen."></canvas><svg class="zl-linien" aria-hidden="true"></svg><div class="zl-schilder" aria-hidden="true"></div>
    <div class="zl-oben"><div class="zl-ansicht" role="group" aria-label="Ansicht">${plan.ansichten.map(a => `<button data-a="${a.k}">${a.t}</button>`).join("")}</div></div>
    <div class="zl-schalter">${plan.gang ? '<button data-s="lauf"></button>' : ""}<button data-s="namen" title="Namen" aria-label="Namen zeigen">${IC.namen}</button><button data-s="finde" title="Finden" aria-label="Teile finden">${IC.finde}</button><button data-s="setzen" title="Einsetzen" aria-label="Teile selbst einsetzen">${IC.setzen}</button><button data-s="info" title="Infos und Quellen" aria-label="Infos und Quellen">${IC.info}</button></div>
    <div class="zl-unten"><div class="zl-wert" aria-live="polite"></div><div class="zl-regler"><button class="zl-lauf"></button><input type="range" min="0" max="1" step="any" value="0" aria-label="Auseinanderziehen"></div></div>
    <div class="zl-info" hidden><div>${plan.info}</div></div><div class="zl-lade"><i></i></div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), lade = $(".zl-lade"), regler = $("input"), wert = $(".zl-wert"), lauf = $(".zl-lauf"), info = $(".zl-info"), schilder = $(".zl-schilder"), linien = $(".zl-linien");
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches, dauer = ruhig ? 1 : 750;
  let R; const nurText = (t, e) => { console.error(e); el.dataset.stand = "fehler"; lade.textContent = t; lade.hidden = false; $(".zl-unten").hidden = $(".zl-oben").hidden = $(".zl-schalter").hidden = true; };
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { nurText("Dieses Gerät kann keine 3D-Modelle zeigen.", e); return { weg: () => el.remove(), fehler: e }; }
  R.setClearColor(0x0a1626, 1); R.toneMapping = T.NeutralToneMapping; R.toneMappingExposure = 1;

  const Zu = { ansicht: plan.ansichten[0].k, namen: false, spiel: null, laeuft: !!plan.gang && !ruhig, phase: 0 }, szene = new T.Scene(), kam = new T.PerspectiveCamera(26, 1, .1, 200), weg = new Set(), merke = x => { weg.add(x); return x; };
  const umg = merke(umgebung(R)); szene.environment = umg.texture; szene.environmentIntensity = .85;
  const sonne = new T.DirectionalLight(0xfff0dc, 1.5), rand2 = new T.DirectionalLight(0xbcd6ff, 1.1); szene.add(sonne, sonne.target, rand2, rand2.target);
  const geist = merke(new T.MeshStandardMaterial({ color: 0xcfe0f5, roughness: .7, transparent: true, opacity: .13 })), glas = plan.gang && merke(new T.MeshPhysicalMaterial({ color: 0xdbeaf7, roughness: .06, clearcoat: 1, clearcoatRoughness: .03, transparent: true, opacity: .17, side: T.DoubleSide, depthWrite: false }));
  const teile = new Map(); let bereit = false, tot = false;
  const ansicht = () => plan.ansichten.find(a => a.k === Zu.ansicht), aktiv = () => ansicht().teile.map(id => teile.get(id)).filter(Boolean);
  const wegVon = x => { const w = (H > W * 1.2 && x.p.hoch) || x.p.wege?.[Zu.ansicht] || x.p.w; return x.ziel.set(w[0] / 100, w[1] / 100, w[2] / 100); };

  /* Lage eines Netzes bei einer Kurbelstellung (0 bis 1). Alle Bewegungen liegen in der Ebene von Balken und Schwungrad */
  const reihe = (c, t) => { let s = c[0]; for (let k = 1; 2 * k < c.length; k++) s += c[2 * k - 1] * Math.cos(k * t) + c[2 * k] * Math.sin(k * t); return s; };
  const gangLage = phase => { const t = phase * 2 * Math.PI; return plan.gang.map(g => [reihe(g.w, t) + g.d * t, reihe(g.x, t), reihe(g.y, t)]); };
  let gangBei = null, zusatz = null;
  function gehe(phase) { if (!plan.gang || gangBei === phase) return; gangBei = phase; const l = gangLage(phase); for (const x of teile.values()) for (const o of [...x.netze, ...x.schemen.children]) { const g = l[o.userData.gang - 1]; if (g) { o.rotation.z = g[0]; o.position.set(g[1], g[2], 0); } } }
  function baueMaschine(geo) {
    const lagen = Array.from({ length: 24 }, (_, i) => gangLage(i / 24)), ecke = new T.Vector3();
    for (const [id, p] of Object.entries(plan.teile)) {
      const g = new T.Group(), schemen = new T.Group(), netze = [], min = new T.Vector3(1e9, 1e9, 1e9), max = min.clone().negate(), rmin = min.clone(), rmax = max.clone(); let gross = 0;
      for (const [n, ge] of Object.entries(geo)) {
        const [teil, art, nr] = n.split("."); if (teil !== id) continue; merke(ge); const s = art === "glas" ? glas : merke(haut(STOFF[art].f, null, art)), m = new T.Mesh(ge, s), o = new T.Mesh(ge, geist), b = ge.boundingBox;
        m.userData = { id, stoff: s, gang: +nr, klar: art === "glas", ord: art === "glas" ? 4 : 0 }; o.userData = { gang: +nr }; o.renderOrder = 5; g.add(m); schemen.add(o); netze.push(m); min.min(b.min); max.max(b.max); if (art !== "glas") gross += flaeche(ge) / 4;
        for (const l of +nr ? lagen.map(l => l[nr - 1]) : [[0, 0, 0]]) { const c = Math.cos(l[0]), k = Math.sin(l[0]), q = ge.attributes.position.array; for (let i = 0; i < q.length; i += 21) { ecke.set(c * q[i] - k * q[i + 1] + l[1], k * q[i] + c * q[i + 1] + l[2], q[i + 2]); rmin.min(ecke); rmax.max(ecke); } }
      }
      schemen.visible = false; szene.add(g, schemen);
      teile.set(id, { id, p, g, schemen, gross, netze, min, max, rmin, rmax, mitte: new T.Vector3().addVectors(min, max).multiplyScalar(.5), t: 0, an: 0, frei: new T.Vector3(), los: false, ziel: new T.Vector3(), leucht: 0 });
    }
    zusatz = plan.dazu?.(T, teile) || null;
  }
  function baue(geo) {
    if (plan.gang) return baueMaschine(geo);
    for (const [id, p] of Object.entries(plan.teile)) {
      const g = new T.Group(), stoff = merke(haut(p.f ?? 0xffffff, p.sch, p.stoff, !!geo[id]?.attributes.farbe, p.klar)), netze = [], box = new T.Vector3(), min = new T.Vector3(1e9, 1e9, 1e9), max = new T.Vector3(-1e9, -1e9, -1e9);
      for (const n of [id, ...(p.mit || [])]) { const ge = geo[n]; if (!ge) continue; merke(ge); const s = n === id ? stoff : merke(p.mitF?.[n] ? haut(p.mitF[n], null, p.stoff) : haut(0xf4efe2, 0xb99b70, "zahn")), m = new T.Mesh(ge, s); m.userData = { id, stoff: s, ord: p.klar && n === id ? 4 : 0 }; g.add(m); netze.push(m); min.min(ge.boundingBox.min); max.max(ge.boundingBox.max); }
      if (!netze.length) continue; const schemen = new T.Group(); for (const m of netze) { const o = new T.Mesh(m.geometry, geist); o.renderOrder = 2; schemen.add(o); } schemen.visible = false; szene.add(schemen); box.addVectors(min, max).multiplyScalar(.5);
      szene.add(g); teile.set(id, { id, p, g, schemen, gross: netze.reduce((s, m) => s + flaeche(m.geometry), 0) / 4, netze, min, max, mitte: box, t: 0, an: 0, frei: new T.Vector3(), los: false, ziel: new T.Vector3(), leucht: 0 });
    }
  }

  /* ---------- Kamera ---------- */
  let W = 1, H = 1, B = { az: 0, ho: 4, ab: 1 }, flug = null, sicht = null; const rand = { o: 60, u: 80, r: 50 }, v1 = new T.Vector3(), v2 = new T.Vector3(), v3 = new T.Vector3(), hand = new Map(), schwung = { x: 0, y: 0 };
  const grenzen = () => { B.ho = Math.min(80, Math.max(-60, B.ho)); B.ab = Math.min(1.7, Math.max(.16, B.ab)); };
  const ziel = () => { const a = ansicht(); return { az: a.az ?? 0, ho: a.ho ?? 4, ab: 1 }; };
  function fliege(zu, ms = 700) { const von = { ...B }; while (zu.az - von.az > 180) von.az += 360; while (zu.az - von.az < -180) von.az -= 360; flug = { von, zu, t: 0, ms: ruhig ? 1 : ms }; schwung.x = schwung.y = 0; neu(); }
  /* Was ins Bild muss: alle Teile dort, wo sie hinwollen */
  function rahmen() {
    const min = v1.set(1e9, 1e9, 1e9), max = v2.set(-1e9, -1e9, -1e9), a = ansicht();
    const dazu = (x, o) => { min.min(v3.copy(x.rmin || x.min).add(o)); max.max(v3.copy(x.rmax || x.max).add(o)); }, null3 = new T.Vector3();
    for (const id of a.geist || []) if (!(a.rand && !a.rand.includes(id))) { const x = teile.get(id); if (x) dazu(x, null3); }
    for (const x of aktiv()) { dazu(x, null3); if (x.los) dazu(x, x.frei); else if (x.an > .02) dazu(x, wegVon(x).clone().multiplyScalar(x.an)); }
    return { m: new T.Vector3().addVectors(min, max).multiplyScalar(.5), g: new T.Vector3().subVectors(max, min).multiplyScalar(.5) };
  }
  let soll = null; const neuerRahmen = () => { if (bereit) { soll = rahmen(); if (!sicht) sicht = { m: soll.m.clone(), g: soll.g.clone() }; neu(); } };
  const versatz = new T.Vector3();   // beim Heranzoomen verschobene Mitte
  function blick(dt) {
    if (!sicht) return true; let ruht = true;
    const k = ruhig ? 1 : 1 - Math.exp(-dt / 170); for (const s of ["m", "g"]) if (sicht[s].distanceToSquared(soll[s]) > 1e-5) { sicht[s].lerp(soll[s], k); ruht = false; } else sicht[s].copy(soll[s]);
    const a = B.az * RAD, h = B.ho * RAD, f = Math.tan(kam.fov * RAD / 2), g = sicht.g, frei = Math.max(H - rand.o - rand.u, H * .4);
    const hoch = g.y * Math.cos(h) + Math.hypot(g.x * Math.sin(a), g.z * Math.cos(a)) * Math.abs(Math.sin(h)), breit = Math.abs(g.x * Math.cos(a)) + Math.abs(g.z * Math.sin(a)), tief = Math.min(Math.abs(g.z * Math.cos(a)) + Math.abs(g.x * Math.sin(a)), 3);
    /* Platz für die Namen neben hohen Modellen. Breite Modelle würden am Handy sonst winzig, dort liegen die Namen auf dem Bild */
    const seite = Math.max(W - 2 * (W < 700 && breit > hoch * .7 ? 14 : rand.r), W * .55);
    const d = (Math.max(hoch * H / frei, breit * H / seite) * 1.05 / f + tief * .6) * B.ab; abstand = d;
    if (B.ab >= 1) versatz.multiplyScalar(.8); v3.copy(sicht.m).add(versatz);
    kam.position.set(Math.cos(h) * Math.sin(a), Math.sin(h), Math.cos(h) * Math.cos(a)).multiplyScalar(d).add(v3); kam.lookAt(v3);
    kam.aspect = W / H; kam.setViewOffset(W, H, 0, (rand.u - rand.o) / 2, W, H); kam.near = Math.max(.05, d * .02); kam.far = d + 40; kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    /* Das Licht wandert mit dem Blick, damit jede Seite gut zu sehen ist */
    sonne.position.set(-3.5, 5, 6).applyQuaternion(kam.quaternion).add(v3); sonne.target.position.copy(v3); rand2.position.set(5, 3, -6).applyQuaternion(kam.quaternion).add(v3); rand2.target.position.copy(v3);
    return ruht;
  }
  let abstand = 20;

  /* ---------- Teile bewegen ---------- */
  function stelle(dt) {
    let ruht = true; const a = ansicht();
    for (const x of teile.values()) {
      const da = a.teile.includes(x.id), g = !da && !!a.geist?.includes(x.id); x.g.visible = da || g; for (const m of x.netze) { m.material = g ? geist : m.userData.stoff; m.renderOrder = g ? 5 : m.userData.ord || 0; }
      x.schemen.visible = da && x.los && !a.geist;   // Einsetzen ohne durchscheinendes Gerüst: Der Umriss zeigt den Platz
      if (!da) { x.g.position.set(0, 0, 0); continue; }
      if (x.los) { if (x.griff !== true && x.g.position.distanceToSquared(x.frei) > 1e-6) { x.g.position.lerp(x.frei, ruhig ? 1 : 1 - Math.exp(-dt / 110)); ruht = false; } else x.g.position.copy(x.frei); }
      else {
        if (x.t !== x.an) { const s = dt / dauer, d = x.an - x.t; x.t = Math.abs(d) <= s ? x.an : x.t + Math.sign(d) * s; if (zieht) x.t = x.an; ruht = false; }
        const t = weich(x.t); x.g.position.copy(wegVon(x)).multiplyScalar(t); x.g.position.z += Math.sin(Math.PI * t) * (x.p.bogen ?? .5);
      }
      if (x.p.zu) { const m = x.netze[0].userData.stoff, k = eins(x.los ? 1 : x.t * 2); m.color.set(x.p.zu[0]).lerp(farbe.set(x.p.f), k); m.opacity = misch(x.p.zu[1], x.p.klar, k); }
      const l = x.leuchtSoll || 0; if (Math.abs(l - x.leucht) > .01) { x.leucht += (l - x.leucht) * Math.min(1, dt / 120); ruht = false; } else x.leucht = l;
      for (const m of x.netze) { if (m.material === geist) continue; m.material.emissive?.setHex(x.farbe || 0x2f7dff); if (m.material.emissive) m.material.emissiveIntensity = m.material === glas ? 0 : x.leucht; }
    }
    return ruht;
  }
  const farbe = new T.Color(); let zieht = false, letzte = null;
  const drin = x => !x.los && x.an < .02, raus = (x, an) => { x.los = false; x.an = an; if (an) { letzte = x; } else if (letzte === x) letzte = null; };
  function alle(t, sofort) { letzte = null; for (const x of aktiv()) { x.los = false; x.an = t; if (sofort) x.t = t; } fertigGestellt(); }
  const mittel = () => { const l = aktiv(); return l.reduce((s, x) => s + (x.los ? 1 : x.an), 0) / Math.max(1, l.length); };
  function fertigGestellt() { neuerRahmen(); leiste(); }

  /* ---------- Spiele: Finden und Einsetzen ---------- */
  const satz = s => { wert.textContent = s; }, namenVon = l => [...new Set(l.map(x => x.p.t))], misch2 = l => { for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  let F = null;
  function finde() { leuchteAus(); Zu.laeuft = false; alle(0); F = { liste: misch2(namenVon(aktiv())), nr: 0, fehl: 0 }; Zu.spiel = "finde"; frage(); leiste(); }
  const mitArtikel = t => { const p = Object.values(plan.teile).find(p => p.t === t); return `${p.a} ${t}`; };
  function frage() { wert.classList.remove("gut", "nein"); if (F.nr >= F.liste.length) { wert.classList.add("gut"); satz(F.fehl ? "Alles gefunden" : "Alles auf Anhieb gefunden"); return; } satz(`Finde: ${mitArtikel(F.liste[F.nr])}`); }
  function rate(x) {
    if (!F || F.wart || F.nr >= F.liste.length) return; const soll = F.liste[F.nr], f = F;
    if (x.p.t === soll) { for (const y of aktiv()) if (y.p.t === soll) { blinke(y, 0x18c06a, 900); if (y.g.visible && ansicht().ausbau !== false) raus(y, 1); } F.nr++; F.wart = true; wert.classList.remove("nein"); wert.classList.add("gut"); satz("Richtig"); neuerRahmen(); setTimeout(() => { if (F === f && !tot) { F.wart = false; frage(); } }, 1100); }
    else { F.fehl++; blinke(x, 0xff3b1f, 700); wert.classList.add("nein"); satz(`Das ${x.p.pl ? "sind" : "ist"} ${mitArtikel(x.p.t)}`); F.wart = true; setTimeout(() => { if (F === f && !tot) { F.wart = false; frage(); } }, 1500); }
  }
  function blinke(x, farbe, ms) { x.farbe = farbe; x.leuchtSoll = .55; neu(); setTimeout(() => { if (!tot) { x.leuchtSoll = 0; neu(); } }, ms); }
  const leuchteAus = () => { for (const x of teile.values()) x.leuchtSoll = 0; };
  /* Einsetzen: Die Teile liegen links und rechts bereit und werden mit dem Finger an ihren Platz gezogen */
  function setzen() {
    leuchteAus(); letzte = null; Zu.spiel = "setzen"; F = null; if (plan.gang) { Zu.laeuft = false; Zu.phase = 0; } const a = ansicht(), lose = aktiv().filter(x => !x.p.fest); for (const x of aktiv()) { x.an = 0; x.los = false; } const hoehe = x => x.max.y - x.min.y, breite = x => x.max.x - x.min.x, r = { min: 1e9, max: -1e9, l: 0, r: 0 };
    for (const id of [...(a.rand || a.geist || []), ...a.teile]) { const x = teile.get(id); if (x) { r.min = Math.min(r.min, x.min.y); r.max = Math.max(r.max, x.max.y); r.l = Math.min(r.l, x.min.x); r.r = Math.max(r.r, x.max.x); } }
    /* Spalten abwechselnd links und rechts, die großen Teile zuerst. Wie hoch eine Spalte wird, entscheidet das Feld: Alles soll möglichst groß zu sehen sein */
    const luft = .16, l = misch2([...lose]).sort((p, q) => hoehe(q) - hoehe(p)), feld = Math.max(W - 2 * rand.r, 1) / Math.max(H - rand.o - rand.u, 1); let gut = null;
    for (let mal = 1; mal <= 4; mal += .25) {
      const platz = (r.max - r.min) * mal, sp = [{ l: [], h: 0 }, { l: [], h: 0 }];
      for (const x of l) { const h = hoehe(x) + luft; let s = [...sp].sort((p, q) => p.h - q.h)[0]; if (s.h && s.h + h > platz) { s = { l: [], h: 0 }; sp.push(s); if (sp.length % 2) sp.push({ l: [], h: 0 }); } s.l.push(x); s.h += h; }
      const bis = [r.l - .3, r.r + .3]; sp.forEach((s, i) => { s.b = Math.max(0, ...s.l.map(breite)); if (!s.b) return; s.m = bis[i % 2] + (i % 2 ? s.b : -s.b) / 2; bis[i % 2] += i % 2 ? s.b + .2 : -s.b - .2; });
      const hoch = Math.max(r.max - r.min, ...sp.map(s => s.h)), gr = Math.max(hoch, 2 * Math.max(bis[1], -bis[0]) / feld); if (!gut || gr < gut.gr - .01) gut = { gr, sp, hoch };
    }
    for (const s of gut.sp) { if (!s.l.length) continue; const dehn = Math.min(gut.hoch / s.h, 1.5); let y = (r.min + r.max) / 2 + s.h * dehn / 2; for (const x of misch2(s.l)) { const h = (hoehe(x) + luft) * dehn; x.los = true; x.griff = false; x.frei.set(s.m - x.mitte.x, y - h / 2 - x.mitte.y, .4 - x.mitte.z); y -= h; } }
    fliege(ziel()); neuerRahmen(); leiste(); satz("");
  }
  const spielEnde = () => { if (!Zu.spiel) return; Zu.spiel = null; F = null; leuchteAus(); wert.classList.remove("gut", "nein"); satz(""); for (const x of aktiv()) { if (x.los) { x.los = false; x.t = 0; x.an = 0; } } if (plan.gang) Zu.laeuft = !ruhig && !Zu.namen; };
  function pruefe(x) {
    /* gleiche Teile dürfen auf jeden freien Platz ihrer Art, jedes rastet dann an seinem eigenen ein */
    v1.copy(x.mitte).add(x.frei).project(kam); const d = Math.min(...aktiv().filter(y => y.los && y.p.t === x.p.t).map(y => { v2.copy(y.mitte).project(kam); return Math.hypot((v1.x - v2.x) * W / 2, (v1.y - v2.y) * H / 2); })), px = H / (2 * Math.tan(kam.fov * RAD / 2) * abstand);
    if (d > Math.max(26, .55 * px)) return; x.los = false; x.t = 0; x.an = 0; x.g.position.set(0, 0, 0); blinke(x, 0x18c06a, 500);
    const offen = aktiv().filter(y => y.los).length; wert.classList.toggle("gut", !offen); satz(offen ? x.p.t : "Alles sitzt"); leiste();
  }

  /* ---------- Leisten ---------- */
  function leiste() {
    const a = ansicht(), spiel = Zu.spiel, m = mittel(); el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === Zu.ansicht));
    for (const s of ["namen", "finde", "setzen", "info"]) $(`[data-s="${s}"]`).setAttribute("aria-pressed", s === "namen" ? Zu.namen : s === "info" ? !info.hidden : spiel === s);
    const lk = $('[data-s="lauf"]'); if (lk) { lk.innerHTML = Zu.laeuft ? IC.halt : IC.los; lk.title = Zu.laeuft ? "Anhalten" : "Laufen lassen"; lk.setAttribute("aria-label", lk.title); lk.hidden = !!spiel; }
    $('[data-s="setzen"]').hidden = !a.setzen; $('[data-s="namen"]').hidden = !!spiel; $(".zl-regler").hidden = !!spiel;
    if (!zieht) regler.value = m; lauf.innerHTML = m > .02 ? IC.zu : IC.auf; lauf.title = m > .02 ? "Zusammensetzen" : "Auseinanderziehen"; lauf.setAttribute("aria-label", lauf.title);
    if (!spiel) { wert.classList.remove("gut", "nein"); satz(letzte && !Zu.namen ? letzte.p.t : ""); }
    $(".zl-ansicht").hidden = plan.ansichten.length < 2; messeRand(); neu();
  }
  function zeige(k) { spielEnde(); for (const x of teile.values()) { x.an = x.t = 0; x.los = false; x.leuchtSoll = x.leucht = 0; } letzte = null; Zu.ansicht = k; versatz.set(0, 0, 0); fliege(ziel(), 600); fertigGestellt(); }
  regler.oninput = () => { if (!bereit) return; zieht = true; letzte = null; for (const x of aktiv()) { x.los = false; x.an = +regler.value; } neuerRahmen(); leiste(); };
  regler.onchange = () => { zieht = false; leiste(); };
  lauf.onclick = () => bereit && alle(mittel() > .02 ? 0 : 1);
  $(".zl-ansicht").onclick = e => { const b = e.target.closest("[data-a]"); if (b && bereit) zeige(b.dataset.a); };
  $(".zl-schalter").onclick = e => { const b = e.target.closest("button"); if (!b || !bereit) return; const s = b.dataset.s;
    if (s === "info") info.hidden = !info.hidden; else if (s === "namen") { Zu.namen = !Zu.namen; if (Zu.namen) Zu.laeuft = false; } else if (s === "lauf") { Zu.laeuft = !Zu.laeuft; if (Zu.laeuft) Zu.namen = false; } else if (Zu.spiel === s) { spielEnde(); alle(0); } else { if (Zu.spiel) spielEnde(); s === "finde" ? finde() : setzen(); } leiste(); };
  info.onclick = e => { if (!e.target.closest("a")) { info.hidden = true; leiste(); } };

  /* ---------- Finger, Maus, Tasten ---------- */
  const strahl = new T.Raycaster(), P = new T.Vector2(); let bewegt = 0, zug = null, kneif = null;
  const punkt = e => { const r = lw.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  function trifft(x, y) { P.set(x / W * 2 - 1, 1 - y / H * 2); strahl.setFromCamera(P, kam); szene.updateMatrixWorld(); const n = aktiv().flatMap(t => t.netze), alle = strahl.intersectObjects(n, false); let h = alle[0]; if (h?.object.userData.klar) h = alle.find(t => !t.object.userData.klar && t.distance - alle[0].distance < .8) || h; return h ? teile.get(h.object.userData.id) : null; }
  function drehe(x, y) { const m = Math.min(.45, 260 / H) * Math.min(1, B.ab + .25); B.az -= x * m; B.ho += y * m; grenzen(); neu(); }
  function schiebe(dx, dy) { if (B.ab >= 1) return; const s = 2 * Math.tan(kam.fov * RAD / 2) * abstand / H; versatz.add(v1.set(-dx * s, dy * s, 0).applyQuaternion(kam.quaternion)); const g = sicht.g; versatz.set(Math.max(-g.x, Math.min(g.x, versatz.x)), Math.max(-g.y, Math.min(g.y, versatz.y)), Math.max(-g.z, Math.min(g.z, versatz.z))); neu(); }
  /* Zoom bleibt an der Stelle unter dem Finger */
  function zoome(f, x, y) { const vor = B.ab; flug = null; B.ab *= f; grenzen(); const k = 1 - B.ab / vor; if (B.ab < 1 || vor < 1) schiebe(-(x - W / 2) * k, -(y - (rand.o + (H - rand.u)) / 2) * k); neu(); }
  lw.addEventListener("pointerdown", e => {
    if (!bereit || e.button > 0) return; lw.setPointerCapture?.(e.pointerId); const [x, y] = punkt(e); hand.set(e.pointerId, { x, y, t: e.timeStamp }); schwung.x = schwung.y = 0; if (!info.hidden) { info.hidden = true; leiste(); }
    if (hand.size === 1) { bewegt = 0; if (Zu.spiel === "setzen") { const t = trifft(x, y); if (t?.los) { zug = t; t.griff = true; } } }
    else { if (zug) { zug.griff = false; zug = null; } const [a, b] = [...hand.values()]; kneif = { d: Math.hypot(a.x - b.x, a.y - b.y), x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }; bewegt = 99; } neu();
  });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) return; const [x, y] = punkt(e), dx = x - h.x, dy = y - h.y, dt = Math.max(1, e.timeStamp - h.t); bewegt += Math.hypot(dx, dy);
    if (hand.size === 1 && bewegt < 8 && !zug) return; flug = null; if (!zug) el.classList.add("dreht"); h.x = x; h.y = y; h.t = e.timeStamp;
    if (hand.size === 1 && zug) { const s = 2 * Math.tan(kam.fov * RAD / 2) * kam.position.distanceTo(v2.copy(zug.mitte).add(zug.frei)) / H; zug.frei.add(v1.set(dx * s, -dy * s, 0).applyQuaternion(kam.quaternion)); neu(); }
    else if (hand.size === 1) { drehe(dx, dy); schwung.x = misch(schwung.x, dx / dt, .5); schwung.y = misch(schwung.y, dy / dt, .5); }
    else if (hand.size === 2) { const [a, b] = [...hand.values()], d = Math.hypot(a.x - b.x, a.y - b.y), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2; if (kneif && d > 10) { schiebe(mx - kneif.x, my - kneif.y); zoome(kneif.d / d, mx, my); } kneif = { d, x: mx, y: my }; }
  });
  const los = e => {
    const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (!hand.size) el.classList.remove("dreht"); if (e.timeStamp - h.t > 70 || hand.size || bewegt < 8) schwung.x = schwung.y = 0;
    if (zug) { const t = zug; zug = null; t.griff = false; if (e.type === "pointerup") pruefe(t); neuerRahmen(); neu(); return; }
    if (e.type === "pointerup" && !hand.size && bewegt < 8) { const t = trifft(...punkt(e)); if (t) tippe(t); else if (letzte && !Zu.spiel) { letzte = null; leiste(); } } neu();
  };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  function tippe(x) { if (Zu.spiel === "finde") return rate(x); if (Zu.spiel) return; if (drin(x)) raus(x, 1); else raus(x, 0); fertigGestellt(); }
  lw.addEventListener("dblclick", e => { if (!bereit || Zu.spiel || trifft(...punkt(e))) return; versatz.set(0, 0, 0); fliege(ziel()); });
  lw.addEventListener("wheel", e => { if (!bereit) return; e.preventDefault(); zoome(Math.exp(Math.max(-80, Math.min(80, e.deltaY)) * .0018), ...punkt(e)); }, { passive: false });
  lw.addEventListener("keydown", e => { const t = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (t) drehe(...t); else if (e.key === "+") zoome(.88, W / 2, H / 2); else if (e.key === "-") zoome(1.14, W / 2, H / 2); else return; e.preventDefault(); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });

  /* ---------- Namen: links und rechts neben dem Modell, mit feiner Linie ---------- */
  /* Welche Teile sind von hier aus zu sehen, und wo? Dafür wird das Bild klein mit einer Farbe je Teil gezeichnet. Verdecktes bekommt keinen Namen, sonst zeigte die Linie auf das falsche Teil */
  let zielBild = null; const kennFarben = [];
  function sichtbar() {
    const b = Math.max(2, Math.round(W / Math.max(W, H) * 640)), h = Math.max(2, Math.round(H / Math.max(W, H) * 640)), l = aktiv(); if (!zielBild) { zielBild = new T.WebGLRenderTarget(b, h); weg.add(zielBild); } zielBild.setSize(b, h);
    const vorher = [], g = [...teile.values()].filter(x => !l.includes(x)); g.forEach(x => { x.g.visible = false; }); const klar = l.flatMap(x => x.netze.filter(m => m.userData.klar)); klar.forEach(m => { m.visible = false; }); zusatz?.zeigt(false);   // Namen gibt es im Spiel nicht, die Umrisse sind hier also schon aus
    l.forEach((x, i) => { const f = kennFarben[i] ||= merke(new T.MeshBasicMaterial({ toneMapped: false })); f.color.setRGB((i + 1) * 5 / 255, 0, 0, T.LinearSRGBColorSpace); for (const m of x.netze) { vorher.push([m, m.material]); m.material = f; } });
    R.setRenderTarget(zielBild); R.setClearColor(0, 1); R.clear(); R.render(szene, kam); const px = new Uint8Array(b * h * 4); R.readRenderTargetPixels(zielBild, 0, 0, b, h, px); R.setRenderTarget(null); R.setClearColor(0x0a1626, 1); vorher.forEach(([m, s]) => { m.material = s; });
    g.forEach(x => { x.g.visible = !!ansicht().geist?.includes(x.id); }); klar.forEach(m => { m.visible = true; }); zusatz?.zeigt(true);
    const n = l.map(() => ({ n: 0, x: 0, y: 0, d: 1e9 })), wer = (x, y) => Math.round(px[(y * b + x) * 4] / 5) - 1;
    for (let y = 0; y < h; y++) for (let x = 0; x < b; x++) { const i = wer(x, y); if (n[i]) { n[i].n++; n[i].x += x; n[i].y += y; } }
    n.forEach(p => { p.x /= p.n; p.y /= p.n; });
    /* die Stelle nahe der Mitte, die nicht am Rand des Teils liegt */
    for (let y = 2; y < h - 2; y++) for (let x = 2; x < b - 2; x++) { const i = wer(x, y), p = n[i]; if (!p) continue; let innen = 0; for (const [u, v] of [[2, 0], [-2, 0], [0, 2], [0, -2]]) if (wer(x + u, y + v) === i) innen++; let d = Math.hypot(x - p.x, y - p.y) + (4 - innen) * 7; if (l[i].p.schmal) { for (const [u, v] of [[5, 0], [-5, 0], [0, 5], [0, -5]]) if (wer(x + u, y + v) !== i) d += 90; }   // Schichten: dort, wo sie am breitesten sind
      if (d < p.d) { p.d = d; p.px = x; p.py = y; } }
    return l.map((x, i) => ({ x, n: n[i].n, px: (n[i].px + .5) / b * W, py: (1 - (n[i].py + .5) / h) * H })).filter(p => p.n > 8 && p.n > (p.x.p.schmal ? .004 : .07) * p.x.gross * (h / (2 * Math.tan(kam.fov * RAD / 2) * abstand)) ** 2 && p.px >= 0);   // ein schmaler Rest eines verdeckten Teils zählt nicht
  }
  function beschrifte(ruht) {
    const an = Zu.namen && !Zu.spiel; el.classList.toggle("namen", an && ruht); if (!an || !ruht) return;
    const klein = W < 700, gross = W >= 1500 && H >= 800, hoch = klein ? 19 : gross ? 34 : 25, da = new Map(); v3.copy(sicht.m).add(versatz).project(kam); const mx = (v3.x + 1) / 2 * W;
    /* paarige Teile: einmal beschriften, wo mehr zu sehen ist */
    for (const s of sichtbar()) { const t = s.x.p.t, alt = da.get(t); if (!alt || s.n > alt.n * 1.15) da.set(t, { x: s.px, y: s.py, n: s.n, t, teil: s.x }); }
    const l = [...da.values()], links = [], rechts = [], breite = Math.max(0, ...l.map(p => p.t.length)) * (klein ? 6.8 : gross ? 11 : 7.6) + (klein ? 14 : 8); for (const p of l.sort((a, b) => a.x - b.x)) (p.x < mx - 2 ? links : p.x > mx + 2 ? rechts : links.length <= rechts.length ? links : rechts).push(p);
    while (links.length > rechts.length + 2) rechts.push(links.pop()); while (rechts.length > links.length + 2) links.push(rechts.shift());
    /* Die Namen stehen nah am Modell, aber nie außerhalb des Bildes */
    let mi = 1e9, ma = -1e9; for (const x of aktiv()) for (const kx of [x.min.x, x.max.x]) for (const kz of [x.min.z, x.max.z]) { v1.set(kx, x.mitte.y, kz).add(x.g.position).project(kam); const X = (v1.x + 1) / 2 * W; mi = Math.min(mi, X); ma = Math.max(ma, X); }
    const xl = Math.max(breite + 4, mi - 22), xr = Math.min(W - breite - (klein ? 2 : 62), ma + 22), o = rand.o + 8, u = H - rand.u - 8; let html = "", svg = "";
    for (const [sp, x, s] of [[links, xl, 0], [rechts, xr, 1]]) {
      sp.sort((a, b) => a.y - b.y); const h = Math.min(hoch, (u - o) / Math.max(1, sp.length)); let y = o; sp.forEach(p => { p.ly = Math.max(y, p.y); y = p.ly + h; }); y = u; for (let i = sp.length - 1; i >= 0; i--) { sp[i].ly = Math.min(sp[i].ly, y); y = sp[i].ly - h; }
      for (const p of sp) { html += `<span data-t="${p.teil.id}" style="transform:translate(${x.toFixed(1)}px,${p.ly.toFixed(1)}px) translate(${s ? "0" : "-100%"},-50%)">${p.t}</span>`; svg += `<path d="M${(x + (s ? -4 : 4)).toFixed(1)} ${p.ly.toFixed(1)}L${p.x.toFixed(1)} ${p.y.toFixed(1)}"/><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="${gross ? 4 : 2.6}"/>`; }
    }
    schilder.innerHTML = html; linien.setAttribute("viewBox", `0 0 ${W} ${H}`); linien.innerHTML = svg;
  }

  /* ---------- Zeichnen nur bei Bedarf ---------- */
  let imBild = true, uhr = 0, id = 0, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, gesetzt = 0, langsam = 0, schnell = 0, bilder = 0, bewegtSich = null, ruheBei = "";
  function neu() { if (!id && !tot) id = requestAnimationFrame(schritt); }
  const setzeDichte = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot || !bereit) return; const lief = zuletzt > 0, dt = lief ? Math.min(t - zuletzt, 60) : 16; let rege = hand.size > 0 && (bewegt >= 8 || !!zug); if (lief && (rege || (Zu.laeuft && imBild) || glatt > 0)) { glatt = glatt ? misch(glatt, Math.min(t - zuletzt, 200), .12) : t - zuletzt; } zuletzt = t;
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); for (const s of ["az", "ho", "ab"]) B[s] = misch(flug.von[s], flug.zu[s], w); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 320); schwung.x *= b; schwung.y *= b; }
    const geht = Zu.laeuft && imBild; if (geht) { Zu.phase = (Zu.phase + dt / plan.ms) % 1; uhr += dt; } gehe(Zu.phase); if (!stelle(dt)) rege = true; zusatz?.stelle(Zu.phase, uhr); if (!blick(dt)) rege = true;
    if ((rege || geht) && lief) { if (glatt > 24) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.6, dichte * .84); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    setzeDichte(rege || geht ? Math.min(dichte, voll) : voll); male(!rege && !geht);
    if (tempo) messung(rege);
    if (rege) { if (!bewegtSich) { bewegtSich = true; beiRege?.(); } neu(); } else { if (geht) neu(); else { zuletzt = 0; glatt = 0; } const l = lage(), k = JSON.stringify(l); if (bewegtSich !== false || k !== ruheBei) { bewegtSich = false; ruheBei = k; beiRuhe?.(l); } }
  }
  function male(ruht) { szene.updateMatrixWorld(); beschrifte(ruht); R.render(szene, kam); bilder++; }
  let mess = null; function messung(rege) { if (!mess) { mess = document.createElement("div"); mess.className = "zl-tempo"; el.append(mess); } mess.textContent = `${rege ? Math.round(1000 / (glatt || 16)) + " Bilder/s" : "steht still"}\nAuflösung ${Math.round(gesetzt / voll * 100)} %\n${R.info.render.triangles.toLocaleString("de")} Dreiecke`; }

  /* ---------- Stand ---------- */
  const r3 = x => Math.round(x * 1000) / 1000;
  const lage = () => { const l = aktiv(), aus = l.filter(x => !x.los && x.an > .02), gleich = aus.length === l.length && l.every(x => Math.abs(x.an - l[0].an) < .001); return { ansicht: Zu.ansicht, namen: Zu.namen, ...(plan.gang ? { laeuft: Zu.laeuft, phase: Zu.laeuft ? 0 : r3(Zu.phase) } : {}), auf: gleich ? r3(l[0].an) : 0, raus: gleich ? "" : aus.map(x => x.id).join(" "), az: r3(((B.az % 360) + 360) % 360), ho: r3(B.ho), ab: r3(B.ab), ...(B.ab < 1 ? { vx: r3(versatz.x), vy: r3(versatz.y), vz: r3(versatz.z) } : {}), ...(Zu.spiel ? { spiel: Zu.spiel + l.map(x => x.los ? r3(x.frei.x) + "_" + r3(x.frei.y) : r3(x.an)).join(" ") } : {}) }; };
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    if (plan.ansichten.some(a => a.k === l.ansicht)) zeige(l.ansicht); if (typeof l.namen === "boolean") Zu.namen = l.namen;
    if (plan.gang) { if (typeof l.laeuft === "boolean") Zu.laeuft = l.laeuft && !Zu.namen; if (zahl(l.phase, 0, 1)) Zu.phase = l.phase; }
    if (zahl(l.auf, 0, 1)) for (const x of aktiv()) x.an = x.t = l.auf;
    if (typeof l.raus === "string") for (const id of l.raus.split(" ")) { const x = aktiv().find(x => x.id === id); if (x) x.an = x.t = 1; }
    flug = null; B = ziel(); if (zahl(l.az, -1e5, 1e5)) B.az = l.az; if (zahl(l.ho, -90, 90)) B.ho = l.ho; if (zahl(l.ab, .01, 10)) B.ab = l.ab; grenzen();
    if ([l.vx, l.vy, l.vz].every(v => zahl(v, -20, 20))) versatz.set(l.vx, l.vy, l.vz); sicht = null; fertigGestellt();
  }
  const aufnahme = () => { if (!bereit) return Promise.reject(new Error("noch nicht geladen")); setzeDichte(voll); szene.updateMatrixWorld(); R.render(szene, kam); return new Promise((ok, nein) => lw.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92)); };
  const messeRand = () => { rand.o = $(".zl-oben").offsetHeight; rand.u = Math.max($(".zl-unten").offsetHeight, W < 681 && H > 480 ? H - $(".zl-schalter").offsetTop : 0); rand.r = Zu.namen && !Zu.spiel ? (W < 700 ? 82 : 190) : W < 700 ? 16 : 70; };
  const halt = () => { schwung.x = schwung.y = 0; if (flug) { Object.assign(B, flug.zu); flug = null; } for (const x of teile.values()) x.t = x.an; if (soll && sicht) { sicht.m.copy(soll.m); sicht.g.copy(soll.g); } neu(); };
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5e6 / (W * H))); dichte = Math.min(dichte === 1 ? voll : dichte, voll); gesetzt = 0; messeRand(); neuerRahmen(); neu(); }); ro.observe(el);
  const io = plan.gang && new IntersectionObserver(l => { imBild = l[l.length - 1].isIntersecting; if (imBild) neu(); }); io && io.observe(el);

  const geladen = Promise.all(plan.dateien.map(lese)).then(async g => { if (tot) return; baue(Object.assign({}, ...g)); bereit = true; leiste(); if (stand) wieder(stand); else { B = ziel(); fertigGestellt(); }
    lade.hidden = true; el.dataset.stand = "fertig"; }).catch(e => { if (!tot) nurText("Das Modell ließ sich nicht laden.", e); });
  leiste();
  return { el, lage, foto: aufnahme, halt, wieder, zeige, geladen, alle, ruht: () => bereit && (!id || (Zu.laeuft && bewegtSich === false)), bilder: () => bilder, teile: () => teile, spiel: () => F, zustand: Zu, dreiecke: () => R.info.render.triangles,
    ort: i => { const x = teile.get(i); szene.updateMatrixWorld(); v1.copy(x.mitte).add(x.g.position).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; }, heim: i => { v1.copy(teile.get(i).mitte).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; }, trifft: (x, y) => trifft(x, y)?.id,
    nah: i => { const x = teile.get(i); flug = null; soll = { m: x.mitte.clone().add(x.g.position), g: x.max.clone().sub(x.min).multiplyScalar(.5) }; sicht = { m: soll.m.clone(), g: soll.g.clone() }; versatz.set(0, 0, 0); neu(); },
    blick: b => { flug = null; Object.assign(B, b); neu(); },
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); if (io) io.disconnect(); zusatz?.weg(); weg.forEach(x => x.dispose()); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
