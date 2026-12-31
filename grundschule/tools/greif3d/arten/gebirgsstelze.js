/* Gebirgsstelze: Körper wie die Bachstelze (bachstelze.js), noch längerer Schwanz, helle Beine. Schiefergrau mit weißem Überaugen- und Bartstreif,
   gelbe Unterseite, sattgelbe Unterschwanzdecken, gelbgrüner Bürzel, weiße Ränder an den Schirmfedern. Prachtkleid mit schwarzer Kehle, Winter mit rahmweißer Kehle und blasserer Brust */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { koerper, feld, AUGE, stutz, VHSTELZE } = require("./bachstelze.js");
module.exports = kleid => {
const winter = kleid === "winter";
const GRAU = [108, 110, 113], GRAU2 = [125, 127, 129], WEISS = [238, 236, 228], SW = [22, 22, 26], GELB = [240, 204, 18], GELB2 = [248, 214, 30];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .7, breit: .22, heb: .06, ...extra });
const UEBER = [[1.5, .95], [.5, 1.3], [-.9, 1.34], [-2.4, .9], [-3.1, .4], [-2.3, .5], [-.9, .92], [.5, .86], [1.5, .62]];
const BART = [[3, -.85], [1.0, -1.12], [-.4, -1.8], [-1.8, -2.8], [-2.6, -3.4], [-1.9, -3.5], [-.8, -2.8], [.4, -2.05], [1.4, -1.65], [3, -1.55]];
const KEHLE = [[3.5, -1.45], [1.3, -1.7], [.2, -2.2], [-.9, -2.95], [-1.8, -3.8], [-1.6, -4.7], [-.4, -5.3], [1.2, -5.1], [4, -3.8]];
const zeichnung = (p, z, r) => {
  const [x, y] = AUGE(p), j = (r - .5) * .12; if (x < -6 || y < -7 || p[0] < 7) return null;
  if (feld(UEBER, x, y) + j * .5 > 0) return feder(V.mi(winter ? [226, 220, 204] : WEISS, [244, 242, 236], z), { franse: .4, breit: .2 });
  if (feld(BART, x, y) + j > 0) return feder(V.mi(winter ? [232, 226, 210] : WEISS, [246, 244, 238], z), { franse: .4, kehle: 1 });
  if (feld(KEHLE, x, y) + j * 1.6 > 0) return winter ? feder(V.mi([232, 224, 200], [240, 232, 212], z), { kehle: 1 }) : feder(V.mi(SW, [34, 34, 40], z * z), { kehle: 1, franse: .5 });
  return null;
};
const kopffarbe = ({ p, z, r }) => { const m = zeichnung(p, z, r); if (m) return m;
  const [x, y] = AUGE(p), j = (r - .5) * .4;
  if (x > -4.5 && y < -2.4 + .25 * Math.max(0, -x - 1) + j && p[0] > 9) return feder(V.mi(GELB, GELB2, z), { kehle: 1 });
  /* Zügel und Ohrdecken dunkler */
  const d = auf(1.2, .6, Math.hypot((x + .7) / 2.6, (y + .1) / 1.0));
  return feder(V.mi(V.mi(GRAU, GRAU2, z * .6), [68, 69, 72], d), { franse: .5 }); };
const ruecken = ({ p, u, z, r }) => zeichnung(p, z, r) || feder(u < 2.0 + (r - .5) ? V.mi([128, 134, 48], [150, 152, 54], z) : V.mi(V.mi(GRAU, GRAU2, z * .7), [108, 112, 92], auf(4.5, 2.6, u) * .5), { breit: .20 });
const unten = ({ p, u, z, r, v }) => { const m = zeichnung(p, z, r); if (m) return m;
  const s = v + (r - .5) * .25, brust = V.mi(winter ? [232, 208, 120] : GELB, winter ? [240, 216, 132] : GELB2, z);
  let c = V.mi(winter ? [234, 224, 176] : [244, 214, 52], brust, auf(3.6, 5.6, u));
  c = V.mi(c, [242, 208, 12], auf(3.0, 1.6, u));
  /* Flanke blass, Halsseite grau */
  c = V.mi(c, V.mi([214, 208, 186], [226, 222, 204], z), auf(-.55, -.1, s) * auf(1.8, 3.0, u) * auf(6.6, 5.2, u));
  c = V.mi(c, V.mi(GRAU, GRAU2, z), auf(.0, .25, s) * auf(4.5, 5.5, u));
  return feder(c); };
const hose = ({ z }) => feder(V.mi([206, 196, 150], [180, 174, 140], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi([240, 204, 8], [250, 214, 26], z), { franse: .35 });
/* die losen Bürzelfedern standen als Büschel über dem Flügel: weg, die Farbe kommt aus dem Rumpfgefieder */
const buerzel = ({ z }) => feder(V.mi([120, 126, 56], [138, 142, 60], z), { weg: 1 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0085,.0082,.0095),DK=vec3(.020,.019,.022),GR=vec3(.158,.166,.178),WS=vec3(.78,.77,.70),HG=vec3(.22,.22,.20),OG=vec3(.11,.12,.020);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(HG*1.4,DK*2.,smoothstep(.4,1.,y));else c=mix(SW,DK,h1);}
  else if(g<1.5){if(un)c=mix(HG*1.4,DK*2.,smoothstep(.5,1.,y));else{c=mix(SW,DK,h1);c=mix(c,WS,(1.-smoothstep(.10,.18,y))*.8);}}
  else if(g>5.5){if(un)c=HG;else{c=mix(SW,DK,h1);c=mix(c,WS*.9,step(0.,x)*smoothstep(.76,.88,r));}}
  else if(g<2.5){if(un)c=HG*1.5;else if(ar>9.5)c=GR*(.92+.14*h1);else if(ar<1.5)c=DK;else if(ar<3.5){c=mix(SW,DK,h1);c=mix(c,HG*1.3,smoothstep(.78,.90,y)*.8);}else c=GR*(.75+.2*h1);}
  else if(g<3.5)c=mix(WS*.6,vec3(.75,.62,.12),hs(vec2(z,5.))*.5);
  else if(g<4.5){if(i>2.5){c=WS*(un?.95:1.05);if(!un&&i<3.5)c=mix(c,SW,step(x,0.)*smoothstep(.1,.35,r));}else{c=un?mix(DK*1.4,WS*.6,step(1.5,i)):mix(SW,DK,h1*.6);if(!un)c=mix(c,OG,step(0.,x)*smoothstep(.55,.85,r)*(1.-smoothstep(.2,.55,y)));}}
  else if(g<5.5)c=un?HG:DK;
`,
  schaft: [.012, .012, .014], bauch: [.72, .52, .05], lid: [[.012, .012, .014], [.08, .085, .10]], glanz: [.45, .48, .55], hornglanz: .34,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ ...koerper, kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 32,
  iris: [34, 22, 18], pupille: .72, lippe: [50, 42, 40], ring: [150, 150, 148], horn: [44, 42, 46], spitz: [26, 24, 26], beinfarbe: [152, 118, 104], lauf: .54,
  schwanz: 26.5, schwanzbreit: 1.08, stufe: .07, faecher: 28, spann: 39, vh: { ...VHSTELZE, lied: "triller" },
  ansichten: { seite: [0, 3, [-7, 14, 0], 30.5, {}], links: [180, 3, [-7, 14, 0], 30.5, {}], schraeg: [38, 6, [-6, 14, 0], 30, { kd: -.2 }], schulter: [-38, 12, [-6, 14, 0], 30, { kd: .9 }] } }, kleid);
G.fl.buerzelAr = 10; stutz(G);
return { name: "Gebirgsstelze", laenge_cm: 19, spannweite_cm: 26, bezug_cm: 18, mcm: 0.8421, ...G, glsl: GLSL };
};
