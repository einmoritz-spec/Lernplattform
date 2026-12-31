/* Heckenbraunelle. Gerüst in _drosseln.js: schlank und geduckt waagerecht, Kopf und Brust bleigrau, brauner Scheitel und Ohrfleck, Rücken und Flanken
   dunkel längs gestreift, spitzer dünner Schnabel, rotbraune Iris, orange Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const GR = [94, 103, 115], GRH = [114, 120, 130], BR = [124, 86, 56], BRD = [102, 72, 50], DU = [44, 31, 24], OHR = [106, 80, 60], FL = [158, 126, 96], BAUCH = [188, 184, 176], STEISS = [200, 186, 162];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .21, heb: .08, ...extra });
/* Längsstreifen nach dem Ort: quer zum Vogel gemessen (Winkel um die Längsachse), 0 Grund bis 1 Strich */
const streif = (p, r, abstand = 2.7, breit = .25) => { const q = Math.atan2(Math.abs(p[2]), p[1] - 15.7 - .25 * p[0]) * 8.2 + (r - .5) * 1.5; return auf(breit - .2, breit + .2, Math.cos(2 * Math.PI * q / abstand)); };
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, p }) {
  const rr = r - .5, grau = V.mi(GR, GRH, z * .7);
  if (Math.hypot((x + 1.6) / 1.75, (y + .55) / 1.05) < 1 + rr * .5) return feder(z < .12 ? [138, 120, 102] : V.mi(OHR, [80, 60, 46], z), { breit: .17, typ: z > .6 ? 1 : 0, mc: [150, 130, 108], w: 2.2 });
  if (y + rr * .5 > 1.15 - .1 * x && x < 1.5) return feder(V.mi([118, 98, 78], [96, 82, 68], z), { breit: .18, typ: z < .5 ? 1 : 0, mc: DU, w: 1.8 });
  if (y + rr * .5 > 1.0 && x < 1.5) return feder(V.mi(grau, [110, 96, 82], .5), { breit: .18 });
  return feder(V.mi(grau, [136, 141, 148], auf(-1.0, -2.0, y) * .5), { breit: .18, typ: z > .84 ? 1 : 0, mc: y < -.5 ? [150, 154, 160] : [78, 80, 86], w: 2.2, kehle: auf(-1.8, -2.6, y) });
}
const ruecken = ({ p, u, z, r }) => {
  if (u + (r - .5) > 6.6 - auf(23, 27, p[1]) * .4) return feder(V.mi(GR, [118, 102, 86], z), { typ: z < .5 ? 1 : 0, mc: DU, w: 2 });
  const s = streif(p, r) * auf(1.2, 2.8, u), g = V.mi(V.mi(BR, BRD, z), [146, 108, 72], z > .75 ? .7 : 0);
  return feder(V.mi(V.mi(g, [112, 92, 70], auf(2.6, 1.0, u)), DU, s), { franse: .85, typ: s < .4 && z < .35 ? 1 : 0, mc: DU, w: 1.6 });
};
const unten = ({ p, u, z, r, v }) => {
  const grau = auf(5.0, 6.0, u + (r - .5) * 1.2 + v * .5), bauch = auf(-.55, -.9, v + (r - .5) * .25) * auf(6.0, 4.5, u), flanke = auf(5.8, 4.2, u + (r - .5) * 1.4) * (1 - bauch);
  let c = V.mi(FL, [176, 146, 116], z); c = V.mi(c, V.mi(STEISS, [186, 170, 146], z), auf(3.0, 1.6, u)); c = V.mi(c, V.mi(BAUCH, [204, 200, 192], z), bauch); c = V.mi(c, V.mi(GR, GRH, z), grau);
  const s = streif(p, r, 3.0, .35) * flanke * auf(1.4, 3.0, u);
  return feder(V.mi(c, [88, 60, 42], s * .88), { typ: grau < .5 && bauch < .5 && s < .3 && z < .25 ? 1 : 0, mc: [100, 70, 48], w: 1.8, kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(FL, [126, 100, 76], z), { franse: 1 });
const steiss = ({ z, r }) => { const k = (z * 7 + .3) % 1; return feder(k < .2 ? [120, 92, 66] : V.mi(STEISS, [190, 172, 146], z), { franse: .9 }); };
const buerzel = ({ z }) => feder(V.mi([118, 94, 68], [100, 80, 60], z), { franse: .75 });
const GLSL = {
  konst: `const vec3 BR=vec3(.075,.042,.022),DK=vec3(.022,.014,.010),SA=vec3(.21,.105,.045),HE=vec3(.50,.36,.20),GB=vec3(.19,.16,.13),SW=vec3(.10,.065,.038);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.8+.25*h1);c=mix(c,SA*.8,step(0.,x)*smoothstep(.5,.85,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=mix(BR,DK,.4)*(.9+.2*h1);c=mix(c,SA,smoothstep(.35,.7,r)*(g>5.5?1.:step(0.,x)));}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5){c=mix(SA*.75,DK,smoothstep(.45,.2,r)*(1.-smoothstep(.85,1.,y)));}else if(ar<1.5)c=BR*(.8+.2*h1);else{c=mix(DK,SA*(.85+.3*h1),smoothstep(.42,.72,r));
      float tp=smoothstep(1.,.55,length(vec2(x*2.0,(y-.88)/.08)));if(ar>2.5&&ar<4.5)c=mix(c,HE,tp*step(.25,hs(vec2(i,ar+.3))));}}
  else if(g<3.5)c=mix(SA*.5,GB,hs(vec2(z,5.)));
  else if(g<4.5){if(un)c=GB*.7;else{c=SW*(.75+.2*h1);c=mix(c,SW*1.8,step(0.,x)*smoothstep(.6,.9,r)*.6);}}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.04, .025, .015], bauch: [.36, .32, .27], lid: [[.10, .06, .04], [.24, .18, .13]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 7,
  kopf: 1.2, kopfmitte: [11.8, 24.2],
  achse: [[-12.6, 13.7, 1.7, 1.8, 2.0], [-10.4, 13.8, 3.1, 3.5, 3.3], [-7.4, 14.1, 4.7, 5.4, 4.9], [-3.8, 14.6, 6.2, 7.3, 6.4], [0, 15.5, 7.2, 8.4, 7.3], [3.8, 16.7, 7.3, 8.6, 7.4], [6.8, 18.6, 6.7, 7.6, 6.6], [9.0, 21.4, 5.5, 5.6, 5.2]],
  sk: { HALS_A: [5.6, 18.7], SCHWANZ: [-11.8, 13.9], KNIE: [2.2, 10.9, 3.2], FERSE: [-1.4, 6.8, 2.7] }, schwanzrichtung: [-.976, -.218], bug: [6.6, 19.3], flrichtung: [-.955, -.297],
  auge: .96, iris: [94, 38, 22], pupille: .6, ring: [98, 86, 80], augeextra: { glanz: .85 },
  schnabelform: { lang: 4.3, hoch: .64, tief: .50, dick: .54, first: 1.4, kinn: 1.15, haken: .10 }, horn: [54, 46, 44], spitz: [34, 29, 28], lippe: [140, 92, 62],
  schnabelfarbe: (t, h, oben) => oben ? V.mi([56, 46, 44], [32, 28, 28], auf(.3, .8, t)) : V.mi([156, 108, 78], [42, 34, 32], auf(.25, .75, t)),
  flz: .66, hand: .60, tief: 1.0, flbreit: 1.12, spann: 37.5, schwanz: 17, schwanzbreit: 1.4, stufe: -.10, faecher: 40,
  beinfarbe: [176, 108, 72], fuss: .95 }, kleid);
G.fl.buerzelAr = 10;
return { name: "Heckenbraunelle", laenge_cm: 14.5, spannweite_cm: 20, mcm: 1.1034, ...G, glsl: GLSL };
};
