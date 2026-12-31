/* Alpendohle. Gemeinsames Gerüst in _kraehen.js. Ganz schwarz, kleiner runder Kopf, dünner kurzer leicht gebogener gelber Schnabel, orangerote Beine,
   dunkles Auge, langer gerundeter Schwanz, der angelegt über die Flügelspitzen hinausragt */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const S0 = [19, 19, 20], S1 = [26, 26, 27], BLAU = [28, 28, 32], GRAU = [48, 47, 49];
function kopffarbe({ x, y, z }) {
  const scheitel = auf(.8, 1.8, y);
  let c = V.mi(S0, S1, z); c = V.mi(c, BLAU, scheitel * .3 * z); c = V.mi(c, [18, 18, 22], auf(.4, 1.4, x) * auf(.9, .3, Math.abs(y)) * .7);
  return { c, rand: V.mi(GRAU, BLAU, scheitel), randb: 0, typ: 0, franse: .8, breit: .22, heb: .08, kehle: auf(-.6, -1.4, y) };
}
const ruecken = ({ u, z }) => ({ c: V.mi(S1, BLAU, (.2 + .5 * z) * mi(1, .35, auf(4.2, 5.6, u))), typ: 0, randb: mi(.18, .08, auf(5.5, 7, u)), rand: [19, 19, 23], franse: mi(.15, .7, auf(5.5, 7, u)), breit: mi(.5, .3, auf(5.5, 7, u)), heb: .12 });
const unten = ({ u, z }) => ({ c: V.mi(S0, [34, 33, 35], z), typ: 0, randb: z > .6 ? .12 : 0, rand: GRAU, franse: .75, breit: .34, heb: .12, kehle: auf(5.6, 6.6, u) });
const hose = ({ z }) => ({ c: V.mi(S0, [33, 32, 34], z), franse: 1, breit: .24, heb: .16, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi(S0, [32, 32, 34], z), typ: 0, franse: .8, breit: .32, heb: .1, randb: .1, rand: [42, 42, 44] });
const buerzel = ({ z }) => ({ c: V.mi(S1, BLAU, z * .4), typ: 0, randb: .14, rand: [20, 20, 24], franse: .3, breit: .3, heb: .08 });
const borste = ({ z }) => ({ c: V.mi([19, 19, 23], [36, 36, 38], z * z), typ: 0, randb: 0, franse: .9, breit: .15, heb: .04 });
const ACHSE = [[-9.6, 11.2, 1.4, 2.0, 1.9], [-7.0, 12.4, 2.6, 3.4, 3.0], [-4.0, 13.9, 3.8, 5.3, 4.3], [-.8, 15.6, 4.8, 6.8, 5.4], [2.4, 17.7, 5.2, 7.4, 6.0], [5.2, 20.3, 5.0, 7.0, 5.7], [7.7, 23.1, 4.4, 5.6, 4.9], [9.5, 25.9, 3.7, 4.2, 4.0]];
const GELB = [238, 198, 44];
const GLSL = {
  konst: `const vec3 SW=vec3(.0052,.0050,.0052),SB=vec3(.0086,.0083,.0087),BL=vec3(.0105,.0102,.0115),GR=vec3(.033,.031,.032);`,
  muster: `
  if(g<.5){/* Handschwingen: oben schwarz, Außenfahne blau, unten graubraun schimmernd */if(un){c=mix(GR*1.15,SB*1.6,smoothstep(.25,.95,y));c=mix(c,SW*1.6,step(0.,x)*.6);}else{c=mix(SW*1.3,SB*1.3,.4*hs(vec2(z,2.)));c=mix(c,BL*.8,step(0.,x)*.55*smoothstep(.1,.4,y));c=mix(c,SW,smoothstep(.75,1.,y)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(GR*1.1,SB*1.8,smoothstep(.3,1.,y));}else{c=mix(SB*1.1,BL*.85,.25+.5*hs(vec2(z,2.)));c=mix(c,SW*1.1,smoothstep(.72,.98,kr)*.8);}}
  else if(g<2.5){/* Decken: blau glänzende Mitte, schwarzer Saum, so entstehen Schuppen */float h1=hs(vec2(z,3.)),sp=max(r*.99*smoothstep(.40,.80,y),smoothstep(.62,1.,y));c=mix(SB*1.15,BL,.25+.65*h1);if(ar<1.5)c=mix(SB,SW*1.4,r);c=mix(c,BL*1.35,smoothstep(.35,.75,y)*(1.-smoothstep(.70,.86,sp))*.45);c=mix(c,SW*.9,smoothstep(.80,.95,sp)*.9);}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));c=mix(c,GR*.8,smoothstep(.75,.95,r)*.25);}
  else if(g<4.5){if(un)c=mix(GR*.8,SB*1.3,smoothstep(.3,1.,y));else{c=mix(SB*1.1,BL*.75,.3+.35*ax);c=mix(c,SW,smoothstep(.85,1.,kr)*.7);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.7,.5*(1.-r));
`,
  schaft: [.05, .05, .06], bauch: [.012, .012, .013], lid: [[.010, .010, .013], [.030, .031, .038]], glanz: [.85, .83, .9], hornglanz: .28,
  rund: [.30, .30, .42, .45, .20, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
const SV = [-6.5, 17, 0], S = { ansichten: { seite: [0, 3, SV, 30, {}], schraeg: [38, 6, SV, 29, { kd: -.2 }] },  kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 3,
    achse: ACHSE, kopf: .99, kopfmitte: [11.5, 28.1], kopfbreit: 1.09, breit: .98,
    auge: .68, augenort: [8.0, 33.4], iris: [66, 40, 26], pupille: .6, ring: [30, 28, 30],
    schnabelform: { lang: 5.0, hoch: 1.08, tief: .74, dick: .76, first: 1.7, kinn: 1.2, haken: .72 },
    schnabelfarbe: t => V.mi(GELB, [216, 170, 40], auf(.6, 1, t)), horn: [224, 184, 44], lippe: [32, 27, 25], borsten: 1.5,
    flz: .86, finger: 5, spann: 57, schwanz: 26.5, stufe: .17, schwanzbreit: 1.42,
    beinfarbe: [214, 84, 40], fuss: 1.1, gleiten: .65,
    vh: { rufen: { offen: .32, kehle: .18, kn: 0 }, schlag: 4.2, schlagAbflug: 5.0, flug: { faecher: [.6, .25, .9] }, flugfuss: [[-9.6, 2.2, .9], [6.6, -9.4, 2.5]] } };
const R = kraehe(S, kleid);
/* Mundwinkel ruhig: das braune Ende der Mundhaut hinter dem Schnabel schwarz und etwas unter die Federn gezogen, Federn dort kürzer (sonst beim Rufen zerfranst) */
const WM = [13.5, 26.6], netz = R.schnabel, lang = R.GF.laenge;
R.schnabel = (feld, normal) => { const M = netz(feld, normal); M.P.forEach((p, i) => { const g = auf(WM[0] + 1.3, WM[0] - .2, p[0]) * auf(WM[1] + 1.6, WM[1] + .5, p[1]) * auf(WM[1] - 3, WM[1] - 1.5, p[1]); if (g > 0) { M.C[i] = V.mi(M.C[i], [17, 16, 18], g); M.P[i] = [p[0], p[1], p[2] * (1 - .14 * g)]; } }); return M; };
R.GF = { ...R.GF, laenge: (p, n, A) => lang(p, n, A) * mi(1, .75, auf(2.2, .8, Math.hypot(p[0] - WM[0], p[1] - WM[1]))) };
return { name: "Alpendohle", laenge_cm: 38, spannweite_cm: 80, mcm: 0.4211,
  ...R,
  glsl: GLSL, form: { ...R.form, knieFlug: [4.6, 2.6, .6], laufFlug: .55 } };
};
