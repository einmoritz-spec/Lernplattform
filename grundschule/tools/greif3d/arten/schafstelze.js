/* Wiesenschafstelze (flava): Körper wie die Bachstelze (bachstelze.js), Schwanz kürzer, dunkle Beine. Männchen: blaugrauer Kopf mit weißem Überaugenstreif,
   olivgrüner Rücken, leuchtend gelb vom Kinn bis unter den Schwanz, zwei gelblich weiße Flügelbinden. w: graubrauner Kopf, braunoliver Rücken, unten blassgelb mit heller Kehle */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { koerper, feld, AUGE, stutz } = require("./bachstelze.js");
module.exports = kleid => {
const w = kleid === "w";
const KOPF = w ? [124, 114, 90] : [86, 100, 118], KOPF2 = w ? [138, 128, 100] : [102, 116, 134], MASKE = w ? [92, 82, 64] : [48, 56, 70];
const RU = w ? [128, 114, 78] : [110, 110, 36], RU2 = w ? [142, 128, 90] : [130, 128, 44];
const GELB = w ? [232, 208, 100] : [244, 200, 4], GELB2 = w ? [240, 218, 118] : [250, 214, 12];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .7, breit: .22, heb: .06, ...extra });
const UEBER = [[1.5, .98], [.5, 1.36], [-.9, 1.4], [-2.3, .95], [-3.0, .45], [-2.3, .5], [-.9, .9], [.5, .86], [1.5, .6]];
const zeichnung = (p, z, r) => {
  const [x, y] = AUGE(p), j = (r - .5) * .12; if (x < -6 || y < -7 || p[0] < 7) return null;
  if (feld(UEBER, x, y) + j * .5 > (w ? .03 : -.02)) return feder(V.mi(w ? [224, 212, 172] : [236, 236, 230], w ? [234, 224, 188] : [248, 248, 244], z), { franse: .4, breit: .2 });
  return null;
};
const kopffarbe = ({ p, z, r }) => { const m = zeichnung(p, z, r); if (m) return m;
  const [x, y] = AUGE(p), j = (r - .5) * .45;
  /* Kehle und Halsunterseite gelb (w: rahmfarben), Grenze vom Schnabelwinkel zur Halsseite */
  if (y < -1.35 - .28 * Math.max(0, -x) + j && p[0] > 8) return feder(w && y > -4 ? V.mi([232, 224, 186], [240, 234, 200], z) : V.mi(GELB, GELB2, z), { kehle: 1 });
  const d = auf(1.25, .7, Math.hypot((x + .7) / 2.7, (y + .15) / 1.05));
  return feder(V.mi(V.mi(KOPF, KOPF2, z * .7), MASKE, d), { franse: .5 }); };
const ruecken = ({ p, u, z, r }) => zeichnung(p, z, r) || feder(u > 7.2 + (r - .5) * 1.5 ? V.mi(KOPF, KOPF2, z) : u < 2.4 + (r - .5) ? V.mi(RU2, w ? [150, 136, 86] : [164, 162, 40], z) : V.mi(RU, RU2, z * .7), { breit: .20 });
const unten = ({ p, u, z, r, v }) => { const m = zeichnung(p, z, r); if (m) return m;
  const s = v + (r - .5) * .25;
  let c = V.mi(GELB, GELB2, z);
  if (w) { c = V.mi(c, V.mi([224, 204, 150], [232, 214, 164], z), auf(3.8, 6.0, u)); }
  c = V.mi(c, V.mi(w ? [176, 160, 110] : [190, 170, 20], w ? [190, 174, 122] : [206, 184, 26], z), auf(-.45, .0, s) * auf(1.8, 3.0, u));
  c = V.mi(c, V.mi(RU, RU2, z), auf(.0, .25, s) * auf(4.5, 5.5, u));
  return feder(c); };
const hose = ({ z }) => feder(V.mi(w ? [190, 172, 118] : [196, 170, 46], [160, 144, 80], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(GELB, GELB2, z));
const buerzel = ({ z }) => feder(V.mi(RU, RU2, z), { franse: .6 });
const GLSL = {
  konst: `const vec3 SW=vec3(.016,.012,.008),DK=vec3(.036,.028,.016),RU=vec3(${w ? ".205,.170,.072" : ".150,.155,.020"}),WS=vec3(${w ? ".66,.58,.34" : ".74,.71,.36"}),SAUM=vec3(${w ? ".24,.19,.085" : ".25,.23,.050"}),HG=vec3(.28,.26,.19);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(HG*1.3,DK*2.,smoothstep(.4,1.,y));else{c=mix(SW,DK,h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.72,.92,r)*(1.-smoothstep(.6,.8,y)));}}
  else if(g<1.5){if(un)c=mix(HG*1.3,DK*2.,smoothstep(.5,1.,y));else{c=mix(SW,DK,h1);c=mix(c,SAUM*1.3,step(0.,x)*smoothstep(.75,.90,r));}}
  else if(g>5.5){if(un)c=HG;else{c=mix(SW,DK,h1);c=mix(c,WS,step(0.,x)*smoothstep(.55,.72,r));}}
  else if(g<2.5){if(un)c=HG*1.4;else if(ar>9.5)c=RU*(.9+.18*h1);else if(ar<1.5)c=DK;else if(ar<3.5){c=mix(SW,DK,h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.6,.85,r));c=mix(c,WS,smoothstep(.74,.81,y+.04*(r-.5)));}else c=RU*(.72+.25*h1);}
  else if(g<3.5)c=mix(WS*.7,vec3(.72,.56,.08),hs(vec2(z,5.))*.6);
  else if(g<4.5){if(i>3.5){c=vec3(.80,.79,.72)*(un?.95:1.);if(!un&&i<4.5)c=mix(c,SW,step(x,0.)*smoothstep(.15,.45,r));}else{c=un?DK*1.8:mix(SW,DK,h1);if(!un)c=mix(c,SAUM,smoothstep(.72,.92,r)*.6*(1.-smoothstep(.6,.9,y)));}}
  else if(g<5.5)c=un?HG:DK;
`,
  schaft: [.02, .016, .010], bauch: w ? [.62, .48, .14] : [.78, .52, .02], lid: [[.012, .012, .014], [.07, .08, .10]], glanz: [.42, .42, .42], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ ...koerper, kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 33,
  iris: [34, 22, 18], pupille: .72, lippe: [56, 46, 42], ring: w ? [150, 136, 104] : [70, 80, 96], horn: w ? [78, 66, 54] : [46, 42, 42], spitz: [28, 24, 22], beinfarbe: [50, 40, 34], lauf: .56,
  schwanz: 20.5, schwanzbreit: 1.12, stufe: .05, faecher: 28, spann: 39.7, vh: { schwanzwippen: 1.8 },
  ansichten: { seite: [0, 3, [-3.5, 16, 0], 27, {}], links: [180, 3, [-3.5, 16, 0], 27, {}], schraeg: [38, 6, [-3, 16, 0], 27, { kd: -.2 }], schulter: [-38, 12, [-3, 16, 0], 27, { kd: .9 }] } }, kleid);
G.fl.buerzelAr = 10; stutz(G);
/* lange Hinterkralle */
G.bein.hinten = [G.bein.hinten[0], G.bein.hinten[1] * 1.7];
return { name: "Wiesenschafstelze", laenge_cm: 17, spannweite_cm: 25, bezug_cm: 17, mcm: 0.9412, ...G, glsl: GLSL };
};
