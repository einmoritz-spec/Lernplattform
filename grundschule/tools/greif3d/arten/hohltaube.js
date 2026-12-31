/* Hohltaube. Gemeinsames Gerüst in _tauben.js. Kompakt und kurzschwänzig, ganz blaugrau ohne Weiß, dunkles Auge, grün glänzender Halsfleck,
   zwei kurze schwarze Flügelbinden, schwarze Schwanzendbinde, heller Schnabel mit gelblicher Spitze */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taube = require("./_tauben.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const KOPF0 = [112, 123, 143], KOPF1 = [120, 131, 151], GRUEN = [68, 112, 101], VIOLETT = [117, 103, 132], BRUST = [143, 138, 152];
const glatt = (c, extra = {}) => ({ c, typ: 0, randb: 0, franse: .45, breit: .4, heb: .08, ...extra });
const kopffarbe = ({ y, z }) => glatt(V.mi(KOPF0, KOPF1, z), { franse: .75, breit: .28, heb: .05, kehle: auf(-.5, -1.8, y) });
/* nur ein grün-violett glänzender Fleck an der Halsseite */
function hals(p, z, r) {
  if (p[0] < 4.5 || p[0] > 12.5) return null;
  const dx = p[0] - 9.0, dy = p[1] - 18.2, a = dx * .9 - dy * .44, b = dx * .44 + dy * .9, d = (a / 2.4) ** 2 + (b / 1.5) ** 2;
  if (d < 1 + (r - .5) * .4) return glatt(V.mi(GRUEN, z > .76 ? VIOLETT : [86, 123, 136], z), { breit: .36, randb: .3, rand: [51, 84, 90], kehle: .9 });
  if (d < 1.9 && r > .5) return glatt(V.mi(VIOLETT, KOPF0, .5), { breit: .36, kehle: .8 });
  return null;
}
const ruecken = ({ z }) => glatt(V.mi([128, 139, 159], [136, 147, 167], z), { franse: .25, breit: .46, heb: .03 });
/* Brust weinrötlich grau überhaucht, sonst hell blaugrau */
const unten = ({ u, z, v, r }) => {
  const brust = auf(2.8, 4.8, u + (r - .5) * .8 - .5 * v) * auf(6.8, 5.8, u);
  let c = V.mi(V.mi([154, 166, 188], [162, 174, 195], z), V.mi(BRUST, [149, 144, 157], z), brust); c = V.mi(c, KOPF0, auf(5.8, 7.0, u));
  return glatt(c, { franse: .65, breit: .34, kehle: auf(5.0, 6.8, u) });
};
const hose = ({ z }) => glatt(V.mi([154, 167, 188], [162, 175, 196], z), { franse: 1, breit: .26, heb: .15 });
const steiss = ({ z }) => glatt(V.mi([145, 158, 181], [151, 164, 187], z), { franse: .3, breit: .48, heb: .02 });
const buerzel = ({ z }) => glatt(V.mi([149, 165, 190], [156, 172, 197], z), { franse: .4, breit: .34, heb: .05 });
const GLSL = {
  konst: `const vec3 DG=vec3(0.198,0.236,0.305),HL=vec3(0.268,0.306,0.378),HS_=vec3(0.052,0.059,0.081),AS_=vec3(0.148,0.175,0.232),SW=vec3(.010,.012,.018),UG=vec3(0.285,0.330,0.420),SG=vec3(0.245,0.290,0.375);`,
  muster: `
  if(g<.5){/* Handschwingen dunkel, außen am Ansatz blaugrau */
    c=mix(HS_,HS_*1.3,hs(vec2(z,2.)));c=mix(c,AS_,(1.-smoothstep(.2,.55,y))*.7);if(un)c=mix(UG*.9,HS_*1.4,smoothstep(.45,.8,y));}
  else if(g<1.5||g>5.5){/* Armschwingen: grau, zum Ende weich dunkler */
    c=mix(AS_,mix(AS_*.55,SW*1.8,falt),smoothstep(.70,.95,y));if(un)c=mix(UG,HS_*1.4,smoothstep(.55,.8,y));}
  else if(g<2.5){/* Decken ruhig blaugrau; die Marken (ar 9) sind die zwei kurzen schwarzen Binden */
    c=mix(HL,HL*1.05,hs(vec2(z,3.)));c=mix(c,DG,.3*hs(vec2(z,9.)));
    if(ar>4.5&&ar<5.5)c=mix(DG*1.05,DG*1.12,hs(vec2(z,3.)));
    if(ar>8.5)c=mix(HL,SW,smoothstep(.02,.16,y));}
  else if(g<3.5){c=mix(UG,UG*1.15,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: blaugrau mit breitem schwarzem Ende */
    float t=y;c=mix(DG,DG*.75,smoothstep(.3,.66,t));if(un){c=mix(HS_*1.6,UG,smoothstep(.34,.46,t));}c=mix(c,SW,smoothstep(.67,.71,t));}
  else if(g<5.5)c=un?UG:HS_*1.4;
`,
  schaft: [.09, .10, .12], bauch: [.30, .35, .46], lid: [[.20, .21, .24], [.30, .31, .34]], glanz: [.55, .65, .85], hornglanz: .2,
  rund: [.45, .50, .60, .55, .50, .60], kerbe: [.10, .10, .05, .15, .10], atem: [20, 13]
};
return Object.assign(taube({ kopffarbe, hals, ruecken, unten, hose, steiss, buerzel, saat: 2,
  kopf: .91, breit: .96, schwanz: 15.5, spann: 52,
  auge: .64, iris: [52, 30, 24], pupille: .66, ring: [132, 138, 152], augeextra: { glanz: 1 },
  rosa: [184, 126, 130], spitz: [206, 180, 130], wachs: [192, 180, 182], beinfarbe: [168, 108, 114],
  /* zwei kurze Binden hinten auf dem Flügel, quer zum Flügel */
  marken: [{ n: 5, von: [12.6, -.05], bis: [13.8, .5], L: 1.7, B: .62, h: .88, art: 9, OL: 4.2, offen: [[.55, .4], [.74, .7]], weit: 2.2 }, { n: 4, von: [17.4, -.15], bis: [18.4, .35], L: 1.6, B: .58, h: .88, art: 9, OL: 4.4, offen: [[.82, .25], [.97, .55]], weit: 2.2 }],
  gewichte: { rufen: 1.6, lauern: 1 },
}, kleid), { name: "Hohltaube", laenge_cm: 32, spannweite_cm: 63, mcm: .3415, glsl: GLSL });
};
