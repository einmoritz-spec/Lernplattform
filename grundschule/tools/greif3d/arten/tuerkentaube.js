/* Türkentaube. Gemeinsames Gerüst in _tauben.js. Schlank mit langem Schwanz, hell sandgrau bis graubraun, schwarzer weiß gesäumter Nackenring,
   dunkelrotes Auge, dunkler Schnabel, dunkle Handschwingen, Schwanz unten zur Hälfte weiß auf schwarzem Grund */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), taube = require("./_tauben.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const KOPF0 = [150, 139, 136], KOPF1 = [159, 148, 144], SAND = [136, 123, 112], BRUST = [154, 140, 135], HELL = [190, 183, 178], SW = [30, 27, 30], WS = [232, 228, 222];
const glatt = (c, extra = {}) => ({ c, typ: 0, randb: 0, franse: .45, breit: .4, heb: .08, ...extra });
const kopffarbe = ({ y, z, x }) => glatt(V.mi(V.mi(KOPF0, KOPF1, z), [168, 161, 158], auf(.6, 1.8, x) * .6), { franse: .7, breit: .28, heb: .05, kehle: auf(-.5, -1.8, y) });
/* Nackenring: schräges Band um Nacken und Halsseiten, vorn offen. a längs, b quer zum Band */
const band = p => { const dx = p[0] - 8.7, dy = p[1] - 18.9; return [dx * .88 - dy * .47, dx * .47 + dy * .88]; };
function hals(p, z, r) {
  if (p[0] < 3 || p[0] > 12.5) return null;
  const [a, b0] = band(p), b = b0 + .06 * a * a;
  if (a > 2.3 || a < -5) return null;
  const ende = auf(2.3, 1.2, a);
  if (Math.abs(b) < .34 * ende + .03) return glatt(SW, { franse: .15, breit: .5, heb: 0, kehle: .8 });
  if (Math.abs(b) < .66 * ende + .03) return glatt(WS, { franse: .2, breit: .5, heb: 0, kehle: .8 });
  return null;
}
const kurz = p => { if (p[0] < 3 || p[1] < 12) return 1; const [a, b] = band(p); return 1 - .7 * auf(1.9, 1.0, Math.abs(b + .06 * a * a)) * auf(3.2, 2.2, a); };
const ruecken = ({ z }) => glatt(V.mi(SAND, [146, 133, 121], z), { franse: .35, randb: .05, rand: [140, 122, 104] });
const unten = ({ u, z, v, r }) => {
  const brust = auf(2.0, 4.4, u + (r - .5) * .8 - .5 * v);
  let c = V.mi(V.mi(HELL, [197, 190, 185], z), V.mi(BRUST, [161, 147, 142], z), brust); c = V.mi(c, KOPF0, auf(6.2, 7.4, u));
  return glatt(c, { franse: .65, breit: .34, kehle: auf(5.0, 6.8, u) });
};
const hose = ({ z }) => glatt(V.mi(BRUST, HELL, z), { franse: 1, breit: .26, heb: .15 });
const steiss = ({ z }) => glatt(V.mi([168, 164, 164], [180, 176, 176], z), { franse: .3, breit: .48, heb: .02 });
const buerzel = ({ z }) => glatt(V.mi([136, 124, 112], [146, 133, 120], z), { franse: .4, breit: .34, heb: .05 });
const GLSL = {
  konst: `const vec3 SA=vec3(.198,.162,.132),SD=vec3(.155,.126,.104),HS_=vec3(.050,.040,.034),GB=vec3(.158,.155,.165),SW=vec3(.010,.009,.011),WS=vec3(.82,.80,.76),UG=vec3(.55,.52,.50);`,
  muster: `
  if(g<.5){/* Handschwingen dunkelbraun mit feinem hellem Saum */
    c=mix(HS_,HS_*1.4,hs(vec2(z,2.)));c=mix(c,SA,step(.8,x)*step(y,.85)*(un?0.:.5));if(un)c=mix(UG*.8,HS_*3.,smoothstep(.55,.9,y));}
  else if(g<1.5||g>5.5){/* Armschwingen graublau, innen sandbraun */
    c=mix(GB*.8,HS_*1.8,smoothstep(.55,.9,y));if(i>7.5)c=mix(SA,SD,hs(vec2(z,2.)));if(un)c=mix(UG,UG*.7,smoothstep(.5,1.,y));}
  else if(g<2.5){/* Decken sandfarben, am Flügel vorn graublau */
    c=mix(SA,SA*1.1,hs(vec2(z,3.)));if(ar<2.5&&i<5.5)c=mix(GB,GB*1.15,hs(vec2(z,6.)));
    if(ar>1.5&&ar<2.5)c=mix(c,WS*.6,smoothstep(.85,.97,kr)*.5);}
  else if(g<3.5){c=mix(UG,UG*1.12,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: unten schwarzer Grund und breites weißes Ende, oben graubraun, außen mit weißen Spitzen */
    float t=y;if(un){c=mix(SW,WS,smoothstep(.55,.59,t));c=mix(c,UG*.8,(1.-smoothstep(.2,.36,t))*.6);}
    else{c=mix(SD,SD*.85,smoothstep(.3,.8,t));float a=step(1.5,i);c=mix(c,SW*2.,a*smoothstep(.42,.55,t)*(1.-smoothstep(.66,.70,t)));c=mix(c,mix(UG*1.2,WS,smoothstep(2.,4.,i)),a*smoothstep(.68,.73,t));}}
  else if(g<5.5)c=un?UG:HS_*1.3;
`,
  schaft: [.10, .08, .06], bauch: [.50, .43, .39], lid: [[.55, .52, .50], [.66, .63, .60]], glanz: [.7, .68, .66], hornglanz: .25,
  rund: [.45, .50, .55, .55, .50, .50], kerbe: [.20, .20, .20, .25, .25], atem: [20, 13]
};
/* schlanker Rumpf, dünner aufgerichteter Hals */
const achse = [[-14.2, 6.2, 1.7, 1.8, 1.9], [-10.8, 7.2, 3.0, 3.0, 3.1], [-6.8, 8.6, 4.3, 4.2, 4.4], [-2.4, 10.1, 5.2, 5.2, 5.6], [2.4, 11.8, 5.5, 5.9, 5.9], [6.4, 14.4, 4.6, 5.7, 5.0], [9.0, 17.6, 3.3, 4.5, 3.4], [10.6, 20.8, 2.7, 3.1, 2.7]];
return Object.assign(taube({ kopffarbe, hals, kurz, ruecken, unten, hose, steiss, buerzel, saat: 3,
  achse, kopfmitte: [11.8, 22.3], kopf: .84, schwanz: 21, stufe: .08, faecher: 36, schwanzbreit: 2.0, schwanzrichtung: [-.93, -.368], spann: 45, flz: .9,
  auge: .72, iris: [128, 34, 34], pupille: .52, ring: [222, 214, 208], ringbreit: .75,
  schnabelfarbe: (t, h, oben) => oben && t < .48 && h > .35 ? [96, 86, 88] : [50, 44, 46], lippe: [86, 64, 66], schnabelform: { lang: 4.1, hoch: .86, tief: .86, dick: .86 },
  beinfarbe: [164, 90, 98], ansichten: { seite: [0, 3, [-8, 14, 0], 27, {}], links: [180, 3, [-8, 14, 0], 27, {}], schraeg: [38, 6, [-7, 14, 0], 26, { kd: -.2 }] }, gewichte: { rufen: 2, lauern: 1 },
  vh: { schlag: 5.4, rufen: { takt: .72, n: 6 } },
}, kleid), { name: "Türkentaube", laenge_cm: 32, spannweite_cm: 51, mcm: .432, glsl: GLSL });
};
