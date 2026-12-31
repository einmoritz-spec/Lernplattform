/* Zaunkönig. Gerüst in _drosseln.js: kugelrund, kurzer Schwanz steil hochgestellt, warm rotbraun mit feinen dunklen Querbändern an Flügeln, Schwanz, Flanken und Steiß,
   heller Überaugenstreif, dunkler Augenstreif, langer feiner leicht gebogener Schnabel, kräftige helle Füße */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const OB = [112, 74, 45], OBD = [94, 62, 40], ROST = [138, 80, 40], DU = [58, 38, 26], HELL = [222, 204, 170], KEHL = [200, 182, 154], BRUST = [163, 136, 106], BAUCH = [138, 104, 72], FL = [126, 86, 54];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .95, breit: .22, heb: .09, ...extra });
/* Querbänder nach dem Ort: 0 hell bis 1 dunkel, Abstand lang */
const band = (p, r, lang = 2.3, neig = .35) => { const t = (p[0] + p[1] * neig + (r - .5) * .55) / lang; return auf(-.25, .25, Math.cos(2 * Math.PI * t)); };
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, p }) {
  const rr = (r - .5);
  const brau = 1.05 - .05 * x - .10 * Math.max(0, -x - 1.6) + rr * .12;
  if (Math.abs(y - brau) < .30 - .05 * Math.max(0, -x - 2) && x < 1.9 && x > -4.2) return feder(V.mi(HELL, [204, 184, 148], z), { breit: .17, franse: .7, heb: .05 });
  if (y > brau) return feder(V.mi(OBD, [98, 62, 40], z), { typ: z < .3 ? 1 : 0, mc: DU, w: 2 });
  if (x < .2 && x > -3.6 && Math.abs(y + .02 - .06 * x) < .44 + rr * .3) return feder(V.mi([78, 52, 36], [96, 64, 42], z), { breit: .17 });
  const kehl = auf(-1.0, -1.9, y + rr * .5) * auf(-3.4, -1.2, x);
  if (y > -1.15 + rr * .6 && x < -.4) return feder(V.mi(z < .42 ? [190, 166, 132] : [126, 92, 62], OB, auf(-2.2, -3.8, x)), { breit: .17 });
  return feder(V.mi(V.mi(BRUST, KEHL, kehl), [160, 134, 104], z * .55), { breit: .18, typ: z > .86 ? 3 : 0, mc: [118, 90, 66], kehle: auf(-1.8, -2.5, y) });
}
const ruecken = ({ p, u, z, r }) => { const c = V.mi(V.mi(OB, OBD, z), ROST, auf(3.0, .8, u)), b = band(p, r, 1.7, -.5) * auf(5.0, 2.2, u); return feder(V.mi(c, DU, b * .8), { franse: .85 }); };
const unten = ({ p, u, z, r, v }) => {
  const hinten = auf(7.0, 3.0, u + (r - .5) * 1.4 - v * .8), c = V.mi(V.mi(BRUST, BAUCH, auf(6.4, 3.2, u)), FL, auf(-.55, .15, v + (r - .5) * .3));
  const b = band(p, r, 2.1, .12) * mi(.0, 1, hinten);
  return feder(V.mi(V.mi(V.mi(c, [150, 122, 92], z * .5), [184, 154, 116], (1 - b) * hinten * .45), DU, b * .9), { franse: .7, typ: b < .3 && z > .96 ? 3 : 0, mc: hinten > .4 ? HELL : [120, 90, 64], kehle: auf(6.0, 7.0, u) });
};
const hose = ({ z }) => feder(z < .4 ? [84, 58, 40] : V.mi(FL, ROST, z), { franse: 1 });
const steiss = ({ z, r }) => { const k = (z * 7 + .3) % 1; return feder(k < .38 ? DU : V.mi(ROST, FL, z), { typ: k > .8 ? 3 : 0, mc: HELL, franse: .9 }); };
const buerzel = ({ z }) => feder(z < .28 ? DU : V.mi(ROST, OB, z), { franse: .75, typ: z > .9 ? 3 : 0, mc: HELL });
const GLSL = {
  konst: `const vec3 BR=vec3(.165,.072,.026),DK=vec3(.024,.013,.008),HE=vec3(.50,.34,.17),RO=vec3(.250,.092,.026),GB=vec3(.20,.14,.09),WS=vec3(.70,.62,.48);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){/* Handschwingen: außen hell und dunkel gewürfelt */if(un)c=mix(GB,GB*.6,step(.5,fract(y*11.)));else{c=BR*(.8+.3*h1);float f=fract(y*11.5),b=smoothstep(.0,.12,f)*(1.-smoothstep(.45,.57,f));c=mix(c,DK,(1.-b)*.85);c=mix(c,HE,b*step(0.,x)*smoothstep(.15,.3,y)*.9);}}
  else if(g<1.5||g>5.5){if(un)c=GB*(.8+.3*step(.5,fract(y*7.)));else{c=BR*(.9+.25*h1);float f=fract(y*8.),b=smoothstep(.0,.12,f)*(1.-smoothstep(.4,.52,f));c=mix(c,DK,b*.9);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=BR*(.9+.2*h1);else{float l=ar<1.5?6.8:ar<2.5?7.6:ar<3.5?5.8:ar<4.5?4.6:3.8,f=fract(y*l/1.25),b=smoothstep(.0,.12,f)*(1.-smoothstep(.42,.54,f));c=BR*(.9+.25*h1);c=mix(c,DK,b*(ar<5.5?.85:.4));
      float tp=smoothstep(1.,.55,length(vec2(x*2.0,(y-.86)/.085)));if(ar>1.5&&ar<4.5)c=mix(c,WS,tp*step(.4,hs(vec2(i,ar+.3))));}}
  else if(g<3.5)c=mix(RO*.6,GB,hs(vec2(z,5.)));
  else if(g<4.5){c=(un?BR*.8:RO*(.75+.2*h1));float f=fract(y*12.+abs(x)*.25),b=smoothstep(.0,.12,f)*(1.-smoothstep(.40,.52,f));c=mix(c,DK,b*.92);}
  else if(g<5.5)c=un?GB:BR*.8;
`,
  schaft: [.04, .02, .012], bauch: [.30, .20, .11], lid: [[.10, .05, .025], [.35, .24, .13]], glanz: [.4, .35, .3], hornglanz: .3,
  rund: [.45, .45, .5, .55, .35, .45], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 5,
  kopf: 1.48, kopfmitte: [12.2, 26.30], kopfbreit: 1.02,
  achse: [[-9.6, 17.10, 2.23, 2.68, 2.42], [-7.8, 16.70, 4.19, 4.82, 4.28], [-5, 16.30, 6.42, 6.96, 6.23], [-1.6, 16.10, 8.18, 8.57, 7.81], [1.8, 16.60, 9.02, 9.11, 8.37], [5.2, 18.00, 8.84, 8.93, 8.18], [8.2, 20.10, 7.91, 7.95, 7.44], [10.4, 22.80, 6.70, 6.34, 6.14]],
  sk: { HUEFTE: [.2, 11.10], HALS_A: [7.0, 19.60], SCHWANZ: [-9.0, 19.10], KNIE: [2.4, 8.50, 3.4], FERSE: [-1.2, 5.88, 3.0], FUSS: [1.4, .5, 2.9] },
  schwanzrichtung: [-.56, .83], bug: [8.6, 20.90], flrichtung: [-.975, -.222], flschulter: [3.4, 4.0, 6.2],
  auge: 1.08, augenort: [7.45, 33.45], iris: [52, 30, 18], pupille: .72, ring: [128, 100, 74], ringbreit: .30, augeextra: { glanz: .9 }, mundwinkel: 9.0,
  schnabelform: { lang: 4.8, hoch: .56, tief: .42, dick: .47, first: 1.3, kinn: 1.1, haken: .42 }, horn: [72, 52, 40], spitz: [46, 34, 30], lippe: [132, 100, 66],
  schnabelfarbe: (t, h, oben) => oben ? V.mi([88, 64, 46], [44, 32, 28], auf(.2, .7, t)) : V.mi([206, 168, 118], [86, 62, 44], auf(.45, .95, t)),
  flz: .66, hand: .56, finger: 5, tief: 1.05, flbreit: 1.38, huellkurz: .5, spann: 42.6, hand10: [17, 18.4, 20, 21.6, 23, 24, 24.4, 23.6, 21.4, 15], schwanz: 14.5, schwanzbreit: 1.3, stufe: .16, faecher: 42,
  beinfarbe: [172, 112, 78], fuss: 1.12, lauf: .82, schenkel: 1.6,
  vh: { schlag: 14, schlagAbflug: 14, bremsschlag: 14, flugschwanz: -1.0, lied: "triller", singen: { schwanz: .4 }, flink: 3, knicksen: 2, schwanzzucken: 3 } }, kleid);
const laenge = G.GF.laenge;
const reihen = G.GF.reihen;
/* beim steil gestellten Schwanz stünden die Unterschwanzdecken (die ersten 49) und der Bürzel als Stacheln ab: kürzer und nach hinten gelegt */
G.GF = { ...G.GF, laenge: (p, n, A) => laenge(p, n, A) * .92, reihen: (f, n) => reihen(f, n).map(([p, o], i) => { const d = V.e(V.mi(o.d, i < 49 ? [-.9, .1, o.d[2]] : [-.97, -.22, o.d[2]], i < 49 ? .6 : .85)); return [p, { ...o, d, n: V.e(V.p(o.n, d, -V.k(o.n, d))), L: o.L * (i < 49 ? .5 : .4) }]; }) };
G.fl.buerzelAr = 10;
/* großer runder Rumpf: gröberes Hautnetz, sonst läuft form.js über */
G.haut = { ...G.haut, h: .40 };
return { name: "Zaunkönig", laenge_cm: 9.5, spannweite_cm: 15, mcm: 1.6842, ...G, glsl: GLSL };
};
