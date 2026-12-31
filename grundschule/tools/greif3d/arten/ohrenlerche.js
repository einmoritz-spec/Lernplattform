/* Ohrenlerche. Gerüst in _drosseln.js, gebaut wie die Feldlerche: blassgelbes Gesicht mit schwarzer Maske, schwarzer Stirnbalken, der in zwei feine Federohren ausläuft,
   schwarzes Brustband, oben rosagraubraun, weißer Bauch, schwarzer Schwanz mit weißen Kanten, schwarze Beine. Kleid w: blasser, brauner, stärker gestrichelt, kaum Federohren */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const w = kleid === "w";
const BR = [140, 114, 96], BRH = [170, 146, 128], BRD = [118, 92, 74], DU = [66, 48, 36], ROSA = [164, 122, 108], WEISS = [236, 233, 226], FL = [180, 150, 130];
const GE = w ? [222, 204, 142] : [240, 214, 96], GEH = w ? [232, 218, 168] : [246, 228, 128], SW = w ? [82, 68, 56] : [30, 27, 28], SWH = w ? [112, 94, 76] : [46, 40, 38];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .21, heb: .08, ...extra });
/* Längsstreifen nach dem Ort (Winkel um die Längsachse) */
const streif = (p, r, abstand = 2.5, breit = .2) => { const q = Math.atan2(Math.abs(p[2]), p[1] - 12.4 - .2 * p[0]) * 8.2 + (r - .5) * 1.6; return auf(breit - .2, breit + .2, Math.cos(2 * Math.PI * q / abstand)); };
const schwarz = (z, extra = {}) => feder(V.mi(SW, SWH, z * z), { breit: .17, franse: .7, heb: .05, ...extra });
const gelb = (z, extra = {}) => feder(V.mi(GE, GEH, z), { breit: .17, franse: .75, heb: .05, ...extra });
/* Brustband nach dem Ort: Halbmond quer über die Vorderbrust, an den Seiten höher gezogen */
const brustband = (p, r) => { const z = Math.abs(p[2]); if (p[0] < 11.6 - .1 * z || z > (w ? 4.4 : 5.4)) return null; const d = p[1] - (15.6 + .085 * z * z) + (r - .5) * .7; return d < (w ? .7 : 1.1) && d > (w ? -.8 : -1.3) ? 0 : d >= 0 ? 1 : -1; };
/* Abstand zur Strecke a-b mit Halbmessern ra, rb, < 0 innen */
const strecke = (x, y, a, b) => { const vx = b[0] - a[0], vy = b[1] - a[1], t = Math.min(1, Math.max(0, ((x - a[0]) * vx + (y - a[1]) * vy) / (vx * vx + vy * vy))); return Math.hypot(x - a[0] - vx * t, y - a[1] - vy * t) - mi(a[2], b[2], t); };
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, p }) {
  const rr = (r - .5) * .22, band = brustband(p, r);
  if (band === 0) return schwarz(z, { kehle: 1, breit: .19 });
  /* Maske: vom Zügel unter das Auge und als Zipfel hinab auf die Wange */
  const maske = Math.min(strecke(x, y, [2.5, .05, .30], [.2, -.20, .62]), strecke(x, y, [.2, -.20, .62], [-.55, -.8, .72]), strecke(x, y, [-.55, -.8, .72], [-.85, -1.85, .30])) + rr;
  if (maske < 0) return schwarz(z);
  /* Balken über der Stirn und die beiden Streifen nach hinten in die Federohren */
  const balken = 1.62 - .05 * x + rr * .6;
  if (x > -3.9 && x < 1.5 && Math.abs(y - balken - (x < -1.0 ? (-1.0 - x) * .22 : 0)) < (x > -.4 ? .48 : .34)) return schwarz(z);
  if (y > balken) return feder(V.mi([142, 118, 102], [164, 140, 122], z), { breit: .15, typ: z < (w ? .7 : .35) ? 1 : 0, mc: DU, w: 1.6 });
  /* Ohrdeckenrand braun, sonst Gesicht und Kehle gelb */
  const ohr = Math.hypot((x + 2.3) / 1.15, (y + .55) / .8) + rr;
  if (ohr < 1) return feder(V.mi([152, 122, 90], [180, 154, 104], z), { breit: .16, typ: w && z > .6 ? 1 : 0, mc: DU, w: 2 });
  if (x > -3.1 && y > -3.0 + rr && !(x < -2.2 && y < -1.6)) return gelb(z, { kehle: auf(-1.8, -2.6, y) });
  if (band === -1) return feder(V.mi(WEISS, [216, 208, 196], z), { typ: z < .25 ? 1 : 0, mc: BRD, w: 1.8 });
  return feder(V.mi(ROSA, BRH, z), { breit: .17, typ: z < (w ? .4 : .15) ? 1 : 0, mc: DU, w: 1.8 });
}
const ruecken = ({ p, u, z, r }) => {
  if (brustband(p, r) === 0) return schwarz(z, { breit: .2 });
  const s = streif(p, r, 2.5, w ? .15 : .45) * auf(1.0, 2.4, u), nacken = auf(5.0, 6.6, u + (r - .5));
  const g = V.mi(V.mi(V.mi(BR, BRD, z), BRH, z > .68 ? .9 : 0), ROSA, Math.max(nacken * (w ? .5 : 1), auf(3.0, 1.4, u) * .8));
  return feder(V.mi(g, DU, s * (1 - nacken * .8)), { franse: .85, typ: s < .4 && z < (w ? .5 : .3) ? 1 : 0, mc: DU, w: 1.5 });
};
const unten = ({ p, u, z, r, v }) => {
  const band = brustband(p, r);
  if (band === 0) return schwarz(z, { kehle: auf(5.8, 6.8, u), breit: .2 });
  if (band === 1 && p[0] > 13.5 && u > 5) return gelb(z, { kehle: 1 });
  const flanke = auf(-.65, .0, v + (r - .5) * .3) * auf(6.6, 5.2, u), grau = auf(3.8, 5.4, u + (r - .5));
  let c = V.mi(WEISS, [220, 214, 204], z); c = V.mi(c, V.mi([196, 182, 170], [214, 204, 194], z), grau * .7); c = V.mi(c, V.mi(FL, ROSA, z), flanke);
  const s = streif(p, r, 2.8, .45) * flanke * auf(2.0, 3.4, u);
  return feder(V.mi(c, BRD, s * (w ? .8 : .45)), { franse: .95, typ: w && u > 4.5 && z < .3 ? 1 : 0, mc: DU, w: 1.8 });
};
const hose = ({ z }) => feder(V.mi(FL, WEISS, z * .5), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(WEISS, [218, 212, 204], z), { franse: .9 });
const buerzel = ({ z }) => feder(V.mi([162, 118, 98], [140, 104, 86], z), { franse: .75, typ: z < .4 ? 1 : 0, mc: DU, w: 1.8 });
const GLSL = {
  konst: `const vec3 BR=vec3(.115,.074,.052),DK=vec3(.024,.017,.013),SA=vec3(.36,.24,.17),HE=vec3(.55,.45,.34),GB=vec3(.42,.38,.32),SW=vec3(.0085,.0075,.0085),WS=vec3(.84,.82,.74);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.75+.25*h1);c=mix(c,SA,step(0.,x)*smoothstep(.62,.9,r)*(1.-smoothstep(.8,.97,y)));}}
  else if(g<1.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.65+.2*h1);c=mix(c,SA,smoothstep(.6,.88,r)*step(0.,x));c=mix(c,HE,smoothstep(.90,.96,y));}}
  else if(g>5.5){/* lange Schirmfedern: dunkel mit breitem hellem Saum */c=un?GB:mix(DK*1.4,SA,max(smoothstep(.45,.75,r),smoothstep(.92,.98,y)));}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5){c=mix(mix(SA,HE,h1)*.85,DK,smoothstep(.65,.30,r)*(1.-smoothstep(.85,1.,y)));}else if(ar<1.5)c=BR*(.8+.2*h1);else{c=mix(DK*1.3,SA*(.8+.35*h1),smoothstep(.40,.70,r));if(ar<4.5)c=mix(c,HE,smoothstep(.82,.90,y));}}
  else if(g<3.5)c=mix(SA*.6,GB,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz: schwarz, die mittleren Federn braun, die äußersten mit weißer Außenfahne */c=SW*(1.+h1);if(i<.5)c=mix(BR,SA,smoothstep(.55,.9,r));else if(i>4.5)c=mix(c,WS,step(0.,x)*smoothstep(.05,.25,r));else if(i>3.5)c=mix(c,WS,step(0.,x)*smoothstep(.55,.75,r));}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.04, .025, .014], bauch: [.55, .46, .33], lid: [[.16, .10, .055], [.40, .30, .18]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 17, haube: 1.4,
  kopf: 1.16, kopfmitte: [12.4, 21.00],
  achse: [[-12, 10.60, 1.55, 1.68, 1.91], [-9.6, 10.80, 2.91, 3.27, 3.19], [-6.6, 11.20, 4.46, 5.03, 4.82], [-3, 11.80, 5.82, 6.62, 6.28], [0.8, 12.70, 6.64, 7.50, 7.10], [4.6, 14.00, 6.64, 7.59, 7.01], [7.6, 15.90, 5.92, 6.71, 6.19], [9.8, 18.60, 4.82, 4.94, 4.73]],
  sk: { HUEFTE: [.2, 11.80], HALS_A: [6.0, 15.40], SCHWANZ: [-11.2, 10.80], KNIE: [2.2, 8.00, 3.2], FERSE: [-1.4, 5.26, 2.8] }, schwanzrichtung: [-.97, -.243], bug: [7.0, 16.20], flrichtung: [-.965, -.262],
  auge: 1.0, iris: [52, 32, 20], pupille: .7, ring: w ? [150, 128, 96] : [62, 52, 44], augeextra: { glanz: .85 },
  schnabelform: { lang: 3.8, hoch: .88, tief: .70, dick: .68, first: 1.6, kinn: 1.15, haken: .22 }, horn: [72, 70, 76], spitz: [36, 34, 38], lippe: [96, 88, 92],
  schnabelfarbe: (t, h, oben) => oben ? V.mi([78, 74, 80], [32, 30, 34], auf(.25, .7, t)) : V.mi([160, 156, 164], [52, 50, 56], auf(.45, .85, t)),
  flz: .80, hand: .74, finger: 3, tief: 1.02, flbreit: 1.12, spann: 52.4, schwanz: 17, schwanzbreit: 1.5, stufe: -.10, faecher: 42,
  beinfarbe: [52, 46, 46], fuss: 1.0,
  vh: { lied: "triller", laufen: 1, flink: 1.8 } }, kleid);
/* lange Hinterkralle */
G.bein = { ...G.bein, hinten: [1.9, 3.1] };
/* Federohren: je ein schmales Büschel eigener Federn am hinteren Ende der schwarzen Streifen, nach hinten oben abstehend */
const reihen = G.GF.reihen, gross = w ? .34 : .66;
G.GF = { ...G.GF, reihen: (feld, normal) => { const R = reihen(feld, normal); for (const s of [1, -1]) for (let i = 0; i < 4; i++) { const k = i / 3, j = (i * .618) % 1; let p = [12.3 - 1.5 * k, 23.4 + .35 * j, s * (2.1 + .1 * Math.sin(i * 2.4))]; for (let q = 0; q < 6; q++) p = V.p(p, normal(p), -feld(p) * .8);
  const d = V.e([-.82, .48 + .14 * j, s * .12]), n0 = normal(p); R.push([V.p(p, n0, .1), { d, n: V.e(V.p(n0, d, -V.k(n0, d))), L: gross * (2.4 + 2.2 * Math.sin(Math.PI * (.2 + .7 * k)) + .5 * j), fall: 0, f: schwarz(j, { breit: .065, franse: .5, heb: .1 }) }]); } return R; } };
/* Unterschwanzdecken kürzer und anliegend */
const kurz = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => kurz(f, n).map(([p, o], i) => [p, i < 49 ? { ...o, L: o.L * .68 } : o]) };
G.fl.buerzelAr = 10;
return { name: "Ohrenlerche", laenge_cm: w ? 16 : 17, spannweite_cm: w ? 31 : 33, mcm: w ? 1 : 0.9412, ...G, glsl: GLSL };
};
