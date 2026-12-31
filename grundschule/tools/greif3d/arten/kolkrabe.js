/* Kolkrabe. Gerüst _kraehen.js: groß, schwarz mit blauviolettem Glanz, mächtiger hoher Schnabel mit stark gebogenem First und langen Borsten,
   struppiger Kehlbart, langer keilförmiger Schwanz, lange schmalere Flügel, flache Stirn. Nach Fotos (iNaturalist) */
"use strict";
const { mi, auf, V, klemm, wuerfel } = require("../rechnen.js"), B = require("../bau.js"), kraehe = require("./_kraehen.js");
module.exports = kleid => {
const S0 = [17, 17, 19], S1 = [26, 26, 29], BLAU = [32, 31, 41], GRAU = [40, 40, 46];
/* x, y vom Auge aus im Kopfmaß, z Zufall */
function kopffarbe({ x, y, z }) {
  const wange = auf(-.6, -1.4, y), scheitel = auf(.8, 1.8, y);
  let c = V.mi(S0, S1, z); c = V.mi(c, BLAU, scheitel * .35 * z); c = V.mi(c, [19, 19, 21], auf(.4, 1.4, x) * auf(.9, .3, Math.abs(y)) * .7);
  return { c, rand: V.mi(GRAU, BLAU, scheitel), randb: 0, typ: 0, franse: .85, breit: .2, heb: .12, kehle: wange };
}
/* Rücken: schuppig, Mitte blau glänzend, Saum fast schwarz */
const ruecken = ({ u, z }) => ({ c: V.m(V.mi(S1, BLAU, (.4 + .6 * z) * mi(1, .35, auf(4.2, 5.6, u))), mi(1.2, 1.05, auf(4.2, 5.6, u))), typ: 0, randb: mi(.22, .12, auf(5.5, 7, u)), rand: [17, 17, 19], franse: mi(.12, .7, auf(5.5, 7, u)), breit: mi(.5, .3, auf(5.5, 7, u)), heb: .2 });
const unten = ({ u, z, v }) => ({ c: V.mi(S0, [34, 34, 38], z), typ: 0, randb: z > .45 ? .14 : 0, rand: V.mi(GRAU, BLAU, auf(4, 6.5, u) * .7), franse: .75, breit: .34, heb: .14, kehle: auf(5.6, 6.6, u) });
const hose = ({ z }) => ({ c: V.mi(S0, [31, 31, 34], z), franse: 1, breit: .24, heb: .2, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi(S0, [30, 30, 33], z), typ: 0, franse: .8, breit: .32, heb: .1, randb: .1, rand: [38, 38, 42] });
const buerzel = ({ z }) => ({ c: V.mi(S1, BLAU, z * .5), typ: 0, randb: .16, rand: [19, 19, 21], franse: .3, breit: .3, heb: .08 });
const borste = ({ z }) => ({ c: V.mi([19, 19, 21], [36, 36, 40], z * z), typ: 0, randb: 0, franse: .9, breit: .13, heb: .05 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0062,.0063,.0071),SB=vec3(.0105,.0106,.0124),BL=vec3(.0135,.0132,.0205),GR=vec3(.036,.036,.040);`,
  muster: `
  if(g<.5){/* Handschwingen: oben schwarz, Außenfahne blau, unten graubraun schimmernd */if(un){c=mix(GR*1.15,SB*1.6,smoothstep(.25,.95,y));c=mix(c,SW*1.6,step(0.,x)*.6);}else{c=mix(SW*1.3,SB*1.3,.4*hs(vec2(z,2.)));c=mix(c,BL*.8,step(0.,x)*.55*smoothstep(.1,.4,y));c=mix(c,SW,smoothstep(.75,1.,y)*.6);}}
  else if(g<1.5||g>5.5){if(un){c=mix(GR*1.1,SB*1.8,smoothstep(.3,1.,y));}else{c=mix(SB*1.1,BL*.85,.25+.5*hs(vec2(z,2.)));c=mix(c,SW*1.1,smoothstep(.72,.98,kr)*.8);}}
  else if(g<2.5){/* Decken: blau glänzende Mitte, schwarzer Saum, so entstehen Schuppen */float h1=hs(vec2(z,3.)),sp=max(r*.99*smoothstep(.40,.80,y),smoothstep(.62,1.,y));c=mix(SB*1.15,BL,.25+.65*h1);if(ar<1.5)c=mix(SB,SW*1.4,r);c=mix(c,BL*1.35,smoothstep(.35,.75,y)*(1.-smoothstep(.70,.86,sp))*.45);c=mix(c,SW*.9,smoothstep(.80,.95,sp)*.9);}
  else if(g<3.5){c=mix(SW*1.5,SB*1.5,hs(vec2(z,5.)));c=mix(c,GR*.8,smoothstep(.75,.95,r)*.25);}
  else if(g<4.5){if(un)c=mix(GR*.8,SB*1.3,smoothstep(.3,1.,y));else{c=mix(SB*1.1,BL*.75,.3+.35*ax);c=mix(c,SW,smoothstep(.85,1.,kr)*.7);}}
  else if(g<5.5)c=un?SB*1.3:mix(SW*1.3,BL*.7,.5*(1.-r));
`,
  schaft: [.05, .05, .06], bauch: [.010, .010, .012], lid: [[.010, .010, .013], [.022, .022, .026]], glanz: [.95, .95, 1.2], hornglanz: .28,
  rund: [.30, .30, .42, .45, .20, .40], kerbe: [.62, .60, .52, .70, .82], atem: [20, 13]
};
const art = { name: "Kolkrabe", laenge_cm: 62, spannweite_cm: 125, mcm: 0.2581,
  ...kraehe({ kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 4,
    kopf: 1.1, kopfmitte: [12.2, 28.5], breit: 1.02, auge: .66, fuss: 1.07, borsten: 4.2,
    schnabelform: { lang: 8.3, hoch: 2.7, tief: 1.55, dick: 1.42, first: 2.3, kinn: 1.5, haken: 1.0 },
    schwanz: 25.6, schwanzbreit: 2.1, faecher: 44, hand: 1.15, tief: .9, flz: .9, spann: 67,
    gleiten: .55, ansichten: { seite: [0, 3, [-4.5, 17, 0], 32, {}], links: [180, 3, [-4.5, 17, 0], 32, {}], schraeg: [38, 6, [-3, 17, 0], 29, { kd: -.2 }], kopf: [0, 2, [15.9, 27.6, 0], 9, {}] },
    vh: { schlag: 3.1, schlagAbflug: 3.8, bremsschlag: 4.2, V: 900, R: 1400, rufen: { offen: .42, takt: .95, n: 3, kehle: .7, kn: .02 } } }, kleid),
  glsl: GLSL };
/* flache Stirn: First und Stirn bilden fast eine Linie (Kopfmaß, Welt = Kopfmitte + 1.1 * Abstand) */
const W = l => [12.2 + 1.1 * (l[0] - 6.2), 28.5 + 1.1 * (l[1] - 33.4), 0], K = art.K;
/* Stirn und Scheitel etwas abgeflacht: oben vorn weich abgeschnitten */
/* dazu eine dicke Kehle unter dem Bart */
const alt = K.feld; Object.assign(K, B.feld(p => B.weich(-B.weich(-alt(p), B.kugel(p, W([8.9, 38.3]), [3.6, 2.5, 4.5], 0), 1.2), B.kugel(p, W([7.5, 30.0]), [2.3, 1.8, 2.3], 0), 1.0), K.KISTE));
/* Keilschwanz: jedes Paar nach außen gleichmäßig kürzer. Geschlossen dachförmig und gestaffelt, so zeigt er auch von der Seite Fläche */
for (const f of art.sw.federn) { const q = (f.k + .5) / 6; f.L = 25.8 - 1.9 * f.k; f.dach[0] = f.s * (.35 + q * 1.1); f.hoch[0] -= q * 1.1; }
/* längere Flügel: offen nach außen gestreckt, bei gleicher Federbreite also schmaler. Halbe Spannweite zu Länge wie beim echten Raben */
const FK = 1.26, P = art.fl.p;
for (const f of art.fl.FEDERN) { f.o.p = [f.o.p[0], f.o.p[1] * FK]; if (f.g === 0) f.o.L *= 1.12; f.B *= 1.05; }
Object.assign(P, { hand: [P.hand[0], P.hand[1] * FK], knick: P.knick.map(x => x * FK), hd: P.hd * FK, wink: [12 * FK, 25 * FK], wende: [10 * FK, 22 * FK], NY: 36 });
/* Kehlbart: längere, abstehende Federn an Kinn und Kehle bis zur Brust. 0 bis 1 */
const bart = p => { const x = 6.2 + (p[0] - 12.2) / 1.1, y = 33.4 + (p[1] - 28.5) / 1.1; return auf(1.25, .55, Math.hypot((x - 7.7) / 2.3 + (y - 29.6) * .16, (y - 29.4) / 2.4)) * auf(31.6, 30.6, y) * auf(5.0, 6.4, x); };
const laenge = art.GF.laenge, farbe = art.GF.farbe, strich = art.GF.strich, reihen = art.GF.reihen;
art.GF.laenge = (p, n, A) => laenge(p, n, A) * (1 + .3 * bart(p));
art.GF.farbe = (p, n, A, zz) => { const f = farbe(p, n, A, zz), b = bart(p); return b > .3 ? { ...f, breit: .34, franse: .75, heb: .2 + .3 * b * zz(), rand: [36, 36, 42] } : f; };
/* dazu dicht überlappende Bartfedern, die unter der Kehle abstehen und einen unruhigen Rand bilden */
art.GF.reihen = (feld, normal) => { const R = reihen(feld, normal); /* Borsten etwas an den gebogenen First angelegt */ for (const [, e] of R) if (e.f.breit === .13) e.d = V.e(V.p(e.d, [0, 1, 0], -.16)); let k = 0; const z1 = () => (++k * .6180339) % 1;
  for (let r = 0; r < 11; r++) for (let i = 0; i < 13; i++) { const a = (i + (r % 2) * .5 - 6) / 6.5, x = 9.1 - r * .31 + (z1() - .5) * .3, ya = 31.1 - r * .34;
    let p = W([x, ya, 0]); p[2] = a * (1.7 + .15 * r); let y = p[1] - 6; while (y < p[1] + 1 && feld([p[0], y, p[2]]) > 0) y += .03; if (y >= p[1] + 1) continue; p = [p[0], y + .12, p[2]];
    const n0 = normal(p), d = V.e([-.45 - .03 * r + (z1() - .5) * .35, -.85, a * .15 + (z1() - .5) * .25]), n = V.e(V.p(n0, d, -V.k(n0, d)));
    R.push([p, { d: V.e(V.p(d, n, .06 + .12 * z1())), n, L: (.9 + 1.4 * z1() * z1()) * mi(1, .8, Math.abs(a)), fall: .03, f: { c: V.mi([16, 16, 18], [30, 30, 35], z1()), typ: 0, randb: .1, rand: [36, 36, 42], franse: .75, breit: .4, heb: .2, kehle: 0 } }]); }
  return R; };
return art;
};
