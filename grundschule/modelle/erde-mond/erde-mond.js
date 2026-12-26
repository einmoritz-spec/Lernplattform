/* 3D-Modell „Erde und Mond“.  erdeMond(feld, { tempo }) baut es in ein beliebig großes Feld und gibt { weg, … } zurück.

   Maße: Einheit = Erdradius. Die Sonne steht immer in Richtung +X, sehr weit weg (paralleles Licht). +Y ist Norden der Erdbahn.
   Länge λ liegt auf der Kugel bei (cos λ, ·, −sin λ), so wie three.js die Bilder auf Kugeln legt.
   Echt: Größe des Mondes, Neigung der Erdachse und der Mondbahn, Lage von Tag und Nacht, Mondphasen, auf Wunsch der Abstand.
   Vereinfacht: gleichmäßiger Umlauf im Kreis, Abstand sonst verkleinert, keine Finsternisse. Uhrzeit in MEZ ohne Zeitgleichung.

   Flüssig bleibt es so: gezeichnet wird nur, wenn sich etwas ändert; in Bewegung sinkt bei Bedarf die Auflösung, im Stand ist sie wieder voll;
   graue Bilder liegen einkanalig im Grafikspeicher (ein Viertel des Platzes); erst kommen kleine Bilder, dann die feinen. */
import * as T from "./three-klein.js";

const RAD = Math.PI / 180, MOND_R = 1737.4 / 6371, MOND_NAH = 4.2, MOND_ECHT = 384400 / 6371, SCHIEFE = 23.44 * RAD, BAHN = 5.14 * RAD, MONAT = 29.53;
const ORDNER = new URL("bilder/", import.meta.url).href;
const JAHR = [["fruehling", "Frühling", -90], ["sommer", "Sommer", 0], ["herbst", "Herbst", 90], ["winter", "Winter", 180]];
const NAMEN = [["Europa", 50, 22], ["Asien", 48, 92], ["Afrika", 6, 20], ["Nordamerika", 46, -102], ["Südamerika", -12, -58], ["Australien", -25, 134], ["Antarktis", -84, 40],
  ["Atlantischer Ozean", 28, -42, 1], ["Atlantischer Ozean", -24, -14, 1], ["Indischer Ozean", -22, 78, 1], ["Pazifischer Ozean", 12, -152, 1], ["Pazifischer Ozean", 16, 158, 1], ["Nordpolarmeer", 85, 0, 1]];
const PHASEN = ["Neumond", "zunehmende Sichel", "zunehmender Halbmond", "zunehmender Mond", "Vollmond", "abnehmender Mond", "abnehmender Halbmond", "abnehmende Sichel"];
const phase = tag => { const a = ((tag / MONAT) % 1 + 1) % 1; for (const [m, n] of [[0, 0], [.25, 2], [.5, 4], [.75, 6], [1, 0]]) if (Math.abs(a - m) < .018) return PHASEN[n]; return PHASEN[a < .25 ? 1 : a < .5 ? 3 : a < .75 ? 5 : 7]; };
const ort = (lat, lon, r = 1) => new T.Vector3(Math.cos(lat * RAD) * Math.cos(lon * RAD) * r, Math.sin(lat * RAD) * r, -Math.cos(lat * RAD) * Math.sin(lon * RAD) * r);
const weich = t => t * t * (3 - 2 * t), misch = (a, b, t) => a + (b - a) * t;

/* ---------- Oberflächen ---------- */
const ECK = `varying vec2 vUv; varying vec3 vN; varying vec3 vP;
void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`;
const GEMEINSAM = `varying vec2 vUv; varying vec3 vN; varying vec3 vP; uniform vec3 sonne; uniform vec3 achse;
/* Neigung des Geländes: Ost- und Nordanteil aus zwei grauen Bildern (128 = eben) */
vec3 gelaende(sampler2D o, sampler2D n, float k){
  vec3 N=normalize(vN); vec3 ost=cross(achse,N); float l=length(ost); if(l<.02) return N; ost/=l; vec3 nord=cross(N,ost);
  vec2 d=(vec2(texture2D(o,vUv).r,texture2D(n,vUv).r)-128./255.)*2.*k; return normalize(N-ost*d.x-nord*d.y); }
vec3 film(vec3 c){ return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); }`;
const ERDE = GEMEINSAM + `
uniform sampler2D tag, nacht, wolken, wasser, no, nn; uniform float wAn, relief;
void main(){
  vec3 G=normalize(vN), N=gelaende(no,nn,relief), V=normalize(cameraPosition-vP), H=normalize(sonne+V);
  float roh=dot(G,sonne), hell=max(dot(N,sonne),0.)*smoothstep(-.06,.12,roh), w=texture2D(wasser,vUv).r;
  vec3 b=texture2D(tag,vUv).rgb; b=mix(b,mix(vec3(dot(b,vec3(.3,.59,.11))),b,.85)*vec3(1.05,1.25,1.3)+vec3(.0,.006,.016),w);
  /* Wolkenschatten: ein Stück in Richtung Sonne versetzt nachsehen */
  vec3 ost=normalize(cross(achse,G)+1e-5), nord=cross(G,ost); float c=max(sqrt(max(1.-G.y*G.y,0.)),.15);
  vec2 v=vec2(dot(sonne,ost)/(6.2832*c),dot(sonne,nord)/3.1416)*.011;
  float s=texture2D(wolken,vUv+v).r*wAn; hell*=1.-.62*s;
  vec3 licht=mix(vec3(1.,.52,.28),vec3(1.,.985,.95),smoothstep(0.,.3,roh));
  vec3 f=b*licht*hell*2.1;
  /* Sonnenglanz auf dem Meer: schmaler Kern, breiter Schimmer, am Rand stärker */
  float nh=max(dot(G,H),0.), fr=.04+.96*pow(1.-max(dot(V,H),0.),5.);
  f+=w*licht*(pow(nh,420.)*.55+pow(nh,70.)*.22+pow(nh,14.)*.05)*(.6+fr*3.)*smoothstep(0.,.15,roh)*(1.-.8*s);
  float dunkel=smoothstep(.06,-.14,roh), li=texture2D(nacht,vUv).r;
  float wo=texture2D(wolken,vUv).r*wAn;
  f+=dunkel*(vec3(1.,.72,.38)*pow(li,1.7)*2.3*(1.-.75*wo)+b*vec3(.018,.026,.05));
  /* Luft vor der Oberfläche */
  float rand=pow(1.-max(dot(G,V),0.),3.2); f=mix(f,vec3(.24,.5,1.)*smoothstep(-.12,.5,roh)*1.15,rand*.72);
  gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;
const WOLKEN = GEMEINSAM + `
uniform sampler2D wolken; uniform float wAn;
void main(){
  vec3 G=normalize(vN), V=normalize(cameraPosition-vP); float roh=dot(G,sonne), d=texture2D(wolken,vUv).r;
  vec3 ost=normalize(cross(achse,G)+1e-5), nord=cross(G,ost); vec2 v=vec2(dot(sonne,ost),dot(sonne,nord))*.0016;
  float dick=d-texture2D(wolken,vUv+v).r;                       // zur Sonne hin dünner = beleuchtete Flanke
  vec3 licht=mix(vec3(1.,.46,.24),vec3(1.),smoothstep(-.02,.3,roh));
  vec3 f=licht*(max(roh,0.)*1.75+.03)*(1.+clamp(dick*1.6,-.38,.3))+vec3(.012,.018,.035);
  float rand=pow(1.-max(dot(G,V),0.),3.); f=mix(f,vec3(.3,.55,1.)*smoothstep(-.1,.5,roh),rand*.6);
  gl_FragColor=vec4(film(f),smoothstep(.04,.85,d)*.96*wAn*mix(.35,1.,smoothstep(-.15,.1,roh)));
  #include <colorspace_fragment>
}`;
const LUFT = GEMEINSAM + `
uniform float radius;
void main(){
  /* Weg des Blicks durch die Lufthülle: dicht am Boden hell, nach außen weich ins Schwarz */
  vec3 V=normalize(vP-cameraPosition); float b=length(cross(cameraPosition,V)), t=clamp((radius-b)/(radius-1.),0.,1.);
  vec3 q=normalize(cameraPosition+V*-dot(cameraPosition,V)); float roh=dot(q,sonne);
  float a=pow(t,2.6)*smoothstep(-.28,.45,roh);
  vec3 f=mix(vec3(1.,.42,.16),vec3(.27,.56,1.),smoothstep(-.16,.2,roh));
  gl_FragColor=vec4(f*a*1.15,a);
  #include <colorspace_fragment>
}`;
const MOND = GEMEINSAM + `
uniform sampler2D tag, no, nn; uniform float relief; uniform vec3 erde; uniform float schein;
void main(){
  vec3 G=normalize(vN), N=gelaende(no,nn,relief), V=normalize(cameraPosition-vP);
  float a=texture2D(tag,vUv).r; a=pow(a,3.)*1.25;
  /* Mondstaub streut fast gleichmäßig (Lommel-Seeliger): Der Vollmond wirkt flach wie in echt, nicht wie eine Billardkugel */
  float l=max(dot(N,sonne),0.)*smoothstep(-.01,.05,dot(G,sonne)), v=max(dot(N,V),.05), h=mix(l,l/(l+v)*1.25,.55);
  vec3 f=a*vec3(1.03,1.,.95)*h*1.75;
  f+=a*vec3(.5,.7,1.)*max(dot(G,erde),0.)*schein*.95;               // Erdschein auf der Nachtseite
  gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;

export function erdeMond(feld, { tempo = false } = {}) {
  const el = document.createElement("div"); el.className = "em";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Drehbares Modell von Erde und Mond"></canvas><div class="em-schilder" aria-hidden="true"></div>
    <div class="em-licht" hidden><svg viewBox="0 0 60 24" aria-hidden="true"><path d="M2 12h50M43 4l9 8-9 8"/></svg><span>Sonnenlicht</span></div><div class="em-fenster" hidden><span>So sehen wir den Mond</span></div>
    <div class="em-oben"><div class="em-ansicht" role="group" aria-label="Ansicht">
      <button data-a="erde">Erde</button><button data-a="mond">Mond</button><button data-a="beide">Erde und Mond</button></div></div>
    <div class="em-unten"><div class="em-wert" aria-live="off"></div>
      <div class="em-regler"><button class="em-lauf"></button><input type="range"></div><div class="em-schalter"></div>
      <div class="em-klein"></div></div>
    <div class="em-lade">Das Modell wird geladen …</div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), schilder = $(".em-schilder"), lade = $(".em-lade"), regler = $("input"), fenster = $(".em-fenster"), lichtPfeil = $(".em-licht");
  let R;
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".em-unten").hidden = $(".em-oben").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.autoClear = false; R.setClearColor(0x03050a, 1);

  /* ---------- Szene ---------- */
  const Z = { ansicht: "erde", zeit: 9.5, tag: 5, jahr: "sommer", wolken: true, namen: false, echt: false, laeuft: false };
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(32, 1, .01, 400), kamM = new T.PerspectiveCamera(9.5, 1, .01, 400);
  const sonne = new T.Vector3(1, 0, 0), leer = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1), schwarz = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  leer.needsUpdate = schwarz.needsUpdate = true;
  const u = v => ({ value: v }), achseE = u(new T.Vector3(0, 1, 0)), achseM = u(new T.Vector3(0, 1, 0)), wAn = u(1), wolkenBild = u(schwarz), sU = u(sonne);
  const mat = (fragmentShader, uniforms, extra) => new T.ShaderMaterial({ vertexShader: ECK, fragmentShader, uniforms: { sonne: sU, ...uniforms }, ...extra });
  const erdeU = { achse: achseE, tag: u(schwarz), nacht: u(schwarz), wolken: wolkenBild, wasser: u(schwarz), no: u(leer), nn: u(leer), wAn, relief: u(1) };
  const mondU = { achse: achseM, tag: u(schwarz), no: u(leer), nn: u(leer), relief: u(1), erde: u(new T.Vector3()), schein: u(.05) };
  const kugel = new T.SphereGeometry(1, 160, 96), geneigt = new T.Group(), dreht = new T.Group();
  const erde = new T.Mesh(kugel, mat(ERDE, erdeU)), wolken = new T.Mesh(kugel, mat(WOLKEN, { achse: achseE, wolken: wolkenBild, wAn }, { transparent: true, depthWrite: false }));
  const luft = new T.Mesh(kugel, mat(LUFT, { achse: achseE, radius: u(1.045) }, { transparent: true, depthWrite: false, side: T.BackSide, blending: T.AdditiveBlending }));
  wolken.scale.setScalar(1.004); luft.scale.setScalar(1.045); wolken.renderOrder = 2; luft.renderOrder = 1;
  dreht.add(erde, wolken); geneigt.add(dreht); szene.add(geneigt, luft);
  const mond = new T.Mesh(kugel, mat(MOND, mondU)); mond.scale.setScalar(MOND_R); szene.add(mond);
  const bahnEbene = new T.Quaternion().setFromAxisAngle(new T.Vector3(1, 0, 0), BAHN);
  const kreis = new T.BufferGeometry(); kreis.setAttribute("position", new T.Float32BufferAttribute(Array.from({ length: 256 }, (_, i) => [Math.cos(i / 128 * Math.PI), 0, Math.sin(i / 128 * Math.PI)]).flat(), 3));
  const bahn = new T.LineLoop(kreis, new T.LineBasicMaterial({ color: 0x8fa6c8, transparent: true, opacity: .42 })); bahn.quaternion.copy(bahnEbene); szene.add(bahn);
  /* Hintergrund: zufällig verteilte Lichtpunkte, keine echten Sternbilder */
  { let z = 7; const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647, p = [], f = [];
    for (let i = 0; i < 2600; i++) { const y = zufall() * 2 - 1, a = zufall() * 6.2832, r = Math.sqrt(1 - y * y), h = .1 + .9 * zufall() ** 7, w = zufall(); p.push(r * Math.cos(a) * 200, y * 200, r * Math.sin(a) * 200); f.push(h * (.8 + .2 * w), h * .9, h * (1 - .2 * w)); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(f, 3));
    szene.add(new T.Points(g, new T.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, depthWrite: false }))); }
  /* Sonne: heller Kern mit Schein, wird von der Erde verdeckt */
  const c = document.createElement("canvas"); c.width = c.height = 256; { const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, "#fff"], [.07, "#fff"], [.1, "rgba(255,244,214,.55)"], [.22, "rgba(255,226,170,.17)"], [.5, "rgba(255,214,150,.045)"], [1, "rgba(255,210,140,0)"]].forEach(s => g.addColorStop(...s)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  const sonnenbild = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), blending: T.AdditiveBlending, depthWrite: false })); sonnenbild.position.set(180, 0, 0); sonnenbild.scale.setScalar(52); szene.add(sonnenbild);

  /* ---------- Bilder: erst klein, dann fein ---------- */
  const max = R.capabilities.maxTextureSize, schwach = (navigator.deviceMemory || 8) < 4 || max < 8192, mobil = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 700;
  const fein = schwach ? "2k" : "4k", tagFein = schwach ? "2k" : mobil ? "4k" : "8k";
  const texturen = new Set(); let tot = false, offen = 0;
  async function bild(name, stufe, ziele, farbe) {
    const r = await fetch(`${ORDNER}${name}-${stufe}.webp`); if (!r.ok) throw Error(name + " " + r.status);
    const b = await createImageBitmap(await r.blob(), { imageOrientation: "flipY", colorSpaceConversion: "none", premultiplyAlpha: "none" });
    while (hand.size && !tot) await new Promise(f => setTimeout(f, 120));   // nicht mitten im Drehen hochladen
    if (tot) return b.close();
    const t = new T.Texture(b); t.flipY = false; t.format = farbe ? T.RGBAFormat : T.RedFormat; t.colorSpace = farbe ? T.SRGBColorSpace : T.NoColorSpace;
    t.wrapS = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.unpackAlignment = 1; t.needsUpdate = true;
    R.initTexture(t); b.close();
    const alt = ziele.value; ziele.value = t; texturen.add(t); if (texturen.delete(alt)) alt.dispose(); neu();
  }
  const BILDER = [["erde-tag", erdeU.tag, 1, tagFein], ["erde-wolken", wolkenBild, 0, fein], ["erde-wasser", erdeU.wasser, 0, fein], ["erde-nacht", erdeU.nacht, 0, fein], ["erde-ost", erdeU.no, 0, fein], ["erde-nord", erdeU.nn, 0, fein],
    ["mond-tag", mondU.tag, 0, tagFein], ["mond-ost", mondU.no, 0, fein], ["mond-nord", mondU.nn, 0, fein]];
  const fertig = (async () => {
    try { await Promise.all(BILDER.map(([n, z, f]) => bild(n, "1k", z, f))); }
    catch (e) { console.error(e); lade.textContent = "Die Bilder für das Modell konnten nicht geladen werden."; return false; }
    if (tot) return false; lade.hidden = true; el.dataset.stand = "klein"; neu();
    for (const [n, z, f, s] of BILDER) { try { await bild(n, s, z, f); } catch (e) { offen++; console.warn("Feines Bild fehlt:", e); } if (tot) return false; }
    el.dataset.stand = "fein"; neu(); return !offen;
  })();

  /* ---------- Blick: drehen, zoomen, ausrollen ---------- */
  const START = { erde: { az: -62, ho: 16, ab: 4.7 }, mond: { ab: 5 }, beide: { az: 62, ho: 30, ab: 13 } };
  const GRENZE = { erde: [1.45, 12], mond: [1.6, 12], beide: [2.4, 40] };       // Abstand in Radien des gezeigten Körpers
  let B = { az: 0, ho: 0, ab: 5 }, schwung = { x: 0, y: 0 }, flug = null, abstand = MOND_NAH, W = 1, H = 1;
  const hand = new Map(); let spreiz = 0, tippZeit = 0, bewegt = 0;
  const mondWinkel = () => Z.tag / MONAT * 360;
  const ziel = a => { const s = { ...START[a] }; if (a === "mond") { s.az = mondWinkel() + 180; s.ho = -Math.asin(mondOrt.y / mondOrt.length()) / RAD; } if (a === "beide" && Z.echt) { s.ab = 135; s.ho = 24; } return s; };
  const fluege = (a, z, ms = 900) => { flug = { von: { ...B }, zu: z, ab0: abstand, ab1: Z.echt && Z.ansicht === "beide" ? MOND_ECHT : MOND_NAH, t: 0, ms }; flug.zu.az = flug.von.az + ((z.az - flug.von.az + 540) % 360 + 360) % 360 - 180; if (matchMedia("(prefers-reduced-motion: reduce)").matches) flug.ms = 1; schwung.x = schwung.y = 0; neu(); };
  const grenzen = () => { const g = GRENZE[Z.ansicht]; B.ab = Math.min(Math.max(B.ab, g[0]), Z.ansicht === "beide" && Z.echt ? 180 : g[1]); B.ho = Math.min(Math.max(B.ho, -88), 88); };
  /* Aus der Nähe langsamer drehen, damit der Punkt unter dem Finger bleibt */
  const maß = () => { const f = 2 * Math.tan(kam.fov * RAD / 2) * Math.max(B.ab - 1, .3) / H / RAD; return Z.ansicht === "beide" ? .28 : Math.min(f, .45); };
  const drehe = (x, y) => { const m = maß(); B.az -= x * m; B.ho += y * m; grenzen(); neu(); };
  const zoome = f => { flug = null; B.ab = (Z.ansicht === "beide" ? 0 : 1) + (B.ab - (Z.ansicht === "beide" ? 0 : 1)) * f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { lw.setPointerCapture(e.pointerId); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); flug = null; schwung.x = schwung.y = 0; if (hand.size === 1) bewegt = 0; if (hand.size === 2) spreiz = weite(); });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) return; const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp }); bewegt += Math.abs(x) + Math.abs(y);
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); return; }
    if (hand.size === 1) { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (e.timeStamp - h.t > 70 || hand.size) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 8 && !hand.size) { if (e.timeStamp - tippZeit < 330) { fluege(Z.ansicht, ziel(Z.ansicht)); tippZeit = 0; } else tippZeit = e.timeStamp; } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => {
    const p = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
    if (p) drehe(...p); else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else if (e.key === " ") lauf(); else return; e.preventDefault(); e.stopPropagation();
  });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });

  /* ---------- Bedienung ---------- */
  const knopf = (k, text, an) => `<button data-s="${k}" aria-pressed="${!!an}">${text}</button>`;
  const SPIEL = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>', HALT = '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  function leiste() {
    const a = Z.ansicht, e = a === "erde";
    el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a));
    regler.min = 0; regler.max = e ? 24 : MONAT; regler.step = "any"; regler.setAttribute("aria-label", e ? "Uhrzeit" : "Tag im Mondmonat");
    $(".em-schalter").innerHTML = (e ? JAHR.map(([k, t]) => knopf("j-" + k, t, Z.jahr === k)).join("") : "")
      + (a === "beide" ? knopf("echt", "Echter Abstand", Z.echt) : "") + (e ? knopf("wolken", "Wolken", Z.wolken) + knopf("namen", "Namen", Z.namen) : "");
    $(".em-klein").innerHTML = (a === "beide" ? (Z.echt ? "Größen und Abstand stimmen. " : "Die Größen stimmen, der Abstand ist stark verkleinert. ") : e ? "Ohne Sommerzeit. Jahreszeiten zu ihrem Beginn in Deutschland. " : "")
      + (a === "mond" ? "" : 'Erde: <a href="https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/" target="_blank" rel="noopener">NASA Earth Observatory</a>') + (a === "erde" ? "" : `${a === "mond" ? "" : ", "}Mond: <a href="https://svs.gsfc.nasa.gov/4720" target="_blank" rel="noopener">NASA’s Scientific Visualization Studio</a>`) + ". Sterne nur als Hintergrund.";
    fenster.hidden = lichtPfeil.hidden = a !== "beide"; werte(); messeRand();
  }
  function werte() {
    const e = Z.ansicht === "erde", m = Math.round(Z.zeit * 60 / 5) * 5 % 1440, tag = Math.floor(Z.tag + 1e-6);
    $(".em-wert").innerHTML = e ? `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} Uhr <small>in Deutschland</small>` : `${phase(Z.tag)[0].toUpperCase() + phase(Z.tag).slice(1)} <small>${tag === 0 ? "Beginn bei Neumond" : tag === 1 ? "1 Tag nach Neumond" : tag + " Tage nach Neumond"}</small>`;
    if (document.activeElement !== regler || Z.laeuft) regler.value = e ? Z.zeit : Z.tag;
    regler.setAttribute("aria-valuetext", $(".em-wert").textContent);
    const l = $(".em-lauf"); if (l.dataset.an !== String(Z.laeuft)) { l.dataset.an = Z.laeuft; l.innerHTML = Z.laeuft ? HALT : SPIEL; l.setAttribute("aria-label", Z.laeuft ? "Anhalten" : "Abspielen"); }
  }
  const lauf = () => { Z.laeuft = !Z.laeuft; werte(); neu(); };
  $(".em-lauf").onclick = lauf;
  regler.oninput = () => { Z.laeuft = false; const v = +regler.value; if (Z.ansicht === "erde") Z.zeit = v; else mitMond(() => { Z.tag = v; }); werte(); neu(); };
  /* Beim Mond bleibt der Blick von der Erde aus stehen, während er weiterwandert */
  const mitMond = f => { const v = mondWinkel(); f(); if (Z.ansicht === "mond") { B.az += mondWinkel() - v; if (flug) { flug.von.az += mondWinkel() - v; flug.zu.az += mondWinkel() - v; } } };
  $(".em-ansicht").onclick = e => { const a = e.target.closest("[data-a]")?.dataset.a; if (a) zeige(a); };
  function zeige(a, sofort) { Z.ansicht = a; Z.laeuft = false; stelle(); const z = ziel(a); if (sofort) { B = z; flug = null; abstand = MOND_NAH; } else { B = { ...z, ab: z.ab * 1.35 }; abstand = Z.echt && a === "beide" ? MOND_ECHT : MOND_NAH; fluege(a, z, 700); } leiste(); neu(); }
  $(".em-schalter").onclick = e => { const k = e.target.closest("[data-s]")?.dataset.s; if (!k) return; if (k.startsWith("j-")) Z.jahr = k.slice(2); else Z[k] = !Z[k]; leiste(); $(`[data-s="${k}"]`)?.focus({ preventScroll: true }); if (k === "echt") fluege("beide", ziel("beide"), 2600); neu(); };

  /* ---------- Schilder ---------- */
  const tafel = NAMEN.map(([t, lat, lon, meer]) => { const s = document.createElement("div"); s.className = "em-schild" + (meer ? " meer" : ""); s.innerHTML = `<i>${t}</i>`; schilder.append(s); return { s, p: ort(lat, lon, 1.005), namen: true }; });
  { const s = document.createElement("div"); s.className = "em-schild ort"; s.innerHTML = "<i>Deutschland</i>"; schilder.append(s); tafel.push({ s, p: ort(51.2, 10.4, 1.005) }); }
  for (const [t, wo] of [["Erde", () => v1.set(0, 1.25, 0)], ["Mond", () => v1.copy(mond.position).add(v2.set(0, MOND_R + .25 * abstand / MOND_NAH / 2.4, 0))]]) { const s = document.createElement("div"); s.className = "em-schild"; s.innerHTML = `<i>${t}</i>`; schilder.append(s); tafel.push({ s, wo }); }
  const v1 = new T.Vector3(), v2 = new T.Vector3();
  function schilderSetzen() {
    const an = Z.ansicht === "erde"; 
    if (Z.ansicht === "beide") {   // Pfeil von der Sonne zur Erde
      const P = x => { v1.set(x, 0, 0).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; }, [x0, y0] = P(0), [x1, y1] = P(1), l = Math.hypot(x1 - x0, y1 - y0) || 1, [xb, yb] = P(abstand), d = Math.min(W * .42, Math.max(Math.hypot(xb - x0, yb - y0) * 1.22, 90));
      const x = Math.min(W - 48, Math.max(48, x0 + (x1 - x0) / l * d)), y = y0 + (y1 - y0) / l * d; lichtPfeil.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; lichtPfeil.firstElementChild.style.transform = `rotate(${Math.atan2(y0 - y1, x0 - x1)}rad)`; lichtPfeil.style.opacity = l < 4 ? 0 : 1;
    }
    for (const { s, p, namen, wo } of tafel) {
      if (!!wo === an || Z.ansicht === "mond") { s.style.opacity = 0; continue; }
      if (wo) { wo().project(kam); const h = (1 - v1.y) / 2 * H - (Z.echt || W < 560 ? 14 : 4); s.style.opacity = 1; s.style.transform = `translate(${((v1.x + 1) / 2 * W).toFixed(1)}px,${h.toFixed(1)}px)`; continue; }
      v1.copy(p).applyMatrix4(dreht.matrixWorld); v2.copy(kam.position).sub(v1).normalize(); const vorn = v2.dot(v1.clone().normalize());
      const o = namen && !Z.namen ? 0 : Math.max(0, Math.min(1, (vorn - .16) * 6)); s.style.opacity = o; if (!o) continue;
      v1.project(kam); s.style.transform = `translate(${((v1.x + 1) / 2 * W).toFixed(1)}px,${((1 - v1.y) / 2 * H).toFixed(1)}px)`;
    }
  }

  /* ---------- Himmelsmechanik ---------- */
  const mondOrt = new T.Vector3(1, 0, 0), y = new T.Vector3(0, 1, 0), hier = new T.Vector3();
  function stelle() {
    const f = JAHR.find(j => j[0] === Z.jahr)[2] * RAD; achseE.value.set(Math.sin(SCHIEFE) * Math.cos(f), Math.cos(SCHIEFE), Math.sin(SCHIEFE) * Math.sin(f));
    geneigt.quaternion.setFromUnitVectors(y, achseE.value);
    v1.copy(sonne).applyQuaternion(geneigt.quaternion.clone().invert());
    dreht.rotation.y = Math.atan2(-v1.z, v1.x) - (15 - (Z.zeit - 12) * 15) * RAD;
    const a = mondWinkel() * RAD; mondOrt.set(Math.cos(a), 0, -Math.sin(a)).applyQuaternion(bahnEbene).multiplyScalar(abstand); mond.position.copy(mondOrt);
    achseM.value.copy(y).applyQuaternion(bahnEbene);
    /* gebundene Drehung: Länge 0 des Mondes zeigt immer zur Erde */
    mond.quaternion.copy(bahnEbene).multiply(new T.Quaternion().setFromAxisAngle(y, a + Math.PI));
    mondU.erde.value.copy(mondOrt).normalize().negate(); mondU.schein.value = .16 * (1 + Math.cos(a)) / 2;
    bahn.scale.setScalar(abstand); wAn.value = Z.wolken ? 1 : 0; wolken.visible = Z.wolken;
  }
  function blick() {
    const m = Z.ansicht === "mond", r = m ? MOND_R : 1, a = B.az * RAD, h = B.ho * RAD, frei = Math.max(H - rand.o - rand.u, H * .4), schmal = Math.max(H / frei, H / W / (Z.ansicht === "beide" ? .62 : .92)) * .84;
    hier.set(Math.cos(h) * Math.cos(a), Math.sin(h), -Math.cos(h) * Math.sin(a)); const mitte = m ? mond.position : v2.set(0, 0, 0);
    kam.position.copy(mitte).addScaledVector(hier, B.ab * r * schmal); kam.up.copy(m ? achseM.value : y); kam.lookAt(mitte);
    /* in die freie Fläche zwischen den Leisten rücken */
    kam.aspect = W / H; kam.setViewOffset(W, H, 0, (rand.u - rand.o) / 2, W, H); kam.near = Math.max(.002, B.ab * r * .02); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    bahn.visible = Z.ansicht === "beide"; erde.visible = luft.visible = !m; wolken.visible = !m && Z.wolken; mond.visible = Z.ansicht !== "erde";
  }

  /* ---------- Zeichnen nur bei Bedarf ---------- */
  const rand = { o: 0, u: 0 };
  let id = 0, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, stillAb = 0, bilder = 0, gesetzt = 0, langsam = 0, schnell = 0;
  const neu = () => { if (!id && !tot && !el.hidden) { id = requestAnimationFrame(schritt); } };
  const setze = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot) return; const dt = zuletzt ? Math.min(t - zuletzt, 100) : 16; const lief = zuletzt > 0; zuletzt = t;
    let rege = hand.size > 0;
    if (Z.laeuft) { rege = true; if (Z.ansicht === "erde") Z.zeit = (Z.zeit + dt * .0012) % 24; else mitMond(() => { Z.tag += dt * .0017; if (Z.tag >= MONAT) { Z.tag -= MONAT; if (Z.ansicht === "mond") B.az += 360; } }); werte(); }
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); B.az = misch(flug.von.az, flug.zu.az, w); B.ho = misch(flug.von.ho, flug.zu.ho, w); B.ab = Math.exp(misch(Math.log(flug.von.ab), Math.log(flug.zu.ab), w)); abstand = Math.exp(misch(Math.log(flug.ab0), Math.log(flug.ab1), w)); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 420); schwung.x *= b; schwung.y *= b; }
    /* Tempo regeln: dauert ein Bild länger als 22 ms, sinkt die Auflösung stufenweise, bei Luft nach oben steigt sie wieder */
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 22) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.5, dichte * .82); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    if (rege) stillAb = 0;
    setze(rege ? Math.min(dichte, voll) : voll);
    male(); bilder++;
    if (tempo) messung(dt, rege);
    if (rege) neu(); else { zuletzt = 0; }
  }
  function male() {
    stelle(); blick(); szene.updateMatrixWorld(); R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clear(); R.render(szene, kam); schilderSetzen();
    if (Z.ansicht === "beide") {   // kleines Fenster: der Mond, wie er von der Erde aus aussieht
      const g = Math.round(Math.min(W * .24, H * .24, 230)), x = W - g - Math.max(16, W * .03), o = W < 560 ? 76 : Math.max(76, H * .1);
      Object.assign(fenster.style, { width: g + "px", height: g + "px", left: x + "px", top: o + "px" });
      kamM.position.copy(mond.position).multiplyScalar(1 - 4 / abstand); kamM.up.copy(achseM.value); kamM.lookAt(mond.position); kamM.updateMatrixWorld();
      const sicht = [erde, luft, wolken, bahn, sonnenbild], war = sicht.map(o => o.visible); sicht.forEach(o => o.visible = false);
      R.setScissorTest(true); R.setScissor(x, H - o - g, g, g); R.setViewport(x, H - o - g, g, g); R.clear(); R.render(szene, kamM); R.setScissorTest(false); sicht.forEach((o, i) => o.visible = war[i]);
    }
  }
  const messeRand = () => { rand.o = $(".em-oben").offsetHeight * .8; rand.u = $(".em-unten").offsetHeight - 26; };
  let mess = null;
  function messung(dt, rege) { if (!mess) { mess = document.createElement("div"); mess.className = "em-tempo"; el.append(mess); } mess.textContent = `${rege ? Math.round(1000 / (glatt || dt)) + " Bilder/s" : "steht still"}\nAuflösung ${Math.round(gesetzt * W)}×${Math.round(gesetzt * H)} (${Math.round(gesetzt / voll * 100)} %)\nBilder ${tagFein}/${fein}`; }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 2, Math.sqrt(5.5e6 / (W * H))); dichte = Math.min(dichte === 1 ? voll : dichte, voll); gesetzt = 0; messeRand(); neu(); });
  ro.observe(el);
  zeige("erde", true);

  return { el, Z, fertig, zeige: a => zeige(a, true), setze: o => { Object.assign(Z, o); if (Z.ansicht === "beide") abstand = Z.echt ? MOND_ECHT : MOND_NAH; stelle(); B = ziel(Z.ansicht); flug = null; leiste(); neu(); },
    blick: b => { Object.assign(B, b); neu(); }, bilder: () => bilder, male, geometrie: () => { stelle(); szene.updateMatrixWorld(); return { achse: achseE.value.toArray(), mond: mondOrt.toArray(), ort: (la, lo) => ort(la, lo).applyMatrix4(dreht.matrixWorld).toArray(), mondVorn: new T.Vector3(1, 0, 0).applyQuaternion(mond.quaternion).toArray() }; },
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); texturen.forEach(t => t.dispose()); kugel.dispose(); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
