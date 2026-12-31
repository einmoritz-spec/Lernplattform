/* Rohrschwirl. Gerüst in _drosseln.js, Bau wie der Teichrohrsänger: oben ungestreift dunkel rötlichbraun, breiter gerundeter Schwanz mit sehr langen Unterschwanzdecken
   (blasse Spitzen), weißliche Kehle, verwaschen braune Brust mit angedeuteten Stricheln, braune Flanken, kaum Überaugenstreif, rosa Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const jung = kleid === "jung";
const OL = jung ? [152, 108, 64] : [105, 82, 57], OLD = jung ? [122, 82, 48] : [91, 70, 49], ROST = [112, 76, 50], WEISS = [232, 224, 208], CREME = [208, 188, 158], BEIGE = jung ? [168, 118, 74] : [148, 114, 80];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .75, breit: .20, heb: .06, ...extra });
/* x, y vom Auge aus im Kopfmaß. Grenzen nach dem Ort der Feder */
function kopffarbe({ x, y, z, r, q }) {
  const oben = V.mi(OL, OLD, z);
  /* weiße Kehle: unter einer Linie vom Schnabelwinkel schräg nach hinten unten */
  const kg = y + .95 - .16 * x + (r - .5) * .45;
  if (kg < 0 && x > -3.6) return feder(V.mi(WEISS, CREME, auf(-.2, -2.2, x) * .8 + z * .2), { breit: .19, kehle: 1 });
  /* heller Strich vom Schnabel zum Auge, dahinter fast nichts */
  if (x > .5 && x < 2.4 && Math.abs(y - .66 + .08 * x) < .17) return feder(V.mi([148, 122, 92], OL, auf(2.0, 2.9, x)), { breit: .15, franse: .7 });
  if (x > .3 && x < 2.6 && Math.abs(y - .05) < .3) return feder([86, 66, 46], { breit: .15 });
  const wange = auf(.5, -.9, y + (r - .5) * .4) * auf(-3.6, -1.6, x);
  let c = V.mi(oben, [140, 114, 84], wange);
  if (y > 1.2) c = V.mi(c, [84, 62, 42], auf(1.0, 1.9, y) * .8);
  return feder(c, { breit: .18, kehle: kg < .8 ? .4 : 0 });
}
const ruecken = ({ u, z, r }) => feder(V.mi(V.mi(OL, OLD, z), ROST, auf(3.2, 1.2, u + (r - .5))), { franse: .7 });
const unten = ({ u, z, r, v }) => { const s = auf(-.85, -.20, v + (r - .5) * .25), flanke = V.mi(CREME, BEIGE, auf(5.2, 2.4, u)); let c = V.mi(V.mi(WEISS, CREME, auf(5.8, 3.5, u)), flanke, s); c = V.mi(c, OL, auf(.0, .42, v) * auf(2.0, 4.5, u) * .7); if (u > 6.2) c = V.mi(c, WEISS, auf(6.2, 7.0, u) * auf(.1, -.3, v)); const brust = auf(3.6, 4.6, u) * auf(6.6, 5.8, u); c = V.mi(c, [164, 132, 98], brust * .85); if (brust > .5 && v > -.75 && z < .28) c = V.mi(c, [106, 80, 56], .6); return feder(c, { franse: .85, kehle: auf(5.8, 6.8, u) }); };
const hose = ({ z }) => feder(V.mi([136, 104, 72], [120, 90, 62], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi([158, 118, 82], [136, 100, 69], z), { franse: .75, breit: .3, typ: 3, mc: [184, 158, 128], w: 2.4 });
const buerzel = ({ z }) => feder(V.mi(ROST, [98, 68, 45], z), { franse: .6 });
const lin = c => "vec3(" + c.map(v => Math.pow(v / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 BR=${lin([74, 56, 40])},OL=${lin(OL)},SAUM=${lin([124, 94, 64])},GB=${lin([112, 92, 72])};`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.85+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.45,.75,x)*(1.-smoothstep(.7,.92,y))*.8);}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.75,smoothstep(.5,1.,y));else{c=BR*(.9+.2*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.4,.85,x)*.75);if(g>5.5)c=mix(c,OL,.55);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=OL;else if(ar<1.5)c=BR*(.85+.2*h1);else if(ar<2.5){c=mix(BR,OL,.55);c=mix(c,SAUM,smoothstep(.5,.9,abs(x))*.5);}else c=OL*(.92+.16*h1);}
  else if(g<3.5)c=mix(GB,GB*1.4,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.8;else{c=mix(BR,OL,.45)*(.85+.2*h1);c=mix(c,SAUM*.8,smoothstep(.6,.95,abs(x))*.5);}}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.06, .045, .03], bauch: [.36, .29, .21], lid: [[.14, .09, .05], [.34, .24, .15]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 89,
  achse: [[-10, 11.6, 1.5, 1.7, 1.7], [-7.8, 12.4, 2.7, 2.9, 2.8], [-5.2, 13.3, 4.0, 4.4, 4.1], [-2.2, 14.5, 5.1, 5.7, 5.2], [1.1, 16.1, 5.7, 6.5, 5.8], [4.1, 18.1, 5.8, 6.4, 5.7], [6.7, 20.4, 5.2, 5.4, 5.0], [8.6, 22.8, 4.2, 4.1, 4.0]],
  sk: { HALS_A: [5.0, 18.8], SCHWANZ: [-9.4, 11.7], HUEFTE: [.2, 11.6], KNIE: [2.2, 10.2, 2.9], FERSE: [-1.4, 6.4, 2.5] }, schenkel: 1.25,
  kopf: 1.09, kopfmitte: [11.3, 25.0], kopfbreit: .94,
  auge: .94, augenort: [7.65, 33.75], iris: [62, 38, 22], pupille: .62, ring: [166, 138, 108], ringbreit: .42, augeextra: { glanz: .8 },
  schnabelform: { lang: 5.6, hoch: .74, tief: .48, dick: .62, first: 1.35, kinn: 1.1, haken: .07 }, mundwinkel: 8.7,
  schnabelfarbe: (t, hoch, oben) => V.mi(oben ? V.mi([76, 58, 48], [44, 36, 32], auf(.3, .85, hoch)) : [190, 140, 112], [60, 48, 42], auf(oben ? .6 : .75, 1, t)), horn: [92, 70, 54], lippe: [190, 120, 76], rachen: [212, 120, 60], zunge: [210, 130, 76],
  bug: [5.4, 19.4], flrichtung: [-.91, -.415], flz: .70, hand: .62, flbreit: .84, flschulter: [1.8, 2.5, 2.3], spann: 38.6, finger: 3,
  schwanz: 20.5, schwanzbreit: 2.3, stufe: .26, faecher: 50, schwanzrichtung: [-.90, -.436],
  beinfarbe: [162, 116, 104], fuss: 1.0, lauf: .70,
  vh: { schlag: 6.0, schlagAbflug: 6.6, bremsschlag: 7.0 } }, kleid);
G.fl.buerzelAr = 10;
/* die Unterschwanzdecken (die ersten 49 Federn der Reihen) reichen weit über den Schwanz */
const reihen = G.GF.reihen;
G.GF.reihen = (feld, normal) => reihen(feld, normal).map((f, i) => i < 49 ? [f[0], { ...f[1], L: f[1].L * 1.45 }] : f);
return { name: "Rohrschwirl", laenge_cm: 14, spannweite_cm: 20, mcm: 1.1429, ...G, glsl: GLSL };
};
