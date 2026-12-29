// Licht, Materialien, gebackene Verschattung, Ebenen-Rendering
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { baueFernglas } from './modell.js';

const BREITE = 1200, SS = 3;               // Ausgabebreite, Supersampling
const NEIGUNG = 14 * Math.PI / 180;        // Blick leicht von oben
const ABSTAND = 30;                        // Kamera bis Okular
const SONNE = new THREE.Vector3(-0.55, 0.75, 0.38).normalize();

// ---- Materialien ----
const RAUSCHEN = `
varying vec3 vObj; varying vec2 vBake;
vec3 hsh(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
float korn(vec3 p){vec3 i=floor(p),f=fract(p);float d=8.;
 for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 g=vec3(x,y,z);vec3 r=g+hsh(i+g)-f;d=min(d,dot(r,r));}
 return 1.-smoothstep(0.,.75,d);}`;
function mat(p, { korngroesse = 0, tiefe = 0 } = {}) {
  const m = new THREE.MeshPhysicalMaterial(p);
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 bake; varying vec2 vBake; varying vec3 vObj;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBake=bake; vObj=(modelMatrix*vec4(position,1.)).xyz;');
    let f = s.fragmentShader.replace('#include <common>', '#include <common>\n' + RAUSCHEN);
    if (tiefe) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      { float h = korn(vObj/${korngroesse.toFixed(4)})*${tiefe.toFixed(4)};
        vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition), r1=cross(sy,normal), r2=cross(normal,sx);
        float det=dot(sx,r1); vec3 grad=sign(det)*(dFdx(h)*r1+dFdy(h)*r2);
        normal=normalize(abs(det)*normal-grad); }`);
    // Verschattung: x = Umgebung, y = Sicht zum Hauptlicht
    f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float ao=pow(vBake.x,1.5), so=mix(.12,1.,vBake.y);
        reflectedLight.directDiffuse*=so; reflectedLight.directSpecular*=so;
        reflectedLight.indirectDiffuse*=ao; reflectedLight.indirectSpecular*=mix(.15,1.,ao);
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect*=mix(.2,1.,ao); clearcoatSpecularDirect*=so;
        #endif
      }`);
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => korngroesse + '_' + tiefe;
  return m;
}
const gruen = 0x1a3122;
const M = {
  gummi: mat({ color: gruen, roughness: 0.48, specularIntensity: 0.42, sheen: 0.14, sheenColor: 0x5e7a52, sheenRoughness: 0.5 }, { korngroesse: 0.085, tiefe: 0.016 }),
  gummiGlatt: mat({ color: 0x172a1e, roughness: 0.42, specularIntensity: 0.6 }, { korngroesse: 0.045, tiefe: 0.004 }),
  griff: mat({ color: 0x17181a, roughness: 0.42, specularIntensity: 0.55 }, { korngroesse: 0.04, tiefe: 0.003 }),
  muschel: mat({ color: 0x0e0f10, roughness: 0.5, specularIntensity: 0.55 }, { korngroesse: 0.035, tiefe: 0.003 }),
  rad: mat({ color: 0x1a1d1c, roughness: 0.36, specularIntensity: 0.8 }, { korngroesse: 0.035, tiefe: 0.002 }),
  metall: mat({ color: 0xab9470, metalness: 1, roughness: 0.27 }, { korngroesse: 0.02, tiefe: 0.0006 }),
  metallDunkel: mat({ color: 0x55585a, metalness: 1, roughness: 0.35 }),
  fassung: mat({ color: 0x050506, roughness: 0.3, specularIntensity: 0.4 }),
  linse: linsenMaterial(),
};

// ---- Okularlinse: dunkles Glas mit gemalten Vergütungsreflexen ----
function linsenMaterial() {
  return new THREE.ShaderMaterial({
    vertexShader: 'varying vec2 q; void main(){ q=position.xy/1.17; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 q;
      float fleck(vec2 p, vec2 m, vec2 g, float w){ float c=cos(w), s=sin(w); vec2 d=mat2(c,-s,s,c)*(p-m)/g; return exp(-dot(d,d)*dot(d,d)); }
      void main(){
        float r=length(q);
        vec3 f=vec3(.0015,.0025,.003);
        f+=vec3(.004,.022,.016)*exp(-pow((length(q-vec2(.12,-.2))-.52)/.22,2.));          // grüne Vergütung
        f+=vec3(.019,.005,.028)*exp(-pow(length(q-vec2(-.18,.22))/.42,2.));                // violetter Schimmer
        float bogen=exp(-pow((r-.78)/.05,2.));
        f+=vec3(.10,.17,.2)*bogen*smoothstep(.25,1.,dot(normalize(q+1e-5),normalize(vec2(-.6,.8))));
        f+=vec3(.07,.035,.09)*bogen*smoothstep(.55,1.,dot(normalize(q+1e-5),normalize(vec2(.65,-.75))));
        // weiches, gebogenes Softbox-Spiegelbild (kein Glanzpunkt)
        float ww=atan(q.y,q.x)-2.3;
        f+=vec3(.2,.26,.3)*exp(-pow((r-.6)/.085,4.))*exp(-pow(ww/.42,4.))*(.45+.55*smoothstep(.52,.68,r));
        f+=vec3(.045,.02,.06)*fleck(q,vec2(.34,-.36),vec2(.17,.07),.8);                  // Gegenreflex
        // innere Linsenfassungen schimmern schwach durch
        f+=vec3(.006,.008,.009)*(exp(-pow((r-.46)/.012,2.))+.6*exp(-pow((r-.3)/.01,2.)));
        f*=1.-.7*smoothstep(.86,1.,r);
        gl_FragColor=vec4(f,1.);
        #include <colorspace_fragment>
      }`,
  });
}

// ---- Umgebung: bedeckter Himmel mit Softboxen ----
function umgebung(renderer) {
  const sz = new THREE.Scene();
  sz.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 d; void main(){d=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec3 d; void main(){ float h=normalize(d).y;
      vec3 boden=mix(vec3(.05,.055,.03),vec3(.22,.23,.14),smoothstep(-1.,-.02,h));
      vec3 himmel=mix(vec3(.64,.68,.68),vec3(.48,.57,.72),smoothstep(.05,.7,h))*(1.+.5*smoothstep(.4,1.,h));
      gl_FragColor=vec4(mix(boden,himmel,smoothstep(-.08,.1,h)),1.); }`,
  })));
  const box = (b, h, pos, staerke, farbe = 0xffffff) => {
    const p = new THREE.Mesh(new THREE.PlaneGeometry(b, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(farbe).multiplyScalar(staerke), side: THREE.DoubleSide }));
    p.position.set(...pos); p.lookAt(0, 0, 0); sz.add(p);
  };
  box(22, 14, [-24, 26, 14], 4.0, 0xfff4e6);
  box(5, 30, [32, 8, 6], 2.6, 0xe8f0ff);
  box(34, 6, [0, 22, -30], 3.2, 0xf2f6ff);
  box(6, 18, [-34, 2, -10], 2.0);
  box(10, 3, [9, 12, 30], 1.6);
  box(13, 9, [-17, 15, 24], 2.2, 0xfff6ec);   // Fensterreflex für Augenmuscheln
  box(28, 2.5, [4, -12, 22], 0.7, 0xd9d6c0);  // Aufhellung von unten
  return new THREE.PMREMGenerator(renderer).fromScene(sz, 0.015).texture;
}

// ---- Verschattung pro Eckpunkt per Strahlen backen (unabhängig von der Ebene) ----
async function backe(meshes) {
  const teile = [];
  for (const m of meshes) { m.updateMatrixWorld(); teile.push(m.geometry.clone().applyMatrix4(m.matrixWorld)); }
  let nv = 0, ni = 0;
  for (const g of teile) { nv += g.attributes.position.count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of teile) {
    pos.set(g.attributes.position.array, ov * 3);
    for (let i = 0; i < g.index.count; i++) idx[oi + i] = g.index.array[i] + ov;
    ov += g.attributes.position.count; oi += g.index.count;
  }
  const alle = new THREE.BufferGeometry();
  alle.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  alle.setIndex(new THREE.BufferAttribute(idx, 1));
  const bvh = new MeshBVH(alle);
  const kugel = [], N = 110;
  for (let i = 0; i < N; i++) {
    const y = 1 - 2 * (i + 0.5) / N, r = Math.sqrt(1 - y * y), w = i * 2.39996323;
    kugel.push(new THREE.Vector3(r * Math.cos(w), y, r * Math.sin(w)));
  }
  const licht = [];
  for (let i = 0; i < 16; i++) {
    const w = i * 2.39996323, r = 0.22 * Math.sqrt((i + 0.5) / 16);
    const a = new THREE.Vector3(0, 0, 1).cross(SONNE).normalize(), b = SONNE.clone().cross(a);
    licht.push(SONNE.clone().addScaledVector(a, r * Math.cos(w)).addScaledVector(b, r * Math.sin(w)).normalize());
  }
  const strahl = new THREE.Ray(), n = new THREE.Vector3(), p = new THREE.Vector3(), WEIT = 2.6;
  // nur jeden Punkt in einem feinen Raster rechnen, Nachbarn teilen sich den Wert
  const merk = new Map();
  for (let k = 0; k < meshes.length; k++) {
    const g = teile[k], P = g.attributes.position, Nn = g.attributes.normal;
    const bake = new Float32Array(P.count * 2);
    for (let v = 0; v < P.count; v++) {
      p.fromBufferAttribute(P, v); n.fromBufferAttribute(Nn, v).normalize();
      const key = `${Math.round(p.x * 14)},${Math.round(p.y * 14)},${Math.round(p.z * 14)},${Math.round(n.x * 3)},${Math.round(n.y * 3)},${Math.round(n.z * 3)}`;
      let w = merk.get(key);
      if (!w) {
        strahl.origin.copy(p).addScaledVector(n, 0.03);
        let zu = 0, sum = 0;
        for (const d of kugel) {
          const c = d.dot(n); if (c <= 0.05) continue;
          strahl.direction.copy(d);
          const t = bvh.raycastFirst(strahl, THREE.DoubleSide);
          sum += c; if (t && t.distance < WEIT) zu += c * (1 - (t.distance / WEIT) ** 2);
        }
        let frei = 0;
        for (const d of licht) { strahl.direction.copy(d); if (!bvh.raycastFirst(strahl, THREE.DoubleSide)) frei++; }
        w = [1 - zu / sum, frei / 16]; merk.set(key, w);
      }
      bake[v * 2] = w[0]; bake[v * 2 + 1] = w[1];
    }
    // glätten über Nachbarn
    const I = g.index.array;
    for (let runde = 0; runde < 4; runde++) {
      const s = bake.slice(), z = new Float32Array(P.count).fill(1);
      for (let i = 0; i < I.length; i += 3) for (let e = 0; e < 3; e++) {
        const a = I[i + e], b = I[i + (e + 1) % 3];
        s[a * 2] += bake[b * 2]; s[a * 2 + 1] += bake[b * 2 + 1]; z[a]++;
      }
      for (let v = 0; v < P.count; v++) { bake[v * 2] = s[v * 2] / z[v]; bake[v * 2 + 1] = s[v * 2 + 1] / z[v]; }
    }
    meshes[k].geometry.setAttribute('bake', new THREE.BufferAttribute(bake, 2));
  }
}

// ---- Kamera: Ausschnitt an das Modell anpassen ----
function kamera(meshes) {
  const cam = new THREE.PerspectiveCamera(30, 1, 1, 200);
  cam.position.set(0, ABSTAND * Math.sin(NEIGUNG), ABSTAND * Math.cos(NEIGUNG));
  cam.rotation.x = -NEIGUNG;
  cam.updateMatrixWorld();
  const box = new THREE.Box2(), v = new THREE.Vector3();
  for (const m of meshes) {
    const P = m.geometry.attributes.position;
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld).applyMatrix4(cam.matrixWorldInverse);
      box.expandByPoint(new THREE.Vector2(v.x / -v.z, v.y / -v.z));
    }
  }
  const rand = 8, f = (BREITE - 2 * rand) / (box.max.x - box.min.x);   // Brennweite in Pixeln
  const hoehe = Math.ceil((box.max.y - box.min.y) * f) + 2 * rand;
  const cx = BREITE / 2, cy = rand + box.max.y * f;                  // Hauptpunkt
  cam.projectionMatrix.makePerspective((-cx) / f, (BREITE - cx) / f, cy / f, -(hoehe - cy) / f, 1, 200);
  cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  return { cam, hoehe, f, cx, cy };
}

async function los() {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.setClearColor(0, 0);
  const szene = new THREE.Scene();
  szene.environment = umgebung(renderer);
  const licht = (farbe, st, pos) => { const l = new THREE.DirectionalLight(farbe, st); l.position.copy(pos); szene.add(l); };
  licht(0xfff1df, 2.4, SONNE);
  licht(0xcfe0ff, 1.6, new THREE.Vector3(0.9, 0.35, -0.45));   // Kantenlicht rechts
  licht(0xdfe9d8, 0.5, new THREE.Vector3(-0.9, 0.2, -0.5));
  licht(0xd8dcc4, 0.55, new THREE.Vector3(0.35, -0.9, 0.25));  // Bodenreflex

  const { gruppen, oeffnungen } = baueFernglas(M);
  for (const g of Object.values(gruppen)) szene.add(g);
  const meshes = Object.values(gruppen).flatMap(g => g.children);
  szene.updateMatrixWorld();
  await backe(meshes);
  const { cam, hoehe, f, cx, cy } = kamera(meshes);
  renderer.setSize(BREITE * SS, hoehe * SS, false);

  const bilder = {}, info = { breite: BREITE, hoehe, neigung_grad: 14,
    fluchtpunkt: { x: Math.round(cx), y: +(cy - f * Math.tan(NEIGUNG)).toFixed(1) }, ebenen: {} };
  for (const name of Object.keys(gruppen)) {
    for (const [n, g] of Object.entries(gruppen)) g.visible = n === name;
    renderer.render(szene, cam);
    // stufenweise verkleinern
    let q = renderer.domElement;
    for (const k of [2, 1]) {
      const c = document.createElement('canvas'); c.width = BREITE * k; c.height = hoehe * k;
      const x = c.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
      x.drawImage(q, 0, 0, c.width, c.height); q = c;
    }
    let guete = 0.94, url;
    do { url = q.toDataURL('image/webp', guete); guete -= 0.02; } while (url.length * 0.75 > 108000 && guete > 0.5);
    bilder[name] = url;
    // mittlerer Abstand, flächengewichtet
    let s = 0, w = 0;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (const m of gruppen[name].children) {
      const P = m.geometry.attributes.position, I = m.geometry.index.array;
      for (let i = 0; i < I.length; i += 3) {
        a.fromBufferAttribute(P, I[i]).applyMatrix4(m.matrixWorld);
        b.fromBufferAttribute(P, I[i + 1]).applyMatrix4(m.matrixWorld);
        c.fromBufferAttribute(P, I[i + 2]).applyMatrix4(m.matrixWorld);
        const fl = b.clone().sub(a).cross(c.clone().sub(a)).length();
        s += fl * a.add(b).add(c).divideScalar(3).distanceTo(cam.position); w += fl;
      }
    }
    info.ebenen[name] = { datei: `fernglas-${name}.webp`, abstand: +(s / w).toFixed(2), webp_guete: +(guete + 0.02).toFixed(2) };
  }
  info.okulare = oeffnungen.map((o, i) => {
    const pkt = [];
    for (let k = 0; k < 72; k++) {
      const w = k / 72 * Math.PI * 2;
      const v = new THREE.Vector3(o.x + o.r * Math.cos(w), o.y + o.r * Math.sin(w), o.z).project(cam);
      pkt.push([(v.x + 1) / 2 * BREITE, (1 - v.y) / 2 * hoehe]);
    }
    const mx = pkt.reduce((a, p) => a + p[0], 0) / 72, my = pkt.reduce((a, p) => a + p[1], 0) / 72;
    const r = pkt.reduce((a, p) => a + Math.hypot(p[0] - mx, p[1] - my), 0) / 72;
    return { seite: i ? 'rechts' : 'links', x: +mx.toFixed(1), y: +my.toFixed(1), radius: +r.toFixed(1) };
  });
  window.ergebnis = { bilder, info };
}
los().catch(e => { window.fehler = e.stack; });
