/* Bachstelze. Gerüst in _drosseln.js: sehr schlank, waagerecht, langer schmaler Schwanz mit weißen Außenfedern, lange dünne Beine.
   Prachtkleid: weißes Gesicht, schwarzer Scheitel und Nacken, schwarzer Kehl- und Brustlatz, grauer Rücken, zwei weiße Flügelbinden. Winter: weiße Kehle, schmales schwarzes Brustband.
   koerper und feld nutzen auch die anderen Stelzen und Pieper */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
/* Fläche als Vieleck, Maße vom Auge aus im Kopfmaß: > 0 innen, Wert = Abstand zum Rand */
const feld = (P, x, y) => { let in_ = false, d = 99; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j]; if (b > y !== e > y && x < (c - a) * (y - b) / (e - b) + a) in_ = !in_; const t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (e - b)) / ((c - a) ** 2 + (e - b) ** 2))); d = Math.min(d, Math.hypot(x - a - t * (c - a), y - b - t * (e - b))); } return in_ ? d : -d; };
/* Körper der Stelzen: Auge bei x 14.8, y 23.8, waagerechter schmaler Rumpf, Beine lang und dünn */
const KK = 1.03, KM = [13.3, 21.9];
const AUGE = p => [(p[0] - (KM[0] + KK * 1.3)) / KK, (p[1] - KM[1]) / KK];
const koerper = {
  kopf: KK, kopfmitte: KM, kopfbreit: .93, auge: .84, augenort: [7.55, 33.4], ringbreit: .25,
  achse: [[-9.4, 16.3, 1.5, 1.6, 1.7], [-6.8, 16.4, 2.6, 2.9, 2.9], [-3.8, 16.2, 3.6, 4.3, 4.1], [-.6, 15.9, 4.6, 5.6, 5.0], [2.8, 15.6, 5.3, 6.6, 5.6], [6.0, 15.9, 5.6, 6.6, 5.7], [8.8, 17.2, 5.2, 5.8, 5.1], [11.0, 19.3, 4.4, 4.5, 4.0]],
  sk: { HUEFTE: [1.4, 13.0], KNIE: [3.9, 11.0, 2.4], FERSE: [.4, 6.6, 2.0], FUSS: [4.2, .5, 2.0], HALS_A: [7.4, 17.2], SCHWANZ: [-9.0, 16.2] },
  schenkel: 1.15, lauf: .56, fuss: .98, schwanzrichtung: [-.978, -.208], bug: [7.6, 17.8], flrichtung: [-.99, -.14], flz: .64, flbreit: .80,
  schnabelform: { lang: 3.8, hoch: .56, tief: .44, dick: .48, first: 1.35, haken: .09 }, mundwinkel: 8.7,
  ansichten: { seite: [0, 3, [-5, 14, 0], 28.5, {}], links: [180, 3, [-5, 14, 0], 28.5, {}], schraeg: [38, 6, [-4, 14, 0], 28, { kd: -.2 }], schulter: [-38, 12, [-4, 14, 0], 28, { kd: .9 }] }
};
/* Bürzel- und Steißfedern an den schmalen Schwanzansatz anpassen, sonst stehen sie ab */
const stutz = (G, k = .52) => { const r = G.GF.reihen; G.GF = { ...G.GF, reihen: (f, n) => r(f, n).filter(([, o]) => !o.f?.weg).map(([p, o]) => [p, { ...o, L: o.L * k }]) }; };
/* Verhalten: läuft, wippt ohne Pause, Bogenflug; im Flug Rumpf waagerecht und Schwanz in der Verlängerung */
const VHSTELZE = { laufen: 1, schritt: { nick: .5 }, wippdauernd: 1, bogenflug: 1, flink: 2, schlag: 13, nick: -.1 };
/* angelegte mittlere und kleine Decken nach vorn rücken: so bleibt zwischen den beiden weißen Binden ein dunkles Band */
const binden = (G, v = 1.8) => { for (const f of G.fl.FEDERN) if (f.g === 2 && f.art >= 3 && f.art <= 8) { f.z.a[0] -= v; f.z.b[0] -= v; } };
module.exports = kleid => {
const winter = kleid === "winter";
const GRAU = [100, 108, 121], GRAU2 = [118, 126, 138], WEISS = [238, 238, 234], SW = [24, 24, 28], FL = [138, 142, 150];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .7, breit: .22, heb: .06, ...extra });
const KAPPE = [[.55, 4.5], [.45, 1.75], [-.5, 1.3], [-1.7, 1.0], [-2.5, .2], [-2.9, -1.1], [-4.0, -1.8], [-7, -2.2], [-7, 5]];
const KAPPEW = [[-.6, 4.5], [-.5, 2.2], [-1.8, 1.7], [-3.0, .6], [-3.4, -1.0], [-4.6, -1.7], [-7, -2.0], [-7, 5]];
const LATZ = [[3.5, -.75], [1.1, -1.15], [.1, -1.9], [-1.0, -2.9], [-2.3, -4.0], [-2.3, -5.2], [-1.0, -6.4], [1.0, -6.6], [4, -5]];
const BAND = [[3.5, -3.9], [1.4, -4.1], [0, -3.7], [-1.0, -2.6], [-1.9, -2.9], [-1.8, -4.4], [-.8, -5.5], [1.0, -6.0], [4, -5]];
/* Zeichnung an Kopf, Hals und Brust nach dem Ort der Feder; null = Rumpffarbe */
const zeichnung = (p, z, r) => {
  const [x, y] = AUGE(p), j = (r - .5) * .22, sw = () => feder(V.mi(SW, [34, 34, 40], z * z), { kehle: y < -.8 ? 1 : 0, franse: .5 });
  if (x < -6.5 || y < -7.5 || p[0] < 7) return null;
  if (feld(winter ? KAPPEW : KAPPE, x, y) + j > 0) return winter ? feder(V.mi([78, 82, 92], [96, 102, 112], z)) : sw();
  if (feld(winter ? BAND : LATZ, x, y) + j > 0) return sw();
  if (winter && y > 1.3 && x > -3) return feder(V.mi(GRAU, GRAU2, z));
  if (y > -3.0 && x > -3.7 - .35 * y + j) return feder(V.mi(winter && x < -.6 && y < .6 ? [200, 202, 198] : WEISS, [248, 248, 244], z), { kehle: y < -.8 ? 1 : 0 });
  if (y <= -3.0 && x > -2.6 + j) return feder(V.mi(WEISS, [228, 228, 224], z));
  return null;
};
const kopffarbe = ({ p, z, r }) => zeichnung(p, z, r) || feder(V.mi(GRAU, GRAU2, z * .6));
const ruecken = ({ p, u, z, r }) => zeichnung(p, z, r) || feder(u < 1.6 ? V.mi([46, 48, 54], [62, 66, 74], z) : V.mi(GRAU, GRAU2, z * .7), { breit: .20 });
const unten = ({ p, u, z, r, v }) => zeichnung(p, z, r) || feder(V.mi(V.mi(WEISS, [224, 224, 220], z), V.mi(FL, GRAU, z * .5), auf(-.75, -.1, v + (r - .5) * .25) * auf(8.0, 5.0, u)));
const hose = ({ z }) => feder(V.mi([196, 196, 194], [150, 152, 156], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(WEISS, [220, 220, 216], z), { franse: .35 });
const buerzel = ({ z }) => feder(V.mi([40, 42, 48], [66, 70, 80], z * z), { franse: .6 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0095,.0095,.012),DK=vec3(.022,.022,.028),GR=vec3(.160,.185,.225),WS=vec3(.80,.80,.77),HG=vec3(.30,.31,.33);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(HG,DK*2.,smoothstep(.4,1.,y));else c=mix(SW,DK,h1);}
  else if(g<1.5){if(un)c=mix(HG,DK*2.,smoothstep(.5,1.,y));else{c=mix(SW,DK,h1);c=mix(c,HG*.5,step(0.,x)*smoothstep(.85,.97,r));}}
  else if(g>5.5){if(un)c=HG;else{c=mix(SW,DK,h1);c=mix(c,HG*1.6,step(0.,x)*smoothstep(.84,.94,r));}}
  else if(g<2.5){if(un)c=HG;else if(ar>9.5)c=GR*(.95+.12*h1);else if(ar<1.5)c=DK;else if(ar<3.5){c=mix(SW,DK,.6);c=mix(c,WS*.94,smoothstep(.73,.76,y));}else c=GR*(.9+.12*h1);}
  else if(g<3.5)c=mix(HG*1.6,WS*.75,hs(vec2(z,5.)));
  else if(g<4.5){if(i>3.5){c=WS*(un?.9:1.);if(!un&&i<4.5)c=mix(c,SW,step(x,0.)*smoothstep(.15,.4,r));}else{c=un?DK*1.4:mix(SW,DK,h1*.6);if(!un&&i<.5)c=mix(c,HG*.6,smoothstep(.65,.9,r)*.6);}}
  else if(g<5.5)c=un?HG:DK;
`,
  schaft: [.012, .012, .016], bauch: [.60, .60, .58], lid: [[.012, .012, .014], [.05, .05, .055]], glanz: [.45, .48, .55], hornglanz: .34,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const G = drossel({ ...koerper, kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 31,
  iris: [34, 22, 18], pupille: .72, lippe: [40, 36, 38], ring: winter ? [84, 80, 78] : [46, 42, 44], horn: [30, 30, 34], spitz: [20, 20, 22], beinfarbe: [44, 40, 42],
  schwanz: 22.5, schwanzbreit: 1.12, stufe: .05, faecher: 28, spann: 42, vh: { ...VHSTELZE, lied: "schwatz" } }, kleid);
G.fl.buerzelAr = 10; stutz(G); binden(G);
return { name: "Bachstelze", laenge_cm: 18, spannweite_cm: 28, mcm: 0.8889, ...G, glsl: GLSL };
};
Object.assign(module.exports, { koerper, feld, AUGE, stutz, binden, VHSTELZE });
