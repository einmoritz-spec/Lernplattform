/* Star. Gerüst in _drosseln.js: schlank, flacher Kopf, langer spitzer Schnabel, kurzer eckiger Schwanz, spitze Flügel, rötliche Beine.
   Prachtkleid schwarz mit grünem und violettem Glanz, gelber Schnabel, wenige helle Tupfen. Winterkleid dicht hell getropft, breite braune Säume, dunkler Schnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), B = require("../bau.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const W_ = kleid === "winter";
const SCHW = [23, 22, 29], GRUEN = [22, 64, 52], VIOL = [46, 30, 66], BLAU = [28, 36, 62], BEIGE = [188, 152, 104], HELL = [236, 230, 214];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .17, heb: .07, ...extra });
/* Glanz: je Feder zwischen dem Grundton der Gegend und Schwarz, dazu weiche Flecken; im Winter matter */
const glanz = (ton, z, r, k = 1) => V.mi(SCHW, ton, auf(.22, .72, r + (z - .5) * .35) * (W_ ? .6 : 1) * k);
/* Tropfen an der Federspitze: Anteil im Winter groß, im Prachtkleid klein */
const perle = (c, z, winter, pracht, farbe, extra = {}) => { const h = (z * 7.31) % 1; return feder(c, h < (W_ ? winter : pracht) ? { typ: 3, mc: V.mi(farbe, c, W_ ? .12 + .25 * z : .25), ...extra } : extra); };
const kopffarbe = ({ x, y, z, r }) => {
  const zuegel = x > .2 && Math.abs(y + .12 * x) < .45;
  if (zuegel) return W_ ? perle([42, 34, 34], z, .45, 0, BEIGE, { franse: .8, breit: .13 }) : feder([17, 16, 19], { franse: .6 });
  const oben = auf(.5, 1.1, y), kehle = auf(-1.0, -2.2, y);
  const c = glanz(V.mi(VIOL, GRUEN, Math.max(oben, auf(-2.5, -4, x) * auf(-1, 0, y))), z, r, 1 - .4 * oben);
  return perle(c, z, mi(.85, .6, oben), 0, oben > .5 ? BEIGE : HELL, { franse: .9, breit: kehle > .5 ? .13 : .14, kehle: kehle * .5, ...(W_ ? {} : {}) });
};
const ruecken = ({ u, z, r }) => {
  const c = glanz(V.mi(GRUEN, VIOL, auf(5.4, 6.8, u)), z, r);
  return perle(c, z, .8, u < 3 ? .5 : .2, BEIGE, { breit: .2, franse: .6, ...(W_ ? { randb: .05, rand: [112, 88, 60] } : {}) });
};
const unten = ({ u, z, r, v, h }) => {
  let ton = V.mi(GRUEN, VIOL, auf(4.8, 6.2, h + (r - .5) * 2.4)); ton = V.mi(ton, BLAU, auf(-.1, -.5, v) * (1 - auf(3.5, 5, u)));
  const c = glanz(ton, z, r);
  return perle(c, z, mi(.82, .66, auf(5.5, 7, u)), mi(.22, 0, auf(2.0, 4.0, u)), HELL, { breit: mi(.2, .15, auf(3, 6, u)), kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi(SCHW, [54, 42, 36], z), { franse: 1, ...(z < .4 ? { typ: 3, mc: BEIGE } : {}) });
const steiss = ({ z }) => feder(V.mi(SCHW, [40, 36, 36], z), { franse: .8, breit: .28, randb: W_ ? .2 : .12, rand: W_ ? HELL : [150, 132, 104] });
const buerzel = ({ z }) => perle(V.mi(SCHW, GRUEN, .5 * z), z, .7, .4, BEIGE, { franse: .7, breit: .24 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0085,.0075,.0095),BR=vec3(.032,.023,.018),GR=vec3(.009,.040,.032),VI=vec3(.028,.012,.056),SAUM=vec3(${W_ ? ".27,.175,.085" : ".17,.115,.062"}),HE=vec3(.55,.45,.30),GB=vec3(.075,.068,.062);`,
  muster: `
  float h1=hs(vec2(z,3.)),sm=step(0.,x)*smoothstep(${W_ ? ".50,.80" : ".66,.90"},r);
  if(g<.5){if(un)c=mix(GB,GB*.5,smoothstep(.5,1.,y));else{c=mix(BR*.7,BR,h1);c=mix(c,SAUM*.7,sm*(1.-smoothstep(.8,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=mix(BR*.7,BR,h1);c=mix(c,SW,smoothstep(.55,.2,r)*.6);c=mix(c,SAUM,max(sm,smoothstep(.93,.99,y)*.7));if(g>5.5)c=mix(c,GR,.35*(1.-sm));}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=SW*1.5;else{c=mix(SW,ar<2.5?BR*.8:mix(GR,VI,step(.7,h1)),.75);
    float kante=max(smoothstep(.70,.95,r)*step(0.,x),smoothstep(.86,.96,y));c=mix(c,SAUM,kante*(ar<4.5?.95:.45));
    if(ar>3.5)c=mix(c,HE,smoothstep(1.,.6,length(vec2(x*2.3,(y-.84)/.10)))*step(${W_ ? ".25" : ".72"},hs(vec2(i,ar+.3))));}}
  else if(g<3.5)c=mix(GB*.8,GB*1.4,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.7;else{c=mix(BR*.6,BR,h1);c=mix(c,SAUM*.8,sm);}}
  else if(g<5.5)c=un?GB:mix(SW,BR,.6);
`,
  schaft: [.03, .025, .02], bauch: [.020, .022, .026], lid: [[.012, .010, .012], [.05, .04, .045]], glanz: W_ ? [.6, .85, .9] : [.55, 1.5, 1.7], hornglanz: .5,
  rund: [.28, .28, .40, .45, .24, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
/* Haltung: Rumpf, Kopf, Flügel und Schwanz zusammen um die Hüfte gedreht und etwas gesenkt */
const WI = .14, CW = Math.cos(WI), SW_ = Math.sin(WI), ri = ([x, y]) => [x * CW - y * SW_, x * SW_ + y * CW], dr = ([x, y]) => { const q = ri([x, y - 13]); return [q[0], q[1] + 10.9]; };
const KM = dr([10.9, 28.4]), KK = 1.13;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 7,
  kopf: KK, kopfmitte: KM, kopfbreit: .93,
  achse: [[-10.0, 11.3, 1.5, 1.8, 1.9], [-7.8, 12.4, 2.8, 3.2, 3.1], [-4.9, 13.8, 4.1, 4.6, 4.4], [-1.6, 15.4, 5.0, 5.7, 5.2], [1.9, 17.3, 5.5, 6.2, 5.7], [5.0, 19.7, 5.3, 6.0, 5.5], [7.5, 22.6, 4.6, 5.1, 4.8], [9.3, 25.5, 3.7, 3.9, 3.8]].map(a => [...dr(a), a[2], a[3], a[4]]),
  sk: { HALS_A: dr([5.9, 20.4]), SCHWANZ: dr([-9.7, 11.6]), HUEFTE: [.2, 12.0], KNIE: [2.0, 10.7, 3.0], FERSE: [-1.5, 7.0, 2.7] }, bug: dr([6.4, 20.8]), flrichtung: ri([-.915, -.404]), schwanzrichtung: ri([-.925, -.38]), flbreit: .92,
  auge: .92, augenort: [7.55, 33.45], iris: [52, 34, 24], pupille: .68, ring: [34, 28, 30], mundwinkel: 8.3,
  schnabelform: { x: 9.1, lang: 6.0, hoch: 1.0, tief: .74, dick: .66, first: 1.05, kinn: 1.1, haken: .02 },
  schnabelfarbe: (t, hoch) => W_ ? V.mi([66, 54, 46], [30, 26, 26], auf(.3, .8, t)) : V.mi(V.mi([150, 140, 110], [240, 196, 56], auf(.08, .3, t)), [190, 140, 50], auf(.85, 1, t)),
  horn: W_ ? [52, 44, 40] : [190, 160, 80], spitz: [70, 54, 34], lippe: W_ ? [74, 58, 46] : [150, 118, 52],
  flz: .80, hand: .74, hand10: [20, 22.5, 25.5, 28.5, 30, 29, 26, 23, 19.5, 15], finger: 2, tief: .92, spann: 50, huellkurz: .6,
  schwanz: 13.2, schwanzbreit: 1.55, stufe: -.05, faecher: 38,
  beinfarbe: [156, 90, 72], fuss: 1.12, lauf: .92, schenkel: 1.3,
  vh: { lied: "schwatz", laufen: 1, gleitflug: .8, flink: 2, schlag: 9, schlagAbflug: 11, bremsschlag: 11 } }, kleid);
/* flacher Scheitel: der Kopf oberhalb der Mitte wird gestaucht, vorn stärker als hinten, so bleibt der Hinterkopf rund */
const alt = G.K.feld, neu = B.feld(p => { const h = p[1] - KM[1], w = auf(KM[0] - 7, KM[0] - 3, p[0]); return h > 0 && w > 0 ? alt([p[0], KM[1] + h * (1 + w * mi(.07, .20, auf(KM[0] - 3, KM[0] + 2.5, p[0]))), p[2]]) : alt(p); }, G.K.KISTE);
G.K.feld = neu.feld; G.K.normal = neu.normal;
/* Unterschwanzdecken kürzer und anliegend (die ersten sieben mal sieben Federn der Reihen) */
const reihen = G.GF.reihen; G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .7 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Star", laenge_cm: 21, spannweite_cm: 39, mcm: 0.7619, ...G, glsl: GLSL };
};
