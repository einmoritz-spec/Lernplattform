/* Pfeifente. Erpel: rostroter runder Kopf mit gelber Stirn, kurzer blaugrauer Schnabel mit schwarzer Spitze, rosabraune Brust, hellgraue Flanken, weißes Flügelfeld, weißer Fleck vor schwarzem Heck.
   Kleider: "" Erpel, "w" Weibchen (rostbraun, weißer Bauch), "schlicht" Erpel im Schlichtkleid (dunkel rotbraun, weißes Flügelfeld bleibt) */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), schwimmer = require("./_schwimmer.js"), G = require("./_gruendel2.js");
module.exports = kleid => {
const erpel = !kleid, schl = kleid === "schlicht";
function farbeE(o) {
  const { teil, x, y, u, v, z, r, p } = o;
  if (teil === "kopf" || teil === "hals" && y > -5) {
    /* gelbe Stirn: Keil vom Schnabel über den Scheitel */
    const stirn = auf(-.25, .25, y - 1.15 - .7 * Math.max(0, -x - .2) + (r - .5) * .3) * auf(-3.2, -2.2, x);
    const vorn = auf(1.2, 2.2, x) * auf(-.2, .5, y);
    let c = V.mi([78, 34, 26], [98, 44, 30], z); c = V.mi(c, V.mi([232, 190, 100], [240, 212, 140], z), Math.max(stirn, vorn)); if (x > -.8 && x < 1 && Math.abs(y) < 1 ) c = V.mi(c, [70, 36, 28], .5);
    return { c, typ: 0, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) };
  }
  if (teil === "buerzel") return { c: V.mi([142, 144, 150], [152, 154, 158], z), typ: 0, franse: .4, breit: .42, heb: .05 };
  if (teil === "steiss" || u < 1.3 && v < .45) return { c: V.mi([16, 17, 20], [28, 30, 34], z), typ: 0, franse: .35, breit: .42, heb: .06 };
  if (teil === "hose") return { c: V.mi([214, 208, 200], [190, 184, 176], z), franse: .7, breit: .34, heb: .16, typ: 0 };
  if (teil === "hals" || u - .4 * v > 4.9) return { c: V.mi([140, 116, 114], [156, 130, 126], z), typ: 0, rand: [166, 148, 144], randb: .1, franse: .5, breit: .42, heb: .1 };
  if (v < -.62) return { c: V.mi([232, 228, 220], [244, 242, 236], z), typ: 0, franse: .5, breit: .42, heb: .06 };
  const weiss = auf(2.5, 2.1, u) * auf(.3, -.1, v);
  if (weiss > .5) return { c: [238, 236, 230], typ: 0, franse: .5, breit: .42, heb: .06 };
  return { c: V.mi([158, 160, 166], [180, 180, 182], z), typ: 2, mc: [112, 114, 122], w: 7, franse: .5, breit: .40, heb: .05 };
}
const HE = schl ? [88, 50, 36] : [132, 90, 66], SA = schl ? [112, 74, 54] : [160, 120, 92], DU = [64, 40, 30];
const farbeW = G.weibchen({ HE, SA, DU, BAUCH: [232, 226, 214], kopf: ({ x, y, z }) => { const auge = auf(1.7, .7, Math.hypot(x * .7, y));
  const c = V.mi(V.mi(schl ? [92, 46, 34] : [122, 92, 74], schl ? [108, 60, 42] : [144, 112, 90], z), DU, auge * .65); return { c, typ: 1, mc: DU, w: 1.0, franse: .7, breit: .2, heb: .1, kehle: auf(-1.2, -2.2, y) }; } }, { V, auf, mi });
/* weibliche Flanke fast einfarbig */
const farbeW2 = o => { const f = farbeW(o); if (o.teil === "unten" && o.v > -.55) return { ...f, c: V.mi(HE, SA, o.z * .6), typ: 0, randb: .08 }; return f; };
const schnabelfarbe = ({ t, h, w }) => t > .80 || t > .6 && h > .9 && w < .2 ? [28, 28, 32] : V.mi([146, 166, 184], [170, 188, 204], h * .6);
const decke = erpel || schl;
const glsl = G.glsl({ HS: [82, 74, 68], RU: erpel ? [122, 124, 130] : [86, 66, 52], RA: erpel ? [172, 172, 170] : [180, 154, 126], GR: [136, 138, 144], DU: [34, 30, 30], DE: decke ? [236, 234, 228] : [128, 108, 90], SP: [24, 78, 52] }, {
  arm: `float sp=smoothstep(2.5,3.5,i);c=mix(HS,SP,sp);c=mix(c,SZ,smoothstep(.78,.82,y)*sp);`,
  schirm: erpel ? `c=mix(SZ,WE,smoothstep(.55,.65,ax));c=mix(c,RU,step(6.5,g)*.6);` : `c=mix(DU*1.2,RA,smoothstep(.6,.95,r));`,
  schulter: erpel ? `c=mix(RU,RA,smoothstep(-.3,.7,sin(y*vL*8.+ax*ax*5.+z*6.))*.55);c=mix(c,DU,smoothstep(.12,.03,ax)*.35);c=mix(c,WE,step(3.6,i)*step(i,4.4)*(1.-falt));` : `c=mix(RU*1.05,DU,h1*.7);c=mix(c,RA,smoothstep(.72,.9,kr));`,
  buerzel: erpel ? `c=mix(RU,SZ,.25);` : `c=mix(RU,RA,smoothstep(.7,.9,kr));`,
  /* angelegt grau, weiß nur der schmale Rand unten am Flügelbug, offen das große weiße Feld */
  gross: decke ? `c=mix(mix(GR,WE,step(i,2.5)),mix(DE,SZ,smoothstep(.82,.86,y)),falt);` : `c=mix(DE,WE,smoothstep(.8,.86,y)*.8);`,
  decken: decke ? `c=mix(mix(GR*(.95+.1*h1),WE,step(i,2.5)),DE*(1.-.08*h1),falt);` : `c=mix(DE,DE*1.15,h1);c=mix(c,RA,smoothstep(.75,.95,kr)*.55);`,
  schwanz: erpel ? `c=mix(RU,SZ,smoothstep(.5,2.5,3.-i)*.3);c=mix(c,SZ,smoothstep(.55,.9,y)*.5);` : `c=mix(RU,RA,smoothstep(.55,.85,r));`
});
return { name: "Pfeifente", laenge_cm: 49, spannweite_cm: 80, mcm: 0.1878,
  ...schwimmer({ farbe: erpel ? farbeE : farbeW2, schnabelfarbe, lippe: [30, 30, 34], gruendelt: true, saat: 12, laenge: G.kanten(...(erpel ? [1.3, 2.3, 4.9] : [])), beinfarbe: [96, 92, 90], spann: 44, arm: .82, schwanz: 10.5, stufe: .2, iris: [70, 40, 24],
    kopfmitte: [13.3, 29.3], halsdick: 1.08, kopfkugeln: [{ m: [7.4, 34.8, 0], r: [2.9, 2.7, 2.6], w: 0 }, { m: [5.2, 34.3, 0], r: [3.0, 2.6, 2.5], w: 0 }],
    schnabelform: { lang: 5.0, kante: [[0, 0], [.35, -.55], [.75, -.95], [1, -1.2]], oben: [[0, 2.1], [.2, 1.6], [.45, 1.0], [.7, .68], [.9, .5], [1, .36]], breit: [[0, 1.3], [.3, 1.15], [.6, 1.12], [.82, 1.05], [1, .7]] },
    ...(erpel ? {} : { kopf: .95, breit: .96 }), gewichte: { tauchen: 0 } }, kleid),
  glsl };
};
