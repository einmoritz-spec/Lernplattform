/* Tannenhäher. Gemeinsames Gerüst in _kraehen.js: schokoladenbraun mit dichten weißen Tropfenflecken an Rücken, Brust und Kopfseiten, einfarbig dunkelbraune Kappe,
   heller Zügel, langer spitzer schwarzer Schnabel, schwarzbraune Flügel, weißer Unterschwanz, kurzer schwarzer Schwanz mit weißer Endbinde, dunkle Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const BRAUN = [66, 50, 41], DUNKEL = [46, 35, 31], KAPPE = [36, 27, 25], WEISS = [232, 222, 202];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .8, breit: .3, heb: .12, ...extra });
/* Feder mit cremeweißem Tropfen an der Spitze (Anteil p), in Breite und Helligkeit ungleich, so wirken die Flecken unregelmäßig */
const zuf = (z, k) => (z * k + k * .137) % 1;
const tropfen = (z, p, extra = {}, br = .30) => { const g = V.mi(DUNKEL, BRAUN, zuf(z, 7)); return feder(g, { typ: z < p ? 3 : 0, mc: V.mi(WEISS, g, zuf(z, 23) ** 2 * .55), franse: .72 + .2 * zuf(z, 13), breit: br * (.6 + .8 * zuf(z, 11)), heb: .11, ...extra }); };
/* Hals: feine helle Striche */
const strich = (z, extra = {}) => feder(V.mi(DUNKEL, BRAUN, zuf(z, 7)), { typ: z < .75 ? 1 : 0, mc: V.mi(WEISS, BRAUN, zuf(z, 23) * .3), w: 2.2 + zuf(z, 11), franse: .88, breit: .2, ...extra });
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r }) {
  if (y + (r - .5) * .4 > .75 - .22 * Math.min(0, x + .5) && x > -5.6) return feder(V.mi(KAPPE, [47, 35, 30], z), { franse: .85, breit: .24, heb: .1 });
  if (Math.hypot((x - 2.1) * .8, y + .55) < .78 + (r - .5) * .6) return feder(V.mi([170, 158, 144], [220, 214, 204], z), { franse: .9, breit: .18 });
  const fein = z < .72;
  return feder(V.mi(DUNKEL, BRAUN, z), { typ: fein ? 1 : 0, mc: [224, 214, 196], w: y < -1.6 ? 2.2 : 2.5, franse: .85, breit: .22, kehle: auf(-2.2, -3, y) * .5 });
}
const ruecken = ({ u, z, r }) => u + (r - .5) < 1.8 ? feder(V.mi(KAPPE, DUNKEL, z), { franse: .7 }) : u + (r - .5) > 6.0 ? strich(z) : tropfen(z, mi(.3, .55, auf(3.5, 6, u)), {}, .25);
const unten = ({ u, z, r, h }) => h < 1.9 ? feder(V.mi(WEISS, [210, 200, 188], (z + auf(1.0, 1.9, h)) * .5), { franse: .9 }) : u + (r - .5) > 6.1 ? strich(z, { kehle: 1 }) : tropfen(z, mi(.55, .85, auf(2.2, 4, u)), { kehle: auf(5.6, 6.6, u) }, mi(.24, .34, auf(2.5, 5, u)));
const hose = ({ z }) => tropfen(z, .25, { franse: 1, breit: .22, heb: .2 });
const steiss = ({ z }) => feder(V.mi(WEISS, [220, 214, 204], z), { franse: .9, breit: .32, heb: .08 });
const buerzel = ({ z }) => feder(V.mi(KAPPE, DUNKEL, z), { franse: .45, breit: .32, heb: .06 });
const borste = ({ z }) => feder(V.mi([74, 62, 54], [42, 34, 31], z), { franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0090,.0080,.0095),BR=vec3(.052,.030,.021),WS=vec3(.790,.730,.610),GB=vec3(.052,.052,.056),BL=vec3(.016,.018,.028);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.45,smoothstep(.55,1.,y));else{c=mix(SW,SW*2.,h1);c=mix(c,BL,step(0.,x)*.5*smoothstep(.2,.5,y));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.55,smoothstep(.5,1.,y));else{c=mix(SW,BL,.3+.4*h1);c=mix(c,SW,smoothstep(.75,1.,y));}}
  else if(g<2.5&&un)c=GB*.9;
  else if(g<2.5){/* Flügeldecken: schwarz mit kleinen weißen Spitzen, am Vorderrand und auf den Schultern braun mit Tropfen */float tp=smoothstep(1.,.65,length(vec2(x*2.1,(y-.84)/.10)));
    if(ar<1.5)c=mix(SW,BL,h1);else if(ar<3.5){c=mix(SW*1.2,BL,h1);c=mix(c,WS,tp*step(.35,hs(vec2(i,ar+.3))));}else if(ar>9.5)c=BR*.55;else{c=BR*(.6+.5*h1);c=mix(c,WS,smoothstep(1.,.65,length(vec2(x*2.2,(y-.80)/.13)))*step(.3,h1));}}
  else if(g<3.5){c=mix(GB*.7,GB*1.2,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz: schwarz, weiße Endbinde, außen breiter, die mittleren Federn ganz dunkel */c=mix(SW,SW*2.,h1);float e=mix(.93,.76,smoothstep(0.,5.,i));c=mix(c,WS,smoothstep(e-.015,e+.015,y)*step(.5,i));}
  else if(g<5.5)c=un?GB*.7:mix(SW,BL,.4);
`,
  schaft: [.05, .04, .04], bauch: [.075, .045, .030], lid: [[.030, .018, .014], [.20, .16, .13]], glanz: [.9, 1.0, 1.3], hornglanz: .28,
  rund: [.30, .30, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = kraehe({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 3,
  breit: 1.08, kopf: 1.14, kopfmitte: [11.9, 27.0],
  achse: [[-9.6, 11.4, 1.5, 2.1, 2.0], [-7.0, 12.4, 2.9, 3.5, 3.3], [-4.0, 13.5, 4.2, 5.0, 4.6], [-.8, 14.9, 5.2, 6.1, 5.6], [2.4, 16.6, 5.6, 6.6, 6.1], [5.2, 18.9, 5.4, 6.3, 5.9], [7.7, 21.5, 4.8, 5.3, 5.1], [9.8, 24.1, 4.1, 4.3, 4.3]],
  sk: { HALS_A: [5.3, 19.0] }, bug: [7.0, 19.9], flrichtung: [-.93, -.367], schwanzrichtung: [-.962, -.272],
  auge: .70, iris: [58, 36, 24], pupille: .62, ring: [70, 52, 44], augeextra: { glanz: .8 },
  schnabelform: { lang: 7.4, hoch: 1.20, tief: .96, dick: .90, first: 1.3, kinn: 1.15, haken: .08 }, horn: [44, 43, 47], spitz: [26, 25, 28], borsten: 1.8,
  flz: .74, hand: .76, spann: 43.4, finger: 5, tief: .98, schwanz: 17.5, schwanzbreit: 1.8, stufe: .14, faecher: 48,
  beinfarbe: [42, 40, 42], fuss: 1.0, haube: 0,
  vh: { schlag: 5.2, schlagAbflug: 6.0, bremsschlag: 6.2, flug: { amp: [.62, .80, .50] } } }, kleid);
G.fl.buerzelAr = 10;
return { name: "Tannenhäher", laenge_cm: 33, spannweite_cm: 53, mcm: 0.4848, ...G, glsl: GLSL };
};
