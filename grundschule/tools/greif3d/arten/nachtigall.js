/* Nachtigall. Gerüst in _drosseln.js: schlank und aufrecht auf langen dünnen Beinen, langer gerundeter rostroter Schwanz mit rostrotem Bürzel,
   warmbraune Oberseite, helle Kehle, graubeige Unterseite, großes dunkles Auge mit hellem Ring, kräftiger Schnabel mit hellem Unterschnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const OB = [132, 96, 66], OBD = [116, 84, 58], ROST = [152, 78, 42], ROSTD = [130, 64, 34], KEHLE = [232, 227, 216], BRUST = [182, 166, 146], GRAU = [164, 152, 138], BAUCH = [226, 220, 208], FLANKE = [178, 150, 116], STEISS = [224, 190, 146];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .20, heb: .07, ...extra });
const oben = (z, u) => V.mi(V.mi(OB, OBD, z), V.mi(ROST, ROSTD, z), auf(3.2, 1.4, u));
/* x, y vom Auge aus im Kopfmaß */
const kopffarbe = ({ x, y, z, r, p }) => {
  const q = (r - .5) * .5, kehle = auf(-1.15, -1.7, y + q - .25 * Math.min(0, x)) * auf(-2.8, -1.2, x + q);
  let c = V.mi(OB, OBD, z);
  c = V.mi(c, V.mi(GRAU, [150, 134, 116], z), auf(.0, -1.0, y + q) * auf(-3.4, -1.6, x));
  c = V.mi(c, [178, 162, 142], auf(.5, .85, y) * auf(1.6, 1.1, y) * auf(-2.4, -1, x) * .55); /* angedeuteter Überaugenstreif */
  c = V.mi(c, [122, 90, 66], Math.max(0, 1 - Math.hypot((x + 1.6) / 1.2, (y + .35) / .75)) * .9); /* Ohrdecken */
  c = V.mi(c, BRUST, auf(-2.6, -3.6, y) * auf(-2.6, -1, x));
  return feder(V.mi(c, V.mi(KEHLE, [216, 209, 196], z), kehle), { breit: .18, kehle: auf(-2.0, -2.8, y) });
};
const ruecken = ({ u, z }) => feder(oben(z, u), { franse: .8 });
const unten = ({ u, z, r, v, p }) => {
  let c = V.mi(BAUCH, V.mi(BRUST, [170, 154, 134], z), auf(3.0, 4.8, u + (r - .5)));
  c = V.mi(c, KEHLE, auf(6.6, 7.6, u + (r - .5)));
  c = V.mi(c, V.mi(FLANKE, [162, 134, 102], z), auf(-.75, -.1, v + (r - .5) * .25) * auf(6.6, 5, u));
  c = V.mi(c, STEISS, auf(2.6, 1.4, u));
  if (v > .05 + .12 * (r - .5)) c = V.mi(c, oben(z, u), auf(.0, .28, v));
  return feder(c, { kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(FLANKE, [158, 134, 106], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(STEISS, [210, 172, 128], z));
const buerzel = ({ z }) => feder(V.mi(ROST, ROSTD, z), { franse: .7 });
const GLSL = {
  konst: `const vec3 BR=vec3(.100,.052,.025),OL=vec3(.215,.108,.046),SAUM=vec3(.310,.145,.054),GB=vec3(.27,.21,.155),RO=vec3(.275,.072,.019),ROD=vec3(.140,.040,.014);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.95+.2*h1);c=mix(c,SAUM*.8,step(0.,x)*smoothstep(.35,.75,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=mix(BR,OL,.35)*(.9+.2*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.3,.75,r)*.85);if(g>5.5)c=mix(c,OL,.6);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=RO*(.85+.3*h1);else if(ar<1.5)c=mix(BR,OL,.3)*(.85+.2*h1);else if(ar<2.5){c=mix(BR,OL,.75);c=mix(c,SAUM,smoothstep(.55,.9,r)*.5);}else c=OL*(.9+.2*h1);}
  else if(g<3.5)c=mix(GB*1.1,GB*1.4,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=mix(RO,GB,.3)*(.85+.3*h1);else{c=mix(RO,ROD,step(i,.5)*.75)*(.85+.25*h1);c=mix(c,ROD,smoothstep(.6,.95,r)*.3+smoothstep(.85,1.,y)*.35);}}
  else if(g<5.5)c=un?GB:mix(BR,OL,.4);
`,
  schaft: [.09, .04, .02], bauch: [.50, .43, .33], lid: [[.12, .07, .04], [.45, .34, .23]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const H = .2;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 13,
  achse: [[-11, 11.8, 1.7, 1.8, 1.9], [-8.8, 13.0, 3.3, 3.3, 3.3], [-6.0, 14.5, 4.8, 4.9, 4.9], [-2.6, 16.3, 5.9, 6.3, 6.0], [1.2, 18.3, 6.5, 7.3, 6.7], [4.4, 20.7, 6.4, 7.4, 6.6], [6.5, 23.5, 5.8, 6.4, 5.9], [7.5, 26.5, 5.0, 4.8, 4.8]],
  kopf: 1.18, kopfmitte: [9.2, 29.8], flbreit: 1.02, bug: [5.2, 21.9], flz: .76, spann: 39.3, flschulter: [1.8, 2.7, 3.4],
  sk: { HUEFTE: [.2, 13.6], KNIE: [2.0, 12.2, 2.8], FERSE: [-2.0, 8.0, 2.4], FUSS: [1.0, .5, 2.3], HALS_A: [5.0, 21.6 + H], SCHWANZ: [-10.4, 11.9 + H] },
  schenkel: 1.25, lauf: .62, fuss: .98, schwanz: 20, schwanzbreit: 2.1, stufe: .11, faecher: 44,
  auge: 1.14, augenort: [7.5, 33.45], iris: [52, 30, 18], pupille: .72, ring: [206, 186, 158], ringaussen: [170, 142, 112], ringbreit: .50,
  schnabelform: { lang: 4.5, hoch: .76, tief: .60, dick: .66, first: 1.7 }, lippe: [186, 140, 84],
  schnabelfarbe: (t, h, ob) => ob ? V.mi([96, 74, 58], [52, 42, 38], auf(.2, .9, t)) : V.mi([206, 160, 116], [96, 72, 56], auf(.45, 1, t)),
  beinfarbe: [148, 110, 94],
  vh: { lied: "floete", singen: { offen: .42, kn: .32 } } }, kleid);
/* Unterschwanzdecken kürzer und anliegend */
const reihen = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .72 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Nachtigall", laenge_cm: 16.5, spannweite_cm: 24, mcm: 0.9697, ...G, glsl: GLSL };
};
