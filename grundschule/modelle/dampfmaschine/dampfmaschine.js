/* 3D-Modell „Dampfmaschine“, läuft und lässt sich zerlegen. Betrachter: ../zerleg/zerleg.js, Herkunft und Änderungen: QUELLEN.md */
import { zerleg } from "../zerleg/zerleg.js";
import { GANG } from "./gang.js";

const teil = (t, a, w, mehr) => ({ t, a, w, ...mehr });
const FEST = { fest: true };   // beim Einsetzen schon da, sonst wären es am Handy zu viele kleine Teile
const TEILE = {
  zylinder: teil("Zylinder", "der", [-230, 60, 60]), kolben: teil("Kolben", "der", [-130, 210, 60]), gestaenge: teil("Gestänge", "das", [-190, 190, 0]), balancier: teil("Balancier", "der", [0, 230, 0]),
  pleuel: teil("Pleuelstange", "die", [330, 90, 120]), kurbel: teil("Kurbel", "die", [230, -120, 240]), schwungrad: teil("Schwungrad", "das", [430, 0, -40]),
  steuerung: teil("Steuerung", "die", [-400, 0, 0]), hahn: teil("Dampfhahn", "der", [-330, -70, 60], FEST),
  kondensator: teil("Kondensator", "der", [-210, -190, 60], FEST), luftpumpe: teil("Luftpumpe", "die", [-70, -210, 120], FEST), speisepumpe: teil("Speisepumpe", "die", [60, -230, 120], FEST), kaltwasser: teil("Kaltwasserpumpe", "die", [190, -210, 120], FEST),
  gestell: teil("Gestell", "das", [0, 0, -330], FEST),
};
const DAMPF = ["zylinder", "kolben", "gestaenge", "steuerung", "hahn", "kondensator", "luftpumpe", "speisepumpe", "kaltwasser"];

/* Dampf im Zylinder: rötlich drückt er frisch aus dem Kessel, bläulich strömt er verbraucht zum Kondensator. Dazu Wasser in den Gefäßen. Maße in dm wie im Betrachter */
const RAD = .272, KW = -2.89, KZ = .49, OBEN = 4.07, UNTEN = 2.3, HOEHE = .16;
function dampf(T, teile) {
  const weg = [], alles = [], form = new T.CylinderGeometry(1, 1, 1, 40, 1); form.translate(0, .5, 0); weg.push(form);
  const stoff = (farbe, dicht, wallen) => { const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { f: { value: new T.Color(farbe) }, d: { value: dicht }, z: { value: 0 }, w: { value: wallen } },
    vertexShader: "varying vec3 p, n, b; void main(){ vec4 q = modelMatrix * vec4(position, 1.); p = q.xyz; n = normalize(normalMatrix * normal); vec4 v = viewMatrix * q; b = -v.xyz; gl_Position = projectionMatrix * v; }",
    fragmentShader: `varying vec3 p, n, b; uniform vec3 f; uniform float d, z, w;
      float zf(vec3 q){ q = fract(q * .3183 + .1); q *= 17.; return fract(q.x * q.y * q.z * (q.x + q.y + q.z)); }
      float r(vec3 x){ vec3 i = floor(x), t = fract(x); t = t * t * (3. - 2. * t); return mix(mix(mix(zf(i), zf(i + vec3(1,0,0)), t.x), mix(zf(i + vec3(0,1,0)), zf(i + vec3(1,1,0)), t.x), t.y), mix(mix(zf(i + vec3(0,0,1)), zf(i + vec3(1,0,1)), t.x), mix(zf(i + vec3(0,1,1)), zf(i + vec3(1,1,1)), t.x), t.y), t.z); }
      void main(){ float k = r(p * 7. + vec3(0., -z * 1.6, z * .5)) * .65 + r(p * 15. + vec3(z, z * -2.2, 0.)) * .35, rand = abs(dot(normalize(n), normalize(b)));
        gl_FragColor = vec4(f * (.8 + .5 * k * w), d * mix(1., .25 + 1.5 * k * k * 1.6, w) * (.45 + .55 * rand));
        #include <colorspace_fragment>
      }` }); weg.push(m); return m; };
  const fuelle = (id, m, x, z, r, y, h) => { const o = new T.Mesh(form, m); o.position.set(x, y, z); o.scale.set(r, h, r); o.renderOrder = 3; teile.get(id).g.add(o); alles.push(o); return o; };
  const heiss = stoff(0xff7a45, .62, 1), kalt = stoff(0x7fb4ff, .3, 1), nebel = stoff(0x9cc4ff, .3, 1), wasser = stoff(0x3f8fe0, .5, 0);
  const oben = fuelle("zylinder", heiss, KW, KZ, RAD, 3, 1), unten = fuelle("zylinder", kalt, KW, KZ, RAD, 2, 1);
  fuelle("kondensator", nebel, KW, KZ, RAD, .82, .95); fuelle("kondensator", wasser, KW, KZ, RAD, .55, .27); fuelle("luftpumpe", wasser, -1.65, KZ, RAD, .55, .42); fuelle("speisepumpe", wasser, -.73, KZ, .4, .5, .62); fuelle("kaltwasser", wasser, .885, KZ, .46, .56, .78);
  const kolben = teile.get("kolben"), scheibe = kolben.netze.reduce((a, b) => b.geometry.boundingBox.max.x - b.geometry.boundingBox.min.x > a.geometry.boundingBox.max.x - a.geometry.boundingBox.min.x ? b : a), boden = scheibe.geometry.boundingBox.min.y;
  const y = p => { const c = GANG[scheibe.userData.gang - 1].y, t = p * 2 * Math.PI; let s = c[0]; for (let k = 1; 2 * k < c.length; k++) s += c[2 * k - 1] * Math.cos(k * t) + c[2 * k] * Math.sin(k * t); return s; };
  return {
    stelle(phase, uhr) {
      const u = boden + y(phase), hoch = y(phase + .004) > y(phase - .004); for (const m of [heiss, kalt, nebel]) m.uniforms.z.value = uhr / 1000;
      unten.position.y = UNTEN; unten.scale.y = Math.max(.001, u - UNTEN); oben.position.y = u + HOEHE; oben.scale.y = Math.max(.001, OBEN - u - HOEHE); oben.material = hoch ? kalt : heiss; unten.material = hoch ? heiss : kalt;
      /* ohne Kolben oder mit herausgenommenem Zylinder drückt kein Dampf */
      const drin = [kolben, teile.get("zylinder")].every(x => !x.los && x.an < .5); oben.visible = oben.userData.soll = unten.visible = unten.userData.soll = drin;
    },
    zeigt(an) { for (const o of alles) o.visible = an && o.userData.soll !== false; }, weg() { weg.forEach(x => x.dispose()); },
  };
}
const PLAN = {
  titel: "Dampfmaschine", dateien: [new URL("dampfmaschine.bin", import.meta.url).href], teile: TEILE, gang: GANG, ms: 5200, dazu: dampf,
  ansichten: [{ k: "maschine", t: "Maschine", teile: Object.keys(TEILE), az: 22, ho: 9, setzen: true }, { k: "dampf", t: "Dampf", teile: DAMPF, geist: Object.keys(TEILE).filter(k => !DAMPF.includes(k)), rand: [], az: 14, ho: 6 }],
  info: `<p>Tippe ein Teil an, um es herauszunehmen oder wieder einzusetzen.</p><p>Rötlich ist der heiße Dampf aus dem Kessel. Er drückt den Kolben abwechselnd nach unten und nach oben. Bläulich ist der verbrauchte Dampf. Er strömt in den Kondensator und wird dort zu Wasser. Balancier, Pleuelstange und Kurbel machen aus dem Auf und Ab eine Drehung.</p><p>Es ist ein Lehrmodell nach James Watt, gebaut um 1835 von Eugène Bourdon in Paris. Der Dampfkessel fehlt. Dampf, Wasser und ihre Farben sind ergänzt.</p>
    <p>Nach „<a href="https://sketchfab.com/3d-models/model-of-the-watt-steam-engine-with-animation-36e57c231b6546b7bdd19bf4dba8063d" target="_blank" rel="noopener">Model of the Watt Steam Engine</a>“ von Virtual Museums of Małopolska (3D-Modell: Stanisław Ogarek, Original: Museum der Jagiellonen-Universität Krakau), CC BY 4.0. Verkleinert und bearbeitet.</p>`,
};
export const dampfmaschine = (feld, wahl) => zerleg(feld, PLAN, wahl);
