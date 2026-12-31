/* Feldlerche. Gerüst in _drosseln.js: waagerechte Haltung am Boden, kurze aufstellbare Haube, oben beigebraun und dunkel gestrichelt, heller Überaugenstreif und Augenring,
   rotbraune Ohrdecken, scharf begrenztes Strichelband auf der Brust über weißem Bauch, lange Schirmfedern, weiße Schwanzkanten, lange Hinterkralle */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const BR = [128, 96, 66], BRH = [162, 132, 98], BRD = [100, 76, 54], DU = [52, 37, 26], CREME = [218, 200, 166], BRUST = [186, 158, 120], FL = [162, 134, 100], WEISS = [234, 230, 218], OHR = [150, 106, 70];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .21, heb: .08, ...extra });
/* Längsstreifen nach dem Ort (Winkel um die Längsachse) */
const streif = (p, r, abstand = 2.5, breit = .2) => { const q = Math.atan2(Math.abs(p[2]), p[1] - 12.4 - .2 * p[0]) * 8.2 + (r - .5) * 1.6; return auf(breit - .2, breit + .2, Math.cos(2 * Math.PI * q / abstand)); };
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r }) {
  const rr = r - .5, ring = Math.hypot(x, y * 1.1);
  if (ring < 1.0 && ring > .5) return feder(V.mi(CREME, [214, 194, 158], z), { breit: .14, heb: .03 });
  if (y > .72 + rr * .4 - .08 * x && x < 2.4) return feder(z < .4 ? DU : V.mi([166, 130, 88], [196, 166, 120], (z - .4) * 1.6), { breit: .13, franse: .7, heb: .12, typ: z > .7 ? 1 : 0, mc: DU, w: 1.7 });
  if (y > .36 + rr * .4 - .1 * x && x < 2.2 && x > -3.6) return feder(V.mi(CREME, [214, 194, 154], z), { breit: .16 });
  const ohr = Math.hypot((x + 1.55) / 1.6, (y + .55) / 1.0) + rr * .3;
  if (ohr < 1) return feder(z < .28 ? [102, 72, 48] : V.mi(OHR, [172, 128, 86], z), { breit: .17, typ: z > .75 ? 1 : 0, mc: CREME, w: 2.2 });
  if (ohr < 1.4 && y < .2) return feder(V.mi(CREME, [212, 188, 148], z), { breit: .17 });
  if (y < -1.3 + rr * .4) return feder(V.mi(WEISS, CREME, z), { breit: .18, typ: z > .84 ? 1 : 0, mc: BRD, w: 2, kehle: auf(-1.8, -2.6, y) });
  return feder(V.mi(BRH, FL, z), { breit: .17, typ: z < .4 ? 1 : 0, mc: DU, w: 1.8 });
}
const ruecken = ({ p, u, z, r }) => {
  const s = streif(p, r) * auf(1.0, 2.4, u), g = V.mi(V.mi(BR, BRD, z), BRH, z > .68 ? .9 : 0);
  if (u + (r - .5) > 6.4) return feder(g, { typ: z < .6 ? 1 : 0, mc: DU, w: 1.5 });
  return feder(V.mi(g, DU, s), { franse: .85, typ: s < .4 && z < .4 ? 1 : 0, mc: DU, w: 1.4 });
};
const unten = ({ p, u, z, r, v }) => {
  /* Brustband: hinten und unten scharf begrenzt */
  const band = auf(4.4, 4.9, u + (r - .5) * .6 + v * 1.1), bauch = auf(.05, -.35, v + (r - .5) * .3) * (1 - band);
  if (band > .5) { const k = (z * 7 + .2) % 1; return feder(V.mi(k < .2 ? [96, 68, 46] : BRUST, [200, 170, 124], k < .2 ? 0 : z), { typ: k >= .2 && k < .62 ? 1 : 0, mc: DU, w: 1.6, breit: .19, kehle: auf(5.8, 6.8, u) }); }
  const flanke = 1 - bauch, c = V.mi(V.mi(FL, BRH, z), V.mi(WEISS, [222, 214, 196], z), bauch), s = streif(p, r, 2.8, .4) * flanke * auf(2.0, 3.4, u) * auf(-.7, -.1, v);
  return feder(V.mi(c, BRD, s * .9), { franse: .95 });
};
const hose = ({ z }) => feder(V.mi(FL, WEISS, z * .5), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(WEISS, CREME, z), { franse: .9 });
const buerzel = ({ z }) => feder(V.mi([154, 126, 90], [126, 98, 70], z), { franse: .75, typ: z < .4 ? 1 : 0, mc: DU, w: 1.8 });
const GLSL = {
  konst: `const vec3 BR=vec3(.095,.055,.028),DK=vec3(.022,.014,.009),SA=vec3(.30,.19,.095),HE=vec3(.46,.35,.21),GB=vec3(.30,.24,.17),SW=vec3(.040,.026,.016),WS=vec3(.84,.82,.74);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.75+.25*h1);c=mix(c,SA,step(0.,x)*smoothstep(.62,.9,r)*(1.-smoothstep(.8,.97,y)));}}
  else if(g<1.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.65+.2*h1);c=mix(c,SA,smoothstep(.6,.88,r)*step(0.,x));c=mix(c,HE,smoothstep(.90,.96,y));}}
  else if(g>5.5){/* lange Schirmfedern: dunkel mit breitem hellem Saum */c=un?GB:mix(DK*1.4,SA,max(smoothstep(.45,.75,r),smoothstep(.92,.98,y)));}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5){c=mix(mix(SA,HE,h1)*.85,DK,smoothstep(.65,.30,r)*(1.-smoothstep(.85,1.,y)));}else if(ar<1.5)c=BR*(.8+.2*h1);else{c=mix(DK*1.3,SA*(.8+.35*h1),smoothstep(.40,.70,r));if(ar<4.5)c=mix(c,HE,smoothstep(.82,.90,y));}}
  else if(g<3.5)c=mix(SA*.6,GB,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz: dunkel, äußerste Federn weiß, die nächsten mit weißer Außenfahne */c=SW*(.8+.3*h1);if(i<.5)c=mix(BR,SA,smoothstep(.55,.9,r));else c=mix(c,SA*.7,smoothstep(.75,.95,r)*.6);if(i>4.5)c=mix(c,WS,.95);else if(i>3.5)c=mix(c,WS,step(0.,x)*smoothstep(.1,.3,r));}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.04, .025, .014], bauch: [.55, .46, .33], lid: [[.16, .10, .055], [.40, .30, .18]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 13, haube: 1.2,
  kopf: 1.16, kopfmitte: [12.4, 21.00],
  achse: [[-12, 10.60, 1.55, 1.68, 1.91], [-9.6, 10.80, 2.91, 3.27, 3.19], [-6.6, 11.20, 4.46, 5.03, 4.82], [-3, 11.80, 5.82, 6.62, 6.28], [0.8, 12.70, 6.64, 7.50, 7.10], [4.6, 14.00, 6.64, 7.59, 7.01], [7.6, 15.90, 5.92, 6.71, 6.19], [9.8, 18.60, 4.82, 4.94, 4.73]],
  sk: { HUEFTE: [.2, 11.80], HALS_A: [6.0, 15.40], SCHWANZ: [-11.2, 10.80], KNIE: [2.2, 8.00, 3.2], FERSE: [-1.4, 5.26, 2.8] }, schwanzrichtung: [-.97, -.243], bug: [7.0, 16.20], flrichtung: [-.965, -.262],
  auge: 1.0, iris: [50, 30, 18], pupille: .7, ring: [196, 172, 134], augeextra: { glanz: .85 },
  schnabelform: { lang: 4.2, hoch: .96, tief: .74, dick: .72, first: 1.6, kinn: 1.15, haken: .22 }, horn: [112, 92, 76], spitz: [66, 52, 44], lippe: [176, 134, 92],
  schnabelfarbe: (t, h, oben) => oben ? V.mi([140, 112, 90], [66, 52, 44], auf(.15, .7, t)) : V.mi([214, 180, 138], [110, 88, 72], auf(.55, .95, t)),
  flz: .80, hand: .74, finger: 3, tief: 1.02, flbreit: 1.12, spann: 52.4, schwanz: 17, schwanzbreit: 1.5, stufe: -.10, faecher: 42,
  beinfarbe: [176, 128, 98], fuss: 1.0,
  vh: { lied: "triller", laufen: 1, flink: 1.8 } }, kleid);
/* lange Hinterkralle */
G.bein = { ...G.bein, hinten: [1.9, 3.1] };
/* aufstellbare Haube: längere Scheitelfedern hinter dem Auge */
const laenge = G.GF.laenge, strich = G.GF.strich;
const haube = (p, A) => auf(1.6, 2.5, p[1] - A.ort[1]) * auf(1.6, 0, p[0] - A.ort[0]) * auf(-7, -4.5, p[0] - A.ort[0]);
G.GF = { ...G.GF, laenge: (p, n, A) => laenge(p, n, A) * (1 + 1.1 * haube(p, A)), strich: (p, n, A) => { const h = haube(p, A), d = strich(p, n, A); return h > 0 ? V.e(V.mi(d, [-.6, .8, 0], h * .55)) : d; } };
/* Unterschwanzdecken kürzer und anliegend */
const kurz = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => kurz(f, n).map(([p, o], i) => [p, i < 49 ? { ...o, L: o.L * .68 } : o]) };
G.fl.buerzelAr = 10;
return { name: "Feldlerche", laenge_cm: 17, spannweite_cm: 33, mcm: 0.9412, ...G, glsl: GLSL };
};
