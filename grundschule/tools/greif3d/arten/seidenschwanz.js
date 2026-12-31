/* Seidenschwanz. Gerüst in _drosseln.js: füllig, seidig glattes rosabraunes Gefieder, lange spitze Haube nach hinten (eigene Federreihe), schwarze Augenmaske
   und Kehle, rostbraunes Gesicht, grauer Bürzel, rostrote Unterschwanzdecken, schwarzer Schwanz mit gelber Endbinde, schwarze Flügel mit weißen und gelben
   Zeichen und roten Wachsplättchen an den Armschwingen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const ROSA = [158, 132, 122], BRAUN = [130, 108, 99], BAUCH = [180, 172, 170], GRAU = [134, 132, 138], ROST = [166, 76, 38], GESICHT = [152, 76, 44], SW = [22, 20, 22], WS = [240, 236, 228];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .3, breit: .25, heb: .03, ...extra });
const vieleck = (P, x, y) => { let d = 9, innen = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((b > y) !== (e > y) && x < a + u * (y - b) / v) innen = !innen; } return innen ? -d : d; };
/* x, y vom Auge aus im Kopfmaß. Maske: vom Schnabel durchs Auge, hinten spitz aufwärts unter die Haube; Kehlfleck unter dem Schnabel */
const MASKE = [[2.4, .0], [1.6, .6], [.5, .85], [-.8, .75], [-2.2, .9], [-4.3, 1.5], [-2.8, .1], [-1.2, -.65], [.3, -.7], [2.3, -.75]];
const KEHLE = [[2.8, -1.2], [1.5, -1.5], [.2, -2.0], [-.1, -3.1], [.7, -4.0], [2.8, -3.8]];
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .16;
  if (vieleck(MASKE, x, y) + n * .4 < 0 || vieleck(KEHLE, x, y) + n < 0) return feder(V.mi(SW, [34, 28, 30], z), { breit: .18 });
  /* heller Bartstrich und kleiner Fleck unter dem Auge */
  if (x > .5 && x < 2.3 && y < -.78 && y > -1.22 - n || Math.hypot((x + .35) / .6, (y + .98) / .23) < 1) return feder(WS, { breit: .14, franse: .4 });
  /* rostbraunes Gesicht: Stirn, Wange vorn, weich nach hinten in das Rosabraun */
  const vorn = auf(-3.2 + 2.6 * auf(.6, 1.8, y), .2 + 1.2 * auf(.6, 1.8, y), x + n * 4) * mi(1, .8, auf(-1.5, -2.8, y));
  const grund = V.mi(ROSA, BRAUN, auf(.3, 1.8, y) * .8 + (z - .5) * .3);
  return feder(V.mi(grund, V.mi(GESICHT, [132, 64, 38], z), vorn), { breit: .2, kehle: auf(-2.2, -3, y) * .5 });
}
const ruecken = ({ u, z, r }) => { const uu = u + (r - .5) * .5; return uu < 2.8 ? feder(V.mi(GRAU, [120, 118, 124], z), { breit: .28 }) : feder(V.mi(V.mi(BRAUN, [138, 110, 98], z), ROSA, auf(5.5, 7, uu) * .7), { breit: .28 }); };
const unten = ({ u, z, r, v }) => {
  if (u + (r - .5) * .6 < 2.3 && v < -.1) return feder(V.mi(ROST, [146, 64, 30], z), { breit: .28 });
  const bauch = auf(5.4, 3.6, u + (r - .5)) * auf(.0, -.6, v), flanke = auf(4.5, 2.5, u);
  let c = V.mi(ROSA, [168, 136, 122], z); c = V.mi(c, V.mi(BAUCH, [176, 168, 168], z), bauch); c = V.mi(c, [162, 150, 148], flanke * (1 - bauch) * .7);
  return feder(c, { kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi([164, 144, 134], BRAUN, z), { franse: .8 });
const steiss = ({ z }) => feder(V.mi(ROST, [142, 62, 30], z), { franse: .5 });
const buerzel = ({ z }) => feder(V.mi(GRAU, [120, 118, 124], z), { franse: .35 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0062,.0058,.0070),GS=vec3(.165,.150,.150),BR=vec3(.215,.140,.108),GR=vec3(.200,.195,.212),WS=vec3(.86,.84,.80),GE=vec3(.90,.60,.008),RO=vec3(.62,.018,.008),GB=vec3(.21,.19,.19);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){/* Handschwingen: schwarz, an der Spitze außen gelber Strich und weißer Haken */c=un?mix(GB,GB*.35,smoothstep(.55,.85,y)):SW*(1.+.5*h1);float au=step(0.,x)*step(2.5,i);c=mix(c,GE,au*smoothstep(.73,.76,y)*(1.-smoothstep(.93,.95,y))*smoothstep(.45,.6,r));c=mix(c,WS,step(2.5,i)*smoothstep(.935,.95,y));}
  else if(g<1.5){/* Armschwingen: grau, schwarz, weißes Spitzenfeld außen, rotes Wachsplättchen */c=un?mix(GB,GB*.4,smoothstep(.45,.8,y)):mix(SW*(1.+.5*h1),GR*.6,(1.-smoothstep(.35,.50,y)));c=mix(c,WS,step(0.,x)*smoothstep(.75,.77,y)*(1.-smoothstep(.87,.885,y)));c=mix(c,RO,step(1.5,i)*smoothstep(.88,.90,y)*smoothstep(.48,.30,ax));}
  else if(g>5.5){c=un?GB:BR*(.62+.2*h1);if(i<10.5&&!un)c=mix(c,RO,smoothstep(.93,.95,y)*smoothstep(.45,.25,ax));}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=GR*(.95+.1*h1);else if(ar<1.5){/* Handdecken: schwarz mit weißen Spitzen */c=mix(SW*(1.+.5*h1),WS,smoothstep(.73,.76,y));}else if(ar<2.5)c=mix(BR*(.7+.2*h1),GR*.55,smoothstep(.6,.95,y));else c=BR*(.86+.22*h1);}
  else if(g<3.5)c=mix(GB*1.2,GB*1.7,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz: grau, zur Spitze schwarz, breite gelbe Endbinde */c=mix(GR*.85,SW*(1.+.6*h1),smoothstep(.30,.58,y));c=mix(c,GE,smoothstep(.775,.79,y));}
  else if(g<5.5)c=un?GB*.7:SW*1.3;
`,
  schaft: [.03, .025, .025], bauch: [.42, .32, .28], lid: [[.012, .008, .008], [.08, .05, .04]], glanz: [.35, .35, .35], hornglanz: .34,
  rund: [.34, .34, .42, .45, .24, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const haube = 3.0;
/* etwas schlanker als beim Rotkehlchen: Bauch flacher, Rücken gerade */
const ACHSE = [[-11, 11.8, 1.8, 1.9, 2.1], [-8.8, 13.0, 3.6, 3.6, 3.9], [-6.0, 14.6, 5.4, 5.5, 5.8], [-2.6, 16.4, 6.8, 7.0, 7.1], [1.2, 18.3, 7.7, 8.1, 7.8], [4.4, 20.6, 7.8, 8.3, 7.8], [6.6, 23.4, 7.2, 7.4, 7.0], [7.5, 26.4, 6.2, 5.6, 5.7]];
const G = drossel({ achse: ACHSE, kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 29,
  breit: .96, kopf: 1.28, kopfmitte: [9.3, 29.3],
  auge: 1.05, augenort: [7.5, 33.4], iris: [86, 34, 22], pupille: .66, ring: [46, 28, 26], ringbreit: .26, augeextra: { glanz: 1.2 },
  schnabelform: { lang: 3.7, hoch: .96, tief: .72, dick: .92, first: 2.2, kinn: 1.2, haken: .3 }, mundwinkel: 8.3, borsten: 0,
  horn: [40, 36, 38], spitz: [20, 18, 20], schnabelfarbe: (t, h, oben) => oben ? V.mi([44, 40, 44], [18, 17, 19], auf(.3, .8, t)) : V.mi([104, 86, 84], [28, 25, 27], auf(.3, .75, t)), lippe: [56, 40, 40],
  beinfarbe: [56, 48, 48], lauf: .8, fuss: .95,
  flz: .84, hand: .82, spann: 48.3, finger: 2, hand10: [19, 21, 23.5, 26, 28.5, 30.5, 31.5, 31, 28, 15], schwanz: 15.5, schwanzbreit: 1.55, stufe: .03, faecher: 38,
  haube, vh: {} }, kleid);
G.fl.buerzelAr = 10;
/* Haube: lange weiche Federn vom Scheitel nach hinten, hinten am längsten und leicht aufgerichtet, laufen spitz zu (Orte und Längen im Kopfmaß) */
const KK = 1.28, KM = [9.3, 29.3], W = (x, y, z) => [KM[0] + KK * (x - 6.2), KM[1] + KK * (y - 33.4), KK * z];
const alt = G.GF.reihen;
G.GF = { ...G.GF, reihen: (feld, normal) => {
  const R = alt(feld, normal); let k = 0; const zz = () => (++k * .6180339) % 1;
  for (let r = 0; r < 13; r++) { const t = r / 12, x = 8.5 - 4.6 * t, n = 9; for (let i = 0; i < n; i++) {
    const a = ((i + (r % 2) * .5) / (n - .5) - .5) * 2;
    let p = W(x + (zz() - .5) * .25, 36.8, a * 1.7 * (1 - .15 * t)); for (let q = 0; q < 12; q++) p = V.p(p, normal(p), -feld(p) * .8);
    const nn = normal(p); p = V.p(p, nn, .05);
    const d = V.e([-1, mi(.16, .40, t) - .2 * Math.abs(a) + (zz() - .5) * .06, -a * mi(.14, .38, t)]), fn = V.e(V.p(nn, d, -V.k(nn, d)));
    const L = KK * mi(1.3, 6.2, auf(.1, .95, t)) * (1 - .38 * Math.abs(a) ** 1.5) * (.9 + .2 * zz());
    const c = V.mi(V.mi([150, 76, 46], [130, 66, 42], zz()), V.mi([144, 108, 94], [122, 94, 84], zz()), auf(.15, .75, t + .25 * Math.abs(a)));
    R.push([p, { d, n: fn, L, fall: -.04, f: feder(c, { franse: .45, breit: .2, heb: .02 }) }]);
  } }
  return R;
} };
return { name: "Seidenschwanz", laenge_cm: 19, spannweite_cm: 34, mcm: 0.8421, ...G, glsl: GLSL };
};
