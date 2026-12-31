/* Spießente. Erpel: langer schlanker Hals, schokoladenbrauner Kopf, weiße Brust mit weißem Streif den Hals hinauf, graue Flanken, lange schwarz-helle Schulterfedern, rahmgelber Fleck vor schwarzem Heck, lange Schwanzspieße.
   Kleider: "" Erpel (66 cm mit Spieß, 56 cm entsprechen 54 Einheiten), "w" Weibchen, "schlicht" Erpel im Schlichtkleid */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel2.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht", BEZUG = 56;
function farbeE({ teil, x, y, u, v, z, r }) {
  if (teil === "kopf" || teil === "hals") {
    /* v: auf dem Hals 1 Nacken, -1 Vorderhals. Weiß vorn, braun die Seite, dazwischen ein schmaler weißer Streif bis hinter den Kopf */
    const vorn = y < -3.0 ? auf(.05, -.15, v - auf(-6, -9, y) * .6) : 0, streif = y < -.4 && x < -1.0 ? auf(.2, .08, Math.abs(v - .48)) * auf(-.4, -1.4, y) : 0;
    const kehle = teil === "kopf" && y < -3.0 && x > -1 ? 0 : 1;
    if (Math.max(vorn * kehle, streif) > .5) return { c: [240, 238, 232], typ: 0, franse: .5, breit: .26, heb: .08 };
    let c = V.mi([58, 40, 32], [78, 56, 42], z); if (v > .55 && y < -1) c = [34, 28, 28];
    return { c, typ: 0, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "steiss" || teil === "buerzel" && v > -.2 && u < .6 || u < 1.2 && v < .5) return { c: V.mi([16, 17, 20], [28, 30, 34], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (u + (r - .5) * .35 - .5 * v > 5.0) return { c: V.mi([236, 234, 228], [246, 244, 240], z), typ: 0, franse: .5, breit: .42, heb: .1 };
  if (teil === "ruecken") return { c: V.mi([124, 122, 122], [106, 104, 104], z), typ: 2, mc: [70, 68, 70], w: 6, franse: .35, breit: .42, heb: .1 };
  if (teil === "hose") return { c: V.mi([222, 218, 208], [200, 196, 188], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  if (u < 2.2 && v < .25) return { c: V.mi([232, 210, 164], [240, 224, 184], z), typ: 0, franse: .5, breit: .42, heb: .06 };
  if (v < -.62) return { c: V.mi([232, 228, 220], [244, 242, 236], z), typ: 0, franse: .5, breit: .42, heb: .06 };
  return { c: V.mi([158, 156, 154], [176, 174, 170], z), typ: 2, mc: [112, 110, 110], w: 7, franse: .5, breit: .40, heb: .05 };
}
const HE = schl ? [130, 112, 96] : [170, 140, 108], SA = schl ? [170, 156, 138] : [208, 184, 148];
const farbeW = G.weibchen({ HE, SA, DU: [66, 50, 38], BAUCH: [228, 220, 204], kopf: ({ y, x, z }) => { const scheitel = auf(.9, 1.9, y + .08 * x);
  const c = V.mi(V.mi(schl ? [132, 100, 80] : [172, 136, 104], schl ? [150, 122, 100] : [196, 162, 126], z), [100, 70, 48], scheitel * .8); return { c, typ: 1, mc: [110, 80, 58], w: .8, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) }; } }, { V, auf, mi });
/* Schnabel: blaugrau, Mitte und Spitze schwarz */
const schnabelfarbe = erpel || schl ? ({ t, h, w }) => t > .9 || h > .62 && w < .42 ? [30, 30, 34] : V.mi([142, 164, 186], [160, 180, 200], h) : ({ t, h }) => V.mi([66, 70, 80], [108, 114, 124], auf(.7, .3, h) * .6);
const glsl = G.glsl({ HS: [92, 82, 74], RU: erpel ? [132, 130, 128] : [92, 74, 58], RA: erpel ? [222, 214, 194] : [204, 178, 140], DU: [26, 24, 26], DE: erpel ? [134, 130, 128] : [122, 104, 88], SP: erpel ? [30, 74, 58] : [80, 60, 44], ZI: [172, 100, 56] }, {
  arm: `float sp=smoothstep(1.5,2.5,i);c=mix(HS,SP,sp);c=mix(c,SZ,smoothstep(.76,.8,y)*sp);c=mix(c,WE,smoothstep(.88,.92,y)*sp);`,
  schirm: erpel ? `c=mix(SZ,RA,smoothstep(.42,.55,r));` : `c=mix(RU,RA,smoothstep(.55,.95,r));c=mix(c,DU,smoothstep(.4,.1,ax)*.5);`,
  schulter: erpel ? `c=mix(SZ,mix(RA,RU,.3),smoothstep(.45,.6,r));c=mix(RU,c,smoothstep(.6,1.4,i));` : `c=mix(RU,DU*1.6,h1*.6);c=mix(c,RA,smoothstep(.72,.9,kr));`,
  buerzel: erpel ? `c=mix(RU,SZ,.35);` : `c=mix(RU,RA,smoothstep(.7,.9,kr));`,
  gross: erpel ? `c=mix(DE,ZI,smoothstep(.72,.78,y));` : `c=mix(DE,WE,smoothstep(.82,.88,y)*.8);`,
  decken: `c=mix(DE,DE*1.16,h1);c=mix(c,RA,smoothstep(.75,.95,kr)*${erpel ? ".2" : ".5"});`,
  schwanz: erpel ? `c=i<.5?SZ:mix(DE,WE,smoothstep(.55,.9,r)*.6);` : `c=mix(RU*1.1,RA,smoothstep(.55,.85,r));`
});
/* die Spieße am Ansatz breiter */
const spiesse = a => { if (erpel) for (const f of a.sw.federn) if (f.k === 0) f.B *= 1.6; return a; };
const len = erpel ? { laenge_cm: 66, bezug_cm: BEZUG } : { laenge_cm: 56 };
return { name: "Spießente", ...len, spannweite_cm: 88, mcm: 0.1823,
  ...spiesse(schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, lippe: [30, 30, 34], schwanzrichtung: erpel ? [-.95, .31] : [-.985, .17], gruendelt: true, saat: 13, ...(erpel ? { schulter: 1.1, laenge: ({ l, u, v, kopf, L }) => u > 5.6 && l[1] < 34 && l[0] < 8 && (Math.abs(v - .48) < .28 || Math.abs(v + .05) < .25) ? Math.min(L, .65) : G.kanten(1.2, 2.2, 5)({ u, v, kopf, L }) } : {}), beinfarbe: [100, 98, 98], spann: erpel ? 42.4 : 42.4, arm: .80, iris: [52, 30, 20],
    kopfmitte: [15.4, 33.0], halsdick: .84, sk: { HALS_LANG: true }, kopf: erpel ? .9 : .87, schwanz: 10.5, stufe: .22, spiess: erpel ? 9.5 : 1.8, ...(erpel ? {} : { breit: .95 }),
    achse: [[-14.5, 14.4, 1.7, 2.3, 2.7], [-11.2, 13.9, 3.5, 4.2, 4.8], [-6.6, 13.5, 5.6, 6.5, 6.9], [-1, 13.6, 6.8, 7.6, 7.9], [4.6, 14.6, 6.8, 7.7, 7.6], [9.4, 17.4, 5.3, 6.2, 6.0], [12.4, 22.2, 2.9, 3.2, 3.2], [14.1, 27.6, 1.95, 2.05, 2.05]],
    schnabelform: { lang: 6.6, breit: [[0, 1.2], [.3, 1.1], [.6, 1.2], [.82, 1.3], [1, 1.15]] }, gewichte: { tauchen: 0 } }, kleid)),
  glsl };
};
