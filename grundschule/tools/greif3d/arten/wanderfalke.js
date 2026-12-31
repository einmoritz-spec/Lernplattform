/* Wanderfalke. Gemeinsames Gerüst in _falken.js: kräftig und breitschultrig, schwarze Kappe mit breitem Bartstreif, weiße Wange und Brust, Bauch fein quergebändert,
   Rücken schiefergrau, Schwanz kurz (die Flügelspitzen reichen fast ans Ende). Ein Kleid für beide Geschlechter */
"use strict";
const { mi, auf, V, rausch } = require("../rechnen.js"), falke = require("./_falken.js");
module.exports = kleid => {
const SCHWARZ = [34, 37, 46], WEISS = [240, 236, 226];
function kopffarbe({ x, y, z }) {
  const n = (z - .5) * .16;
  let c = V.mi(SCHWARZ, [56, 62, 74], z), typ = 0, mc = [20, 22, 28], wb = 2, randb = .05, rand = [88, 96, 112], franse = .8, breit = .2, heb = .1, kehle = 0;
  /* Weiß: Kehle vorn und unten, Wange hinter dem breiten Bartstreif bis knapp unter die Augenhöhe */
  const kehl = auf(-1.05, -1.3, y + n - .06 * x) * auf(-2.7, -2.2, x + .25 * y);
  const bart = auf(-.95, -.6, x + n - .28 * Math.max(0, -y - 1.2)) * auf(1.45, 1.1, x + n + .18 * y) * auf(-3.6, -2.9, y + n);
  const wange = auf(-.45, -.75, y + n + .1 * (x + 1)) * auf(-3.3, -2.8, x + n);
  const hell = Math.max(kehl, wange) * (1 - bart);
  if (hell > .5) { c = V.mi(WEISS, [228, 222, 210], z); rand = [250, 248, 240]; breit = .2; franse = .9; }
  else if (bart > .5) c = SCHWARZ;
  /* heller Stirnfleck über der Wachshaut */ const stirn = auf(1.35, 1.7, x) * auf(-.1, .2, y) * auf(.85, .5, y); c = V.mi(c, [168, 164, 156], stirn * .5);
  return { c, rand, randb: hell > .5 ? 0 : randb, typ, mc, w: wb, franse, breit, heb, kehle };
}
const ruecken = ({ u, z }) => ({ c: V.mi(u > 5.8 ? [44, 49, 60] : [76, 88, 106], u > 5.8 ? [58, 64, 76] : [102, 116, 134], z), typ: u > 5.8 ? 0 : 2 + (z - .5) * .5, mc: [44, 50, 62], w: 1.6, randb: .1, rand: [140, 154, 172], franse: .3, breit: .42, heb: .14 });
/* Brust weiß mit wenigen feinen Tropfen, Bauch und Flanken eng quergebändert */
const unten = ({ p, L, u, z, zz, h }) => {
  const c = V.mi([236, 230, 216], [246, 240, 228], z);
  if (h > 5.5) return { c, typ: zz() < .08 ? 1 : 0, mc: [62, 64, 72], w: 3, franse: .7, breit: .34, heb: .12, randb: 0, kehle: auf(5.6, 6.6, u) };
  if (h > 4.7) return { c, typ: zz() < .55 ? 3 : 0, mc: [58, 60, 70], w: 1, franse: .7, breit: .34, heb: .12, randb: 0 };
  /* Querbänder laufen über benachbarte Federn durch: Phase aus dem Ort am Körper */
  const s = -(p[0] * .64 + p[1] * .77) / 1.15 + (rausch(p[0] * .6, p[1] * .6 + 7, p[2] * .6) - .5) * .9;
  return { c: V.mi([232, 227, 216], [244, 238, 224], z), typ: 2 + (s - Math.floor(s) - .5) * .8, mc: [58, 62, 74], w: L / 1.15, franse: .5, breit: .48, heb: .12, randb: 0 };
};
const hose = ({ z }) => ({ c: V.mi([226, 220, 208], [238, 232, 220], z), franse: .9, breit: .22, heb: .22, typ: 2, mc: [70, 74, 84], w: 2.5 });
const steiss = ({ z }) => ({ c: V.mi([214, 210, 200], [228, 222, 210], z), typ: 2 + (z - .5) * .4, mc: [84, 90, 102], w: 2.2, franse: .7, breit: .34, heb: .1, randb: 0 });
const buerzel = ({ z }) => ({ c: V.mi([104, 118, 136], [122, 136, 154], z), typ: 2, mc: [54, 62, 76], w: 2.1, randb: 0, franse: .35, breit: .28, heb: .08 });
const GLSL = {
  konst: `const vec3 SW=vec3(.008,.009,.012),DU=vec3(.026,.032,.044),SL=vec3(.070,.096,.140),SH=vec3(.125,.160,.215),WE=vec3(.80,.77,.70),GR=vec3(.33,.34,.36);`,
  muster: `
  if(g<.5){if(un){c=mix(WE*.75,GR,.4);c=mix(c,DU*1.6,band(y,10.,.45,z)*.85);c=mix(c,DU,smoothstep(.84,.93,y));}else{c=mix(DU*.7,DU*1.5,step(x,0.)*.4);c=mix(c,SW,smoothstep(.985,1.,y)*.5);}}
  else if(g<1.5||g>5.5){if(un){c=mix(WE*.72,GR,.4);c=mix(c,DU*1.8,band(y,7.,.42,z)*.8);c=mix(c,WE*.85,smoothstep(.975,.995,y));}else{c=mix(DU*1.5,SL,.35+.5*hs(vec2(z,2.)));c=mix(c,DU*.9,band(y,5.,.32,z)*.55);c=mix(c,SH,smoothstep(.93,.99,max(r,smoothstep(.8,1.,y)))*.55);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(DU*1.6,SL,.3+.7*h1);if(ar<1.5)c=mix(DU*.9,DU*1.6,r);else{c=mix(c,DU,band(y,2.6,.3,z)*.5*smoothstep(.2,.5,y));c=mix(c,DU*.8,smoothstep(.05,0.,ax)*smoothstep(.3,.6,y));c=mix(c,SH*1.15,smoothstep(.84,.98,max(r*.99*smoothstep(.45,.8,y),smoothstep(.6,1.,y)))*.6);}}
  else if(g<3.5){c=WE*.86;c=mix(c,DU*1.8,band(y,ar<.5?5.:3.2,.36,z)*.85);if(ar>5.5)c=mix(c,DU*2.5,.3);}
  else if(g<4.5){if(un){c=mix(WE*.72,GR,.35);c=mix(c,DU*2.2,band(y,9.5,.4,z*.1)*.85);}else{c=mix(SL*1.1,SH,.3+.4*ax);c=mix(c,DU*1.2,band(y,9.5,.36,z*.1)*mix(.4,.95,smoothstep(.2,.7,y)));}float sb=smoothstep(.80,.82,y)*smoothstep(.945,.93,y);c=mix(c,SW*1.6,sb);c=mix(c,WE*.8,smoothstep(.95,.965,y));}
  else if(g<5.5)c=un?DU*2.:DU;
`,
  schaft: [.35, .33, .30], bauch: [.55, .52, .46], lid: [[.012, .014, .019], [.030, .034, .044]],
  rund: [.30, .30, .46, .5, .2, .45], kerbe: [1, 1, .8, .9, 1], atem: [19, 12]
};
return { name: "Wanderfalke", laenge_cm: 43, spannweite_cm: 102, mcm: .3447,
  ...falke({ breit: 1.08, seitlich: 1.0, kopf: 1.14, kopfbreit: 1.04, kopfmitte: [8.7, 22.4], auge: 1.05, schwanz: 20.5, flz: .95, faecher: 46, stufe: .15, fuss: 1.3, spann: 66, hand: 1.07, tief: 1.07, saat: 2, horn: [120, 134, 152], kopffarbe, ruecken, unten, hose, steiss, buerzel, gleiten: .5, gewichte: { wippen: 1.8 }, vh: { schlag: 4.0, schlagAbflug: 4.6, ruettel: { anteil: 0, dauer: [3, 5] }, V: 1100, V2: 950, R: 1500 } }, kleid),
  glsl: GLSL };
};
