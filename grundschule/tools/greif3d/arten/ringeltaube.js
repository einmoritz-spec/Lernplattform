/* Ringeltaube. Gemeinsames Gerüst in _tauben.js. Größte Taube: blaugrauer Kopf, weißer Halsfleck unter grün-violettem Glanz, weinrote Brust,
   weißes Band quer über den Flügel (angelegt als weißer Rand), blassgelbes Auge, gelbe Schnabelspitze auf rosa Grund, schwarze Schwanzendbinde mit hellem Band davor */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taube = require("./_tauben.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const KOPF0 = [93, 98, 108], KOPF1 = [100, 106, 116], GRAU = [116, 123, 133], WEIN = [120, 106, 113], BLASS = [203, 198, 196];
const GRUEN = [72, 116, 102], VIOLETT = [120, 102, 129], WEISS = [238, 236, 228];
const glatt = (c, extra = {}) => ({ c, typ: 0, randb: 0, franse: .45, breit: .4, heb: .08, ...extra });
function kopffarbe({ y, z, x }) { return glatt(V.mi(KOPF0, KOPF1, z), { franse: .75, breit: .28, heb: .05, kehle: auf(-.5, -1.8, y) }); }
/* Halsseite: klar begrenzter weißer Fleck (schräges Oval), darüber nur ein matter grünlicher, darunter ein zarter violetter Schimmer */
const fleck = p => { const dx = p[0] - 9.0, dy = p[1] - 17.9, a = dx * .93 - dy * .37, b = dx * .37 + dy * .93; return [a, b, (a / 2.5) ** 2 + (b / 1.25) ** 2]; };
function hals(p, z, r) {
  if (Math.abs(p[2]) < .9 || p[0] < 4) return null;
  const [a, b, d] = fleck(p);
  if (d < 1) return glatt(V.mi(WEISS, [236, 234, 228], z), { franse: .15, breit: .5, heb: .02, kehle: .8 });
  if (b > .6 && b < 2.6 && a > -3 && a < 1.8) return glatt(V.mi(z > .7 ? VIOLETT : GRUEN, KOPF0, .25 + .55 * auf(1.6, 2.6, b) + .2 * auf(.3, 1.8, a)), { breit: .34, franse: .6, kehle: .9 });
  if (b <= -.9 && b > -2.2 && a < 1.5) return glatt(V.mi(VIOLETT, WEIN, .6 + .4 * z), { breit: .34, franse: .6, kehle: .8 });
  return null;
}
const kurz = p => { if (p[0] < 4 || p[1] < 13 || Math.abs(p[2]) < .5) return 1; return 1 - .55 * auf(2.3, 1.2, fleck(p)[2]); };
const ruecken = ({ z, u }) => glatt(V.mi([97, 101, 110], [105, 109, 118], z), { franse: .25, breit: .46, heb: .03 });
/* Brust weinrot, nach hinten hell blaugrau-weißlich */
const unten = ({ u, z, v, r }) => { const brust = auf(1.8, 4.2, u + (r - .5) * .6 + 1.3 * v);
  let c = V.mi(V.mi(BLASS, [210, 206, 204], z), V.mi(WEIN, [126, 112, 120], z), brust); c = V.mi(c, KOPF0, auf(5.9, 7.2, u)); return glatt(c, { franse: .65, breit: .34, kehle: auf(5.0, 6.8, u) }); };
const hose = ({ z }) => glatt(V.mi([174, 170, 172], [187, 183, 185], z), { franse: 1, breit: .26, heb: .15 });
const steiss = ({ z }) => glatt(V.mi([185, 187, 194], [197, 198, 204], z), { franse: .3, breit: .48, heb: .02 });
const buerzel = ({ z }) => glatt(V.mi([118, 126, 140], [126, 135, 148], z), { franse: .4, breit: .34, heb: .05 });
const GLSL = {
  konst: `const vec3 SG=vec3(0.172,0.181,0.203),DG=vec3(0.109,0.116,0.135),HS_=vec3(0.053,0.057,0.070),AS_=vec3(0.082,0.085,0.094),WS=vec3(.80,.80,.76),SR=vec3(.45,.45,.43),SE=vec3(.012,.012,.016),HB=vec3(0.363,0.399,0.447),UG=vec3(0.230,0.254,0.302);`,
  muster: `
  if(g<.5){/* Handschwingen: dunkel mit feinem hellem Außensaum */
    c=mix(HS_,HS_*1.4,hs(vec2(z,2.)));c=mix(c,SR,smoothstep(.72,.8,x)*step(y,.85)*(un?0.:mix(.14,.45,falt)));if(un)c=mix(AS_,HS_*1.2,smoothstep(.4,1.,y));}
  else if(g<1.5||g>5.5){/* Armschwingen */c=mix(AS_,HS_*1.2,smoothstep(.45,.95,y));c=mix(c,SR*.7,step(.75,kr)*step(0.,x)*step(y,.9)*(un?0.:mix(.08,.3,falt)));if(un)c=mix(UG,AS_,smoothstep(.4,1.,y));}
  else if(g<2.5){/* Decken: weißes Band quer über den Flügel, angelegt ein weißer Streifen am unteren Flügelrand */
    float art=ar;
    c=mix(DG,DG*1.05,hs(vec2(z,3.)));if(art>5.5)c=mix(c,SG,.3);
    if(art>8.5)c=WS*(.97+.04*hs(vec2(z,4.)));}
  else if(g<3.5){c=mix(UG,UG*1.2,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: blaugrau, breites schwarzes Ende, unten davor ein weißlicher Streifen */
    float t=y;c=mix(DG,AS_,smoothstep(.2,.55,t));if(un){c=mix(AS_*.6,HB*1.9,smoothstep(.30,.42,t));c=mix(c,SE,smoothstep(.66,.70,t));}else{c=mix(c,HB*.6,smoothstep(.45,.55,t)*(1.-smoothstep(.62,.68,t))*.6);c=mix(c,SE,smoothstep(.66,.71,t));}}
  else if(g<5.5)c=un?UG:HS_*1.3;
`,
  schaft: [.07, .072, .08], bauch: [.20, .19, .20], lid: [[.20, .20, .22], [.30, .30, .32]], glanz: [.55, .65, .8], hornglanz: .2,
  rund: [.45, .50, .60, .55, .50, .60], kerbe: [.10, .10, .05, .15, .10], atem: [20, 13]
};
return Object.assign(taube({ kopffarbe, hals, ruecken, unten, hose, steiss, buerzel, saat: 1, kurz, kopf: .85, wachs: [196, 182, 182], beinfarbe: [168, 112, 116],
  marken: [{ n: 16, von: [1.6, -.34], bis: [14.5, -.68], L: 4.4, B: .8, h: .86, art: 9, OL: 6.4, offen: [[.02, .18], [.66, .66]], weit: 2.5 }],
  gewichte: { rufen: 1.6, lauern: 1 },
}, kleid), { name: "Ringeltaube", laenge_cm: 41, spannweite_cm: 75, mcm: .2729, glsl: GLSL });
};
