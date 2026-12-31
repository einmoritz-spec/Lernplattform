/* Baumfalke. Gemeinsames Gerüst in _falken.js: schlank, sehr lange spitze Flügel (angelegt über das Schwanzende hinaus), schwarze Kappe mit spitzem Bartstreif, weiße Wangen,
   kräftig schwarz gestrichelte Unterseite, rostrote Hosen und Unterschwanzdecken. Ein Kleid für beide Geschlechter */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), falke = require("./_falken.js");
module.exports = kleid => {
const SCHWARZ = [30, 31, 38], WEISS = [243, 236, 220];
function kopffarbe({ x, y, z }) {
  const n = (z - .5) * .14;
  let c = V.mi(SCHWARZ, [50, 53, 64], z), typ = 0, mc = [18, 19, 24], wb = 2, randb = .04, rand = [78, 84, 98], franse = .8, breit = .19, heb = .1, kehle = 0;
  const kehl = auf(-.95, -1.2, y + n - .05 * x) * auf(-2.6, -2.1, x + .2 * y);
  /* schmaler, spitz auslaufender Bartstreif */
  const bx = x - (.35 + .10 * (y + 1)), breite = mi(.62, .22, auf(-1.0, -2.9, y)), bart = auf(breite + .12, breite - .12, Math.abs(bx + n)) * auf(-.3, -.8, y) * auf(-3.3, -2.8, y);
  const wange = auf(-.35, -.62, y + n + .06 * x) * auf(-2.75, -2.3, x + n + .25 * Math.max(0, -y - 1.2));
  /* zweite weiße Bucht hinter der Wange */ const bucht = auf(.55, .3, Math.hypot((x + 2.3) * .8, y + .15 + .2 * (x + 2.3)));
  const hell = Math.max(kehl, wange, bucht) * (1 - bart);
  if (hell > .5) { c = V.mi(WEISS, [232, 222, 202], z); rand = [250, 246, 234]; breit = .2; franse = .9; randb = 0; }
  else if (bart > .5) c = SCHWARZ;
  /* feiner heller Überaugenstreif und Stirnfleck */ const ueber = auf(.2, .05, Math.abs(y - 1.35 - .05 * x)) * auf(-2.2, -1.2, x) * auf(.8, .2, x), stirn = auf(1.35, 1.7, x) * auf(-.1, .2, y) * auf(.85, .5, y); c = V.mi(c, [196, 176, 146], Math.max(ueber * .45, stirn * .55));
  return { c, rand, randb, typ, mc, w: wb, franse, breit, heb, kehle };
}
const ruecken = ({ u, z }) => ({ c: V.mi(u > 5.8 ? [36, 39, 48] : [62, 70, 86], u > 5.8 ? [50, 54, 66] : [82, 90, 108], z), typ: 0, randb: .09, rand: [112, 122, 142], franse: .3, breit: .4, heb: .13 });
const unten = ({ u, z, zz, h }) => {
  if (u < 2.3) return steiss({ z });
  const c = V.mi([232, 214, 180], [246, 232, 202], z);
  return { c, typ: zz() < (h > 6.2 ? .25 : .66) ? 1 : 0, mc: [40, 33, 32], w: h > 6.2 ? 1.9 : 1.22, randb: .04, rand: [250, 240, 216], franse: .7, breit: .34, heb: .12, kehle: auf(5.6, 6.6, u) };
};
const hose = ({ z, zz }) => ({ c: V.mi([172, 88, 48], [196, 112, 64], z), franse: 1, breit: .2, heb: .24, typ: z < .14 ? 1 : 0, mc: [80, 38, 24], w: 2.2 });
const steiss = ({ z }) => ({ c: V.mi([178, 94, 52], [202, 120, 72], z), typ: 0, franse: .85, breit: .34, heb: .1, randb: .05, rand: [220, 150, 100] });
const buerzel = ({ z }) => ({ c: V.mi([66, 74, 90], [80, 88, 106], z), typ: 0, randb: .08, rand: [104, 114, 134], franse: .35, breit: .28, heb: .08 });
const GLSL = {
  konst: `const vec3 SW=vec3(.006,.007,.010),DU=vec3(.020,.023,.032),SL=vec3(.048,.060,.088),SH=vec3(.078,.098,.140),WE=vec3(.80,.73,.60),RO=vec3(.36,.11,.04);`,
  muster: `
  if(g<.5){if(un){c=mix(WE*.55,vec3(.24,.20,.17),.45);c=mix(c,DU*1.3,band(y,10.,.5,z)*.9);c=mix(c,DU,smoothstep(.83,.92,y));}else{c=mix(DU*.7,DU*1.4,step(x,0.)*.4);}}
  else if(g<1.5||g>5.5){if(un){c=mix(WE*.6,vec3(.24,.19,.15),.4);c=mix(c,DU*1.4,band(y,7.,.46,z)*.9);}else{c=mix(DU*1.3,SL*.9,.3+.5*hs(vec2(z,2.)));c=mix(c,SH,smoothstep(.95,.995,max(r,smoothstep(.8,1.,y)))*.35);}}
  else if(g<2.5){float h1=hs(vec2(z,3.));c=mix(DU*1.4,SL,.35+.65*h1);if(ar<1.5)c=mix(DU*.8,DU*1.4,r);else{c=mix(c,DU*.8,smoothstep(.05,0.,ax)*smoothstep(.3,.6,y));c=mix(c,SH*1.1,smoothstep(.84,.98,max(r*.99*smoothstep(.45,.8,y),smoothstep(.6,1.,y)))*.45);}}
  else if(g<3.5){c=WE*.72;if(ar<.5)c=mix(c,DU*1.6,band(y,5.,.42,z)*.85);else{c=mix(c,DU*1.3,smoothstep(.62,.3,ax/max(.1,pr)*.9+.25*smoothstep(.75,1.,y))*.95);c=mix(c,DU*1.3,band(y,2.5,.3,z)*.6);}}
  else if(g<4.5){if(un){c=mix(WE*.6,RO*1.2,.2);c=mix(c,DU*1.8,band(y,9.,.46,z*.1)*.9);c=mix(c,DU*1.4,smoothstep(.83,.86,y));}else{c=mix(SL,SH*.9,.3+.4*ax);c=mix(c,DU*1.3,band(y,9.,.34,z*.1)*.35*abs(se));c=mix(c,DU,smoothstep(.82,.9,y)*.6);}c=mix(c,WE*.7,smoothstep(.972,.99,y));}
  else if(g<5.5)c=un?DU*1.8:DU*.8;
`.replace("*abs(se)", ""),
  schaft: [.35, .30, .24], bauch: [.45, .30, .18], lid: [[.010, .011, .015], [.026, .029, .038]],
  rund: [.30, .30, .46, .5, .2, .45], kerbe: [1, 1, .8, .9, 1], atem: [19, 12]
};
return { name: "Baumfalke", laenge_cm: 33, spannweite_cm: 80, mcm: .5156,
  ...falke({ breit: .91, kopf: 1.09, kopfmitte: [8.4, 22.3], auge: 1.04, schwanz: 21, flz: 1.08, faecher: 46, stufe: .12, fuss: .95, spann: 68, hand: 1.14, tief: .9, saat: 3, kopffarbe, ruecken, unten, hose, steiss, buerzel, gleiten: .45, gewichte: { wippen: 1.8 }, vh: { schlag: 4.7, schlagAbflug: 5.6, ruettel: { anteil: 0, dauer: [3, 5] }, V: 1100, V2: 950, R: 900 } }, kleid),
  glsl: GLSL };
};
