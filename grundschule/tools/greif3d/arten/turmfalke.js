/* Turmfalke. Gemeinsames Gerüst in _falken.js. kleid "w": Weibchen (brauner Kopf, gebänderter Rücken und Schwanz), sonst Männchen (grauer Kopf und Schwanz, ziegelroter Rücken mit schwarzen Flecken).
   Farben nach Fotos; Aufbau wie maeusebussard.js, siehe ../NEUES_MODELL.md */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), falke = require("./_falken.js");
module.exports = kleid => {
const w = kleid === "w";
/* Kopf: x, y vom Auge aus (Kopfmaß, + nach vorn und oben), z Zufall, l Ort im Kopfmaß */
function kopffarbe({ x, y, z, r, l }) {
  let c = w ? V.mi([182, 134, 92], [212, 168, 118], z) : V.mi([118, 128, 142], [138, 148, 162], z);
  let typ = 1, mc = w ? [62, 44, 32] : [82, 90, 104], wb = w ? 1.25 : 2.0, randb = w ? .05 : .02, rand = w ? [186, 142, 98] : [136, 146, 160], franse = .9, breit = .17, heb = .13, kehle = 0;
  /* helle Kehle und Wange unter dem Bartstreif */
  const kehl = auf(-.85, -1.45, y + (z - .5) * .25 - .05 * x) * auf(-2.3, -1.2, x + .28 * y), wange = auf(-.3, -.95, y) * auf(-1.0, -1.55, x - .15 * y) * auf(-3.4, -2.3, x);
  const hell = Math.max(kehl, wange);
  c = V.mi(c, w ? [228, 208, 170] : [224, 214, 196], hell); if (hell > .5) { typ = 0; randb = 0; breit = .18; kehle = 0; }
  /* heller Zügel und Stirnansatz */ const zuegel = auf(.7, 1.3, x) * auf(.35, -.3, y) * auf(-1.0, -.6, y); c = V.mi(c, [216, 200, 168], zuegel * .8);
  /* Bartstreif: senkrecht unter dem Auge, schmal nach unten */
  const bx = x - (.30 + .12 * (y + 1)), bart = auf(.66, .36, Math.abs(bx + (z - .5) * .22) * (1 + .35 * auf(-1.6, -2.4, y))) * auf(-.55, -.95, y) * auf(-3.1, -2.3, y) * auf(2.6, 2.0, Math.abs(x)) ;
  c = V.mi(c, w ? [62, 40, 26] : [52, 54, 64], bart); if (bart > .4) { typ = 0; randb = 0; kehle = 0; }
  /* dunkler Schatten am Auge und kurzer Streif dahinter */ const s = Math.max(auf(.55, .25, Math.abs(y - .1 + .12 * (x + 1))) * auf(-2.8, -1.8, x) * auf(-.8, -1.1, x), auf(1.45, 1.05, Math.hypot(x, y)) * .45); c = V.mi(c, w ? [88, 60, 40] : [84, 90, 100], s * .8);
  /* weiblich: heller Überaugenstreif */ if (w) { const u = auf(.45, .15, Math.abs(y - 1.35 - .04 * x)) * auf(-3.0, -1.6, x) * auf(1.6, .8, x); c = V.mi(c, [222, 190, 140], u * .7); }
  return { c, rand, randb, typ, mc, w: wb, franse, breit, heb, kehle };
}
/* Oberseite: Rücken ziegelrot mit schwarzen Flecken (M) oder Querbändern (W); Nacken geht weich aus dem Kopf über */
const ruecken = ({ u, z, zz }) => {
  const c = V.mi(w ? [166, 98, 54] : [168, 90, 56], w ? [192, 126, 72] : [190, 110, 72], z);
  if (w) return { c, typ: 2 + (z - .5) * .4, mc: [56, 34, 22], w: 2.1, randb: .08, rand: [214, 160, 104], franse: .35, breit: .42, heb: .16 };
  if (u > 6.3) return { c: V.mi(c, [128, 128, 138], auf(6.3, 7.2, u)), franse: .7, breit: .3, heb: .12 };
  return { c, typ: zz() < .7 ? 3 : 0, mc: [44, 28, 20], w: 1, randb: .1, rand: [210, 140, 100], franse: .3, breit: .42, heb: .16 };
};
/* Unterseite: warmes Beige mit dunklen Tropfen, nach unten weniger */
const unten = ({ u, z, zz, h, mitte, v }) => {
  const c = V.mi(w ? [228, 196, 144] : [222, 178, 126], w ? [242, 216, 170] : [238, 204, 156], z), fleck = zz() < (u > 5.6 ? .5 : u > 3.2 ? .46 - .2 * mitte : .18);
  return { c, typ: fleck ? 1 : 0, mc: [84, 58, 40], w: u > 5.5 ? 1.9 : 1.75, randb: .05, rand: [246, 228, 190], franse: .78, breit: .34, heb: .14, kehle: auf(5.6, 6.6, u) };
};
const hose = ({ z }) => ({ c: V.mi(w ? [224, 196, 150] : [220, 182, 134], [238, 214, 170], z), franse: 1, breit: .2, heb: .24, typ: z < .2 ? 1 : 0, mc: [90, 62, 42], w: 2.2 });
const steiss = ({ z }) => ({ c: V.mi([232, 214, 182], [244, 232, 205], z), typ: 0, franse: .85, breit: .34, heb: .1, randb: 0 });
const buerzel = ({ z }) => w ? { c: V.mi([160, 96, 54], [186, 122, 72], z), typ: 2, mc: [56, 34, 22], w: 2.0, randb: 0, franse: .35, breit: .28, heb: .08 } : { c: V.mi([122, 132, 146], [140, 150, 164], z), typ: 0, randb: .1, rand: [160, 170, 184], franse: .35, breit: .28, heb: .08 };

const GLSL = {
  konst: `const vec3 SW=vec3(.012,.010,.009),DU=vec3(.038,.024,.016),ZI=vec3(.30,.095,.038),ZI2=vec3(.42,.150,.062),BF=vec3(.72,.56,.34),WE=vec3(.80,.74,.62),GR=vec3(.20,.235,.29),GR2=vec3(.27,.31,.37);`,
  muster: `
  if(g<.5){/* Handschwingen: fast schwarz, unten hell gebändert */if(un){c=mix(WE*.85,WE*.6,.4);c=mix(c,vec3(.13,.105,.09),band(y,9.,.42,z)*.85);c=mix(c,SW*3.,smoothstep(.80,.9,y));}else{c=mix(DU*.75,DU*1.3,step(x,0.)*.4);c=mix(c,${w ? "ZI*.7" : "DU*1.8"},band(y,7.,.3,z)*step(x,-.15)*(1.-smoothstep(.35,.6,y))*.8);c=mix(c,vec3(.09,.07,.055),smoothstep(.985,1.,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen und Schirmfedern */float schirm=step(5.5,g)+step(9.5,i)*(1.-step(5.5,g));if(un){c=mix(WE*.72,BF*.8,.4);c=mix(c,vec3(.15,.11,.085),band(y,6.,.4,z)*.85);c=mix(c,DU*1.4,smoothstep(.82,.88,y));}else{${w
    ? `c=mix(ZI*.95,ZI2*.9,hs(vec2(z,2.)));c=mix(c,DU,band(y,5.5,.38,z)*.92);c=mix(c,DU*1.2,(1.-schirm)*smoothstep(.55,.82,y));`
    : `c=mix(DU*.9,DU*1.5,.5+.5*sin(z*20.));c=mix(c,mix(ZI,ZI2,hs(vec2(z,2.))),schirm*.95);c=mix(c,SW*2.,schirm*smoothstep(1.,.55,length(vec2(x*1.6,(y-.62)/.14))));c=mix(c,SW*2.,schirm*band(y,3.,.22,z)*step(y,.5)*.5);`}c=mix(c,BF*.55,smoothstep(.975,.995,y)*.6);}}
  else if(g<2.5){/* Deckfedern */if(ar<1.5){c=mix(DU*.8,DU*1.5,r);}else{c=mix(ZI,ZI2,hs(vec2(z,3.)));${w
    ? `c=mix(c,DU*.9,band(y,ar>4.5?2.6:3.4,.42,z)*.9);c=mix(c,DU,smoothstep(.06,.0,ax)*smoothstep(.3,.8,y)*.8);`
    : `float d=length(vec2(x*1.9,(y-.70)/.15));c=mix(c,SW*2.2,smoothstep(1.05,.75,d)*step(hs(vec2(z,9.)),ar>6.5?.45:.85));c=mix(c,DU*1.4,smoothstep(.05,.0,ax)*smoothstep(.45,.62,y)*smoothstep(.8,.7,y));`}c=mix(c,BF*.75,smoothstep(.92,1.,max(r,smoothstep(.8,1.,y)))*.35);}}
  else if(g<3.5){/* Unterflügel: hell, fein dunkel getüpfelt */c=mix(WE*.9,BF*.9,ar>.5&&ar<5.?.6:.15);if(ar<.5)c=mix(c,vec3(.17,.13,.10),band(y,4.,.38,z)*.8);else{c=mix(c,DU*1.6,smoothstep(1.,.6,length(vec2(x*2.4,(y-.66)/.17)))*.9);}if(ar>5.5&&vE.y>5.)c=mix(c,DU*3.,.35);}
  else if(g<4.5){/* Schwanz */${w
    ? `float b=band(y,11.,.34,z*.1);c=un?mix(WE*.8,BF*.8,.4):mix(ZI*.9,ZI2*.8,.5);c=mix(c,un?vec3(.14,.10,.075):DU,b*.92);float sb=smoothstep(.79,.805,y)*smoothstep(.93,.915,y);c=mix(c,DU*.8,sb);c=mix(c,WE*.9,smoothstep(.93,.945,y));`
    : `c=un?GR2*2.0:mix(GR,GR2,.3+.4*ax);float sb=smoothstep(.77,.785,y)*smoothstep(.928,.912,y);c=mix(c,SW*1.6,sb);c=mix(c,WE*.95,smoothstep(.93,.945,y));`}}
  else if(g<5.5)c=un?DU*1.8:DU*1.2;
`,
  schaft: [.55, .46, .34], bauch: [.50, .36, .19], lid: [w ? [.075, .045, .027] : [.05, .052, .062], w ? [.16, .10, .06] : [.12, .13, .15]],
  rund: [.34, .30, .46, .5, .2, .45], kerbe: [1, 1, .8, .9, 1], atem: [19, 12]
};
return { name: "Turmfalke", laenge_cm: w ? 36 : 34, spannweite_cm: w ? 76 : 73, mcm: .4904,
  ...falke({ breit: w ? 1.02 : .98, kopf: 1.1, iris: [80, 43, 21], pupille: .55, schwanz: w ? 25 : 25.5, spann: 61, hand: .99, kopffarbe, ruecken, unten, hose, steiss, buerzel, gewichte: { ruetteln: 3, wippen: 2.5 }, vh: { ruettel: { anteil: .75, dauer: [3, 6] }, dauerRuettel: [8, 9.5, 12, 13.5], schlagRuettel: 7 } }, kleid),
  glsl: GLSL };
};
