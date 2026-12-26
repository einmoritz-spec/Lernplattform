/* 3D-Modell „Sonne, Erde und Mond“.  erdeMond(feld, { tempo }) baut es in ein beliebig großes Feld und gibt { weg, … } zurück.

   Maße: Einheit = Erdradius, die Erde steht immer im Nullpunkt. `sonne` ist die Richtung zur Sonne (paralleles Licht), +Y ist Norden der Erdbahn.
   In der Ansicht „Ein Jahr“ dreht sich diese Richtung und der Blick folgt der Sonne: So läuft die Erde um die Sonne.
   Länge λ liegt auf der Kugel bei (cos λ, ·, −sin λ), so wie three.js die Bilder auf Kugeln legt.
   Echt: Größe von Erde und Mond, Neigung der Erdachse, Tag und Nacht, Mondphasen, Schattengrößen, Verlauf der beiden Finsternisse,
   in der Ansicht „Sonne“ auch ihre Größe und der Abstand Erde–Mond, sonst auf Wunsch.
   Vereinfacht: gleichmäßiger Umlauf im Kreis; Abstände und Sonne verkleinert, die Neigung der Mondbahn dafür vergrößert
   (sonst träfen sich die Schatten im verkleinerten Bild jeden Monat).

   Flüssig bleibt es so: gezeichnet wird nur, wenn sich etwas ändert; in Bewegung sinkt bei Bedarf die Auflösung, im Stand ist sie wieder voll;
   graue Bilder liegen einkanalig im Grafikspeicher (ein Viertel des Platzes); erst kommen kleine Bilder, dann die feinen. */
import * as T from "../three-klein.js";

const RAD = Math.PI / 180, MOND_R = 1737.4 / 6371, MOND_NAH = 4.2, MOND_ECHT = 384400 / 6371, SCHIEFE = 23.44 * RAD, BAHN = 5.14 * RAD, BAHN_NAH = 28 * RAD, MONAT = 29.53;
const SONNE_R = 109.2, SONNE_NAH = 11.5, SONNE_KLEIN = 2.7, SONNE_WEIT = 2400;
/* Finsternisse, gerechnet mit tools/modell_finsternis.py: Lage der Schattenachse gegen den Erdmittelpunkt in Erdradien, je Stunde ab der Mitte.
   laenge = Stand der Sonne in der Erdbahn, uhr = Mitte in MEZ, wahr = Zeitgleichung in Stunden, kern/halb = Radius von Kern- und Halbschatten, wo er auftrifft */
const FINSTER = {
  sofi: { datum: "2. August 2027", laenge: 129.92, uhr: 11.117, sommer: 1, wahr: -.105, y: [.1406, -.0573], z: [-.0175, -.5799], kern: .0157, halb: .5304, seite: 1 },
  mofi: { datum: "31. Dezember 2028", laenge: 280.55, uhr: 17.867, sommer: 0, wahr: -.052, y: [.3244, -.0544], z: [.0327, .5435], kern: .7226, halb: 1.2826, seite: -1 } };
const LUXOR = [25.7, 32.65], HIER = [51.2, 10.4];
const MONATE = ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"];
/* Länge der Sonne in der Erdbahn (Grad) am Tag n des Jahres 2027, auf etwa 0,1° genau */
const sonnenLaenge = n => { const g = (357.3 + .98560 * (n - 1)) * RAD; return 280.2 + .98565 * (n - 1) + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g); };
const ORDNER = new URL("bilder/", import.meta.url).href;
const JAHR = [["fruehling", "Frühling", -90], ["sommer", "Sommer", 0], ["herbst", "Herbst", 90], ["winter", "Winter", 180]];
const NAMEN = [["Europa", 50, 22], ["Asien", 48, 92], ["Afrika", 6, 20], ["Nordamerika", 46, -102], ["Südamerika", -12, -58], ["Australien", -25, 134], ["Antarktis", -84, 40],
  ["Atlantischer Ozean", 28, -42, 1], ["Atlantischer Ozean", -24, -14, 1], ["Indischer Ozean", -22, 78, 1], ["Pazifischer Ozean", 12, -152, 1], ["Pazifischer Ozean", 16, 158, 1], ["Nordpolarmeer", 85, 0, 1]];
const PHASEN = ["Neumond", "zunehmende Sichel", "zunehmender Halbmond", "zunehmender Mond", "Vollmond", "abnehmender Mond", "abnehmender Halbmond", "abnehmende Sichel"];
const phase = tag => { const a = ((tag / MONAT) % 1 + 1) % 1; for (const [m, n] of [[0, 0], [.25, 2], [.5, 4], [.75, 6], [1, 0]]) if (Math.abs(a - m) < .018) return PHASEN[n]; return PHASEN[a < .25 ? 1 : a < .5 ? 3 : a < .75 ? 5 : 7]; };
const ort = (lat, lon, r = 1) => new T.Vector3(Math.cos(lat * RAD) * Math.cos(lon * RAD) * r, Math.sin(lat * RAD) * r, -Math.cos(lat * RAD) * Math.sin(lon * RAD) * r);
const weich = t => t * t * (3 - 2 * t), misch = (a, b, t) => a + (b - a) * t;

/* ---------- Oberflächen ---------- */
const ECK = `varying vec2 vUv; varying vec2 vTag; varying vec3 vN; varying vec3 vP;
#ifdef KACHEL
uniform vec4 stueck;
#endif
void main(){ vUv=uv; vTag=uv;
#ifdef KACHEL
  vUv=stueck.xy+uv*stueck.zw;
#endif
 vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`;
const GEMEINSAM = `varying vec2 vUv; varying vec2 vTag; varying vec3 vN; varying vec3 vP; uniform vec3 sonne; uniform vec3 achse; uniform float kraft;
/* Neigung des Geländes: Ost- und Nordanteil aus zwei grauen Bildern (128 = eben) */
vec3 gelaende(sampler2D o, sampler2D n, float k){
  vec3 N=normalize(vN); vec3 ost=cross(achse,N); float l=length(ost); if(l<.02) return N; ost/=l; vec3 nord=cross(N,ost);
  vec2 d=(vec2(texture2D(o,vUv).r,texture2D(n,vUv).r)-128./255.)*2.*k; return normalize(N-ost*d.x-nord*d.y); }
/* Anteil der Sonne, der bei Abstand d von der Schattenachse noch zu sehen ist */
float frei(float d, float kern, float halb){ float x=clamp((d-kern)/(halb-kern),0.,1.); return 1.-.63662*(acos(x)-x*sqrt(1.-x*x)); }
vec3 quer(vec3 p){ return p-sonne*dot(p,sonne); }
vec3 film(vec3 c){ return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); }`;
const ERDE = GEMEINSAM + `
uniform sampler2D tag, nacht, wolken, wasser, no, nn; uniform float wAn, relief; uniform vec4 schatten; uniform vec2 kegel;
void main(){
  vec3 G=normalize(vN), N=gelaende(no,nn,relief), V=normalize(cameraPosition-vP), H=normalize(sonne+V);
  float roh=dot(G,sonne), hell=max(dot(N,sonne),0.)*smoothstep(-.06,.12,roh), w=texture2D(wasser,vUv).r;
  vec3 b=texture2D(tag,vTag).rgb; b=mix(b,mix(vec3(dot(b,vec3(.3,.59,.11))),b,.85)*vec3(1.05,1.25,1.3)+vec3(.0,.006,.016),w);
  /* Wolkenschatten: ein Stück in Richtung Sonne versetzt nachsehen */
  vec3 ost=normalize(cross(achse,G)+1e-5), nord=cross(G,ost); float c=max(sqrt(max(1.-G.y*G.y,0.)),.15);
  vec2 v=vec2(dot(sonne,ost)/(6.2832*c),dot(sonne,nord)/3.1416)*.011;
  float s=texture2D(wolken,vUv+v).r*wAn; hell*=1.-.62*s;
  vec3 licht=mix(vec3(1.,.52,.28),vec3(1.,.985,.95),smoothstep(0.,.3,roh))*kraft;
  if(schatten.w>.5) licht*=frei(length(quer(vP)-schatten.xyz),kegel.x,kegel.y);
  vec3 f=b*licht*hell*2.1;
  /* Sonnenglanz auf dem Meer: schmaler Kern, breiter Schimmer, am Rand stärker */
  float nh=max(dot(G,H),0.), fr=.04+.96*pow(1.-max(dot(V,H),0.),5.);
  f+=w*licht*(pow(nh,420.)*.55+pow(nh,70.)*.22+pow(nh,14.)*.05)*(.6+fr*3.)*smoothstep(0.,.15,roh)*(1.-.8*s);
  float dunkel=max(smoothstep(.06,-.14,roh),1.-kraft), li=texture2D(nacht,vUv).r;
  float wo=texture2D(wolken,vUv).r*wAn;
  f+=dunkel*(vec3(1.,.72,.38)*pow(li,1.7)*2.3*(1.-.75*wo)+b*vec3(.018,.026,.05));
  /* Luft vor der Oberfläche */
  float rand=pow(1.-max(dot(G,V),0.),3.2); f=mix(f,vec3(.24,.5,1.)*smoothstep(-.12,.5,roh)*1.15*kraft,rand*.72*max(kraft,.3));
  gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;
const WOLKEN = GEMEINSAM + `
uniform sampler2D wolken; uniform float wAn; uniform vec4 schatten; uniform vec2 kegel;
void main(){
  vec3 G=normalize(vN), V=normalize(cameraPosition-vP); float roh=dot(G,sonne), d=texture2D(wolken,vUv).r;
  vec3 ost=normalize(cross(achse,G)+1e-5), nord=cross(G,ost); vec2 v=vec2(dot(sonne,ost),dot(sonne,nord))*.0016;
  float dick=d-texture2D(wolken,vUv+v).r;                       // zur Sonne hin dünner = beleuchtete Flanke
  vec3 licht=mix(vec3(1.,.46,.24),vec3(1.),smoothstep(-.02,.3,roh))*kraft; if(schatten.w>.5) licht*=frei(length(quer(vP)-schatten.xyz),kegel.x,kegel.y);
  vec3 f=licht*(max(roh,0.)*1.75+.03)*(1.+clamp(dick*1.6,-.38,.3))+vec3(.012,.018,.035);
  float rand=pow(1.-max(dot(G,V),0.),3.); f=mix(f,vec3(.3,.55,1.)*smoothstep(-.1,.5,roh)*kraft,rand*.6);
  gl_FragColor=vec4(film(f),smoothstep(.04,.85,d)*.96*wAn*mix(.35,1.,smoothstep(-.15,.1,roh)));
  #include <colorspace_fragment>
}`;
const LUFT = GEMEINSAM + `
uniform float radius;
void main(){
  /* Weg des Blicks durch die Lufthülle: dicht am Boden hell, nach außen weich ins Schwarz */
  vec3 V=normalize(vP-cameraPosition); float b=length(cross(cameraPosition,V)), t=clamp((radius-b)/(radius-1.),0.,1.);
  vec3 q=normalize(cameraPosition+V*-dot(cameraPosition,V)); float roh=dot(q,sonne);
  float a=pow(t,2.6)*smoothstep(-.28,.45,roh)*kraft;
  vec3 f=mix(vec3(1.,.42,.16),vec3(.27,.56,1.),smoothstep(-.16,.2,roh));
  gl_FragColor=vec4(f*a*1.15,a);
  #include <colorspace_fragment>
}`;
const MOND = GEMEINSAM + `
uniform sampler2D tag, no, nn; uniform float relief; uniform vec3 erde; uniform float schein; uniform float finster; uniform vec2 kegel;
void main(){
  vec3 G=normalize(vN), N=gelaende(no,nn,relief), V=normalize(cameraPosition-vP);
  float a=texture2D(tag,vUv).r; a=pow(a,3.)*1.25;
  /* Mondstaub streut fast gleichmäßig (Lommel-Seeliger): Der Vollmond wirkt flach wie in echt, nicht wie eine Billardkugel */
  float l=max(dot(N,sonne),0.)*smoothstep(-.01,.05,dot(G,sonne)), v=max(dot(N,V),.05), h=mix(l,l/(l+v)*1.25,.55);
  vec3 f=a*vec3(1.03,1.,.95)*h*1.75*kraft;
  if(finster>.5){                                              // im Erdschatten: rotes Restlicht, das die Lufthülle der Erde hineinlenkt
    float d=length(quer(vP)), k=smoothstep(kegel.x+.015,kegel.x-.015,d);
    f=f*frei(d,kegel.x,kegel.y)*(1.-k)+f*k*mix(mix(vec3(.3,.02,0.),vec3(.42,.105,.002),smoothstep(0.,.35,d)),vec3(.5,.33,.17),smoothstep(.3,.65,d))*1.15; }   // Farben nach modelle/mondfinsternis/licht.js
  f+=a*vec3(.5,.7,1.)*max(dot(G,erde),0.)*schein*.95*kraft;               // Erdschein auf der Nachtseite
  gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;

const SONNE = GEMEINSAM + `
uniform sampler2D tag; uniform float gluehen;
void main(){
  vec3 G=normalize(vN), V=normalize(cameraPosition-vP); float m=max(dot(G,V),0.), a=texture2D(tag,vUv).r;
  /* Aufnahme in ultraviolettem Licht, die Farben sind gewählt: dunkles Orange bis fast Weiß */
  float h=pow(a,1.35); vec3 f=mix(vec3(.72,.13,.006),vec3(1.,.46,.045),smoothstep(0.,.38,h)); f=mix(f,vec3(1.,.93,.62),smoothstep(.3,.95,h));
  f*=mix(.72,1.22,pow(m,.55)); f+=vec3(1.,.42,.08)*pow(1.-m,3.)*.75;
  f=mix(f*1.25,vec3(1.35,1.12,.72)*(.75+.5*m),gluehen);
  gl_FragColor=vec4(mix(vec3(.03,.028,.027)*(.4+a),f,kraft),1.);
  #include <colorspace_fragment>
}`;

/* stand: Ansicht, mit der es losgeht (Rückgabe von lage()); beiRege, beiRuhe: das Modell bewegt sich, steht wieder still (für Striche an der Tafel und zum Merken) */
export function erdeMond(feld, { tempo = false, stand = null, beiRege = null, beiRuhe = null } = {}) {
  const el = document.createElement("div"); el.className = "em";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Drehbares Modell von Sonne, Erde und Mond"></canvas><div class="em-schilder" aria-hidden="true"></div>
    <div class="em-licht" hidden><svg viewBox="0 0 60 24" aria-hidden="true"><path d="M2 12h50M43 4l9 8-9 8"/></svg><span>150 Mio. km</span></div><div class="em-fenster" hidden><canvas width="460" height="460"></canvas><span></span></div>
    <div class="em-oben"><div class="em-ansicht" role="group" aria-label="Ansicht">
      <button data-a="sonne">Sonne</button><button data-a="erde">Erde</button><button data-a="mond">Mond</button><button data-a="alle">Zusammen</button></div>
      <div class="em-ansicht em-modus" role="group" aria-label="Was willst du sehen?"><button data-m="phasen">Phasen</button><button data-m="sofi">Sonnenfinsternis</button><button data-m="mofi">Mondfinsternis</button></div></div>
    <div class="em-unten"><div class="em-wert" aria-live="off"></div><div class="em-zeit" aria-live="off"><span></span><span></span></div>
      <div class="em-regler"><button class="em-lauf"></button><input type="range"></div><div class="em-schalter"></div></div>
    <button class="em-i" aria-label="Erklärung und Quellen" aria-expanded="false"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6v.1"/></svg></button>
    <div class="em-info" hidden><p class="em-satz"></p><p class="em-mehr"></p><p class="em-klein"></p></div>
    <div class="em-lade">Das Modell wird geladen …</div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), scheibe = $(".em-fenster canvas"),  schilder = $(".em-schilder"), lade = $(".em-lade"), regler = $("input"), fenster = $(".em-fenster"), lichtPfeil = $(".em-licht");
  let R;
  try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".em-unten").hidden = $(".em-oben").hidden = $(".em-i").hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.autoClear = false; R.setClearColor(0x03050a, 1);

  /* ---------- Szene ---------- */
  const Z = { ansicht: "erde", zeit: 9.5, tag: 5, jahr: "sommer", wolken: true, namen: false, echt: false, laeuft: false, modus: "phasen", std: { sofi: 0, mofi: 0 }, jahrtag: 100, jahre: 0, zeiten: false, vergleich: false, licht: false, kegel: true, aus: false, blickHier: false };
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(32, 1, .01, 400), kamM = new T.PerspectiveCamera(9.5, 1, .01, 400);
  const sonne = new T.Vector3(1, 0, 0), leer = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1), schwarz = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);
  leer.needsUpdate = schwarz.needsUpdate = true;
  const u = v => ({ value: v }), achseE = u(new T.Vector3(0, 1, 0)), achseM = u(new T.Vector3(0, 1, 0)), wAn = u(1), wolkenBild = u(schwarz), sU = u(sonne), kraft = u(1), schatten = u(new T.Vector4()), kegelE = u(new T.Vector2(FINSTER.sofi.kern, FINSTER.sofi.halb));
  const mat = (fragmentShader, uniforms, extra) => new T.ShaderMaterial({ vertexShader: ECK, fragmentShader, uniforms: { sonne: sU, kraft, ...uniforms }, ...extra });
  const erdeU = { achse: achseE, tag: u(schwarz), nacht: u(schwarz), wolken: wolkenBild, wasser: u(schwarz), no: u(leer), nn: u(leer), wAn, relief: u(1), schatten, kegel: kegelE };
  const mondU = { achse: achseM, tag: u(schwarz), no: u(leer), nn: u(leer), relief: u(1), erde: u(new T.Vector3()), schein: u(.05), finster: u(0), kegel: u(new T.Vector2(FINSTER.mofi.kern, FINSTER.mofi.halb)) };
  const sonneU = { achse: u(new T.Vector3(0, 1, 0)), tag: u(schwarz), gluehen: u(0) };
  const kugel = new T.SphereGeometry(1, 160, 96), geneigt = new T.Group(), dreht = new T.Group();
  const erde = new T.Mesh(kugel, mat(ERDE, erdeU)), wolken = new T.Mesh(kugel, mat(WOLKEN, { achse: achseE, wolken: wolkenBild, wAn, schatten, kegel: kegelE }, { transparent: true, depthWrite: false }));
  const luft = new T.Mesh(kugel, mat(LUFT, { achse: achseE, radius: u(1.045) }, { transparent: true, depthWrite: false, side: T.BackSide, blending: T.AdditiveBlending }));
  wolken.scale.setScalar(1.004); luft.scale.setScalar(1.045); wolken.renderOrder = 2; luft.renderOrder = 1;
  dreht.add(erde, wolken); geneigt.add(dreht); szene.add(geneigt, luft);
  const mond = new T.Mesh(kugel, mat(MOND, mondU)); mond.scale.setScalar(MOND_R); szene.add(mond);
  const ball = new T.Mesh(kugel, mat(SONNE, sonneU)); szene.add(ball);
  const bahnEbene = new T.Quaternion(), ring = farbe => { const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(Array.from({ length: 256 }, (_, i) => [Math.cos(i / 128 * Math.PI), 0, Math.sin(i / 128 * Math.PI)]).flat(), 3)); const l = new T.LineLoop(g, new T.LineBasicMaterial({ color: farbe, transparent: true, opacity: .45 })); szene.add(l); return l; };
  const bahn = ring(0x8fa6c8), jahresbahn = ring(0xe8c270);
  /* Schatten als blasse Röhren (oben offen, Radius oben und unten je Bild gesetzt) und Lichtpfeile */
  const roehre = (oben, unten) => { const m = new T.Mesh(new T.CylinderGeometry(unten, oben, 1, 64, 1, true).translate(0, .5, 0), new T.MeshBasicMaterial({ color: 0x7f9cd8, transparent: true, opacity: .2, depthWrite: false, side: T.FrontSide })); m.renderOrder = 3; szene.add(m); return m; };
  const kegelMond = roehre(MOND_R, FINSTER.sofi.kern), kegelErde = roehre(1, FINSTER.mofi.kern - (1 - FINSTER.mofi.kern) * .5);
  const pfeil = (farbe, dicke) => { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: farbe, transparent: true, opacity: .92 }), s = new T.Mesh(new T.CylinderGeometry(dicke, dicke, 1, 12).translate(0, .5, 0), m), k = new T.Mesh(new T.ConeGeometry(dicke * 3.4, dicke * 9, 20).translate(0, -dicke * 4.5, 0), m); g.add(s, k); szene.add(g);
    return (von, nach) => { const l = von.distanceTo(nach); g.position.copy(von); g.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), nach.clone().sub(von).normalize()); s.scale.y = Math.max(l - dicke * 8, .01); k.position.y = l; g.visible = true; return g; }; };
  const strahlen = [pfeil(0xffd34d, .045), pfeil(0xffd34d, .045), pfeil(0xdfe8ff, .04)], strahlObj = szene.children.slice(-3);
  let sterne;
  /* Hintergrund: zufällig verteilte Lichtpunkte, keine echten Sternbilder */
  { let z = 7; const zufall = () => (z = (z * 16807) % 2147483647) / 2147483647, p = [], f = [];
    for (let i = 0; i < 2600; i++) { const y = zufall() * 2 - 1, a = zufall() * 6.2832, r = Math.sqrt(1 - y * y), h = .1 + .9 * zufall() ** 7, w = zufall(); p.push(r * Math.cos(a) * 200, y * 200, r * Math.sin(a) * 200); f.push(h * (.8 + .2 * w), h * .9, h * (1 - .2 * w)); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(f, 3));
    sterne = new T.Points(g, new T.PointsMaterial({ size: 1.7, sizeAttenuation: false, vertexColors: true, depthWrite: false })); szene.add(sterne); }
  /* Sonne: heller Kern mit Schein, wird von der Erde verdeckt */
  const c = document.createElement("canvas"); c.width = c.height = 256; { const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, "#fff"], [.07, "#fff"], [.1, "rgba(255,244,214,.55)"], [.22, "rgba(255,226,170,.17)"], [.5, "rgba(255,214,150,.045)"], [1, "rgba(255,210,140,0)"]].forEach(s => g.addColorStop(...s)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  const sonnenbild = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), blending: T.AdditiveBlending, depthWrite: false })); szene.add(sonnenbild);
  /* Schein um die Sonnenkugel */
  const c2 = document.createElement("canvas"); c2.width = c2.height = 512; { const x = c2.getContext("2d"), g = x.createRadialGradient(256, 256, 0, 256, 256, 256); [[0, "rgba(255,170,60,.9)"], [.36, "rgba(255,170,60,.9)"], [.4, "rgba(255,150,45,.5)"], [.5, "rgba(255,130,35,.2)"], [.68, "rgba(255,110,25,.06)"], [1, "rgba(255,100,20,0)"]].forEach(s => g.addColorStop(...s)); x.fillStyle = g; x.fillRect(0, 0, 512, 512); }
  const schein = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c2), blending: T.AdditiveBlending, depthWrite: false, transparent: true })); schein.renderOrder = -1; szene.add(schein);

  /* ---------- Bilder: erst klein, dann fein ---------- */
  const max = R.capabilities.maxTextureSize, schwach = (navigator.deviceMemory || 8) < 4 || max < 8192, mobil = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 700;
  const fein = schwach ? "2k" : "4k", tagFein = schwach ? "2k" : mobil && (navigator.deviceMemory || 4) < 6 ? "4k" : "8k";
  const texturen = new Set(); let tot = false, offen = 0;
  async function bild(name, stufe, ziele, farbe, kante) {
    const r = await fetch(`${ORDNER}${name}${stufe && "-" + stufe}.webp`); if (!r.ok) throw Error(name + " " + r.status);
    const b = await createImageBitmap(await r.blob(), { imageOrientation: "flipY", colorSpaceConversion: "none", premultiplyAlpha: "none" });
    while (hand.size && !tot && !kante) await new Promise(f => setTimeout(f, 120));   // nicht mitten im Drehen hochladen
    if (tot) return b.close();
    const t = new T.Texture(b); t.flipY = false; t.format = farbe ? T.RGBAFormat : T.RedFormat; t.colorSpace = farbe ? T.SRGBColorSpace : T.NoColorSpace;
    t.wrapS = kante ? T.ClampToEdgeWrapping : T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.unpackAlignment = 1; t.needsUpdate = true;
    R.initTexture(t); b.close();
    const alt = ziele.value; ziele.value = t; if (!kante) texturen.add(t); if (texturen.delete(alt)) alt.dispose(); neu();
  }
  const BILDER = [["sonne", sonneU.tag, 0, fein], ["erde-tag", erdeU.tag, 1, tagFein], ["erde-wolken", wolkenBild, 0, fein], ["erde-wasser", erdeU.wasser, 0, fein], ["erde-nacht", erdeU.nacht, 0, fein], ["erde-ost", erdeU.no, 0, fein], ["erde-nord", erdeU.nn, 0, fein],
    ["mond-tag", mondU.tag, 0, tagFein], ["mond-ost", mondU.no, 0, fein], ["mond-nord", mondU.nn, 0, fein]];
  const fertig = (async () => {
    try { await Promise.all(BILDER.map(([n, z, f]) => bild(n, "1k", z, f))); }
    catch (e) { console.error(e); lade.textContent = "Die Bilder für das Modell konnten nicht geladen werden."; return false; }
    if (tot) return false; lade.hidden = true; el.dataset.stand = "klein"; neu();
    for (const [n, z, f, s] of BILDER) { try { await bild(n, s, z, f); } catch (e) { offen++; console.warn("Feines Bild fehlt:", e); } if (tot) return false; }
    el.dataset.stand = "fein"; neu(); return !offen;
  })();

  /* ---------- Scharfe Ausschnitte der Erde: beim Heranzoomen liegen Kacheln mit bis zu 1,2 km je Bildpunkt über der Kugel ---------- */
  const KMAX = (navigator.deviceMemory || 4) >= 8 ? 14 : 9, kacheln = new Map(), kp = new T.Vector3(), kn = new T.Vector3(); let ktakt = 0, klaeuft = 0;
  function kachelNetz(st, x, y) {
    const nx = st / 2, ny = st / 4, g = new T.SphereGeometry(1, 160 / nx, 96 / ny, x / nx * 2 * Math.PI, 2 * Math.PI / nx, y / ny * Math.PI, Math.PI / ny);
    const m = new T.Mesh(g, new T.ShaderMaterial({ vertexShader: ECK, fragmentShader: ERDE, defines: { KACHEL: 1 }, uniforms: { sonne: sU, kraft, ...erdeU, tag: u(null), stueck: u(new T.Vector4(x / nx, 1 - (y + 1) / ny, 1 / nx, 1 / ny)) }, polygonOffset: true, polygonOffsetFactor: -st / 16, polygonOffsetUnits: -st / 8 }));
    m.renderOrder = -st; m.visible = false; dreht.add(m); return m;
  }
  const ECKEN = [.02, .26, .5, .74, .98];
  function kachelnWaehlen() {
    const weit = szeneName() === "erde" ? kam.position.length() : 99, km = 2 * Math.tan(kam.fov * RAD / 2) * (weit - 1) * 6371 / (H * voll), st = km < 2.9 ? 32 : km < (tagFein === "8k" ? 5.4 : 9.5) ? 16 : 0; ktakt++;
    const nx = st / 2, ny = st / 4, liste = [];
    for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
      let nah = 9; for (const i of ECKEN) for (const j of ECKEN) {   // Punkte der Kachel: der Kamera zugewandt und im Bild?
        kp.copy(ort(90 - (y + j) / ny * 180, (x + i) / nx * 360 - 180)).applyMatrix4(dreht.matrixWorld); if (kn.copy(kam.position).sub(kp).dot(kp) <= 0) continue;
        kp.project(kam); if (Math.abs(kp.x) < 1.08 && Math.abs(kp.y) < 1.08) nah = Math.min(nah, Math.hypot(kp.x * kam.aspect, kp.y)); }
      if (nah < 9) liste.push([nah, `${st}-${x}-${y}`, x, y]);
    }
    liste.sort((a, b) => a[0] - b[0]); liste.length = Math.min(liste.length, KMAX);
    for (const [, k, x, y] of liste) { if (!kacheln.has(k)) kacheln.set(k, { k, st, x, y, stand: 0 }); kacheln.get(k).takt = ktakt; }
    /* gröbere bleiben liegen, bis die feinen da sind; dann das am längsten nicht Gesehene wegwerfen */
    const alle = [...kacheln.values()], fehlt = liste.some(l => kacheln.get(l[1]).stand < 2);
    for (const q of alle) if (q.netz) q.netz.visible = !!st && (q.takt === ktakt || (fehlt && q.st !== st));
    alle.filter(q => q.takt !== ktakt && q.stand !== 1).sort((a, b) => a.takt - b.takt).slice(0, Math.max(0, kacheln.size - KMAX - 4)).forEach(q => { if (q.netz) { q.netz.material.uniforms.tag.value?.dispose(); q.netz.material.dispose(); q.netz.geometry.dispose(); dreht.remove(q.netz); } kacheln.delete(q.k); });
    for (const l of liste) { const q = kacheln.get(l[1]); if (klaeuft < 2 && !q.stand) kachelHolen(q); }
  }
  async function kachelHolen(q) {
    q.stand = 1; klaeuft++; const z = { value: null };
    try { await bild(`scharf/${q.k}`, "", z, 1, true); if (tot) return; q.netz = kachelNetz(q.st, q.x, q.y); q.netz.material.uniforms.tag.value = z.value; q.stand = 2; }
    catch (e) { console.warn("Kachel fehlt:", e); q.stand = 3; }
    finally { klaeuft--; neu(); }
  }

  /* ---------- Blick: drehen, zoomen, ausrollen ---------- */
  /* halbe Höhe und Breite dessen, was zu Beginn zu sehen sein soll (in Radien des Körpers bzw. Erdradien) */
  const szeneName = () => Z.ansicht === "sonne" && !Z.vergleich ? "jahr" : Z.ansicht !== "alle" ? Z.ansicht : Z.modus === "phasen" && Z.echt ? "echt" : "nah";
  const RAHMEN = { sonne: [1.22, 1.95], erde: [1.2, 1.1], mond: [1.2, 1.1], nah: [5.3, 10.2], echt: [31, 66], jahr: [8.6, 14.6] };
  const NAH = { sonne: 1.5, erde: 1.6, mond: 1.6, nah: 4, echt: 4, jahr: 5 };
  const START = { sonne: { az: 90, ho: 0 }, erde: { az: -62, ho: 16 }, mond: {}, nah: { az: 78, ho: 20 }, sofi: { az: 58, ho: 14 }, echt: { az: 62, ho: 24 }, jahr: { az: 78, ho: 27 } };
  const grund = () => { const [h, b] = RAHMEN[szeneName()], t = Math.tan(kam.fov * RAD / 2), frei = Math.max(H - rand.o - rand.u, H * .4), e = Z.ansicht === "alle" || szeneName() === "jahr" ? 0 : 1; return Math.max(Math.hypot(h / (t * frei / H), e), Math.hypot(b / (t * W / H), e)); };
  let B = { az: 0, ho: 0, ab: 1 }, schwung = { x: 0, y: 0 }, flug = null, abstand = MOND_NAH, W = 1, H = 1;
  const hand = new Map(); let spreiz = 0, tippZeit = 0, bewegt = 0;
  const mondWinkel = () => Z.tag / MONAT * 360;
  const ziel = () => { const n = szeneName(), s = { ab: 1, ...START[art() === "sofi" ? "sofi" : n] }; if (n === "mond") { s.az = mondWinkel() + 180; s.ho = -Math.asin(mondOrt.y / mondOrt.length()) / RAD; } return s; };
  const abZiel = () => szeneName() === "jahr" ? 2.5 : Z.ansicht === "sonne" || szeneName() === "echt" ? MOND_ECHT : MOND_NAH;
  const fluege = (z, ms = 900) => { flug = { von: { ...B }, zu: z, ab0: abstand, ab1: abZiel(), t: 0, ms }; flug.zu.az = flug.von.az + ((z.az - flug.von.az + 540) % 360 + 360) % 360 - 180; if (matchMedia("(prefers-reduced-motion: reduce)").matches) flug.ms = 1; schwung.x = schwung.y = 0; neu(); };
  const grenzen = () => { const g = grund(), n = szeneName(); B.ab = Math.min(Math.max(B.ab, NAH[n] / g), n === "erde" || n === "mond" ? 2.8 : 1.8); B.ho = Math.min(Math.max(B.ho, -88), 88); };
  /* Aus der Nähe langsamer drehen, damit der Punkt unter dem Finger bleibt */
  const maß = () => Z.ansicht === "alle" ? .28 : Math.min(2 * Math.tan(kam.fov * RAD / 2) * Math.max(B.ab * grund() - 1, .3) / H / RAD, .45);
  const drehe = (x, y) => { const m = maß(); B.az -= x * m; B.ho += y * m; grenzen(); neu(); };
  const zoome = f => { flug = null; const e = Z.ansicht === "alle" ? 0 : 1 / grund(); B.ab = e + (B.ab - e) * f; grenzen(); neu(); };
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  lw.addEventListener("pointerdown", e => { lw.setPointerCapture(e.pointerId); hand.set(e.pointerId, { x: e.clientX, y: e.clientY, t: e.timeStamp }); flug = null; schwung.x = schwung.y = 0; if (hand.size === 1) bewegt = 0; if (hand.size === 2) spreiz = weite(); });
  lw.addEventListener("pointermove", e => {
    const h = hand.get(e.pointerId); if (!h) return; const x = e.clientX - h.x, y = e.clientY - h.y, dt = Math.max(e.timeStamp - h.t, 1); Object.assign(h, { x: e.clientX, y: e.clientY, t: e.timeStamp }); bewegt += Math.abs(x) + Math.abs(y);
    if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } drehe(x / 2, y / 2); return; }
    if (hand.size === 1) { drehe(x, y); schwung.x = misch(schwung.x, x / dt, .5); schwung.y = misch(schwung.y, y / dt, .5); }
  });
  const los = e => { const h = hand.get(e.pointerId); if (!h) return; hand.delete(e.pointerId); if (e.timeStamp - h.t > 70 || hand.size) schwung.x = schwung.y = 0;
    if (e.type === "pointerup" && bewegt < 8 && !hand.size) { if (e.timeStamp - tippZeit < 330) { fluege(ziel()); tippZeit = 0; } else tippZeit = e.timeStamp; } neu(); };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(Math.max(-60, Math.min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * .0025)); }, { passive: false });
  lw.addEventListener("keydown", e => {
    const p = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
    if (p) drehe(...p); else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else if (e.key === " ") lauf(); else return; e.preventDefault(); e.stopPropagation();
  });
  /* Beim Drehen treten die Leisten zurück; ein Tipp aufs Modell schließt die Erklärung */
  const info = auf => { $(".em-info").hidden = !auf; $(".em-i").setAttribute("aria-expanded", auf); };
  $(".em-i").addEventListener("click", () => info($(".em-info").hidden));
  lw.addEventListener("pointerdown", () => { info(false); el.classList.add("dreht"); });
  for (const e of ["pointerup", "pointercancel"]) lw.addEventListener(e, () => { if (!hand.size) el.classList.remove("dreht"); });
  lw.addEventListener("webglcontextlost", e => { e.preventDefault(); lade.textContent = "Die Grafik wurde unterbrochen. Bitte die Seite neu laden."; lade.hidden = false; });

  /* ---------- Bedienung ---------- */
  const knopf = (k, text, an) => `<button data-s="${k}" aria-pressed="${!!an}">${text}</button>`;
  const SPIEL = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>', HALT = '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>';
  /* Regler je Ansicht: [Wert lesen, setzen, von, bis, Tempo je Sekunde, Name] */
  const art = () => Z.ansicht === "alle" ? Z.modus : szeneName();   // „jahr“: Ansicht „Sonne“, die Erde läuft um sie; „sonne“: Größenvergleich
  /* [lesen, setzen, von, bis, Schritt je Sekunde, Name, dasselbe Tempo in Worten (leer = nicht zeigen, bei der Erde genügt die Uhrzeit)] */
  const REGLER = { erde: [() => Z.zeit, v => { Z.zeit = v; }, 0, 24, 1, "Uhrzeit", ""], jahr: [() => Z.jahrtag, v => { if (Z.laeuft && v < Z.jahrtag - 300) Z.jahre++; Z.jahrtag = v; }, 0, 365, 10, "Tag im Jahr", "10 Tage"],
    phasen: [() => Z.tag, v => mitMond(() => { Z.tag = v; }), 0, MONAT, 2, "Tag im Mondmonat", "2 Tage"], sofi: [() => Z.std.sofi, v => { Z.std.sofi = v; }, -2.8, 2.8, .5, "Verlauf der Sonnenfinsternis", "30 Minuten"], mofi: [() => Z.std.mofi, v => { Z.std.mofi = v; }, -3, 3, .5, "Verlauf der Mondfinsternis", "30 Minuten"] };
  REGLER.mond = REGLER.phasen; REGLER.sonne = REGLER.jahr;
  const quelle = (t, h) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`, Q = { erde: "Erde: " + quelle("NASA Earth Observatory", "https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/"), mond: "Mond: " + quelle("NASA’s Scientific Visualization Studio", "https://svs.gsfc.nasa.gov/4720"), sonne: "Sonne: " + quelle("NASA, SDO und STEREO", "https://svs.gsfc.nasa.gov/3851"), foto: "Foto der Finsternis: " + quelle("NASA/Aubrey Gemignani", "https://images.nasa.gov/details/NHQ201708210100") };
  function leiste() {
    const a = Z.ansicht, k = art(), [, , von, bis, , name] = REGLER[k];
    el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === a)); el.querySelectorAll("[data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === Z.modus));
    $(".em-modus").hidden = a !== "alle"; regler.min = von; regler.max = bis; regler.step = "any"; regler.setAttribute("aria-label", name);
    $(".em-schalter").innerHTML = { erde: JAHR.map(([j, t]) => knopf("j-" + j, t, Z.jahr === j)).join("") + knopf("wolken", "Wolken", Z.wolken) + knopf("namen", "Namen", Z.namen), mond: knopf("aus", "Sonne ausschalten", Z.aus), sonne: knopf("vergleich", "Größenvergleich", true), jahr: knopf("zeiten", "Jahreszeiten", Z.zeiten) + knopf("vergleich", "Größenvergleich", false),
      phasen: knopf("licht", "Weg des Lichts", Z.licht) + knopf("aus", "Sonne ausschalten", Z.aus) + knopf("echt", "Echter Abstand", Z.echt),
      sofi: knopf("kegel", "Schatten", Z.kegel) + knopf("blickHier", "Blick aus Deutschland", Z.blickHier), mofi: knopf("kegel", "Schatten", Z.kegel) + knopf("licht", "Weg des Lichts", Z.licht) + knopf("rot", "Warum rot?", false) }[k];
    $(".em-klein").innerHTML = ({ erde: "Uhrzeit in Deutschland, ohne Sommerzeit. Jahreszeiten zu ihrem Beginn in Deutschland. ", sonne: "Alle Größen und der Abstand vom Mond zur Erde stimmen, nur die Sonne ist viel zu nah. Ultraviolettes Licht, Farben gewählt. ", mond: "", jahr: "Sonne stark verkleinert, alle Abstände auch. Die Mondbahn ist zu schräg gezeichnet. ",
      phasen: Z.echt ? "Größe und Abstand von Erde und Mond stimmen. " : "Sonne stark verkleinert, Abstände auch. Die Mondbahn ist zu schräg gezeichnet. " }[k] ?? "Verlauf und Schatten nach den Bahndaten. Sonne und Abstände stark verkleinert. ")
      + { erde: Q.erde, mond: Q.mond, sonne: Q.sonne, sofi: Q.foto + ", " + Q.sonne }[k] + (Q[k] || k === "sofi" ? ". " : "") ;
    if (k === "phasen" || k === "mofi" || k === "jahr") $(".em-klein").innerHTML = $(".em-klein").innerHTML.replace("undefined", "") + [Q.sonne, Q.erde, Q.mond].join(", ") + ".";
    fenster.hidden = a !== "alle" || k === "jahr"; lichtPfeil.hidden = szeneName() !== "echt"; scheibe.hidden = k !== "sofi";
    $(".em-fenster span").textContent = k === "sofi" ? (Z.blickHier ? "von Deutschland aus" : "von Ägypten aus") : "von uns aus";
    $(".em-regler").hidden = $(".em-wert").hidden = k === "sonne"; $(".em-zeit").hidden = k === "sonne" || k === "erde"; werte(); messeRand();
  }
  const SATZ = () => ({ erde: "", mond: Z.aus ? "Ohne Sonne ist auch der Mond dunkel. Er leuchtet nicht selbst." : "Der Mond leuchtet nicht selbst. Wir sehen nur den Teil, den die Sonne anstrahlt.", sonne: "Die kleinen Punkte rechts sind Erde und Mond. Schau nie direkt in die echte Sonne!",
    phasen: Z.aus ? "Ohne Sonne ist auch der Mond dunkel. Er leuchtet nicht selbst." : Z.licht ? "Die Sonne strahlt den Mond an. Er wirft einen Teil ihres Lichts zu uns zurück." : "Die Sonne beleuchtet immer eine Hälfte des Mondes. Wir sehen davon jeden Tag ein anderes Stück.",
    sofi: "Der Mond steht zwischen Sonne und Erde. Sein Schatten wandert über die Erde.", mofi: "Die Erde steht zwischen Sonne und Mond. Der Mond wandert durch ihren Schatten.", jahr: "Die Erde läuft in einem Jahr um die Sonne, der Mond in rund einem Monat um die Erde. Weil ihre Achse schräg steht, gibt es Jahreszeiten." })[art()];
  const uhr = h => { const m = Math.round(((h % 24 + 24) % 24) * 60) % 1440; return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} Uhr`; };
  function werte() {
    const k = art(), tag = Math.floor(Z.tag + 1e-6), ph = phase(Z.tag); let gross, klein, zeit = "";
    if (k === "erde") { gross = uhr(Math.round(Z.zeit * 12) / 12); klein = "Uhrzeit in Deutschland"; }
    else if (k === "sonne") { gross = ""; klein = "In die Sonne passen nebeneinander rund 109 Erden"; }
    else if (k === "jahr") { const d = new Date(Date.UTC(2027, 0, 1 + Math.min(Math.floor(Z.jahrtag), 364))), l = ((sonnenLaenge(Z.jahrtag + 1) % 360) + 360) % 360; gross = `${d.getUTCDate()}. ${MONATE[d.getUTCMonth()]}`; klein = ["Frühling", "Sommer", "Herbst", "Winter"][Math.floor(l / 90)] + " in Deutschland"; }
    else if (FINSTER[k]) { const f = FINSTER[k], t = Z.std[k]; gross = lage(k).replace(/^(Total|Teilweise)e? .*/, "$1"); zeit = `${f.datum}, ${uhr(Math.round((f.uhr + f.sommer + t) * 12) / 12)}`; klein = zeit + " in Deutschland"; }
    else { gross = ph[0].toUpperCase() + ph.slice(1); klein = tag === 0 ? "Beginn bei Neumond" : tag === 1 ? "1 Tag nach Neumond" : tag + " Tage nach Neumond"; zeit = `Tag ${tag} von 29½`; }
    if ($(".em-wert").textContent !== gross) $(".em-wert").textContent = gross;
    [zeit, REGLER[k]?.[6] ? "1 Sekunde = " + REGLER[k][6] : ""].forEach((t, i) => { const f = $(".em-zeit").children[i]; if (f.textContent !== t) f.textContent = t; });
    const mehr = klein[0].toUpperCase() + klein.slice(1) + "."; if ($(".em-mehr").textContent !== mehr) $(".em-mehr").textContent = k === "erde" ? "" : mehr; const s = SATZ(); if ($(".em-satz").textContent !== s) $(".em-satz").textContent = s; $(".em-satz").hidden = !s;
    if (document.activeElement !== regler || Z.laeuft) regler.value = REGLER[k][0]();
    regler.setAttribute("aria-valuetext", gross + ", " + klein);
    const l = $(".em-lauf"); if (l.dataset.an !== String(Z.laeuft)) { l.dataset.an = Z.laeuft; l.innerHTML = Z.laeuft ? HALT : SPIEL; l.setAttribute("aria-label", Z.laeuft ? "Anhalten" : "Abspielen"); }
  }
  /* Versatz der Schattenachse in Erdradien und was davon zu sehen ist */
  const versatz = k => { const f = FINSTER[k], t = Z.std[k]; return new T.Vector3(0, f.y[0] + f.y[1] * t, f.z[0] + f.z[1] * t); };
  const abstandSonne = () => { stelle(); geneigt.updateMatrixWorld(true); const p = ort(...(Z.blickHier ? HIER : LUXOR)).applyMatrix4(dreht.matrixWorld); p.x = 0; return versatz("sofi").sub(p); };
  function lage(k) {
    if (k === "mofi") { const d = versatz(k).length(), f = FINSTER.mofi; return d + MOND_R < f.kern ? "Totale Mondfinsternis" : d - MOND_R < f.kern ? "Teilweise Mondfinsternis" : d - MOND_R < f.halb ? "Mond im Halbschatten" : "Vollmond"; }
    const d = abstandSonne().length(); return d < FINSTER.sofi.kern ? "Totale Sonnenfinsternis" : d < FINSTER.sofi.halb ? "Teilweise Sonnenfinsternis" : "Sonne ganz zu sehen";
  }
  const lauf = () => { Z.laeuft = !Z.laeuft; werte(); neu(); };
  $(".em-lauf").onclick = lauf;
  regler.oninput = () => { Z.laeuft = false; REGLER[art()][1](+regler.value); werte(); neu(); };
  /* Beim Mond bleibt der Blick von der Erde aus stehen, während er weiterwandert */
  const mitMond = f => { const v = mondWinkel(); f(); if (Z.ansicht === "mond") { B.az += mondWinkel() - v; if (flug) { flug.von.az += mondWinkel() - v; flug.zu.az += mondWinkel() - v; } } };
  $(".em-oben").onclick = e => { const b = e.target.closest("button"); if (!b) return; if (b.dataset.a) zeige(b.dataset.a); else { Z.modus = b.dataset.m; Z.aus = false; if (Z.modus !== "phasen") Z.echt = false; zeige("alle"); } };
  function zeige(a, sofort) { Z.ansicht = a; Z.laeuft = false; if (a !== "alle" && a !== "mond") Z.aus = false; abstand = abZiel(); leiste(); stelle(); const z = ziel(); if (sofort) { B = z; flug = null; } else { B = { ...z, ab: z.ab * 1.3 }; fluege(z, 700); if (a === "sonne" && !Z.vergleich && !matchMedia("(prefers-reduced-motion:reduce)").matches) lauf(); } neu(); }   // „Sonne“ läuft gleich los, sonst sieht man das Kreisen nicht
  $(".em-schalter").onclick = e => { const k = e.target.closest("[data-s]")?.dataset.s; if (!k) return; if (k === "rot") return void warumRot(); if (k.startsWith("j-")) Z.jahr = k.slice(2); else Z[k] = !Z[k]; const alt = grundAlt; leiste(); $(`[data-s="${k}"]`)?.focus({ preventScroll: true }); if (k === "echt") { B.ab *= alt / grund(); fluege(ziel(), 2600); } if (k === "vergleich") zeige("sonne"); neu(); };

  /* ---------- Schilder ---------- */
  const tafel = NAMEN.map(([t, lat, lon, meer]) => { const s = document.createElement("div"); s.className = "em-schild" + (meer ? " meer" : ""); s.innerHTML = `<i>${t}</i>`; schilder.append(s); return { s, p: ort(lat, lon, 1.005), namen: true }; });
  { const s = document.createElement("div"); s.className = "em-schild ort"; s.innerHTML = "<i>Deutschland</i>"; schilder.append(s); tafel.push({ s, p: ort(51.2, 10.4, 1.005) }); }
  for (const [t, wo, jahr] of [["Erde", () => v1.set(0, 1.15, 0)], ["Mond", () => v1.copy(mond.position).add(v2.set(0, MOND_R + .1, 0))], ["Sonne", () => v1.copy(ball.position).add(v2.set(0, ball.scale.x * 1.06, 0))],
    ...[["Frühling", 80], ["Sommer", 172], ["Herbst", 266], ["Winter", 356]].map(([t, n]) => [t, () => { const l = (sonnenLaenge(n) - 90) * RAD; return v1.copy(ball.position).sub(v2.set(Math.cos(l), 0, -Math.sin(l)).multiplyScalar(SONNE_NAH)); }, 1])]) { const s = document.createElement("div"); s.className = "em-schild" + (jahr ? " zeit" : ""); s.innerHTML = `<i>${t}</i>`; schilder.append(s); tafel.push({ s, wo, jahr, t }); }
  const v1 = new T.Vector3(), v2 = new T.Vector3();
  function schilderSetzen() {
    const an = Z.ansicht === "erde"; 
    if (szeneName() === "echt") {   // Pfeil zur Sonne, sie wäre weit außerhalb des Bildes
      const P = x => { v1.set(x, 0, 0).project(kam); return [(v1.x + 1) / 2 * W, (1 - v1.y) / 2 * H]; }, [x0, y0] = P(0), [x1, y1] = P(5), l = Math.hypot(x1 - x0, y1 - y0) || 1, d = Math.min(W * .3, 260);
      const x = Math.min(W - 70, Math.max(70, x0 + (x1 - x0) / l * d)), y = y0 + (y1 - y0) / l * d; lichtPfeil.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-50%)`; lichtPfeil.firstElementChild.style.transform = `rotate(${Math.atan2(y1 - y0, x1 - x0)}rad)`;
    }
    const jetzt = art();
    for (const { s, p, namen, wo, jahr, t } of tafel) {
      if (!!wo === an || Z.ansicht === "mond" || (jahr && !(jetzt === "jahr" && Z.zeiten)) || (wo && !jahr && jetzt !== "sonne" && !(Z.echt && jetzt === "phasen")) || t === "Sonne") { s.style.opacity = 0; continue; }
      if (wo) { wo().project(kam); const h = (1 - v1.y) / 2 * H - (jahr ? -26 : 12); if (v1.z > 1) { s.style.opacity = 0; continue; } s.style.opacity = 1; const halb = s.firstElementChild.offsetWidth / 2 + 6; s.style.transform = `translate(${Math.max(halb, Math.min(W - halb, (v1.x + 1) / 2 * W)).toFixed(1)}px,${h.toFixed(1)}px)`; continue; }
      v1.copy(p).applyMatrix4(dreht.matrixWorld); v2.copy(kam.position).sub(v1).normalize(); const vorn = v2.dot(v1.clone().normalize());
      const o = namen && !Z.namen ? 0 : Math.max(0, Math.min(1, (vorn - .16) * 6)); s.style.opacity = o; if (!o) continue;
      v1.project(kam); if (!namen) s.classList.toggle("stumm", !Z.namen), s.classList.toggle("links", (v1.x + 1) / 2 * W + s.firstElementChild.offsetWidth + 20 > W); s.style.transform = `translate(${((v1.x + 1) / 2 * W).toFixed(1)}px,${((1 - v1.y) / 2 * H).toFixed(1)}px)`;
    }
  }

  /* ---------- Himmelsmechanik ---------- */
  const mondOrt = new T.Vector3(1, 0, 0), y = new T.Vector3(0, 1, 0), hier = new T.Vector3();
  const matrix = new T.Matrix4(), e1 = new T.Vector3(), e2 = new T.Vector3(), e3 = new T.Vector3();
  function stelle() {
    const k = art(), fin = Z.ansicht === "alle" ? FINSTER[k] : null, lam = k === "jahr" ? sonnenLaenge(Z.jahrtag + 1) : 90, psi = (lam - 90) * RAD;
    sonne.set(Math.cos(psi), 0, -Math.sin(psi));
    /* Achse: gegen die Sonne je nach Jahreszeit; im Jahreslauf steht sie im Raum still und die Sonnenrichtung wandert */
    const f = k === "jahr" ? 0 : fin ? (fin.laenge - 90) * RAD : Z.ansicht === "alle" ? 0 : JAHR.find(j => j[0] === Z.jahr)[2] * RAD; achseE.value.set(Math.sin(SCHIEFE) * Math.cos(f), Math.cos(SCHIEFE), Math.sin(SCHIEFE) * Math.sin(f));
    geneigt.quaternion.setFromUnitVectors(y, achseE.value);
    v1.copy(sonne).applyQuaternion(geneigt.quaternion.clone().invert());
    const zeit = fin ? fin.uhr + Z.std[k] + fin.wahr : k === "erde" ? Z.zeit : 10;
    dreht.rotation.y = Math.atan2(-v1.z, v1.x) - (15 - (zeit - 12) * 15) * RAD;
    let a;
    if (fin) {   // Seitlicher Versatz in echten Erdradien: Schatten und Mond passen auch im verkleinerten Abstand zusammen
      const w = versatz(k); mondOrt.set(fin.seite * Math.sqrt(abstand * abstand - w.lengthSq()), w.y, w.z); a = Math.atan2(-mondOrt.z, mondOrt.x);
      e1.copy(mondOrt).normalize(); e3.crossVectors(e1, e2.set(0, fin.y[1], fin.z[1])).normalize(); if (e3.y < 0) e3.negate(); bahnEbene.setFromUnitVectors(y, e3);
    } else {     // Bahn am höchsten bei Neumond: Schatten von Erde und Mond gehen aneinander vorbei
      a = k === "sonne" ? Math.PI : k === "jahr" ? psi + (Z.jahre * 365 + Z.jahrtag - 6.85) / MONAT * 2 * Math.PI : mondWinkel() * RAD; const eng = Math.max(0, Math.min(1, Math.log(MOND_ECHT / abstand) / Math.log(MOND_ECHT / MOND_NAH)));
      bahnEbene.setFromAxisAngle(e1.set(0, 0, 1), Z.ansicht === "alle" || k === "jahr" ? misch(BAHN, BAHN_NAH, eng) : BAHN); mondOrt.set(Math.cos(a), 0, -Math.sin(a)).applyQuaternion(bahnEbene).multiplyScalar(abstand);
    }
    mond.position.copy(mondOrt); achseM.value.copy(y);          // die Mondachse steht in echt fast senkrecht (1,5°) auf der Erdbahn
    /* gebundene Drehung: Länge 0 des Mondes zeigt immer zur Erde */
    e1.copy(mondOrt).normalize().negate(); e3.crossVectors(e1, achseM.value).normalize(); e2.crossVectors(e3, e1); achseM.value.copy(e2); mond.quaternion.setFromRotationMatrix(matrix.makeBasis(e1, e2, e3));
    mondU.erde.value.copy(e1); mondU.schein.value = .16 * (1 + e1.dot(e2.copy(sonne).negate())) / 2; bahn.scale.setScalar(abstand); bahn.quaternion.copy(bahnEbene);
    schatten.value.set(0, 0, 0, 0); if (k === "sofi" && fin) { const w = versatz(k); schatten.value.set(w.x, w.y, w.z, 1); } mondU.finster.value = k === "mofi" && fin ? 1 : 0;
    wAn.value = Z.ansicht !== "erde" ? 1 : Z.wolken ? misch(.3, 1, weich(Math.max(0, Math.min(1, (B.ab * grund() - 1.75) / 1.2)))) : 0;   // aus der Nähe geben die Wolken den Blick frei
    /* Sonne: je Ansicht Größe und Platz */
    const n = szeneName(), [r, d] = n === "sonne" ? [SONNE_R, SONNE_R * 1.24] : n === "nah" || n === "jahr" ? [n === "jahr" ? 3.4 : SONNE_KLEIN, SONNE_NAH] : [SONNE_WEIT * SONNE_R / 23481, SONNE_WEIT];
    ball.position.copy(sonne).multiplyScalar(d); ball.scale.setScalar(r); ball.rotation.y = (n === "sonne" ? 3 : Z.jahre * 365 + Z.jahrtag) / 27 * 2 * Math.PI; schein.position.copy(ball.position); schein.scale.setScalar(r * 2 / .4); sonneU.gluehen.value = n === "sonne" ? 0 : n === "nah" || n === "jahr" ? .22 : 1;
    jahresbahn.position.copy(ball.position); jahresbahn.scale.setScalar(SONNE_NAH);
    sonnenbild.position.copy(sonne).multiplyScalar(180); sonnenbild.scale.setScalar(52);
    /* Schatten und Lichtweg */
    kegelMond.visible = k === "sofi" && !!fin && Z.kegel; kegelErde.visible = k === "mofi" && !!fin && Z.kegel;
    kegelMond.position.copy(mond.position); kegelMond.quaternion.setFromUnitVectors(y, e2.copy(sonne).negate()); kegelMond.scale.set(1, Math.max(.1, mond.position.x - Math.sqrt(Math.max(0, 1 - Math.min(1, mond.position.y ** 2 + mond.position.z ** 2)))), 1);
    kegelErde.position.set(0, 0, 0); kegelErde.quaternion.copy(kegelMond.quaternion); kegelErde.scale.set(1, abstand * 1.22, 1);
    strahlObj.forEach(o => { o.visible = false; });
    if (n === "nah" && Z.licht && !Z.aus && k !== "sofi") {
      const zum = (p, r0, q, r1, versch = 0) => { const v = q.clone().sub(p).normalize(); return [p.clone().addScaledVector(v, r0).add(new T.Vector3(0, versch, 0)), q.clone().addScaledVector(v, -r1).add(new T.Vector3(0, versch, 0))]; }, m = mond.position, o = new T.Vector3();
      if (k === "phasen") { strahlen[0](...zum(ball.position, SONNE_KLEIN * 1.03, m, MOND_R + .12)); strahlen[2](...zum(m, MOND_R + .1, o, 1.1)); }
      else for (const [i, h] of [[0, 1.08], [1, -1.08]]) strahlen[i](new T.Vector3(SONNE_NAH - SONNE_KLEIN, h * 1.15, 0), new T.Vector3(-abstand * 1.45, h * .82, 0));   // an der Erde vorbei
    }
  }
  function blick() {
    const n = szeneName(), a = B.az * RAD, h = B.ho * RAD, r = n === "mond" ? MOND_R : n === "sonne" ? SONNE_R : 1, d = B.ab * grund() * r;
    hier.set(Math.cos(h) * Math.cos(a), Math.sin(h), -Math.cos(h) * Math.sin(a));
    const mitte = n === "mond" ? mond.position : n === "sonne" || n === "jahr" ? ball.position : n === "nah" ? v2.set(4.9, 0, 0) : v2.set(0, 0, 0);
    kam.position.copy(mitte).addScaledVector(hier, d); kam.up.copy(n === "mond" ? achseM.value : y); kam.lookAt(mitte);
    /* in die freie Fläche zwischen den Leisten rücken */
    kam.aspect = W / H; kam.setViewOffset(W, H, 0, (rand.u - rand.o) / 2, W, H); kam.near = Math.max(.002, d * .02); kam.far = Math.max(3000, d * 6); kam.updateProjectionMatrix(); kam.updateMatrixWorld();
    sterne.position.copy(kam.position); sterne.scale.setScalar(Math.max(1, d / 80));
    const ganz = n === "erde" || n === "mond"; bahn.visible = Z.ansicht === "alle" || n === "jahr"; jahresbahn.visible = n === "jahr"; ball.visible = schein.visible = !ganz; schein.visible = !ganz && kraft.value > .02; schein.material.opacity = kraft.value; sonnenbild.visible = ganz && !Z.aus;
    erde.visible = luft.visible = n !== "mond"; wolken.visible = n !== "mond" && wAn.value > 0; mond.visible = n !== "erde";
  }

  /* ---------- Zeichnen nur bei Bedarf ---------- */
  const rand = { o: 0, u: 0 }; let bewegtSich = null, ruheBei = "";   /* ruheBei: Regler und Schalter ändern das Bild ohne Bewegung */
  /* Was gerade zu sehen ist, als einfache Werte. wieder() nimmt nur bekannte Felder an, weil der Stand aus einer Sicherung oder einem Teilen-Link kommen kann */
  const rund = x => Math.round(x * 1000) / 1000, stand0 = () => { const { laeuft, std, ...z } = Z; for (const k in z) if (typeof z[k] === "number") z[k] = rund(z[k]); return { ...z, sofi: rund(std.sofi), mofi: rund(std.mofi), az: rund(B.az), ho: rund(B.ho), ab: rund(B.ab) }; };
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b;
    for (const [k, a] of [["ansicht", ["sonne", "erde", "mond", "alle"]], ["modus", ["phasen", "sofi", "mofi"]], ["jahr", JAHR.map(j => j[0])]]) if (a.includes(l[k])) Z[k] = l[k];
    for (const [k, b] of [["zeit", 24], ["tag", MONAT], ["jahrtag", 365], ["jahre", 1e6]]) if (zahl(l[k], 0, b)) Z[k] = l[k];
    for (const k of ["zeiten", "vergleich", "wolken", "namen", "echt", "licht", "kegel", "aus", "blickHier"]) if (typeof l[k] === "boolean") Z[k] = l[k];
    for (const k of ["sofi", "mofi"]) if (zahl(l[k], -3, 3)) Z.std[k] = l[k];
    abstand = abZiel(); kraft.value = Z.aus ? 0 : 1; leiste(); stelle(); B = ziel(); if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, -88, 88)) B.ho = l.ho; if (zahl(l.ab, .01, 3)) B.ab = l.ab; flug = null; neu();
    if (rotLaedt) rotZu(); if (l.rot === true && Z.ansicht === "alle" && Z.modus === "mofi") warumRot(Object.fromEntries(ROT.map(k => [k, l[gross1(k)]])));
  }
  /* Das Bild ohne Leisten, so wie es gerade zu sehen ist */
  function aufnahme() {
    setze(voll); male(); const d = R.getPixelRatio(), o = Math.round(rand.o * d), h = Math.round((H - rand.o - rand.u) * d), c = document.createElement("canvas"); c.width = lw.width; c.height = h; const x = c.getContext("2d"); x.drawImage(lw, 0, -o);
    if (!fenster.hidden && art() === "sofi") { const [l, t, g] = ["left", "top", "width"].map(k => parseFloat(fenster.style[k]) * d); x.save(); x.beginPath(); x.arc(l + g / 2, t - o + g / 2, g / 2, 0, 7); x.clip(); x.drawImage(scheibe, l, t - o, g, g); x.restore(); }
    /* eine einzelne Kugel braucht links und rechts keinen leeren Himmel */
    let bild = c; if (Z.ansicht !== "alle" && Z.ansicht !== "sonne" && c.width > h) { bild = document.createElement("canvas"); bild.width = bild.height = h; bild.getContext("2d").drawImage(c, Math.round((h - c.width) / 2), 0); }
    return new Promise((ok, nein) => bild.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92));
  }
  /* „Warum rot?“: eigene Ansicht der Mondfinsternis (modelle/mondfinsternis) im selben Feld. Solange sie zu sehen ist, ruht dieses Modell;
     ihre Werte stehen mit „rot…“ davor im selben flachen Stand */
  const ROT = ["ansicht", "std", "luft", "az", "ho", "ab"], gross1 = k => "rot" + k[0].toUpperCase() + k.slice(1); let rot = null, rotStand = null, rotLaedt = null;
  const jetzt = () => { const l = rot?.lage() || rotStand; return l ? { ...stand0(), rot: true, ...Object.fromEntries(ROT.filter(k => k in l).map(k => [gross1(k), l[k]])) } : stand0(); };
  function warumRot(l = { std: Math.min(Math.max(Z.std.mofi, -2.7), 2.7) }) {
    if (rotLaedt) return rotLaedt; if (Z.laeuft) lauf(); rotStand = l;
    return rotLaedt = (async () => {
      try {
        const href = new URL("../mondfinsternis/mondfinsternis.css", import.meta.url).href, da = [...document.querySelectorAll("link[rel=stylesheet]")].some(x => x.href === href);
        const [mod] = await Promise.all([import("../mondfinsternis/mondfinsternis.js"), da || new Promise((ok, nein) => { const x = document.createElement("link"); x.rel = "stylesheet"; x.href = href; x.onload = ok; x.onerror = () => { x.remove(); nein(new Error("Gestaltung fehlt")); }; document.head.append(x); })]);
        if (tot) return; el.hidden = true; const r = mod.mondfinsternis(feld, { stand: rotStand, zurueck: rotZu, beiRege, beiRuhe: beiRuhe && (() => beiRuhe(jetzt())) }); rot = r; if (r.fehler) throw r.fehler;
      } catch (e) { console.error(e); if (!tot) { rotZu(); const k = $('[data-s="rot"]'); if (k) k.textContent = "Lässt sich nicht laden"; } }
    })();
  }
  function rotZu() { const l = rot?.fehler ? null : rot?.lage?.(); rot?.weg(); rot = rotStand = rotLaedt = null; el.hidden = false; if (l) Z.std.mofi = l.std; bewegtSich = null; leiste(); neu(); $('[data-s="rot"]')?.focus({ preventScroll: true }); }

  let id = 0, zuletzt = 0, dichte = 1, voll = 1, glatt = 0, stillAb = 0, bilder = 0, gesetzt = 0, langsam = 0, schnell = 0;
  const neu = () => { if (!id && !tot && !el.hidden) { id = requestAnimationFrame(schritt); } };
  const setze = d => { if (Math.abs(d - gesetzt) > .01) { gesetzt = d; R.setPixelRatio(d); R.setSize(W, H, false); } };
  function schritt(t) {
    id = 0; if (tot) return; const dt = zuletzt ? Math.min(t - zuletzt, 100) : 16; const lief = zuletzt > 0; zuletzt = t;
    let rege = hand.size > 0;
    if (Z.laeuft) { rege = true; const [lies, setz, von, bis, v] = REGLER[art()]; let w = lies() + dt / 1000 * v; if (w >= bis) { w = von + w - bis; if (Z.ansicht === "mond") B.az += 360; } setz(w); werte(); }
    { const z = Z.aus ? 0 : 1; if (kraft.value !== z) { rege = true; kraft.value = Math.abs(kraft.value - z) < .02 ? z : misch(kraft.value, z, 1 - Math.exp(-dt / 160)); } }
    if (flug) { rege = true; flug.t += dt; const k = Math.min(flug.t / flug.ms, 1), w = weich(k); B.az = misch(flug.von.az, flug.zu.az, w); B.ho = misch(flug.von.ho, flug.zu.ho, w); B.ab = Math.exp(misch(Math.log(flug.von.ab), Math.log(flug.zu.ab), w)); abstand = Math.exp(misch(Math.log(flug.ab0), Math.log(flug.ab1), w)); if (k === 1) flug = null; }
    else if (!hand.size && Math.hypot(schwung.x, schwung.y) > .012) { rege = true; drehe(schwung.x * dt, schwung.y * dt); const b = Math.exp(-dt / 420); schwung.x *= b; schwung.y *= b; }
    /* Tempo regeln: dauert ein Bild länger als 22 ms, sinkt die Auflösung stufenweise, bei Luft nach oben steigt sie wieder */
    if (rege && lief) { glatt = glatt ? misch(glatt, dt, .12) : dt; if (glatt > 22) { schnell = 0; if (++langsam > 8) { dichte = Math.max(.5, dichte * .82); langsam = 0; glatt = 17; } } else { langsam = 0; if (glatt < 17.6 && ++schnell > 240 && dichte < voll) { dichte = Math.min(voll, dichte * 1.1); schnell = 0; } } }
    if (rege) stillAb = 0;
    setze(rege ? Math.min(dichte, voll) : voll);
    male(); bilder++;
    if (tempo) messung(dt, rege);
    if (rege) { if (!bewegtSich) { bewegtSich = true; beiRege?.(); } neu(); } else { zuletzt = 0; if (beiRuhe) { const l = stand0(), k = JSON.stringify(l); if (bewegtSich !== false || k !== ruheBei) { bewegtSich = false; ruheBei = k; beiRuhe(l); } } else bewegtSich = false; }
  }
  function male() {
    stelle(); blick(); szene.updateMatrixWorld(); kachelnWaehlen(); R.setScissorTest(false); R.setViewport(0, 0, W, H); R.clear(); R.render(szene, kam); schilderSetzen();
    if (!fenster.hidden) {   // kleines Fenster: Mond oder Sonne, wie sie von der Erde aus aussehen
      const g = Math.round(Math.min(W * .25, H * .23, 230)), x = W - g - Math.max(16, W * .03), o = $(".em-oben").offsetHeight - 8;
      Object.assign(fenster.style, { width: g + "px", height: g + "px", left: x + "px", top: o + "px" });
      if (art() === "sofi") { sonnenscheibe(); return; }
      kamM.position.copy(mond.position).multiplyScalar(1 - 4 / abstand); kamM.up.copy(achseM.value); kamM.lookAt(mond.position); kamM.updateMatrixWorld();
      const sicht = [erde, luft, wolken, bahn, sonnenbild, ball, schein, kegelErde, ...strahlObj], war = sicht.map(o => o.visible); sicht.forEach(o => o.visible = false);
      R.setScissorTest(true); R.setScissor(x, H - o - g, g, g); R.setViewport(x, H - o - g, g, g); R.clear(); R.render(szene, kamM); R.setScissorTest(false); sicht.forEach((o, i) => o.visible = war[i]);
    }
  }
  let grundAlt = 1;
  const messeRand = () => { grundAlt = 1;  rand.o = $(".em-oben").offsetHeight - 16; rand.u = $(".em-unten").offsetHeight - 20; grundAlt = grund(); };
  /* Blick durch den Sonnenfilter: Sonnenscheibe, davor die schwarze Mondscheibe; bei völliger Bedeckung das Foto der Korona */
  const foto = new Image(); foto.onload = () => neu(); foto.src = ORDNER + "finsternis.webp";
  function sonnenscheibe() {
    const x = scheibe.getContext("2d"), m = 230, w = abstandSonne(), rs = MOND_R - FINSTER.sofi.kern, px = 118 / rs, mx = m + w.z * px, my = m - w.y * px, rm = MOND_R * px, t = w.length() < FINSTER.sofi.kern;
    x.globalCompositeOperation = "source-over"; x.fillStyle = "#03050a"; x.fillRect(0, 0, 460, 460);
    if (t && foto.naturalWidth) { x.drawImage(foto, mx - rm * 2, my - rm * 2, rm * 4, rm * 4); return; }
    const g = x.createRadialGradient(m, m, 0, m, m, 118); g.addColorStop(0, "#fff3c4"); g.addColorStop(.7, "#ffd766"); g.addColorStop(1, "#f29a1f"); x.fillStyle = g; x.beginPath(); x.arc(m, m, 118, 0, 7); x.fill();
    x.fillStyle = "#03050a"; x.beginPath(); x.arc(mx, my, rm, 0, 7); x.fill();
  }
  let mess = null;
  function messung(dt, rege) { if (!mess) { mess = document.createElement("div"); mess.className = "em-tempo"; el.append(mess); } mess.textContent = `${rege ? Math.round(1000 / (glatt || dt)) + " Bilder/s" : "steht still"}\nAuflösung ${Math.round(gesetzt * W)}×${Math.round(gesetzt * H)} (${Math.round(gesetzt / voll * 100)} %)\nBilder ${tagFein}/${fein}`; }
  const ro = new ResizeObserver(() => { W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); voll = Math.min(devicePixelRatio || 1, 3, Math.sqrt(6e6 / (W * H))); dichte = Math.min(dichte === 1 ? voll : dichte, voll); gesetzt = 0; messeRand(); neu(); });
  ro.observe(el);
  zeige("erde", true); if (stand) wieder(stand);

  return { el, Z, fertig, lage: jetzt, wieder, foto: async () => { await rotLaedt; return rot ? rot.foto() : aufnahme(); }, halt: () => { rot?.halt(); if (Z.laeuft) lauf(); }, rot: () => rot, kacheln: () => [...kacheln.values()].filter(q => q.netz?.visible).map(q => q.k), ruhig: () => !klaeuft && !id, zeige: a => zeige(a, true), setze: o => { Object.assign(Z, o); abstand = abZiel(); kraft.value = Z.aus ? 0 : 1; leiste(); stelle(); B = ziel(); flug = null; neu(); },
    blick: b => { Object.assign(B, b); grenzen(); neu(); }, bilder: () => bilder, male, geometrie: () => { stelle(); szene.updateMatrixWorld(); return { achse: achseE.value.toArray(), mond: mondOrt.toArray(), sonne: sonne.toArray(), versatz: ['sofi', 'mofi'].map(k => versatz(k).toArray()), ort: (la, lo) => ort(la, lo).applyMatrix4(dreht.matrixWorld).toArray(), mondVorn: new T.Vector3(1, 0, 0).applyQuaternion(mond.quaternion).toArray() }; },
    weg() { tot = true; rot?.weg(); cancelAnimationFrame(id); ro.disconnect(); texturen.forEach(t => t.dispose()); kacheln.forEach(q => q.netz?.material.uniforms.tag.value.dispose()); kugel.dispose(); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
