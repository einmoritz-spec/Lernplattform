/* Alpenbraunelle. Gerüst in _drosseln.js, gebaut wie die Heckenbraunelle, aber kräftiger und langflügelig: Kopf und Brust hellgrau, weißliche dunkel gefleckte Kehle,
   breite rostrote Flankenstreifen, schwärzliche Flügeldecken mit zwei Reihen weißer Punkte, Schnabel am Grund gelb, helle Schwanzspitze, rötliche Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const GR = [114, 115, 118], GRH = [136, 136, 136], BR = [142, 120, 98], BRD = [118, 100, 82], DU = [48, 38, 32], RO = [160, 90, 56], FL = [190, 174, 154], BAUCH = [190, 186, 178], STEISS = [208, 198, 180], WS = [228, 224, 214];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .21, heb: .08, ...extra });
/* Längsstreifen nach dem Ort: quer zum Vogel gemessen (Winkel um die Längsachse), 0 Grund bis 1 Strich */
const streif = (p, r, abstand = 2.7, breit = .25) => { const q = Math.atan2(Math.abs(p[2]), p[1] - 15.1 - .3 * p[0]) * 8.2 + (r - .5) * 1.5; return auf(breit - .2, breit + .2, Math.cos(2 * Math.PI * q / abstand)); };
/* x, y vom Auge aus im Kopfmaß */
function kopffarbe({ x, y, z, r, p }) {
  const rr = r - .5, grau = V.mi(GR, GRH, z * .7);
  /* Kehllatz: weiß mit dunklen Federchen */
  if (Math.hypot((x - 1.0) / 2.1, (y + 2.0) / 1.05) < 1 + rr * .5) return feder(z < .34 ? [70, 66, 66] : V.mi(WS, [204, 200, 194], z), { breit: .18, kehle: auf(-1.8, -2.6, y) });
  if (Math.hypot((x + 1.7) / 1.6, (y + .45) / .95) < 1 + rr * .5) return feder(V.mi([122, 110, 96], [102, 92, 82], z), { breit: .17, typ: z > .5 ? 1 : 0, mc: [180, 172, 160], w: 2.2 });
  if (y + rr * .5 > 1.1) return feder(V.mi([124, 120, 114], [110, 106, 100], z), { breit: .18, typ: z < .45 ? 1 : 0, mc: [78, 70, 62], w: 2 });
  if (Math.abs(y - .75 + rr * .3) < .22 && x > -2.5 && x < 1.2) return feder([168, 166, 162], { breit: .16 });
  return feder(grau, { breit: .18, typ: z > .84 ? 1 : 0, mc: y < -.5 ? [176, 176, 176] : [92, 90, 90], w: 2.2, kehle: auf(-1.8, -2.6, y) });
}
const ruecken = ({ p, u, z, r }) => {
  if (u + (r - .5) > 6.4) return feder(V.mi(GR, [126, 106, 86], z), { typ: z < .45 ? 1 : 0, mc: DU, w: 2 });
  const s = streif(p, r) * auf(1.2, 2.8, u), g = V.mi(V.mi(BR, BRD, z), [168, 148, 124], z > .72 ? .8 : 0);
  return feder(V.mi(V.mi(g, [130, 114, 96], auf(2.6, 1.0, u)), DU, s), { franse: .85, typ: s < .4 && z < .35 ? 1 : 0, mc: DU, w: 1.6 });
};
const unten = ({ p, u, z, r, v }) => {
  const grau = auf(4.8, 5.8, u + (r - .5) * 1.2 + v * .8), bauch = auf(-.55, -.9, v + (r - .5) * .25) * auf(6.0, 4.5, u), flanke = auf(5.8, 4.8, u + (r - .5) * 1.2 + v * .6) * (1 - bauch);
  let c = V.mi(FL, [170, 154, 134], z); c = V.mi(c, V.mi(STEISS, [192, 180, 162], z), auf(3.0, 1.6, u)); c = V.mi(c, V.mi(BAUCH, [206, 202, 194], z), bauch); c = V.mi(c, V.mi(GR, GRH, z), grau);
  const s = streif(p, r, 3.3, -.1) * flanke * auf(1.4, 3.0, u), dunkel = u < 3.2 + z;
  return feder(V.mi(c, dunkel ? [96, 76, 62] : V.mi(RO, [134, 72, 46], z), s * .96), { typ: s > .6 && z > .9 ? 3 : 0, mc: WS, kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(FL, [126, 100, 76], z), { franse: 1 });
const steiss = ({ z, r }) => { const k = (z * 7 + .3) % 1; return feder(k < .2 ? [84, 70, 60] : V.mi(STEISS, [190, 180, 162], z), { franse: .9 }); };
const buerzel = ({ z }) => feder(V.mi([132, 116, 98], [116, 102, 86], z), { franse: .75 });
const GLSL = {
  konst: `const vec3 BR=vec3(.075,.052,.036),DK=vec3(.016,.013,.012),SA=vec3(.26,.165,.090),HE=vec3(.48,.40,.29),GB=vec3(.22,.20,.17),SW=vec3(.050,.037,.028),WS=vec3(.82,.80,.74);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.8+.25*h1);c=mix(c,SA,step(0.,x)*smoothstep(.5,.85,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=mix(BR,DK,.4)*(.9+.2*h1);c=mix(c,SA,smoothstep(.35,.7,r)*(g>5.5?1.:step(0.,x)));if(g>5.5)c=mix(c,HE,smoothstep(.90,.96,y));}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5){c=mix(mix(SA,HE*.6,h1),DK,smoothstep(.62,.30,r)*(1.-smoothstep(.85,1.,y)));}else if(ar<1.5){c=mix(DK,WS,smoothstep(.86,.9,y));}
      else if(ar<3.5){/* große und mittlere Decken: schwärzlich mit weißer Spitze */c=DK*(.9+.3*h1);float tp=smoothstep(1.,.6,length(vec2(x*1.7,(y-.86)/.12)));c=mix(c,WS,tp);}
      else{c=mix(BR*1.3,SA*.8,h1);c=mix(c,HE*.6,smoothstep(.6,.9,r)*.5);c=mix(c,DK,smoothstep(.55,.25,r)*step(.4,hs(vec2(i,ar)))*.9);}}
  else if(g<3.5)c=mix(SA*.6,GB,hs(vec2(z,5.)));
  else if(g<4.5){c=un?GB*.6:SW*(.8+.3*h1);c=mix(c,SA*.7,step(0.,x)*smoothstep(.6,.9,r)*.4*(un?0.:1.));c=mix(c,WS*.85,smoothstep(.88,.93,y)*step(.5,i));}
  else if(g<5.5)c=un?GB:DK;
`,
  schaft: [.04, .025, .015], bauch: [.36, .32, .27], lid: [[.10, .06, .04], [.24, .18, .13]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 9,
  kopf: 1.2, kopfmitte: [11.6, 24.30], breit: 1.09,
  achse: [[-11.6, 11.70, 1.70, 1.80, 2.00], [-9.4, 12.10, 3.10, 3.50, 3.30], [-6.6, 12.80, 4.70, 5.50, 4.90], [-3.2, 13.90, 6.30, 7.40, 6.50], [0.4, 15.30, 7.30, 8.60, 7.40], [3.9, 17.10, 7.40, 8.70, 7.40], [6.7, 19.50, 6.80, 7.70, 6.60], [8.8, 22.50, 5.60, 5.70, 5.30]],
  sk: { HUEFTE: [.2, 12.10], SCHWANZ: [-10.8, 11.70], HALS_A: [5.6, 18.10], KNIE: [2.2, 9.60, 3.2], FERSE: [-1.4, 6.28, 2.7] }, schwanzrichtung: [-.94, -.34], bug: [6.6, 19.10], flrichtung: [-.92, -.39],
  auge: 1.0, iris: [104, 40, 24], pupille: .6, ring: [168, 164, 156], augeextra: { glanz: .85 },
  schnabelform: { lang: 4.6, hoch: .72, tief: .58, dick: .62, first: 1.4, kinn: 1.15, haken: .10 }, horn: [54, 46, 44], spitz: [34, 29, 28], lippe: [216, 176, 60],
  schnabelfarbe: (t, h, oben) => oben ? V.mi(V.mi([214, 176, 62], [46, 40, 38], auf(.12, .42, t)), [42, 36, 34], auf(.4, .8, h) * auf(.02, .12, t)) : V.mi([232, 190, 56], [48, 40, 36], auf(.52, .78, t)),
  flz: .76, hand: .68, tief: 1.0, flbreit: 1.30, spann: 49.2, schwanz: 15, schwanzbreit: 1.5, stufe: -.14, faecher: 40,
  beinfarbe: [164, 100, 76], fuss: 1.0, lauf: .8,
  vh: { lied: "schwatz", flink: 1.8, fluegelzucken: 2 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend */
const kurz = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => kurz(f, n).map(([p, o], i) => [p, i < 49 ? { ...o, L: o.L * .68 } : o]) };
G.fl.buerzelAr = 10;
return { name: "Alpenbraunelle", laenge_cm: 17, spannweite_cm: 31, mcm: 0.9412, ...G, glsl: GLSL };
};
