/* Hohltaube. Gemeinsames Gerüst in _tauben.js. Kompakt und kurzschwänzig, ganz blaugrau ohne Weiß, dunkles Auge, grün glänzender Halsfleck,
   zwei kurze schwarze Flügelbinden, schwarze Schwanzendbinde, heller Schnabel mit gelblicher Spitze */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taube = require("./_tauben.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const KOPF0 = [97, 110, 135], KOPF1 = [105, 119, 143], GRUEN = [56, 112, 98], VIOLETT = [118, 98, 142], BRUST = [136, 128, 144];
const glatt = (c, extra = {}) => ({ c, typ: 0, randb: 0, franse: .45, breit: .4, heb: .08, ...extra });
const kopffarbe = ({ y, z }) => glatt(V.mi(KOPF0, KOPF1, z), { franse: .75, breit: .28, heb: .05, kehle: auf(-.5, -1.8, y) });
/* nur ein grün-violett glänzender Fleck an der Halsseite */
function hals(p, z, r) {
  if (p[0] < 4.5 || p[0] > 12.5) return null;
  const dx = p[0] - 9.0, dy = p[1] - 18.2, a = dx * .9 - dy * .44, b = dx * .44 + dy * .9, d = (a / 2.4) ** 2 + (b / 1.5) ** 2;
  if (d < 1 + (r - .5) * .4) return glatt(V.mi(GRUEN, z > .76 ? VIOLETT : [78, 112, 124], z), { breit: .36, randb: .3, rand: [46, 76, 82], kehle: .9 });
  if (d < 1.9 && r > .5) return glatt(V.mi(VIOLETT, KOPF0, .5), { breit: .36, kehle: .8 });
  return null;
}
const ruecken = ({ z }) => glatt(V.mi([112, 123, 144], [122, 133, 154], z), { franse: .35, randb: .06, rand: [96, 106, 126] });
/* Brust weinrötlich grau überhaucht, sonst hell blaugrau */
const unten = ({ u, z, v, r }) => {
  const brust = auf(2.8, 4.8, u + (r - .5) * .8 - .5 * v) * auf(6.8, 5.8, u);
  let c = V.mi(V.mi([126, 138, 160], [134, 146, 168], z), V.mi(BRUST, [144, 134, 150], z), brust); c = V.mi(c, KOPF0, auf(5.8, 7.0, u));
  return glatt(c, { franse: .65, breit: .34, kehle: auf(5.0, 6.8, u) });
};
const hose = ({ z }) => glatt(V.mi([134, 144, 164], [146, 156, 176], z), { franse: 1, breit: .26, heb: .15 });
const steiss = ({ z }) => glatt(V.mi([124, 136, 158], [134, 146, 168], z), { franse: .7, breit: .34 });
const buerzel = ({ z }) => glatt(V.mi([128, 141, 164], [138, 151, 174], z), { franse: .4, breit: .34, heb: .05 });
const GLSL = {
  konst: `const vec3 DG=vec3(.150,.178,.240),HL=vec3(.200,.232,.305),HS_=vec3(.042,.048,.066),AS_=vec3(.105,.125,.175),SW=vec3(.010,.012,.018),UG=vec3(.20,.235,.31),SG=vec3(.19,.22,.30);`,
  muster: `
  if(g<.5){/* Handschwingen schwarzgrau, außen am Ansatz blaugrau */
    c=mix(HS_,HS_*1.5,hs(vec2(z,2.)));c=mix(c,AS_,(1.-smoothstep(.2,.55,y))*.7);if(un)c=mix(UG*.9,HS_*1.4,smoothstep(.45,.8,y));}
  else if(g<1.5||g>5.5){/* Armschwingen: grau mit schwarzem Ende, die inneren mit der zweiten Binde */
    c=mix(AS_,mix(HS_*1.3,SW*1.8,falt),smoothstep(.80,.95,y));
    if(!un&&i>6.5){c=mix(SG,HS_,smoothstep(.86,.98,y)*.8);c=mix(c,SW,smoothstep(.56,.60,y)*(1.-smoothstep(.72,.76,y)));}
    if(un)c=mix(UG,HS_*1.4,smoothstep(.55,.8,y));}
  else if(g<2.5){/* Decken hell blaugrau, erste schwarze Binde auf den inneren großen Decken */
    c=mix(HL,HL*1.1,hs(vec2(z,3.)));c=mix(c,DG,.5*hs(vec2(z,9.)));
    if(ar>4.5&&ar<5.5)c=mix(DG,DG*1.15,hs(vec2(z,3.)));
    else if(ar<2.5&&i>3.5)c=mix(c,SW,smoothstep(.55,.60,y)*(1.-smoothstep(.84,.90,y)));}
  else if(g<3.5){c=mix(UG,UG*1.15,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: blaugrau mit breitem schwarzem Ende */
    float t=y;c=mix(DG,DG*.75,smoothstep(.3,.66,t));if(un){c=mix(HS_*1.6,UG,smoothstep(.34,.46,t));}c=mix(c,SW,smoothstep(.67,.71,t));}
  else if(g<5.5)c=un?UG:HS_*1.4;
`,
  schaft: [.04, .045, .06], bauch: [.22, .25, .32], lid: [[.20, .21, .24], [.30, .31, .34]], glanz: [.55, .65, .85], hornglanz: .2,
  rund: [.45, .50, .55, .55, .50, .50], kerbe: [.20, .20, .20, .25, .25], atem: [20, 13]
};
return Object.assign(taube({ kopffarbe, hals, ruecken, unten, hose, steiss, buerzel, saat: 2,
  kopf: .98, breit: .96, schwanz: 15.5, spann: 52,
  auge: .64, iris: [52, 30, 24], pupille: .66, ring: [132, 138, 152], augeextra: { glanz: 1 },
  rosa: [200, 132, 134], spitz: [222, 190, 128], wachs: [226, 214, 212],
  gewichte: { rufen: 1.6, lauern: 1 },
}, kleid), { name: "Hohltaube", laenge_cm: 32, spannweite_cm: 63, mcm: .3415, glsl: GLSL });
};
