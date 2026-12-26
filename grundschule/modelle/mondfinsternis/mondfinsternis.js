/* 3D-Modell „Warum wird der Mond bei einer Mondfinsternis rot?“.  mondfinsternis(feld) baut es in ein beliebig großes Feld und gibt { weg, setze, … } zurück.

   Maße: Einheit = Erdradius, Erde im Nullpunkt, Sonne in Richtung +X, Mond bei −X, +Y ist Norden der Erdbahn, der Mond wandert nach +Z.
   Echt: Verlauf der Finsternis vom 31. Dezember 2028, Größe von Erde und Mond, Farbe und Helligkeitsverlauf im Schatten (licht.js, gerechnet mit
   tools/modell_mondrot.py), wo ein Strahl aus welcher Höhe auf der Mondebene ankommt, Verhältnis der Farben, die durch die Luft kommen.
   Verändert, steht auch hinter dem „i“: Abstand und Sonne verkleinert, Lufthülle dicker, Knick der Strahlen dadurch größer, dunkler Mond aufgehellt. */
import * as T from "../three-klein.js";
import { SCHATTEN, ZIEL, DURCH, WELLEN, KOMMT } from "./licht.js";

const RAD = Math.PI / 180, MOND_R = 1737.4 / 6371, WEIT = 7, ECHT = 59.2, SONNE = .2774, SCHIEFE = 23.44 * RAD;
/* aus tools/modell_finsternis.py: Lage des Mondes zur Schattenachse in Erdradien, je Stunde ab der Mitte; Kern- und Halbschatten ohne Lufthülle */
const MOFI = { y: [.3244, -.0544], z: [.0327, .5435], uhr: 17.867, laenge: 280.55, sonneUeber: -72.2, kern: .7226, halb: 1.2826 };
const ZEIT = 2.7, KM = .0115, LUFT_R = 1.2, KNICK = .55, STUFEN = 71;
const FARBEN = [[.16, .3, 1], [.1, .62, 1], [.22, .9, .3], [1, .8, .12], [1, .36, .06], [1, .08, .04]];   // Bildschirmfarben für WELLEN
const BILDER = new URL("../erde-mond/bilder/", import.meta.url).href;
const misch = (a, b, t) => a + (b - a) * t, klemm = (x, a, b) => Math.min(Math.max(x, a), b);
const inKm = (feld, h, n = 1, k = 0) => { h = klemm(h, 0, 62.99); const i = Math.floor(h), f = h - i; return misch(feld[i * n + k], feld[(i + 1) * n + k], f); };
const mondOrt = t => [MOFI.y[0] + MOFI.y[1] * t, MOFI.z[0] + MOFI.z[1] * t];
/* Licht im Abstand d von der Schattenachse, Sonnenlicht = 1. Ohne Luft bleibt nur, was die Erde von der Sonne nicht verdeckt */
const mitLuft = d => { const x = klemm(d / 1.4, 0, .9999) * (STUFEN - 1), i = Math.floor(x); return [0, 1, 2].map(k => 10 ** misch(SCHATTEN[i * 3 + k], SCHATTEN[i * 3 + 3 + k], x - i)); };
const ohneLuft = d => { const x = klemm((d - MOFI.kern) / (MOFI.halb - MOFI.kern), 0, 1), f = Math.max(1 - .63662 * (Math.acos(x) - x * Math.sqrt(1 - x * x)) - 1e-4, 0); return [f, f, f]; };
const hell = c => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
/* Bezugshelligkeit: die hellste Stelle der Mondscheibe. Wie Auge und Kamera richtet sich das Bild danach. */
const bezug = (t, luft) => { const d = Math.hypot(...mondOrt(t)) + MOND_R * .97; return hell(luft ? mitLuft(d) : ohneLuft(d)); };

/* ---------- Oberflächen ---------- */
const ECK = `varying vec2 vUv; varying vec3 vN; varying vec3 vP; void main(){ vUv=uv; vN=normalize(mat3(modelMatrix)*normal); vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; gl_Position=projectionMatrix*viewMatrix*p; }`;
const FILM = `vec3 film(vec3 c){ return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.); }
/* wie film, aber der Farbton bleibt genau erhalten */
vec3 treu(vec3 c){ float m=max(max(c.r,max(c.g,c.b)),1e-6); return c/m*film(vec3(m)).r; }`;
const ERDE = `varying vec2 vUv; varying vec3 vN; varying vec3 vP; uniform sampler2D tag, nacht, wolken; uniform vec3 achse; uniform float nur; ${FILM}
void main(){ vec3 N=normalize(vN), V=normalize(cameraPosition-vP); float s=N.x, w=texture2D(wolken,vUv).r; vec3 b=texture2D(tag,vUv).rgb;
  vec3 f=mix(b,vec3(.9),w*.85)*mix(vec3(1.,.5,.25),vec3(1.),smoothstep(0.,.3,s))*max(s,0.)*1.9;
  float d=smoothstep(.05,-.12,s); f+=d*(mix(b,vec3(.35),w*.6)*vec3(.018,.027,.05)+vec3(1.,.72,.38)*pow(texture2D(nacht,vUv).r,1.7)*1.3*(1.-.7*w));
  f*=mix(1.,.45,nur); gl_FragColor=vec4(film(f),1.);
  #include <colorspace_fragment>
}`;
/* Lufthülle als Saum: gezeichnet dicker als in echt */
const LUFT = `varying vec3 vN; varying vec3 vP; uniform float radius, an;
void main(){ vec3 V=normalize(vP-cameraPosition); vec3 q=cameraPosition-V*dot(cameraPosition,V); float b=length(q), t=clamp((radius-b)/(radius-1.),0.,1.), s=q.x/b;
  float a=pow(t,1.35)*.62*mix(.22,1.,smoothstep(-.6,.25,s))*an;
  gl_FragColor=vec4(vec3(.2,.48,1.)*a,a);
  #include <colorspace_fragment>
}`;
const MOND = `varying vec2 vUv; varying vec3 vN; varying vec3 vP; uniform sampler2D tag, no, nn; uniform vec3 licht[${STUFEN}]; uniform vec2 ort, kegel; uniform float luft, ref, r;
${FILM}
void main(){ vec3 G=normalize(vN), V=normalize(cameraPosition-vP), ost=normalize(cross(vec3(0.,1.,0.),G)+1e-5), nord=cross(G,ost);
  vec2 g=(vec2(texture2D(no,vUv).r,texture2D(nn,vUv).r)-128./255.)*2.; vec3 N=normalize(G-ost*g.x-nord*g.y);
  float a=pow(texture2D(tag,vUv).r,2.6)*1.3, l=max(N.x,0.)*smoothstep(-.01,.05,G.x), v=max(dot(N,V),.05), h=mix(l,l/(l+v)*1.25,.6);
  float d=length(ort+G.yz*r), x=clamp(d/1.4,0.,.9999)*${STUFEN - 1}., y=clamp((d-kegel.x)/(kegel.y-kegel.x),0.,1.); int i=int(x);
  vec3 mit=pow(vec3(10.),mix(licht[i],licht[i+1],fract(x))), ohne=vec3(max(1.-.63662*(acos(y)-y*sqrt(1.-y*y))-1e-4,0.)), c=mix(ohne,mit,luft);
  /* Helligkeit gestaucht, Farbe unverändert: Der Schatten ist in echt bis zu hunderttausendmal dunkler, das zeigt kein Bildschirm */
  float L=max(dot(c,vec3(.2126,.7152,.0722)),1e-9), z=pow(L/max(ref,1e-7),.42)*mix(.55,1.,smoothstep(-3.5,-1.,log(max(ref,1e-7))/2.3026));
  if(L<2e-9) z=0.; c=c/max(max(c.r,max(c.g,c.b)),1e-9)*min(z,1.);
  gl_FragColor=vec4(treu(a*vec3(1.03,1.,.95)*h*c*1.75),1.);
  #include <colorspace_fragment>
}`;
const SONNENKUGEL = `varying vec2 vUv; varying vec3 vN; varying vec3 vP; uniform sampler2D tag;
void main(){ float m=max(dot(normalize(vN),normalize(cameraPosition-vP)),0.), a=texture2D(tag,vUv).r; gl_FragColor=vec4(mix(vec3(1.,.72,.3),vec3(1.,.96,.84),pow(m,.6))*(.82+.25*a),1.);
  #include <colorspace_fragment>
}`;
/* Bänder und Punkte: Licht */
const BAND_E = `attribute vec3 vor; attribute vec2 seite; attribute vec4 farbe; uniform vec2 feld; uniform float dicke; varying vec4 vF; varying float vS;
void main(){ vec4 a=projectionMatrix*modelViewMatrix*vec4(position,1.), b=projectionMatrix*modelViewMatrix*vec4(position+vor*.02,1.); vec2 d=normalize((b.xy/b.w-a.xy/a.w)*feld+1e-6);
  a.xy+=vec2(-d.y,d.x)*seite.x*dicke*seite.y/feld*a.w; vF=farbe; vS=seite.x; gl_Position=a; }`;
const BAND_F = `varying vec4 vF; varying float vS; void main(){ float k=1.-abs(vS); gl_FragColor=vec4(vF.rgb,vF.a*(k*k*.55+smoothstep(.62,1.,k)*.45));
  #include <colorspace_fragment>
}`;
const KORN_E = `attribute vec4 farbe; uniform float groesse; varying vec4 vF; void main(){ vF=farbe; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); gl_PointSize=farbe.a>0.?groesse:0.; }`;
const KORN_F = `varying vec4 vF; void main(){ float r=length(gl_PointCoord-.5)*2.; float k=smoothstep(1.,.0,r); gl_FragColor=vec4(vF.rgb+.14*smoothstep(.4,.0,r),vF.a*min(k*k*2.2,1.));
  #include <colorspace_fragment>
}`;
/* Vom Mond aus: Saum aus gebeugtem Sonnenlicht. p = Ort am Himmel in Erdradien (y Norden, z Osten der Mondbahn). Ein Punkt des Saums ist hell,
   wenn der Strahl, der dort in der Höhe h durch die Luft kommt, von der Sonnenscheibe zum Mond führt; seine Helligkeit ist die Durchlässigkeit der Luft. */
const SAUM = `varying vec3 vP; uniform vec3 durch[64]; uniform float ziel[64]; uniform vec2 ort; uniform float an, ref; uniform vec3 kranz[96]; ${FILM}
void main(){ vec2 p=vP.yz; float r=length(p); vec2 e=p/r; if(r>2.4) discard; vec3 f=vec3(0.); float hoch=(r-1.)/.0021;   // 13-mal dicker als in echt
  float w=atan(e.y,e.x)/6.28319*96.+96.; int i=int(floor(w))%96; vec3 g=mix(kranz[i],kranz[(i+1)%96],fract(w));
  if(hoch>=0.&&hoch<62.){ int k=int(hoch); float q=fract(hoch), s=mix(ziel[k],ziel[k+1],q); f+=pow(vec3(10.),mix(durch[k],durch[k+1],q))*smoothstep(.02,-.02,length(e*s-ort)-${SONNE})*an/ref*2.2; }
  if(r>1.){ float weit=an>.5?mix(1.0098,1.5,clamp((r-1.13)/.37,0.,1.)):r; if(r>1.5) weit=r; if(an<.5||hoch>=62.) f+=vec3(1.,.97,.9)*smoothstep(.006,-.006,length(e*weit-ort)-${SONNE})*3.; }
  /* Dämmerung: Licht, das die Luft selbst streut, ringsum schwach zu sehen */
  float tief=length(e-ort); if(hoch>=0.) f+=an*mix(vec3(1.,.27,.05),vec3(.2,.42,1.),smoothstep(5.,24.,hoch))*exp(-hoch/11.)*.34*exp(-max(tief-.9,0.)*1.1)*smoothstep(0.,2.5,hoch);
  float ab=abs(r-1.); f+=an*g*(exp(-ab/.02)*.5+exp(-ab/.09)*.13)*(r<1.?.55:1.);
  f=treu(f); float a=max(f.r,max(f.g,f.b)); gl_FragColor=vec4(f/max(a,1e-4),a);
  #include <colorspace_fragment>
}`;

const SATZ = {
  aussen: ["Die Luft lenkt rotes Licht in den Schatten, der Mond wirft es zurück.", "Ohne Luft wäre der Mond fast unsichtbar."],
  luft: ["Blau wird gestreut, Rot kommt am besten durch.", "Ohne Luft geht das Licht geradeaus vorbei."],
  mond: ["Rund um die Erde geht gerade die Sonne auf oder unter.", "Ohne Luft bliebe der Rand der Erde dunkel."] };
const INFO = `<p><strong>Warum rot?</strong> Sonnenlicht enthält alle Farben. Auf dem langen Weg durch die Luft wird blaues Licht viel stärker gestreut als rotes. Deshalb ist auch der Himmel blau und die Abendsonne rot.</p>
<p><strong>Warum kommt Licht in den Schatten?</strong> Die Luft bricht das Licht: Sie lenkt alle Farben fast gleich um, dicht am Boden um etwa ein Grad. Das reicht bis zum Mond.</p>
<p><strong>Warum sehen wir ihn?</strong> Der Mond wirft dieses Restlicht zurück. Er ist dabei zehntausend- bis millionenmal dunkler als der Vollmond. Solange ein Rand noch hell ist, blendet er, und das Rot fällt kaum auf.</p>
<p><strong>Und der bläuliche Rand?</strong> Ganz außen im Schatten kommt Licht aus großer Höhe an. Dort schluckt Ozon einen Teil des orangen und roten Lichts.</p>
<p>Wie dunkel und wie rot der Mond wird, ist jedes Mal anders. Es hängt von Wolken, Staub und feinen Teilchen aus Vulkanausbrüchen ab.</p>
<p><strong>Anders als in echt:</strong> Sonne und Abstände sind verkleinert, die Lufthülle ist dicker und der Knick im Licht größer gezeichnet. Der rote Mond, der Lichtsaum und die Nachtseite der Erde sind stark aufgehellt. Auch vom roten Licht kommt nur ein kleiner Teil durch, gezeichnet ist mehr. Die Mondfarbe ist für klare Luft mit einigen Wolken gerechnet.</p>
<p><strong>Quellen:</strong> <a href="https://science.nasa.gov/moon/eclipses/" target="_blank" rel="noopener">NASA, Eclipses and the Moon</a>; <a href="https://www.dlr.de/de/aktuelles/nachrichten/2018/3/20180720_laengste-totale-mondfinsternis-des-21-jahrhunderts-mit-grosser-marsopposition_28978" target="_blank" rel="noopener">DLR 2018</a>; <a href="https://arxiv.org/abs/2112.08966" target="_blank" rel="noopener">Mallama 2022</a>; <a href="https://cgvr.cs.uni-bremen.de/papers/cgf25/paper1037_CRC-1.pdf" target="_blank" rel="noopener">Schneegans u. a. 2025</a>. Bilder: NASA Earth Observatory (Erde), NASA’s Scientific Visualization Studio (Mond), NASA, SDO und STEREO (Sonne).</p>`;

/* Geöffnet wird es über „Warum rot?“ in erde-mond.js; zurueck schaltet dorthin zurück.
   stand, beiRege, beiRuhe, lage, foto, halt: für Tafel und Mediathek, siehe js/modelle.js. Die Lichtpunkte fließen auch im Stillstand, die Ansicht bleibt dabei gleich;
   halt() hält auch sie an (Stift an der Tafel), bis wieder jemand das Modell bedient. */
export function mondfinsternis(feld, { stand = null, beiRege = null, beiRuhe = null, zurueck = null } = {}) {
  const el = document.createElement("div"); el.className = "mf";
  el.innerHTML = `<canvas tabindex="0" role="img" aria-label="Drehbares Modell einer Mondfinsternis"></canvas><div class="mf-schilder" aria-hidden="true"></div><div class="mf-blick"><span>So sehen wir ihn</span></div>
    <div class="mf-oben" role="group" aria-label="Ansicht"><button data-a="aussen">Von außen</button><button data-a="luft">In der Luft</button><button data-a="mond">Vom Mond aus</button></div>
    <div class="mf-unten"><div class="mf-satz" aria-live="polite"></div><div class="mf-zeit"><span></span><span>1 Sekunde = 30 Minuten</span></div><div class="mf-leiste"><button class="mf-lauf"></button><input type="range" min="${-ZEIT}" max="${ZEIT}" step="0.01" aria-label="Lauf des Mondes">${zurueck ? `</div><div class="mf-schalter"><button class="mf-luft">Lufthülle</button><button class="mf-zurueck" aria-pressed="true">Warum rot?</button></div>` : `<button class="mf-luft">Lufthülle</button></div>`}</div>
    <button class="mf-i" aria-label="Erklärung und Quellen" aria-expanded="false"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v5.5M12 7.4v.1"/></svg></button><div class="mf-info" hidden>${INFO}</div><div class="mf-lade">Das Modell wird geladen …</div>`;
  feld.append(el);
  const $ = s => el.querySelector(s), lw = $("canvas"), lade = $(".mf-lade"), regler = $("input"), blick = $(".mf-blick"), info = $(".mf-info");
  let R; try { R = new T.WebGLRenderer({ canvas: lw, antialias: true, powerPreference: "high-performance" }); }
  catch (e) { console.error(e); lade.textContent = "Dieses Gerät kann keine 3D-Modelle zeigen."; $(".mf-unten").hidden = $(".mf-oben").hidden = blick.hidden = true; return { weg: () => el.remove(), fehler: e }; }
  R.autoClear = false; R.setClearColor(0x03050a, 1);
  const ruhig = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const Z = { ansicht: "aussen", std: 0, luft: true, laeuft: false };

  /* ---------- Szene ---------- */
  const u = v => ({ value: v }), leer = new T.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1), schwarz = new T.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); leer.needsUpdate = schwarz.needsUpdate = true;
  const szene = new T.Scene(), kam = new T.PerspectiveCamera(30, 1, .05, 600), kamB = new T.PerspectiveCamera(2 * Math.atan(MOND_R * 1.12 / 30) / RAD, 1, 1, 60);
  const kugel = new T.SphereGeometry(1, 128, 80), mat = (vertexShader, fragmentShader, uniforms, mehr) => new T.ShaderMaterial({ vertexShader, fragmentShader, uniforms, ...mehr }), licht = { transparent: true, depthWrite: false, blending: T.AdditiveBlending };
  const mesh = (g, m, eltern = szene) => { const x = new T.Mesh(g, m); eltern.add(x); return x; };
  const erdeU = { tag: u(schwarz), nacht: u(schwarz), wolken: u(schwarz), achse: u(new T.Vector3()), nur: u(0) }, geneigt = new T.Group(); szene.add(geneigt);
  const erde = mesh(kugel, mat(ECK, ERDE, erdeU), geneigt);
  /* Erdachse und Uhrzeit: Sonne steht bei Ekliptiklänge 280,55°, über dem Ort mit der Länge sonneUeber */
  { const d = (90 - MOFI.laenge) * RAD, a = new T.Vector3(Math.sin(SCHIEFE) * Math.cos(d), Math.cos(SCHIEFE), -Math.sin(SCHIEFE) * Math.sin(d)); geneigt.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), a);
    const s = new T.Vector3(1, 0, 0).applyQuaternion(geneigt.quaternion.clone().invert()); erde.rotation.y = Math.atan2(-s.z, s.x) - MOFI.sonneUeber * RAD; }
  const luftU = { radius: u(LUFT_R), an: u(1) }, huelle = mesh(kugel, mat(ECK, LUFT, luftU, { ...licht, side: T.BackSide })); huelle.scale.setScalar(LUFT_R);
  const log3 = a => a.slice(), mondU = { tag: u(schwarz), no: u(leer), nn: u(leer), licht: u(log3(SCHATTEN)), ort: u(new T.Vector2()), kegel: u(new T.Vector2(MOFI.kern, MOFI.halb)), luft: u(1), ref: u(1), r: u(MOND_R) };
  const mond = mesh(kugel, mat(ECK, MOND, mondU)); mond.scale.setScalar(MOND_R);
  const sonneU = { tag: u(schwarz) }, sonne = mesh(kugel, mat(ECK, SONNENKUGEL, sonneU)); sonne.position.set(9.2, 0, 0); sonne.scale.setScalar(1.9);
  const c = document.createElement("canvas"); c.width = c.height = 256; { const x = c.getContext("2d"), g = x.createRadialGradient(128, 128, 0, 128, 128, 128); [[0, "rgba(255,220,150,.8)"], [.4, "rgba(255,205,120,.7)"], [.5, "rgba(255,180,90,.22)"], [.7, "rgba(255,160,70,.06)"], [1, "rgba(255,150,60,0)"]].forEach(s => g.addColorStop(...s)); x.fillStyle = g; x.fillRect(0, 0, 256, 256); }
  const schein = new T.Sprite(new T.SpriteMaterial({ map: new T.CanvasTexture(c), ...licht })); schein.position.copy(sonne.position); schein.scale.setScalar(8.4); schein.renderOrder = -1; szene.add(schein);
  /* Kernschatten als blasse Röhre */
  const kernBei = WEIT + 1.4, kernR = q => 1 - (1 - MOFI.kern) * q / WEIT, schattenrohr = mesh(new T.CylinderGeometry(kernR(kernBei), kernR(.35), 1, 96, 1, true).translate(0, .5, 0), new T.MeshBasicMaterial({ color: 0x6f86b8, transparent: true, opacity: .1, depthWrite: false, side: T.FrontSide }));
  schattenrohr.scale.y = kernBei - .35; schattenrohr.position.x = -.35; schattenrohr.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), new T.Vector3(-1, 0, 0)); schattenrohr.renderOrder = 1;
  { let z = 7; const zufall = () => (z = z * 16807 % 2147483647) / 2147483647, p = [], f = [];   // Hintergrund: zufällige Lichtpunkte, keine echten Sternbilder
    for (let i = 0; i < 1500; i++) { const y = zufall() * 2 - 1, a = zufall() * 6.2832, r = Math.sqrt(1 - y * y), h = .08 + .6 * zufall() ** 7; p.push(r * Math.cos(a) * 300, y * 300, r * Math.sin(a) * 300); f.push(h, h, h); }
    const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(p, 3)); g.setAttribute("color", new T.Float32BufferAttribute(f, 3)); szene.add(new T.Points(g, new T.PointsMaterial({ size: 1.5, sizeAttenuation: false, vertexColors: true, depthWrite: false }))); }
  const saumU = { durch: u(log3(DURCH)), ziel: u(ZIEL.slice()), ort: u(new T.Vector2()), an: u(1), ref: u(1), kranz: u(new Array(288).fill(0)) };
  const saum = mesh(new T.CylinderGeometry(2.4, 2.4, .001, 64), mat(ECK, SAUM, saumU, { ...licht, depthTest: false })); saum.rotation.z = Math.PI / 2; saum.renderOrder = 9;

  /* ---------- Lichtwege ---------- */
  /* Bahn = Richtung am Erdrand (w: 0 = Norden) und Höhe h in km. Ort bei q (q läuft von der Sonne −6,9 über den Erdrand 0 zum Mond WEIT) */
  const START = -7.45, von = () => Z.ansicht === "luft" ? -1.7 : START, bis = () => Z.ansicht === "luft" ? 1.9 : WEIT + 1.6;   // aus der Nähe nur das Stück im Bild
  const radius = (b, q) => { const r = 1 + b.h * KM; if (!Z.luft) return r; const k = (r - inKm(ZIEL, b.h)) / WEIT, g = q < -KNICK ? 0 : q > KNICK ? q : (q + KNICK) ** 2 / (4 * KNICK); return r - k * g; };
  const punkt = (b, q, o = []) => { const r = radius(b, q); o[0] = -q; o[1] = Math.cos(b.w) * r; o[2] = Math.sin(b.w) * r; return o; };
  /* Wo trifft die Bahn auf den Mond? sonst Infinity */
  const treffer = b => { const [y, z] = mondOrt(Z.std), p = []; for (let q = WEIT - MOND_R; q < WEIT + MOND_R; q += .02) { punkt(b, q, p); if ((p[0] + WEIT) ** 2 + (p[1] - y) ** 2 + (p[2] - z) ** 2 < MOND_R ** 2) return q; } return Infinity; };
  const bahnen = []; for (let i = 0; i < 16; i++) for (const h of [3, 5.5, 8.5]) bahnen.push({ w: i / 16 * 2 * Math.PI, h, haupt: i % 8 === 0 });
  const NQ = 72, bandG = new T.BufferGeometry(), eck = (bahnen.length + 1) * (NQ - 1) * 6, puf = { position: new Float32Array(eck * 3), vor: new Float32Array(eck * 3), seite: new Float32Array(eck * 2), farbe: new Float32Array(eck * 4) };
  for (const [n, a] of Object.entries(puf)) { const b = new T.Float32BufferAttribute(a, n === "farbe" ? 4 : n === "seite" ? 2 : 3); bandG.setAttribute(n, b); puf[n] = b; }
  const bandU = { feld: u(new T.Vector2(1, 1)), dicke: u(4) }, baender = mesh(bandG, mat(BAND_E, BAND_F, bandU, { ...licht, side: T.DoubleSide })); baender.frustumCulled = false; baender.renderOrder = 4;
  const farbeNach = h => { const f = [0, 1, 2].map(k => 10 ** inKm(DURCH, h, 3, k)), m = Math.max(...f); return f.map(x => x / m); };
  const ZU_UNS = new T.Vector3(-.88, .42, .1).normalize();   // Punkt auf der Nachtseite, zu dem der Mond das Licht zurückwirft
  const mondFarbe = () => { const [y, z] = mondOrt(Z.std), f = (Z.luft ? mitLuft : ohneLuft)(Math.hypot(y, z)), m = Math.max(...f); return m < 1e-8 ? [0, 0, 0] : f.map(x => x / m); };
  function baenderBauen() {
    let v = 0; const P = puf.position.array, V = puf.vor.array, S = puf.seite.array, F = puf.farbe.array;
    const band = (n, ort, farbe, breit) => { const pk = []; for (let i = 0; i < NQ; i++) pk.push([ort(i / (NQ - 1)), farbe(i / (NQ - 1))]);
      for (let i = 0; i < NQ - 1; i++) { const [a, fa] = pk[i], [b, fb] = pk[i + 1], [d] = pk[Math.min(i + 2, NQ - 1)], ra = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], rb = i + 2 < NQ ? [d[0] - b[0], d[1] - b[1], d[2] - b[2]] : ra;
        for (const [p, r, f, s] of [[a, ra, fa, -1], [b, rb, fb, -1], [b, rb, fb, 1], [a, ra, fa, -1], [b, rb, fb, 1], [a, ra, fa, 1]]) { const l = Math.hypot(...r) || 1; for (let k = 0; k < 3; k++) { P[v * 3 + k] = p[k]; V[v * 3 + k] = r[k] / l; } S[v * 2] = s; S[v * 2 + 1] = breit; for (let k = 0; k < 4; k++) F[v * 4 + k] = f[k]; v++; } } };
    for (const b of bahnen) { const t = treffer(b), ende = Math.min(t, WEIT + 1.6), nach = farbeNach(b.h), st = b.haupt ? .62 : .15; b.ende = t;
      /* dichtere Punkte in der Luft */
      const q = s => s < .2 ? misch(START, -KNICK, s / .2) : s < .7 ? misch(-KNICK, KNICK, (s - .2) / .5) : misch(KNICK, ende, (s - .7) / .3);
      band(b, s => punkt(b, q(s)), s => { const x = q(s), a = Z.luft ? klemm((x + KNICK) / (2 * KNICK), 0, 1) : 0, f = nach.map(n => Math.max(n, 1e-4) ** a); return [...(a ? f : [1, .95, .84]), st * (t < Infinity ? 1 : 1 - klemm((x - WEIT + .6) / 2.1, 0, 1)) * (a > .99 ? 1.15 : 1)]; }, b.haupt ? 1.25 : .8); }
    const [y, z] = mondOrt(Z.std), m = [-WEIT + MOND_R * .9, y, z], z1 = ZU_UNS.toArray(), f = mondFarbe();
    band(null, s => m.map((x, k) => misch(x, z1[k], s)), () => [...f, Math.max(...f) ? .8 : 0], 1.25);
    for (const a of Object.values(puf)) a.needsUpdate = true;
  }
  /* Lichtpunkte: jeder hat eine Farbe. Ob er in der Luft gestreut wird, entscheidet der Zufall mit den gerechneten Anteilen
     (auf Rot bezogen, sonst käme fast nichts an). Gestreute Punkte fliegen in eine beliebige Richtung weiter,
     Blau im Mittel zuerst, weil es die kürzeste freie Weglänge hat. */
  const KORN = 1500, korn = [], kornG = new T.BufferGeometry(), kornP = new T.Float32BufferAttribute(new Float32Array(KORN * 3), 3), kornF = new T.Float32BufferAttribute(new Float32Array(KORN * 4), 4);
  kornG.setAttribute("position", kornP); kornG.setAttribute("farbe", kornF); const kornU = { groesse: u(8) }, koerner = new T.Points(kornG, mat(KORN_E, KORN_F, kornU, licht)); koerner.frustumCulled = false; koerner.renderOrder = 5; szene.add(koerner);
  const neuesKorn = (k, q) => { const nah = k.nr % 10 < (Z.ansicht === "luft" ? 10 : 2), b = nah ? bahnen[k.nr % 3] : bahnen[Math.floor(Math.random() * bahnen.length)], h = klemm(b.h + (Math.random() - .5) * 1.6, 2, 12);
    k.b = { w: b.w + (nah ? (Math.random() - .5) * .05 : 0), h }; k.f = Math.floor(Math.random() * 6); const an = i => misch(KOMMT[Math.floor(h)][i], KOMMT[Math.floor(h) + 1][i], h % 1);
    const tau = .13 - Math.log(Math.max(an(k.f), 1e-6) / an(5)), t = -Math.log(1 - Math.random()) / tau; k.streu = t > 1 ? Infinity : misch(-KNICK * .8, KNICK * .9, t); k.q = q; k.ab = null; k.ende = treffer(k.b); };
  for (let i = 0; i < KORN; i++) korn.push({ nr: i });
  const streuen = () => korn.forEach((k, i) => { k.weg = null; neuesKorn(k, 0); k.q = misch(von(), bis(), (i * .618034) % 1); if (Z.luft && k.q > k.streu) k.q = misch(von(), k.streu, Math.random()); if (i % 25 === 24) k.zurueck = (i * .377) % 1; });
  function koernerZiehen(dt) {
    const v = Z.ansicht === "luft" ? .55 : 1.5, P = kornP.array, F = kornF.array, [my, mz] = mondOrt(Z.std), mf = mondFarbe(), p = [];
    for (const k of korn) { let a = .95, f = FARBEN[k.f]; const j = k.nr;
      if (k.zurueck !== undefined) { k.zurueck = (k.zurueck + dt * v / 6) % 1; f = mf; p[0] = misch(-WEIT + MOND_R * .9, ZU_UNS.x, k.zurueck); p[1] = misch(my, ZU_UNS.y, k.zurueck); p[2] = misch(mz, ZU_UNS.z, k.zurueck); if (!Math.max(...mf)) a = 0; }
      else if (k.weg !== undefined && k.weg !== null) { k.weg += dt * v; if (k.weg > .95) { k.weg = null; neuesKorn(k, von() + Math.random() * .3); a = 0; } else { for (let i = 0; i < 3; i++) p[i] = k.von[i] + k.ab[i] * k.weg; a *= (1 - k.weg / .95) ** 1.2; } }
      else { k.q += dt * v; if (Z.luft && k.q > k.streu) { const y = Math.random() * 2 - 1, w = Math.random() * 6.2832, r = Math.sqrt(1 - y * y); k.von = punkt(k.b, k.streu, []); k.ab = [r * Math.cos(w), y, r * Math.sin(w)]; k.weg = 0; p.splice(0, 3, ...k.von); }
        else { punkt(k.b, k.q, p); if (k.q > Math.min(k.ende, bis())) { neuesKorn(k, von() + Math.random() * .3); a = 0; } else if (k.q > WEIT - .5 && k.ende === Infinity) a *= klemm((WEIT + 1.6 - k.q) / 2.1, 0, 1); } }
      if (Z.ansicht === "luft" && j % 5 > 1) a = 0; if (a) { P[j * 3] = p[0]; P[j * 3 + 1] = p[1]; P[j * 3 + 2] = p[2]; } F[j * 4] = f[0]; F[j * 4 + 1] = f[1]; F[j * 4 + 2] = f[2]; F[j * 4 + 3] = a; }
    kornP.needsUpdate = kornF.needsUpdate = true;
  }

  /* ---------- Zustand anwenden ---------- */
  function stelle() {
    const [y, z] = mondOrt(Z.std); mond.position.set(-WEIT, y, z); mondU.ort.value.set(y, z); mondU.luft.value = luftU.an.value = saumU.an.value = Z.luft ? 1 : 0; mondU.ref.value = bezug(Z.std, Z.luft);
    baenderBauen(); for (const k of korn) k.ende = treffer(k.b);
    /* Saum vom Mond aus: Licht je Richtung, für den Schein und die Belichtung */
    saumU.ort.value.set(y, z); const kr = saumU.kranz.value; let max = 0;
    for (let i = 0; i < 96; i++) { const a = i / 96 * 2 * Math.PI, s = [0, 0, 0]; for (let h = 0; h < 62; h++) if (Math.hypot(Math.cos(a) * ZIEL[h] - y, Math.sin(a) * ZIEL[h] - z) < SONNE) for (let k = 0; k < 3; k++) s[k] += 10 ** DURCH[h * 3 + k] / 8; for (let k = 0; k < 3; k++) kr[i * 3 + k] = s[k]; max = Math.max(max, ...s); }
    const ref = klemm(max, .02, .7); for (let i = 0; i < 288; i++) kr[i] /= ref; saumU.ref.value = ref;
    const d = Math.hypot(y, z), noch = Z.std < 0 ? "noch nicht" : "nicht mehr";
    $(".mf-satz").textContent = d - MOND_R > MOFI.kern && Z.ansicht !== "mond" ? `Der Mond ist ${noch} im Kernschatten.` : d + MOND_R <= MOFI.kern + .01 ? SATZ[Z.ansicht][Z.luft ? 0 : 1] :
      Z.ansicht === "mond" ? d + SONNE > 1 ? `Die Sonne ist ${noch} ganz verdeckt.` : SATZ.mond[Z.luft ? 0 : 1] : Z.luft ? "Der helle Rand blendet. Das Rot fällt kaum auf." : SATZ[Z.ansicht][1];
    const min = Math.round((MOFI.uhr + Z.std) * 60); regler.value = Z.std; const uhr = m => `31. Dezember 2028, ${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")} Uhr`, zeit = uhr(Math.round(min / 5) * 5), feld = $(".mf-zeit span"); regler.setAttribute("aria-valuetext", uhr(min)); if (feld.textContent !== zeit) feld.textContent = zeit;
    $(".mf-luft").setAttribute("aria-pressed", Z.luft); $(".mf-lauf").setAttribute("aria-label", Z.laeuft ? "Anhalten" : "Mond laufen lassen"); $(".mf-lauf").innerHTML = `<svg viewBox="0 0 24 24"><path d="${Z.laeuft ? "M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" : "M8 5v14l11-7z"}"/></svg>`;
    el.querySelectorAll("[data-a]").forEach(b => b.setAttribute("aria-pressed", b.dataset.a === Z.ansicht)); schilderBauen();
  }

  /* ---------- Beschriftung ---------- */
  let schilder = [];
  function schilderBauen() {
    const [y, z] = mondOrt(Z.std), alle = { aussen: [["Sonne", 9.2, -2.25, 0], ...(H > W * 1.05 ? [["Sonnenlicht", 1.75, 1.35, 0]] : []), ["Erde", .1, -1.4, 0], ["Mond", -WEIT, y - .5, z], ["Kernschatten", -4.1, -.42, 0]],
      luft: [["Sonnenlicht", .62, 1.2, 0], ...(Z.luft ? [["Lufthülle", .42, .985, 0], ["zum Mond", -.62, 1.13, 0]] : [["am Mond vorbei", -.62, 1.17, 0]])], mond: [] }[Z.ansicht];
    $(".mf-schilder").replaceChildren(); schilder = alle.map(([t, ...o]) => { const s = document.createElement("div"), b = document.createElement("b"); s.className = "mf-schild"; b.textContent = t; s.append(b); $(".mf-schilder").append(s); return { s, o: new T.Vector3(...o) }; });
  }

  /* ---------- Blick ---------- */
  /* Mitte, Richtung und halbe Höhe/Breite dessen, was zu sehen sein soll */
  const SICHT = { aussen: { m: [.9, 0, 0], az: -90, ho: 13, h: 2.6, b: 10.6 }, luft: { m: [0, 1.1, 0], az: -90, ho: 4, h: .3, b: .95 }, mond: { m: [0, 0, 0], az: 180, ho: 0, h: 1.4, b: 1.4 } };
  const B = { az: -90, ho: 13, ab: 1, m: new T.Vector3(...SICHT.aussen.m), h: 2.6, b: 10.6 }; let flug = null, W = 1, H = 1, frei = { o: 50, u: 90 };
  const zielB = a => ({ ab: 1, ...SICHT[a], ...(H > W * 1.05 && a === "aussen" ? { m: [-2.8, 0, 0], b: 5.1 } : H > W * 1.05 && a === "luft" ? { b: .72 } : {}) });   // hochkant: Sonne außerhalb des Bilds, sonst wird alles winzig
  const fliege = () => { const s = zielB(Z.ansicht); flug = { t: ruhig ? 1 : 0, von: { az: B.az, ho: B.ho, ab: B.ab, m: B.m.toArray(), h: B.h, b: B.b }, zu: s }; if (Z.ansicht === "mond") { flug.t = 1; } wach(); };
  const flugSchritt = dt => { if (!flug) return; flug.t = Math.min(flug.t + dt / 1.1, 1); const e = flug.t * flug.t * (3 - 2 * flug.t), a = flug.von, z = flug.zu; for (const k of ["az", "ho", "ab"]) B[k] = misch(a[k], z[k], e); for (const k of ["h", "b"]) B[k] = Math.exp(misch(Math.log(a[k]), Math.log(z[k]), e)); B.m.set(...a.m.map((x, i) => misch(x, z.m[i], e))); if (flug.t === 1) flug = null; };
  function kameraSetzen() {
    const mitte = (H - frei.o - frei.u) / H, vomMond = Z.ansicht === "mond"; let f = 30;
    if (vomMond) { const [y, z] = mondOrt(Z.std); f = 2 * Math.atan(Math.max(B.h / mitte, B.b * H / W) * B.ab / ECHT) / RAD; kam.near = 10; kam.position.set(-ECHT, y, z); kam.up.set(0, 1, 0); kam.fov = f; kam.lookAt(0, 0, 0); }
    else { const t = Math.tan(15 * RAD), d = Math.max(B.h / (t * mitte), B.b / (t * W / H)) * B.ab, a = B.az * RAD, h = B.ho * RAD; kam.near = Math.max(d * .02, .01); kam.fov = 30; kam.position.set(B.m.x + d * Math.cos(h) * Math.cos(a), B.m.y + d * Math.sin(h), B.m.z + d * Math.cos(h) * Math.sin(a)); kam.lookAt(B.m); }
    kam.aspect = W / H; kam.updateProjectionMatrix(); kam.projectionMatrix.elements[9] = (frei.o - frei.u) / H; kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert(); kam.updateMatrixWorld();
  }
  const hand = new Map(); let spreiz = 0, tipp = 0, bewegt = 0;
  const weite = () => { const [a, b] = [...hand.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }, zoome = f => { flug = null; B.ab = klemm(B.ab * f, .12, 1.7); wach(); };
  const drehe = (x, y) => { if (Z.ansicht === "mond") return; flug = null; const m = Z.ansicht === "luft" ? .12 : .28; B.az += x * m; B.ho = klemm(B.ho + y * m, Z.ansicht === "luft" ? -12 : -85, 85); wach(); };
  lw.addEventListener("pointerdown", e => { fest = false; wach(); lw.setPointerCapture(e.pointerId); el.classList.add("dreht"); hand.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (hand.size === 1) bewegt = 0; if (hand.size === 2) spreiz = weite(); });
  lw.addEventListener("pointermove", e => { const h = hand.get(e.pointerId); if (!h) return; const x = e.clientX - h.x, y = e.clientY - h.y; h.x = e.clientX; h.y = e.clientY; bewegt += Math.abs(x) + Math.abs(y); if (hand.size === 2) { const w = weite(); if (w > 10) { zoome(spreiz / w); spreiz = w; } } else drehe(x, y); });
  const los = e => { if (!hand.delete(e.pointerId)) return; if (!hand.size) el.classList.remove("dreht"); if (e.type === "pointerup" && bewegt < 8 && !hand.size) { if (e.timeStamp - tipp < 330) { fliege(); tipp = 0; } else tipp = e.timeStamp; } };
  lw.addEventListener("pointerup", los); lw.addEventListener("pointercancel", los);
  lw.addEventListener("wheel", e => { e.preventDefault(); zoome(Math.exp(klemm(e.deltaY * (e.deltaMode ? 20 : 1), -60, 60) * .003)); }, { passive: false });
  lw.addEventListener("keydown", e => { const d = { ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] }[e.key]; if (d) drehe(...d); else if (e.key === "+") zoome(.85); else if (e.key === "-") zoome(1.18); else if (e.key === "0") fliege(); else return; e.preventDefault(); });

  /* ---------- Zeichnen ---------- */
  let id = 0, vorher = 0, tot = false, dichte = 1, voll = 1, glatt = 16, still = false, fest = false, bereit = false, bilder = 0, rege = null, schluessel = "", seit = 0;
  const wach = () => { if (!id && !tot && !still && !document.hidden) { vorher = 0; id = requestAnimationFrame(takt); } };
  function male(dt = 0) {
    flugSchritt(dt); koernerZiehen(fest ? 0 : Math.min(dt, .1)); kameraSetzen(); const vomMond = Z.ansicht === "mond";
    R.setPixelRatio(dichte); R.setSize(W, H, false); R.setViewport(0, 0, W, H); R.clear();
    saum.visible = vomMond; baender.visible = koerner.visible = !vomMond; schattenrohr.visible = Z.ansicht === "aussen"; huelle.visible = !vomMond && Z.luft; sonne.visible = schein.visible = Z.ansicht === "aussen" || !!flug; mond.visible = !vomMond; erdeU.nur.value = vomMond ? 1 : 0;
    const nah = 1 / Math.max(B.h / 2.6, .2) ** .35; bandU.dicke.value = klemm(Math.min(W * .7, H) / 210, 1.8, 6) * nah * dichte; bandU.feld.value.set(W * dichte / 2, H * dichte / 2); kornU.groesse.value = klemm(Math.min(H, W) / 95, 4.5, 11) * nah * dichte;
    R.render(szene, kam);
    const r = rahmen; if (r && !blick.hidden) { const [y, z] = mondOrt(Z.std);   // kleines Bild: der Mond von der Erde aus
      kamB.position.set(-WEIT + 30, y, z); kamB.lookAt(-WEIT, y, z); kamB.updateMatrixWorld(); R.setViewport(r.x, H - r.y - r.g, r.g, r.g); R.setScissor(r.x, H - r.y - r.g, r.g, r.g); R.setScissorTest(true); R.clearDepth();
      for (const o of szene.children) o.visible = o === mond; R.render(szene, kamB); for (const o of szene.children) o.visible = true; R.setScissorTest(false); }
    const p = new T.Vector3(); for (const { s, o } of schilder) { p.copy(o).project(kam); const x = (p.x + 1) / 2 * W, b = s.firstChild.offsetWidth / 2 + 8; s.style.opacity = flug || p.z > 1 || Math.abs(p.x) > 1.3 || Math.abs(p.y) > .96 ? 0 : 1; s.style.transform = `translate(${klemm(x, b, W - b)}px,${(1 - p.y) / 2 * H}px)`; }
    bilder++;
  }
  /* meldet Bewegung und Stillstand der Ansicht; true, solange noch etwas aussteht */
  const r3 = x => Math.round(x * 1000) / 1000, lage = () => { const b = flug ? flug.zu : B; return { ansicht: Z.ansicht, std: r3(Z.std), luft: Z.luft, az: r3(b.az), ho: r3(b.ho), ab: r3(b.ab) }; };
  function melden(t) {
    const l = lage(), k = JSON.stringify(l); if (k !== schluessel || flug || Z.laeuft) { schluessel = k; seit = t; if (!rege) { if (rege === false) beiRege?.(); rege = true; } return true; }
    if (rege && t - seit < 160) return true; if (rege) { rege = false; beiRuhe?.(l); } return false;
  }
  /* Der Stand kann aus einer Sicherung kommen: nur bekannte Werte nehmen */
  function wieder(l) {
    if (!l || typeof l !== "object") return; const zahl = (v, a, b) => Number.isFinite(v) && v >= a && v <= b, o = {};
    if (Object.hasOwn(SICHT, l.ansicht)) o.ansicht = l.ansicht; if (zahl(l.std, -ZEIT, ZEIT)) o.std = l.std; if (typeof l.luft === "boolean") o.luft = l.luft;
    setze(o, true); fliege(); flug.t = 1; flugSchritt(0); if (zahl(l.az, -1e6, 1e6)) B.az = l.az; if (zahl(l.ho, -85, 85)) B.ho = l.ho; if (zahl(l.ab, .12, 1.7)) B.ab = l.ab;
  }
  const foto = () => { dichte = voll; male(0); return new Promise((ok, nein) => lw.toBlob(b => b ? ok(b) : nein(new Error("kein Bild")), "image/jpeg", .92)); };
  function takt(t) {
    id = 0; if (tot) return; const dt = vorher ? (t - vorher) / 1000 : 0; vorher = t;
    if (dt > 0 && dt < .5) { glatt = misch(glatt, dt * 1000, .06); if (glatt > 27 && dichte > .8) { dichte = Math.max(dichte * .85, .8); glatt = 18; } }
    if (Z.laeuft) { Z.std = Math.min(Z.std + Math.min(dt, .1) * .5, ZEIT); if (Z.std >= ZEIT) Z.laeuft = false; stelle(); }
    if (bereit) male(dt); if ((melden(t) || (!ruhig && !fest)) && !document.hidden && !still) id = requestAnimationFrame(takt);
  }
  let rahmen = null, warHoch = false;
  function messe() {
    W = Math.max(1, el.clientWidth); H = Math.max(1, el.clientHeight); const hoch = H > W * 1.05; voll = Math.min(devicePixelRatio || 1, 2.5, Math.sqrt(5e6 / (W * H))); dichte = voll;
    frei = { o: $(".mf-oben").offsetHeight + 4, u: $(".mf-unten").offsetHeight + 6 }; const g = Math.round(hoch ? klemm(W * .36, 90, 230) : klemm(H * .24, 76, 250)), rand = klemm(W * .02, 10, 34);
    rahmen = { x: Math.round(hoch ? (W - g) / 2 : W - g - (H < 430 ? 52 : rand)), y: Math.round(hoch ? frei.o + 8 : frei.o + (H < 430 ? -30 : 6)), g }; Object.assign(blick.style, { left: rahmen.x + "px", top: rahmen.y + "px", width: g + "px", height: g + "px" });
    if (hoch) frei.o += g + 30; if (hoch !== warHoch) { warHoch = hoch; fliege(); flug.t = 1; schilderBauen(); } wach();
  }
  const ro = new ResizeObserver(messe); ro.observe(el);
  const io = new IntersectionObserver(e => { still = !e[0].isIntersecting; wach(); }); io.observe(el);
  const sicht = () => wach(); document.addEventListener("visibilitychange", sicht);

  /* ---------- Bedienung ---------- */
  const setze = (o, sofort) => { fest = false; const alt = Z.ansicht; Object.assign(Z, o); if (Z.ansicht !== alt) { const vonMond = alt === "mond"; messe(); fliege(); if (vonMond || sofort) flug.t = 1; streuen(); } else if ("luft" in o) streuen(); stelle(); messe(); wach(); };
  el.querySelectorAll("[data-a]").forEach(b => b.addEventListener("click", () => setze({ ansicht: b.dataset.a })));
  $(".mf-luft").addEventListener("click", () => setze({ luft: !Z.luft }));
  $(".mf-zurueck")?.addEventListener("click", () => zurueck());
  $(".mf-lauf").addEventListener("click", () => setze({ laeuft: !Z.laeuft, std: !Z.laeuft && Z.std >= ZEIT - .02 ? -ZEIT : Z.std }));
  regler.addEventListener("input", () => setze({ std: +regler.value, laeuft: false }));
  const infoZeigen = an => { info.hidden = !an; $(".mf-i").setAttribute("aria-expanded", an); };
  $(".mf-i").addEventListener("click", () => infoZeigen(info.hidden)); lw.addEventListener("pointerdown", () => infoZeigen(false)); el.addEventListener("keydown", e => { if (e.key === "Escape") infoZeigen(false); });

  /* ---------- Bilder: erst klein, dann fein ---------- */
  const texturen = new Set(), fein = R.capabilities.maxTextureSize < 8192 || (navigator.deviceMemory || 8) < 4 ? "2k" : "4k";
  async function bild(name, stufe, ziel, farbe) {
    const r = await fetch(`${BILDER}${name}-${stufe}.webp`); if (!r.ok) throw Error(name + " " + r.status);
    const b = await createImageBitmap(await r.blob(), { imageOrientation: "flipY", colorSpaceConversion: "none", premultiplyAlpha: "none" }); if (tot) return b.close();
    const t = new T.Texture(b); t.flipY = false; t.format = farbe ? T.RGBAFormat : T.RedFormat; t.colorSpace = farbe ? T.SRGBColorSpace : T.NoColorSpace; t.wrapS = T.RepeatWrapping; t.minFilter = T.LinearMipmapLinearFilter; t.magFilter = T.LinearFilter; t.anisotropy = Math.min(8, R.capabilities.getMaxAnisotropy()); t.unpackAlignment = 1; t.needsUpdate = true;
    R.initTexture(t); b.close(); const alt = ziel.value; ziel.value = t; texturen.add(t); if (texturen.delete(alt)) alt.dispose(); wach();
  }
  const LISTE = [["mond-tag", mondU.tag], ["mond-ost", mondU.no], ["mond-nord", mondU.nn], ["erde-tag", erdeU.tag, 1], ["erde-nacht", erdeU.nacht], ["erde-wolken", erdeU.wolken], ["sonne", sonneU.tag]];
  const fertig = (async () => {
    try { await Promise.all(LISTE.map(([n, z, f]) => bild(n, "1k", z, f))); } catch (e) { console.error(e); lade.textContent = "Die Bilder für das Modell konnten nicht geladen werden."; return false; }
    if (tot) return false; lade.hidden = true; bereit = true; el.dataset.stand = "klein"; wach(); let gut = true;
    for (const [n, z, f] of LISTE.slice(0, 6)) { try { await bild(n, fein, z, f); } catch (e) { gut = false; console.warn("Feines Bild fehlt:", e); } if (tot) return false; }
    el.dataset.stand = "fein"; wach(); return gut;
  })();
  streuen(); messe(); stelle(); fliege(); flug.t = 1; if (stand) wieder(stand);

  return { el, Z, szene, fertig, male, lage, wieder, foto, halt: () => { if (Z.laeuft) { Z.laeuft = false; stelle(); } fest = true; }, setze: o => setze(o, true), bilder: () => bilder, steh: an => { still = an; if (an) { cancelAnimationFrame(id); id = 0; } else wach(); }, korn, mondFarbe, mitLuft, erdort: (la, lo) => { szene.updateMatrixWorld(); return new T.Vector3(Math.cos(la * RAD) * Math.cos(lo * RAD), Math.sin(la * RAD), -Math.cos(la * RAD) * Math.sin(lo * RAD)).applyMatrix4(erde.matrixWorld).toArray(); },
    weg() { tot = true; cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); document.removeEventListener("visibilitychange", sicht); texturen.forEach(t => t.dispose()); kugel.dispose(); bandG.dispose(); kornG.dispose(); R.dispose(); R.forceContextLoss(); el.remove(); } };
}
