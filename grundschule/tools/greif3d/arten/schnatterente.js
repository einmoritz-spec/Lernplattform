/* Schnatterente. Erpel: grau mit feiner Wellung, braungrauer gesprenkelter Kopf, schwarzes Heck, weißer Spiegel, kastanienbraune Decken, schwarzer Schnabel.
   Kleider: "" Erpel, "w" Weibchen (braun gesprenkelt, weißer Spiegel, orange Schnabelseiten), "schlicht" Erpel im Schlichtkleid */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel2.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
const kopfF = (HE, SA, DU) => ({ x, y, z }) => { const scheitel = auf(.45, 1.35, y + .08 * x), strich = auf(.75, .3, Math.abs(y + .05 - .10 * x)) * (x < 2.6 && x > -4.5 ? 1 : 0);
  const c = V.mi(V.mi(HE, SA, z), DU, Math.max(scheitel * .9, strich * .75)); return { c, typ: 1, mc: DU, w: 1.1, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) }; };
function farbeE(o) {
  const { teil, x, y, u, v, z, r, q } = o;
  if (teil === "kopf" || teil === "hals" && y > -5) return kopfF([160, 146, 130], [180, 166, 150], [74, 58, 46])(o);
  if (teil === "steiss" || teil === "buerzel" || u < 1.45 && v < .5) return { c: V.mi([16, 17, 20], [28, 30, 34], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "ruecken") return { c: V.mi([96, 86, 78], [72, 64, 58], z), rand: [138, 124, 108], randb: .14, typ: 2, mc: [60, 54, 48], w: 5, franse: .35, breit: .42, heb: .1 };
  if (teil === "hose") return { c: V.mi([150, 146, 138], [122, 118, 110], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  const brust = auf(4.3, 5.0, u);
  if (brust > .5) return { c: V.mi([58, 56, 56], [78, 74, 72], z), typ: 2, mc: [176, 170, 160], w: 2.3, franse: .25, breit: .48, heb: .08 };
  const bauch = auf(-.6, -.9, v);
  return { c: V.mi(V.mi([112, 110, 106], [128, 124, 118], z), [196, 192, 182], bauch), typ: 2, mc: V.mi([76, 74, 72], [170, 166, 158], bauch), w: 6, franse: .55, breit: .40, heb: .05 };
}
const kopfW = kopfF(schl ? [146, 128, 108] : [176, 150, 118], schl ? [172, 156, 136] : [202, 176, 140], [70, 52, 38]);
const farbeW = G.weibchen({ HE: schl ? [128, 110, 92] : [160, 126, 90], SA: schl ? [170, 154, 132] : [202, 172, 132], DU: [58, 44, 34], BAUCH: [226, 218, 200], kopf: kopfW }, { V, auf, mi });
const schnabelfarbe = erpel ? ({ t, h, w }) => V.mi([34, 34, 36], [52, 50, 50], h * .5) : ({ t, h, w }) => { const oran = auf(.35, .65, w) * auf(.95, .75, t) * auf(.05, .2, t); return V.mi([54, 46, 42], [218, 126, 44], oran); };
const glsl = G.glsl({ HS: [84, 76, 70], RU: erpel ? [82, 78, 76] : [78, 60, 46], RA: erpel ? [120, 112, 100] : [186, 156, 116], DU: [50, 40, 32], DE: erpel ? [98, 94, 90] : [104, 88, 74], KA: erpel ? [120, 62, 40] : [116, 90, 70], TE: erpel ? [142, 138, 132] : [84, 66, 50] }, {
  arm: `float w=smoothstep(2.5,3.5,i);c=mix(HS*.9,WE,w);c=mix(c,SZ,(1.-w)*smoothstep(1.5,2.5,i)*.9);c=mix(c,SZ,w*smoothstep(.93,.97,y));`,
  schirm: `c=mix(TE,RA,smoothstep(.6,.95,r)*.6);c=mix(c,DU,smoothstep(.4,.1,ax)*.3);`,
  schulter: erpel ? `c=mix(RU,RA*.95,smoothstep(.45,.9,r)+.3*h1-.15);c=mix(c,DU,smoothstep(.35,.1,ax)*.6);` : `c=mix(RU,DU,h1*.6);c=mix(c,RA,smoothstep(.75,.92,kr));`,
  buerzel: erpel ? `c=SZ*1.3;` : `c=mix(RU,RA,smoothstep(.7,.9,kr));`,
  gross: `c=mix(SZ*1.3,DE,${erpel ? "0." : ".5"});c=mix(c,WE,smoothstep(.90,.94,y)*.7);`,
  decken: erpel ? `c=mix(DE,KA,step(2.5,ar)*step(ar,6.5));c=mix(c,c*1.15,h1);c=mix(c,RA,smoothstep(.75,.95,kr)*.25);` : `c=mix(DE,DE*1.18,h1);c=mix(c,RA,smoothstep(.75,.95,kr)*.55);`,
  schwanz: erpel ? `c=mix(DE*1.15,WE*.8,smoothstep(.6,.95,r)*.5);` : `c=mix(RU*1.1,RA,smoothstep(.55,.85,r));`
});
return { name: "Schnatterente", laenge_cm: 51, spannweite_cm: 88, mcm: 0.17,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW, schnabelfarbe, lippe: erpel ? [30, 30, 32] : [120, 76, 40], gruendelt: true, saat: 11, beinfarbe: [222, 150, 40], spann: 45, arm: .86, kopfmitte: [14.0, 29.9], kopfkugeln: [{ m: [6.6, 34.4, 0], r: [2.8, 2.4, 2.4], w: 0 }],
    schnabelform: { lang: 6.4, oben: [[0, 2.55], [.15, 2.2], [.38, 1.38], [.62, .82], [.85, .58], [1, .4]], unten: [[0, 1.1], [.3, .74], [.7, .42], [1, .24]] }, laenge: G.kanten(...(erpel ? [1.45, 4.6] : [])), ...(erpel ? { kopf: .97 } : { kopf: .92, breit: .96 }), gewichte: { tauchen: 0 } }, kleid),
  glsl };
};
