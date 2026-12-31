/* Nebelkrähe. Gerüst _kraehen.js mit den Maßen der Rabenkrähe (gleiche Gestalt): grauer Rumpf, Mantel und Schulterfedern, schwarz sind Kopf,
   der unten ausgefranste Latz, Flügel und Schwanz. Farben nach Seiten- und Frontfotos (iNaturalist) */
"use strict";
const { klemm, mi, auf, V, rausch } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const S0 = [21, 21, 24], S1 = [32, 33, 38], BLAU = [37, 39, 50];
const GR = [116, 118, 126], GH = [133, 136, 143], GD = [95, 97, 105];
/* wo Schwarz ist, Seitenbild in Bauplan-cm: Kopfkappe als Kreis, Latz als zulaufender Streifen die Kehle hinab, unten in Zacken. < 0 schwarz */
const schwarz = (x, y, zz) => {
  const kopf = Math.hypot(x - 12.7, y - 29.2) - 3.9, ax = 13.3, ay = 26.4, bx = 11.2, by = 19.6, t = klemm(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2));
  const zack = (rausch(x * 1.9, y * .9, zz * 1.9) - .5) * 2.6 * auf(25.5, 22, y);
  const latz = Math.hypot(x - mi(ax, bx, t), y - mi(ay, by, t)) - mi(3.1, 1.5, t) + zack;
  return Math.min(kopf + (rausch(x * 2.3 + 7, y * 2.3, zz * 2.3) - .5) * .7, latz, x > 12.5 && y > 26 ? -1 : 9);
};
const grau = (c, z, extra) => ({ c: V.mi(V.m(c, .93), V.m(c, 1.07), z), typ: 0, rand: V.m(c, .72), randb: z > .5 ? .12 : 0, franse: .65, breit: .34, heb: .12, ...extra });
const latzfeder = z => ({ c: V.mi(S0, S1, z), typ: 0, randb: 0, rand: BLAU, franse: .85, breit: .24, heb: .12, kehle: 0 });
/* x, y vom Auge aus im Kopfmaß, z Zufall */
function kopffarbe({ x, y, z, l }) {
  const X = 11.9 + 1.03 * (l[0] - 6.2), Y = 28.6 + 1.03 * (l[1] - 33.4);
  if (schwarz(X, Y, z) > 0) return grau(GR, z, { breit: .22, franse: .85 });
  const scheitel = auf(.8, 1.8, y); let c = V.mi(S0, S1, z); c = V.mi(c, BLAU, scheitel * .3 * z);
  return { c, rand: V.mi([46, 47, 56], BLAU, scheitel), randb: 0, typ: 0, franse: .85, breit: .2, heb: .12, kehle: auf(-.6, -1.4, y) };
}
const ruecken = ({ p, z }) => schwarz(p[0], p[1], p[2]) < 0 ? latzfeder(z) : grau(GR, z, { franse: .5, breit: .42 });
const unten = ({ p, u, z }) => schwarz(p[0], p[1], p[2]) < 0 ? { ...latzfeder(z), kehle: auf(5.6, 6.6, u) } : grau(V.mi(GR, GH, auf(7, 3.5, u)), z, { kehle: auf(5.6, 6.6, u), franse: .75 });
const hose = ({ z }) => grau(GD, z, { franse: 1, breit: .24, heb: .2, randb: 0 });
const steiss = ({ z }) => grau(GR, z, { franse: .8, breit: .32, heb: .1 });
const buerzel = ({ z }) => grau(GR, z, { franse: .4, breit: .3, heb: .08 });
const borste = ({ z }) => ({ c: V.mi([20, 20, 24], [44, 45, 53], z * z), typ: 0, randb: 0, franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0085,.0088,.012),SB=vec3(.0145,.015,.019),BL=vec3(.018,.020,.028),GR=vec3(.047,.049,.057),NG=vec3(.176,.182,.205);`,
  muster: `
  float zi=z*100.,sn=mod((floor(zi+.5)-10.)*73.,100.);/* Schulterfedern erkennen: Gruppe 2, ar 5, Zufall in Hundertsteln, aus dem die Reihe folgt */
  bool schulter=g>1.5&&g<2.5&&ar>4.5&&ar<5.5&&abs(zi-floor(zi+.5))<.01&&sn<48.5&&abs(mod(sn,7.)-i)<.5;
  if(g<.5){if(un){c=mix(GR*1.1,SB*1.5,smoothstep(.25,.95,y));c=mix(c,SW*1.6,step(0.,x)*.6);}else{c=mix(SW*1.2,SB*1.2,.4*hs(vec2(z,2.)));c=mix(c,BL*.8,step(0.,x)*.45*smoothstep(.1,.4,y));c=mix(c,SW,smoothstep(.75,1.,y)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(GR,SB*1.7,smoothstep(.3,1.,y));}else{c=mix(SB,BL*.8,.2+.5*hs(vec2(z,2.)));c=mix(c,SW*1.1,smoothstep(.72,.98,kr)*.8);}}
  else if(g<2.5){
    float h1=hs(vec2(z,3.)),sp=max(r*.99*smoothstep(.40,.80,y),smoothstep(.62,1.,y));vec3 sc=mix(SB,BL,.2+.6*h1);if(ar<1.5)sc=mix(SB,SW*1.4,r);sc=mix(sc,BL*1.3,smoothstep(.35,.75,y)*(1.-smoothstep(.70,.86,sp))*.4);sc=mix(sc,SW*.9,smoothstep(.80,.95,sp)*.9);
    /* Grenze grauer Rücken zu schwarzem Flügel: eine geschwungene Linie in den Hüllenmaßen des angelegten Flügels (u nach hinten, w nach oben), quer durch die Federn */
    int k=schulter?int(sn+.5):ar>1.5&&ar<8.5?49+(int(ar+.5)-2)*11+int(i+.5):-1;float grau=0.;
    if(k>=0){vec4 q=LAGE[k];vec2 uw=mix(q.xy,q.zw,y);uw.y+=x*BREIT[k];float linie=.4+6.2*sin(clamp(uw.x/19.,0.,1.)*1.5708);grau=smoothstep(-.12,.12,uw.y-linie);if(!schulter)grau*=1.-smoothstep(.15,.45,falt);}
    vec3 gc=NG*mix(.93,1.07,h1);gc=mix(gc,NG*.7,smoothstep(.78,.98,kr)*.5);
    c=ar>8.5?gc:mix(sc,gc,grau);}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));c=mix(c,GR*.8,smoothstep(.75,.95,r)*.25);}
  else if(g<4.5){if(un)c=mix(GR*.8,SB*1.3,smoothstep(.3,1.,y));else{c=mix(SB,BL*.7,.3+.35*ax);c=mix(c,SW,smoothstep(.85,1.,kr)*.7);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.7,.5*(1.-r));
`,
  schaft: [.05, .05, .06], bauch: [.145, .15, .17], lid: [[.010, .010, .013], [.030, .031, .038]], glanz: [.95, 1.0, 1.2], hornglanz: .28,
  rund: [.30, .30, .42, .45, .20, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
const art = { name: "Nebelkrähe", laenge_cm: 47, spannweite_cm: 98, mcm: 0.3404, ...kraehe({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 2, ansichten: { kopf: [0, 2, [15.1, 27.8, 0], 8.1, {}] } }, kleid), glsl: GLSL };
/* Oberschwanzdecken grau */
for (const b of art.fl.BUERZEL) b.ar = 9;
/* Lage der Schulterfedern (Nummer Reihe * 7 + i) und Flügeldecken (49 + (Art - 2) * 11 + i) für die Farbgrenze im Muster */
const LAGE = [...Array(126)].map(() => [0, 0, 0, 0]), BREIT = Array(126).fill(0), n = x => x.toFixed(3);
for (const S of art.fl.SCHULTER) { const k = S.r * 7 + S.i; LAGE[k] = [...S.a, ...S.b]; BREIT[k] = S.B; }
for (const f of art.fl.FEDERN) if (f.g === 2 && f.art >= 2 && !f.unter) { const k = 49 + (f.art - 2) * 11 + f.i; LAGE[k] = [...f.z.a, ...f.z.b]; BREIT[k] = f.B; }
art.glsl = { ...art.glsl, konst: art.glsl.konst + `\nconst vec4 LAGE[126]=vec4[126](${LAGE.map(q => `vec4(${q.map(n).join(",")})`).join(",")});\nconst float BREIT[126]=float[126](${BREIT.map(n).join(",")});` };
return art;
};
