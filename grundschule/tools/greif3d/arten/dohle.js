/* Dohle. Gemeinsames Gerüst in _kraehen.js. Klein und kompakt, großer runder Kopf, kurzer kräftiger Schnabel, silbergrauer Nacken und Ohrgegend
   mit weichem Übergang unter schwarzer Kappe, fast weiße Iris mit kleiner Pupille, schwarzgraue Unterseite */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const KK = 1.22, KM = [10.1, 29.0];
const CW = Math.cos(.14), SW_ = Math.sin(.14), dr = ([x, y]) => [CW * x - SW_ * (y - 14), 14 + SW_ * x + CW * (y - 14)], ri = ([x, y]) => [CW * x - SW_ * y, SW_ * x + CW * y];
const ACHSE = [[-9.6, 11.2, 1.4, 2.0, 1.9], [-7.0, 12.4, 2.7, 3.3, 3.1], [-4.0, 13.9, 3.9, 4.7, 4.3], [-.8, 15.6, 4.9, 5.8, 5.3], [2.4, 17.7, 5.4, 6.3, 5.8], [5.2, 20.3, 5.3, 6.1, 5.7], [7.7, 23.1, 4.8, 5.3, 5.1], [9.3, 25.9, 4.1, 4.3, 4.3]].map(([x, y, ...r], i) => [...(i < 7 ? dr([x, y]) : [7.9, 26.8]), ...r]);
const S0 = [25, 25, 26], S1 = [36, 36, 39], BLAU = [38, 39, 46], D0 = [43, 43, 45], D1 = [64, 64, 66], SILBER0 = [94, 94, 97], SILBER1 = [134, 134, 136];
/* x, y vom Auge aus im Kopfmaß: silbergrau hinter dem Auge und im Nacken, nach oben die schwarze Kappe, vorn das schwarze Gesicht, nach unten weich ins Schiefergrau */
const silber = (x, y) => auf(-.7, -2.1, x + .22 * y) * auf(-6.8, -3.4, y - .25 * x) * mi(1, auf(1.7, 1.1, y + .08 * x), auf(-5.0, -4.0, x));
function kopffarbe({ x, y, z }) {
  const s = silber(x, y), grau = auf(-1.2, -2.6, y) * auf(.4, -1.4, x), kappe = auf(.7, 1.2, y + .08 * x) * auf(-5, -4, x);
  let c = V.mi(S0, S1, z); c = V.mi(c, D1, grau * .6); c = V.mi(c, [13, 13, 15], kappe); c = V.mi(c, [18, 18, 22], auf(-1.2, -.2, x) * auf(1.4, .5, Math.abs(y + .3)));
  c = V.mi(c, V.mi(SILBER0, SILBER1, z), s);
  return { c, rand: V.mi(V.mi(S1, BLAU, .5), [152, 152, 153], s), randb: 0, typ: 0, franse: .85, breit: .2, heb: .1, kehle: auf(-.6, -1.4, y) };
}
/* Nacken läuft auf der Oberseite weiter */
const nacken = p => silber((p[0] - KM[0]) / KK - 1.85, (p[1] - KM[1]) / KK + .05);
const ruecken = ({ p, u, z }) => { const s = nacken(p); return { c: V.mi(V.m(V.mi(S1, BLAU, (.3 + .6 * z) * mi(1, .35, auf(4.2, 5.6, u))), 1.05), V.mi(SILBER0, SILBER1, z), s), typ: 0, randb: mi(.2, .1, auf(5.5, 7, u)), rand: V.mi([21, 21, 23], [132, 132, 134], s), franse: mi(.15, .75, auf(5.5, 7, u)), breit: mi(.5, .3, auf(5.5, 7, u)), heb: .16 }; };
const unten = ({ u, z, v }) => ({ c: V.mi(D0, D1, z), typ: 0, randb: z > .5 ? .12 : 0, rand: V.mi(D1, [80, 80, 84], auf(4, 6.5, u)), franse: .8, breit: .32, heb: .13, kehle: auf(5.6, 6.6, u) });
const hose = ({ z }) => ({ c: V.mi(S1, D1, z * .7), franse: 1, breit: .24, heb: .2, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi(S0, D0, z), typ: 0, franse: .8, breit: .32, heb: .1, randb: .1, rand: D1 });
const buerzel = ({ z }) => ({ c: V.mi(S1, BLAU, z * .4), typ: 0, randb: .16, rand: [22, 22, 27], franse: .3, breit: .3, heb: .08 });
const borste = ({ z }) => ({ c: V.mi([18, 18, 22], [40, 41, 48], z * z), typ: 0, randb: 0, franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0075,.0074,.0078),SB=vec3(.0138,.0136,.0145),BL=vec3(.0175,.0173,.0195),GR=vec3(.050,.049,.051);`,
  muster: `
  if(g<.5){/* Handschwingen: oben schwarz, Außenfahne blau, unten graubraun schimmernd */if(un){c=mix(GR*1.15,SB*1.6,smoothstep(.25,.95,y));c=mix(c,SW*1.6,step(0.,x)*.6);}else{c=mix(SW*1.3,SB*1.3,.4*hs(vec2(z,2.)));c=mix(c,BL*.8,step(0.,x)*.55*smoothstep(.1,.4,y));c=mix(c,SW,smoothstep(.75,1.,y)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(GR*1.1,SB*1.8,smoothstep(.3,1.,y));}else{c=mix(SB*1.1,BL*.85,.25+.5*hs(vec2(z,2.)));c=mix(c,SW*1.1,smoothstep(.72,.98,kr)*.8);}}
  else if(g<2.5){/* Decken: blau glänzende Mitte, schwarzer Saum, so entstehen Schuppen */float h1=hs(vec2(z,3.)),sp=max(r*.99*smoothstep(.40,.80,y),smoothstep(.62,1.,y));c=mix(SB*1.15,BL,.25+.65*h1);if(ar<1.5)c=mix(SB,SW*1.4,r);c=mix(c,BL*1.35,smoothstep(.35,.75,y)*(1.-smoothstep(.70,.86,sp))*.45);c=mix(c,SW*.9,smoothstep(.80,.95,sp)*.9);}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));c=mix(c,GR*.8,smoothstep(.75,.95,r)*.25);}
  else if(g<4.5){if(un)c=mix(GR*.8,SB*1.3,smoothstep(.3,1.,y));else{c=mix(SB*1.1,BL*.75,.3+.35*ax);c=mix(c,SW,smoothstep(.85,1.,kr)*.7);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.7,.5*(1.-r));
`,
  schaft: [.05, .05, .06], bauch: [.020, .020, .022], lid: [[.010, .010, .013], [.030, .031, .038]], glanz: [1.0, .98, 1.04], hornglanz: .28,
  rund: [.30, .30, .42, .45, .20, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
const S = { kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 2,
    kopf: KK, kopfmitte: KM, kopfbreit: 1.02, breit: 1.2, achse: ACHSE, schwanzrichtung: ri([-.95, -.312]), flrichtung: ri([-.906, -.423]), bug: dr([7.0, 21.1]), sk: { SCHWANZ: dr([-9.0, 11.4]), HALS_A: dr([5.3, 20.2]) },
    auge: .74, augenort: [8.0, 33.45], iris: [208, 214, 218], pupille: .5, augeextra: { glanz: .7 }, ring: [30, 30, 35], ringbreit: .7, lippe: [28, 26, 30],
    schnabelform: { lang: 3.8, hoch: 1.45, tief: 1.02, dick: 1.0, first: 1.9, kinn: 1.3, haken: .25 }, borsten: 2.0,
    flz: .9, hand10: [18.2, 19.0, 20.4, 22.2, 24.2, 26.2, 27.2, 26.6, 24.6, 20.0], finger: 4, spann: 57,
    schwanz: 17.4, stufe: .1, gleiten: .2,
    vh: { rufen: { offen: .32, kehle: .18, kn: 0 }, nick: -.61, schlag: 4.9, schlagAbflug: 5.7, schlagRuettel: 5.8, bremsschlag: 6.0 } };
const R = kraehe(S, kleid);
/* Mundwinkel ruhig: das braune Ende der Mundhaut hinter dem Schnabel schwarz und etwas unter die Federn gezogen, Federn dort kürzer (sonst beim Rufen zerfranst) */
const WM = [KM[0] + KK * 2.0, KM[1] - KK * 1.5], netz = R.schnabel, lang = R.GF.laenge;
R.schnabel = (feld, normal) => { const M = netz(feld, normal); M.P.forEach((p, i) => { const g = auf(WM[0] + 1.3, WM[0] - .2, p[0]) * auf(WM[1] + 1.6, WM[1] + .5, p[1]) * auf(WM[1] - 3, WM[1] - 1.5, p[1]); if (g > 0) { M.C[i] = V.mi(M.C[i], [17, 16, 18], g); M.P[i] = [p[0], p[1], p[2] * (1 - .14 * g)]; } }); return M; };
R.GF = { ...R.GF, laenge: (p, n, A) => lang(p, n, A) * mi(1, .75, auf(2.2, .8, Math.hypot(p[0] - WM[0], p[1] - WM[1]))) };
return { name: "Dohle", laenge_cm: 33, spannweite_cm: 70, mcm: 0.4848,
  ...R,
  glsl: GLSL };
};
