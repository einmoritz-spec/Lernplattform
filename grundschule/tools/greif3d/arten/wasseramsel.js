/* Wasseramsel. Gerüst in _drosseln.js: rundlich und gedrungen auf kräftigen Beinen, kurzer hochgestellter Schwanz, kurze runde Flügel, schokoladenbrauner Kopf,
   schieferschwarze geschuppte Oberseite, schneeweißer Latz, darunter rotbraun und zum Bauch hin schwärzlich, weißes Lid beim Blinzeln.
   Jungvogel: oben schiefergrau geschuppt, unten schmutzig weiß mit grauen Säumen, helle Säume am Flügel, blasse Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const J = kleid === "jung";
const T = 1.3; /* so viel sitzt der ganze Vogel tiefer */
const KOPF = J ? [102, 100, 102] : [86, 60, 44], KOPFD = J ? [90, 88, 92] : [70, 48, 37], SCHIEFER = J ? [100, 99, 104] : [70, 64, 66], SAUM = J ? [52, 50, 56] : [28, 25, 28];
const WEISS = J ? [222, 219, 210] : [246, 245, 240], ROT = [106, 54, 32], DUNKEL = J ? [138, 134, 132] : [44, 36, 36];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: 1, breit: .20, heb: .08, ...extra });
const schuppe = (c, z, b = .16) => feder(c, { randb: b, rand: SAUM, franse: .55, breit: .24, heb: .06 });
/* Latz und rotbraunes Band als Flächen in der Welt, < 0 innen; die beiden Ovale von Kehle und Brust sind verschmolzen */
const verschmolzen = (a, b) => { const h = Math.max(.4 - Math.abs(a - b), 0) / .4; return Math.min(a, b) - h * h * .1; };
/* oben endet der Latz am Mundspalt, nach hinten unten schräg */
const latz = p => { const x = p[0], y = p[1], z = Math.abs(p[2]); return Math.max((y - 29.0 - .15 * (x - 15)) / 5, verschmolzen(Math.hypot((x - 15.0) / 4.6, (y - 27.0) / 3.1, z / 9) - 1, Math.hypot((x - 13.2) / 6.3, (y - 21.6) / 6.6, z / 7.6) - 1)); };
const band = p => Math.hypot((p[0] - 11.0) / 8.4, (p[1] - 16.5) / 7.0, p[2] / 11) - 1;
const vorn = (ort, r, z, grund) => {
  const p = [ort[0], ort[1] + T, ort[2]];
  const d = latz(p) + (r - .5) * .07;
  if (J) { const s = auf(.1, -.2, latz(p)); if (p[0] < 2 && d > 0) return grund; const c = V.mi(grund.c, V.mi(WEISS, [206, 202, 194], z), s); return d > .5 ? grund : feder(c, { randb: .14, rand: V.mi(c, [86, 84, 90], s > .7 ? .5 : .75), franse: .7, breit: .2 }); }
  if (d < 0 && p[0] > 6) return feder(V.mi(WEISS, [232, 230, 224], z * auf(-.3, 0, d)), { franse: .75, breit: .2, kehle: auf(26, 29, p[1]) * .6 });
  const b = band(p) + (r - .5) * .3;
  if (b < .2 && p[0] > 1 && p[1] < 23) { const c = V.mi(V.mi(ROT, [106, 50, 28], z), DUNKEL, auf(-.2, .2, b)); return feder(c, { franse: 1, breit: .2 }); }
  /* Halsseiten über dem Latz bleiben braun */
  if (!J) { const h = auf(23.0, 25.0, p[1] + (r - .5) * 1.5) * auf(3, 6, p[0]); if (h > 0) return { ...grund, c: V.mi(grund.c, KOPFD, h), rand: V.mi(grund.rand, KOPFD, h) }; }
  return grund;
};
const kopffarbe = ({ p, x, y, z, r }) => vorn(p, r, z, feder(V.mi(V.mi(KOPF, KOPFD, z), [44, 31, 27], auf(1.4, .4, Math.hypot(x - .5, y)) * auf(-.3, .6, x)), J ? { randb: .12, rand: SAUM, franse: .6 } : { franse: .8, breit: .17 }));
const ruecken = ({ p, u, z, r }) => { const h = auf(5.2, 6.8, u + (r - .5)); return vorn(p, r, z, schuppe(V.mi(V.mi(SCHIEFER, [58, 52, 54], z), KOPF, h), z, mi(J ? .18 : .2, .06, h))); };
const unten = ({ p, z, r }) => vorn(p, r, z, J ? feder(V.mi(DUNKEL, [160, 156, 150], z), { randb: .16, rand: [84, 82, 88], franse: .7 }) : feder(V.mi(DUNKEL, [34, 30, 32], z)));
const hose = ({ z }) => feder(V.mi(DUNKEL, J ? [120, 116, 114] : [32, 28, 30], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(J ? [126, 122, 120] : [46, 40, 42], J ? [160, 154, 146] : [32, 28, 30], z), J ? { randb: .1, rand: [190, 184, 172] } : {});
const buerzel = ({ z }) => schuppe(V.mi(SCHIEFER, [56, 50, 52], z), z, .14);
const GLSL = {
  konst: J ? `const vec3 BR=vec3(.085,.080,.086),OL=vec3(.135,.130,.145),SAUM=vec3(.56,.54,.50),GB=vec3(.20,.19,.19);`
    : `const vec3 BR=vec3(.030,.023,.022),OL=vec3(.060,.052,.056),SAUM=vec3(.165,.145,.145),GB=vec3(.085,.074,.070);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.8+.3*h1);c=mix(c,SAUM*.6,step(0.,x)*smoothstep(.6,.9,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.75,smoothstep(.5,1.,y));else{c=BR*(.9+.3*h1);c=mix(c,SAUM*.7,step(0.,x)*smoothstep(.55,.88,r)*.8);${J ? "c=mix(c,SAUM,smoothstep(.90,.96,y));" : ""}if(g>5.5)c=mix(c,OL,.4);}}
  else if(g<2.5){if(un)c=GB;else{c=mix(BR,OL,ar>9.5?.6:.25+.3*h1);${J ? "c=mix(c,SAUM*.8,smoothstep(.82,.93,y)*step(1.5,ar)*step(ar,4.5));" : "c=mix(c,SAUM*.6,smoothstep(.6,.95,r)*step(0.,x)*step(ar,3.5)*.6);c=mix(c,BR*.45,smoothstep(.80,.96,y)*step(3.5,ar));"}}}
  else if(g<3.5)c=mix(GB*.8,GB*1.4,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.7;else{c=mix(BR,OL,.3)*(.75+.25*h1);}}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.04, .03, .03], bauch: J ? [.34, .32, .30] : [.040, .028, .024], lid: J ? [[.45, .44, .42], [.62, .60, .57]] : [[.66, .66, .64], [.86, .86, .83]], glanz: [.5, .5, .55], hornglanz: .35,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [21, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 5,
  kopf: 1.24, kopfmitte: [11.4, 30.0 - T],
  achse: [[-12.2, 15.3, 1.7, 2.0, 2.2], [-9.6, 16.0, 3.7, 3.8, 4.0], [-6.4, 16.8, 6.0, 6.3, 6.1], [-2.6, 17.9, 7.7, 8.4, 7.7], [1.8, 19.3, 8.5, 9.6, 8.6], [6.0, 21.4, 8.2, 9.4, 8.5], [8.8, 24.2, 6.9, 7.7, 7.4], [10.0, 27.4, 5.6, 5.6, 5.8]].map(a => [a[0], a[1] - T, a[2], a[3], a[4]]),
  sk: { HALS_A: [7.0, 22.6 - T], SCHWANZ: [-11.6, 15.3 - T], HUEFTE: [.2, 13.4 - T], KNIE: [2.2, 12.0 - T, 3.3], FERSE: [-1.6, 7.0, 2.8] }, bug: [8.0, 23.4 - T], flrichtung: [-.935, -.355], schwanzrichtung: [-.93, -.368], flbreit: 1.46,
  auge: 1.0, iris: J ? [66, 50, 40] : [92, 50, 26], pupille: .66, ring: J ? [126, 120, 114] : [74, 54, 44], mundwinkel: 8.6,
  schnabelform: { x: 9.15, lang: 4.7, hoch: .72, tief: .58, dick: .60, first: 1.5, haken: .14 }, horn: J ? [96, 84, 76] : [34, 32, 36], spitz: J ? [62, 56, 54] : [16, 15, 18],
  schnabelfarbe: J ? (t, hoch) => hoch ? V.mi([100, 90, 82], [58, 52, 52], auf(.2, .9, t)) : V.mi([220, 180, 100], [110, 92, 76], auf(.2, .8, t)) : undefined,
  lippe: J ? [222, 180, 96] : [44, 36, 36],
  flz: .68, hand: .58, hand10: [15, 16.5, 19, 22, 24, 24.5, 24, 22, 19, 14], finger: 4, tief: 1.0, spann: 43, huellkurz: .5,
  schwanz: 10.6, schwanzbreit: 1.6, stufe: .08, faecher: 46,
  beinfarbe: J ? [176, 148, 136] : [138, 112, 104], fuss: 1.12, lauf: 1.02, schenkel: 1.7,
  vh: { lied: "schwatz", knicksen: 3, laufen: 1, flink: 2, schlag: 12, schlagAbflug: 13, bremsschlag: 13 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend (die ersten sieben mal sieben Federn der Reihen) */
const reihen = G.GF.reihen; G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .7 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Wasseramsel", laenge_cm: 18, spannweite_cm: 28, mcm: 0.8889, ...G, glsl: GLSL };
};
