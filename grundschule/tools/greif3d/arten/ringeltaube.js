/* Ringeltaube. Gemeinsames Gerüst in _tauben.js. Größte Taube: blaugrauer Kopf, weißer Halsfleck unter grün-violettem Glanz, weinrote Brust,
   weißes Band quer über den Flügel (angelegt als weißer Rand), blassgelbes Auge, gelbe Schnabelspitze auf rosa Grund, schwarze Schwanzendbinde mit hellem Band davor */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taube = require("./_tauben.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const KOPF0 = [94, 107, 126], KOPF1 = [102, 116, 135], GRAU = [106, 113, 122], WEIN = [134, 110, 120], BLASS = [187, 180, 182];
const GRUEN = [62, 122, 100], VIOLETT = [126, 102, 140], WEISS = [238, 236, 228];
const glatt = (c, extra = {}) => ({ c, typ: 0, randb: 0, franse: .45, breit: .4, heb: .08, ...extra });
function kopffarbe({ y, z, x }) { return glatt(V.mi(KOPF0, KOPF1, z), { franse: .75, breit: .28, heb: .05, kehle: auf(-.5, -1.8, y) }); }
/* Halsseite: weißer Fleck (schräges Oval), darüber grün, darunter violett */
function hals(p, z, r) {
  if (Math.abs(p[2]) < .9) return null;
  const dx = p[0] - 9.3, dy = p[1] - 18.1, a = dx * .93 - dy * .37, b = dx * .37 + dy * .93;
  if ((a / 2.9) ** 2 + (b / 1.25) ** 2 < 1 + (r - .5) * .25) return glatt(V.mi(WEISS, [248, 247, 240], z), { franse: .3, breit: .42, heb: .12, kehle: .8 });
  if (p[0] > 5.5 && p[0] < 12.8 && b >= 1.0 && b < 3.0 - .1 * a * a * .3) return glatt(V.mi(GRUEN, z > .72 ? VIOLETT : [82, 128, 118], z), { breit: .36, randb: .3, rand: [44, 70, 66], kehle: .9 });
  if (p[0] > 5.5 && b > -2.6 && b <= -1.0 && a < 2.6) return glatt(V.mi(VIOLETT, WEIN, .4 + .5 * z), { breit: .36, kehle: .8 });
  return null;
}
const ruecken = ({ z, u }) => glatt(V.mi([98, 102, 112], [110, 114, 122], z), { franse: .35, randb: .06, rand: [84, 88, 98] });
/* Brust weinrot, nach hinten hell blaugrau-weißlich */
const unten = ({ u, z, v, r }) => { const brust = auf(1.8, 4.2, u + (r - .5) * .8 - .6 * v), hals = auf(5.6, 7.2, u);
  let c = V.mi(V.mi(BLASS, [194, 190, 192], z), V.mi(WEIN, [142, 118, 128], z), brust); c = V.mi(c, V.mi(KOPF0, VIOLETT, .35), auf(6.6, 7.8, u) * auf(-.2, .4, v)); return glatt(c, { franse: .65, breit: .34, kehle: auf(5.0, 6.8, u) }); };
const hose = ({ z }) => glatt(V.mi([182, 180, 182], [196, 194, 196], z), { franse: 1, breit: .26, heb: .15 });
const steiss = ({ z }) => glatt(V.mi([170, 172, 178], [184, 185, 190], z), { franse: .7, breit: .34 });
const buerzel = ({ z }) => glatt(V.mi([112, 124, 142], [122, 134, 152], z), { franse: .4, breit: .34, heb: .05 });
const GLSL = {
  konst: `const vec3 SG=vec3(.158,.178,.212),DG=vec3(.098,.112,.140),HS_=vec3(.044,.047,.058),AS_=vec3(.068,.074,.090),WS=vec3(.80,.80,.76),SR=vec3(.45,.45,.43),SE=vec3(.012,.012,.016),HB=vec3(.30,.33,.37),UG=vec3(.19,.21,.25);`,
  muster: `
  if(g<.5){/* Handschwingen: dunkel mit feinem hellem Außensaum */
    c=mix(HS_,HS_*1.4,hs(vec2(z,2.)));c=mix(c,SR,step(.72,x)*step(y,.85)*(un?0.:mix(.2,.45,falt)));if(un)c=mix(AS_,HS_*1.2,smoothstep(.4,1.,y));}
  else if(g<1.5||g>5.5){/* Armschwingen */c=mix(AS_,HS_*1.2,smoothstep(.45,.95,y));c=mix(c,SR*.7,step(.75,kr)*step(0.,x)*step(y,.9)*(un?0.:mix(.15,.35,falt)));if(un)c=mix(UG,AS_,smoothstep(.4,1.,y));}
  else if(g<2.5){/* Decken: weißes Band quer über den Flügel, angelegt ein weißer Streifen am unteren Flügelrand */
    float unten=step(9.5,ar),art=ar-10.*unten;
    c=mix(DG,DG*1.14,hs(vec2(z,3.)));if(art>5.5)c=mix(c,SG,.35);c=mix(c,c*.82,smoothstep(.75,1.,kr)*.6);
    bool weiss=unten>.5;
    /* falt: Öffnung 0 bis 1. Offen läuft die Sichel schräg vom Handgelenk nach innen hinten */
    if(falt>.5){float von=art<1.5?3.:art<2.5?2.:art<3.5?1.:0.,bis=art<1.5?7.5:art<2.5?7.:art<3.5?6.:art<4.5?4.5:art<5.5?-1.:art<7.5?3.5:2.5;weiss=i<bis&&i>von-.5;}
    if(weiss)c=WS*(.95+.08*hs(vec2(z,4.)));}
  else if(g<3.5){c=mix(UG,UG*1.2,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: blaugrau, breites schwarzes Ende, unten davor ein weißlicher Streifen */
    float t=y;c=mix(DG,AS_,smoothstep(.2,.55,t));if(un){c=mix(AS_*.6,HB*1.9,smoothstep(.30,.42,t));c=mix(c,SE,smoothstep(.66,.70,t));}else{c=mix(c,HB*.6,smoothstep(.45,.55,t)*(1.-smoothstep(.62,.68,t))*.6);c=mix(c,SE,smoothstep(.66,.71,t));}}
  else if(g<5.5)c=un?UG:HS_*1.3;
`,
  schaft: [.03, .032, .038], bauch: [.20, .19, .20], lid: [[.20, .20, .22], [.30, .30, .32]], glanz: [.55, .65, .8], hornglanz: .2,
  rund: [.45, .50, .55, .55, .50, .50], kerbe: [.20, .20, .20, .25, .25], atem: [20, 13]
};
return Object.assign(taube({ kopffarbe, hals, ruecken, unten, hose, steiss, buerzel, saat: 1, randband: -.17,
  gewichte: { rufen: 1.6, lauern: 1 },
}, kleid), { name: "Ringeltaube", laenge_cm: 41, spannweite_cm: 75, mcm: .2729, glsl: GLSL });
};
