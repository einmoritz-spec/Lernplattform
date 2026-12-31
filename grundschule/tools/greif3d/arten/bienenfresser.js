/* Bienenfresser. Gerüst aus _kraehen.js: schlank und kurzbeinig, langer spitzer, gebogener Schnabel, schwarze Augenmaske, rotes Auge, gelbe Kehle mit schwarzem Rand,
   kastanienbrauner Scheitel und Rücken, goldgelbe Schultern, türkise Unterseite, lange spitze Flügel und zwei verlängerte mittlere Schwanzfedern (Spieße). */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), kraehe = require("./_kraehen.js");
require("../../../js/greif3d.js");
module.exports = kleid => {
const KK = 1.12, KM = [5.8, 17.6], SPANN = 46 * 27 / 27;
/* sRGB */
const KASTANIE = [112, 42, 20], KASTANIE2 = [138, 56, 24], GOLD = [224, 158, 46], GOLD2 = [236, 182, 70], TUERKIS = [46, 146, 148], TUERKIS2 = [76, 168, 160], GELB = [250, 204, 22], GELB2 = [255, 220, 48], SCHWARZ = [20, 20, 22], GRUEN = [86, 140, 80], BLASS = [206, 232, 214];
const feder = (c, extra) => ({ c, typ: 0, randb: 0, franse: .65, breit: .3, heb: .07, kehle: 0, ...extra });
/* Kopf, x und y vom Auge aus im Kopfmaß, q Abstand von der Mitte */
function kopf({ x, y, z }) {
  const kurz = { franse: .3, breit: .28, heb: .02 };
  const maske = x > -3.0 && x < 2.6 && y < .42 - .04 * x && y > -.55 - .10 * Math.max(0, -x) + .12 * Math.max(0, x - .5);
  if (maske) return feder(SCHWARZ, kurz);
  /* weißliche Stirn und türkiser Überaugenstreif */
  if (x > 1.0 && y > .3 && y < 1.15) return feder(V.mi(BLASS, TUERKIS2, auf(1.9, 1.0, x) * .7), kurz);
  if (x > -1.3 && x <= 1.0 && y >= .42 && y < .78) return feder(TUERKIS2, kurz);
  if (y >= .42 || x <= -3.0 && y > -1.5) return feder(V.mi(KASTANIE, KASTANIE2, z), { franse: .7, breit: .26 });
  if (x > -2.9 && y > -2.55 + .22 * Math.max(0, -x)) return feder(V.mi(GELB, GELB2, z), { ...kurz, franse: .25 });
  if (x > -3.0 && y > -3.15 + .26 * Math.max(0, -x)) return feder(SCHWARZ, { ...kurz, franse: .2 });
  if (x <= -3.0) return feder(V.mi(KASTANIE, KASTANIE2, z), { franse: .7 });
  return feder(V.mi(TUERKIS, TUERKIS2, z), { franse: .7 });
}
const ruecken = ({ u, z, r }) => u + (r - .5) * .9 > 4.0 ? feder(V.mi(KASTANIE, KASTANIE2, z), { franse: .7, breit: .34 }) : u + (r - .5) * .8 > 1.6 ? feder(V.mi(GOLD, GOLD2, z), { franse: .7, breit: .34 }) : feder(V.mi(GRUEN, GOLD, z * .5), { franse: .7 });
const unten = ({ z, u }) => feder(V.mi(TUERKIS, TUERKIS2, z * .8 + auf(5, 2, u) * .2), { franse: .75, breit: .33 });
const hose = ({ z }) => feder(V.mi(TUERKIS, TUERKIS2, z), { franse: 1, breit: .24 });
const steiss = ({ z }) => feder(V.mi(TUERKIS2, [130, 196, 180], z), { franse: .7, breit: .32 });
const buerzel = ({ z }) => feder(V.mi(GRUEN, TUERKIS, z), { franse: .7 });
const borste = ({ z }) => feder(V.mi(SCHWARZ, [44, 40, 36], z), { franse: .9, breit: .13, heb: .03 });
const lin = c => "vec3(" + c.map(x => Math.pow(x / 255, 2.2).toFixed(4)).join(",") + ")";
const GLSL = {
  konst: `const vec3 SW=${lin([26, 30, 30])},KA=${lin([142, 70, 28])},GO=${lin([230, 166, 50])},GN=${lin([92, 132, 66])},TK=${lin([44, 122, 122])},BL=${lin([34, 108, 140])},UN=${lin([206, 138, 84])};`,
  muster: `
  if(g<.5){/* Handschwingen blaugrün mit schwarzer Spitze, unten kupferfarben */if(un)c=mix(UN,SW*1.4,smoothstep(.72,.86,y));else{c=mix(TK,GN,.3*hs(vec2(z,2.)));c=mix(c,SW,step(x,0.)*.6);c=mix(c,SW,smoothstep(.72,.9,y));}}
  else if(g<1.5||g>5.5){/* Armschwingen: kastanienbraun und grün, breiter schwarzer Hinterrand */if(un)c=mix(UN,SW*1.4,smoothstep(.76,.84,y));else{c=mix(KA,GN,smoothstep(.35,.62,y+step(5.5,g)*.3));c=mix(c,SW,smoothstep(.83,.9,y));}}
  else if(g<2.5){/* Decken kastanienbraun, die kleinen grün; Schultern goldgelb */float h1=hs(vec2(z,3.));
    if(ar>9.5)c=mix(GN,TK,h1);else if(ar>4.5&&ar<5.5){c=i<101.5?mix(KA,KA*1.4,h1):mix(GO,GO*1.25,h1);if(i>104.5)c=mix(c,GN*1.3,.5);}
    else if(ar<3.5)c=mix(GN,TK*.9,h1);else if(ar<6.5)c=mix(KA,KA*1.35,h1);else c=mix(GN,KA,.25*h1);}
  else if(g<3.5){c=mix(UN*.9,UN*1.15,hs(vec2(z,5.)));}
  else if(g<4.5){/* Schwanz grünblau, Spieße zur Spitze dunkel */if(un)c=mix(SW*3.,SW*1.6,y);else{c=mix(GN,TK,smoothstep(.1,.5,y+ax*.4));c=mix(c,SW*1.3,smoothstep(.84,.97,y));}}
  else if(g<5.5)c=un?UN:mix(GN,KA,hs(vec2(z,9.)));
`,
  schaft: [.03, .025, .02], bauch: [.05, .25, .24], lid: [[.012, .012, .013], [.04, .04, .045]], glanz: [.7, .9, .7], hornglanz: .3,
  rund: [.30, .34, .46, .45, .30, .40], kerbe: [.66, .64, .55, .70, .82], atem: [20, 13]
};
const art = kraehe({
  kopffarbe: kopf, ruecken, unten, hose, steiss, buerzel, borste, saat: 45,
  achse: [[-7.6, 3.0, 1.0, 1.2, 1.5], [-5.9, 4.2, 1.9, 2.2, 2.4], [-3.9, 5.7, 2.8, 3.5, 3.4], [-1.7, 7.4, 3.6, 4.8, 4.2], [.5, 9.3, 4.1, 5.4, 4.6], [2.4, 11.4, 4.0, 5.3, 4.4], [3.8, 13.6, 3.5, 4.4, 3.9], [4.6, 15.6, 3.0, 3.2, 3.1]],
  sk: { HUEFTE: [-.2, 6.4], KNIE: [1.3, 4.8, 2.0], FERSE: [.1, 2.4, 1.6], FUSS: [.9, .4, 1.6], HALS_A: [2.6, 11.8], HALS_TA: [.55, .83], SCHWANZ: [-6.9, 3.8] },
  schwanzrichtung: [-.80, -.60], schwanz: 17, schwanzbreit: 1.5, stufe: .02, faecher: 36,
  kopf: KK, kopfmitte: KM, kopfbreit: .92, auge: .74, augenort: [8.0, 33.4], iris: [186, 30, 22], pupille: .46, ring: [30, 24, 24], ringbreit: .55,
  schnabelform: { x: 9.0, lang: 8.6, hoch: .92, tief: .72, dick: .68, first: 1.25, kinn: 1.15, haken: 1.55 }, borsten: .8, horn: [34, 32, 36], spitz: [18, 18, 20], lippe: [40, 30, 32],
  bug: [3.0, 12.4], flrichtung: [-.70, -.71], flz: .70, finger: 0, tief: .95, spann: SPANN,
  hand10: [15, 16.5, 18.5, 21, 24.5, 28.5, 32.5, 35.5, 34, 25],
  beinfarbe: [112, 88, 76], fuss: .66,
  gleiten: .55, gewichte: { haengen: 0, peilen: 4, suchen: 1.5, schauen: 7, rufen: 1.8, schwanz: 1.2 },
  vh: { nick: -.78, schlag: 6.2, schlagAbflug: 7, bremsschlag: 7, V: 820, V2: 760, R: 950, ruettel: { anteil: .1, dauer: [1.5, 3] },
    flug: { hub: [.08, .08, .24], amp: [.44, .62, .45], hand: .04, faecher: [.25, .15, .9], kopf: [1.6, -.8, -.05] },
    flugfuss: [[-7.2, .6, 1.0], [4.6, -6.6, 2.0]], beinMax: 9.5, bein: { rast: [.8, 4.8, .6, .95, .55], streck: [-5.8, 2.0, -.6, .55, 1.15] },
    rufen: { offen: .26, takt: .36, n: 6, kehle: .4, kn: .08 }, satz: "" },
  ansichten: { seite: [0, 3, [-5, 11, 0], 28, {}], links: [180, 3, [-5, 11, 0], 28, {}], schraeg: [38, 6, [-4, 11, 0], 28, { kd: -.2 }], schulter: [-38, 12, [-4, 11, 0], 28, { kd: .9 }] }
}, kleid);
const { laenge: l0, farbe: f0 } = art.GF;
art.GF.laenge = (p, n, A) => l0(p, n, A) * .86;
/* Kopf und Kehle färben sich nach der Lage zum Auge */
art.GF.farbe = (p, n, A, zz) => {
  const x = (p[0] - A.ort[0]) / KK, y = (p[1] - A.ort[1]) / KK, q = Math.abs(p[2]) / KK;
  return x > -4.3 && x < 4.5 && y > -3.5 + .26 * Math.max(0, -x) && y < 4 && !(x < -2.4 && y > 1.2) ? kopf({ x, y, z: zz(), q }) : f0(p, n, A, zz);
};
/* Hand lang und spitz, angelegt schlank */
for (const f of art.fl.FEDERN) if (f.g === 0) { f.o.L = [14, 15, 16.5, 18.5, 21.5, 25.5, 30, 35, 35.5, 26][f.i]; f.o.w = [8, 16, 24, 32, 40, 47, 54, 60, 65, 71][f.i]; f.B = [1.7, 1.8, 1.9, 2.0, 2.1, 2.1, 2.05, 1.85, 1.5, 1.05][f.i]; f.weit = 1.4; }
const KY = .77, KL = .81;
for (const f of art.fl.FEDERN) { const o = f.o; o.p = [o.p[0], o.p[1] * KY]; o.L *= f.g === 0 || o.p[1] > 19.8 * KY ? KL : .82; }
for (const s of art.fl.SCHULTER) { s.B *= .85; s.i = 100 + s.r; }
art.fl.buerzelAr = 10;
const fp = art.fl.p; fp.hand = [fp.hand[0], fp.hand[1] * KY]; fp.knick = fp.knick.map(y => y * KY); fp.hd *= KY; fp.wink = [13 * KY, 27 * KY]; fp.wende = [10 * KY, 22 * KY]; fp.twist = 26 * KY;
/* die beiden mittleren Federn laufen als schmale Spieße weit über den Schwanz hinaus */
for (const f of art.sw.federn.filter(f => f.k === 0)) art.sw.federn.push({ ...f, L: f.L + 5.5, B: .62, bi: -.008, w: [f.w[0] * .35, f.w[1] * .15], z: f.z * .5, hoch: [f.hoch[0] + .12, f.hoch[1] + .12] });
for (const f of art.sw.federn) { f.dach = [f.dach[0] * 2.2, f.dach[1]]; f.hoch = [1.0 - f.k * .5 - (f.s > 0 ? .05 : 0) + (f.B < 1 ? .25 : 0), f.hoch[1]]; }
Object.assign(art.bein, { knie: .28, sohle: .26, lauf: [.3, .08, .09] });
art.app.schwanz = 24.5; art.app.box[0][0] -= 5;
return { name: "Bienenfresser", laenge_cm: 27, spannweite_cm: 46, mcm: 0.5494, ...art, glsl: GLSL };
};
