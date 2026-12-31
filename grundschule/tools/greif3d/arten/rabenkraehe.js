/* Rabenkrähe. Gemeinsames Gerüst in _kraehen.js: ganz schwarz mit blauviolettem Glanz, Rücken und Schulter wie geschuppt (dunkle Säume, blaue Mitte),
   kräftiger Schnabel mit gebogenem First, dessen Ansatz Nasenborsten bis fast zur Hälfte bedecken, dunkelbraunes Auge, runde gefingerte Flügel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const S0 = [21, 21, 24], S1 = [32, 33, 38], BLAU = [37, 39, 50], GRAU = [48, 49, 58];
/* x, y vom Auge aus im Kopfmaß, z Zufall */
function kopffarbe({ x, y, z }) {
  const wange = auf(-.6, -1.4, y), scheitel = auf(.8, 1.8, y);
  let c = V.mi(S0, S1, z); c = V.mi(c, BLAU, scheitel * .35 * z); c = V.mi(c, [22, 22, 26], auf(.4, 1.4, x) * auf(.9, .3, Math.abs(y)) * .7);
  return { c, rand: V.mi(GRAU, BLAU, scheitel), randb: 0, typ: 0, franse: .85, breit: .2, heb: .12, kehle: wange };
}
/* Rücken: schuppig, Mitte blau glänzend, Saum fast schwarz */
const ruecken = ({ u, z }) => ({ c: V.m(V.mi(S1, BLAU, (.4 + .6 * z) * mi(1, .35, auf(4.2, 5.6, u))), mi(1.2, 1.05, auf(4.2, 5.6, u))), typ: 0, randb: mi(.22, .12, auf(5.5, 7, u)), rand: [20, 20, 25], franse: mi(.12, .7, auf(5.5, 7, u)), breit: mi(.5, .3, auf(5.5, 7, u)), heb: .2 });
const unten = ({ u, z, v }) => ({ c: V.mi(S0, [39, 40, 47], z), typ: 0, randb: z > .45 ? .14 : 0, rand: V.mi(GRAU, BLAU, auf(4, 6.5, u) * .7), franse: .75, breit: .34, heb: .14, kehle: auf(5.6, 6.6, u) });
const hose = ({ z }) => ({ c: V.mi(S0, [42, 42, 49], z), franse: 1, breit: .24, heb: .2, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi(S0, [40, 41, 48], z), typ: 0, franse: .8, breit: .32, heb: .1, randb: .1, rand: [56, 57, 66] });
const buerzel = ({ z }) => ({ c: V.mi(S1, BLAU, z * .5), typ: 0, randb: .16, rand: [22, 22, 27], franse: .3, breit: .3, heb: .08 });
const borste = ({ z }) => ({ c: V.mi([22, 22, 26], [48, 49, 57], z * z), typ: 0, randb: 0, franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0085,.0088,.012),SB=vec3(.0145,.015,.019),BL=vec3(.018,.020,.028),GR=vec3(.047,.049,.057);`,
  muster: `
  if(g<.5){/* Handschwingen: oben schwarz, Außenfahne blau, unten graubraun schimmernd */if(un){c=mix(GR*1.15,SB*1.6,smoothstep(.25,.95,y));c=mix(c,SW*1.6,step(0.,x)*.6);}else{c=mix(SW*1.3,SB*1.3,.4*hs(vec2(z,2.)));c=mix(c,BL*.8,step(0.,x)*.55*smoothstep(.1,.4,y));c=mix(c,SW,smoothstep(.75,1.,y)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(GR*1.1,SB*1.8,smoothstep(.3,1.,y));}else{c=mix(SB*1.1,BL*.85,.25+.5*hs(vec2(z,2.)));c=mix(c,SW*1.1,smoothstep(.72,.98,kr)*.8);}}
  else if(g<2.5){/* Decken: blau glänzende Mitte, schwarzer Saum, so entstehen Schuppen */float h1=hs(vec2(z,3.)),sp=max(r*.99*smoothstep(.40,.80,y),smoothstep(.62,1.,y));c=mix(SB*1.15,BL,.25+.65*h1);if(ar<1.5)c=mix(SB,SW*1.4,r);c=mix(c,BL*1.35,smoothstep(.35,.75,y)*(1.-smoothstep(.70,.86,sp))*.45);c=mix(c,SW*.9,smoothstep(.80,.95,sp)*.9);}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));c=mix(c,GR*.8,smoothstep(.75,.95,r)*.25);}
  else if(g<4.5){if(un)c=mix(GR*.8,SB*1.3,smoothstep(.3,1.,y));else{c=mix(SB*1.1,BL*.75,.3+.35*ax);c=mix(c,SW,smoothstep(.85,1.,kr)*.7);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.7,.5*(1.-r));
`,
  schaft: [.05, .05, .06], bauch: [.016, .016, .020], lid: [[.010, .010, .013], [.030, .031, .038]], glanz: [.95, 1.0, 1.2], hornglanz: .28,
  rund: [.30, .30, .42, .45, .20, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
return { name: "Rabenkrähe", laenge_cm: 47, spannweite_cm: 98, mcm: 0.3404,
  ...kraehe({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 1 }, kleid),
  glsl: GLSL };
};
