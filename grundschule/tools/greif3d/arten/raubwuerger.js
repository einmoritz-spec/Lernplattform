/* Raubwürger. Gerüst in _drosseln.js: schlank, sehr langer gestufter Schwanz, kräftiger Hakenschnabel.
   Hellgrau oben, weißlich unten, schwarze Augenmaske mit weißem Rand darüber, schwarze Flügel mit weißem Feld und hellen Schultern,
   schwarzer Schwanz mit weißen Außenfedern und weißen Spitzen */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const GRAU = [120, 127, 140], GRAUD = [107, 114, 127], SW = [24, 22, 25], WS = [243, 242, 238], UN = [232, 232, 230], UND = [214, 216, 219];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .75, breit: .2, heb: .07, ...extra });
/* Abstand zum Vieleck, innen negativ. x, y vom Auge aus im Kopfmaß */
const vieleck = (P, x, y) => { let d = 9, innen = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((b > y) !== (e > y) && x < a + u * (y - b) / v) innen = !innen; } return innen ? -d : d; };
const MASKE = [[2.3, -.25], [1.6, .45], [.5, .65], [-.9, .6], [-2.4, .3], [-3.9, -.4], [-3.6, -1.05], [-2.4, -1.25], [-1.0, -.95], [.5, -.85], [2.2, -.95]];
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .14;
  if (vieleck(MASKE, x, y) + n * .5 < 0) return feder(V.mi(SW, [34, 30, 33], z), { franse: .4, breit: .18, heb: .05 });
  /* weißer Rand über der Maske */
  if (y > .5 && y < 1.02 - .07 * x * x + n && x > -1.5 && x < 2.2) return feder(WS, { franse: .6, breit: .15 });
  /* Nacken in Rückenfarbe: hinten reicht das Grau weit herab */
  if (y + n > -.4 - .9 * Math.max(0, -2.6 - x)) return feder(V.mi(GRAU, GRAUD, z), { franse: .7 });
  return feder(V.mi(WS, [234, 233, 229], z), { franse: .85, kehle: auf(-2, -3, y) });
}
const ruecken = ({ u, z, r }) => { const uu = u + (r - .5) * .6; return uu < 2.2 ? feder(V.mi([150, 156, 168], [136, 142, 155], z), { franse: .6 }) : feder(V.mi(GRAU, GRAUD, z), { franse: .65, breit: .26 }); };
const unten = ({ u, z, r, v }) => feder(V.mi(V.mi(UN, UND, auf(-.2, .25, v + (r - .5) * .3) + (z - .5) * .5), WS, auf(5.8, 6.6, u)), { franse: .85, breit: .22, kehle: auf(5.6, 6.6, u) });
const hose = ({ z }) => feder(V.mi(UN, UND, z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(WS, UN, z), { franse: .85 });
const buerzel = ({ z }) => feder(V.mi([146, 152, 164], [132, 138, 150], z), { franse: .6 });
const borste = ({ z }) => feder(V.mi([40, 36, 36], [20, 19, 22], z), { franse: .9, breit: .1, heb: .03 });
const GLSL = {
  konst: `const vec3 SW=vec3(.0070,.0068,.0082),SG=vec3(.013,.013,.016),WS=vec3(.86,.85,.82),GR=vec3(.170,.192,.235),HG=vec3(.60,.63,.67),GB=vec3(.23,.23,.24);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){/* Handschwingen: schwarz, weiße Wurzeln geben das Feld */float w=smoothstep(.31,.33,y)*(1.-smoothstep(.54,.56,y));if(un)c=mix(mix(GB,GB*.45,smoothstep(.56,.8,y)),WS*.8,w);else c=mix(mix(SW,SG,h1),WS,w);}
  else if(g<1.5){/* Armschwingen: weiße Wurzel und Spitze */float w=smoothstep(.91,.93,y);if(un)c=mix(GB*.7,WS*.8,w);else c=mix(mix(SW,SG,h1),WS,w);}
  else if(g>5.5){if(un)c=GB;else c=mix(mix(SW,SG,h1),WS,smoothstep(.84,.89,y+.04*step(0.,-x)));}
  else if(g<2.5){if(un)c=HG;else if(ar>9.5)c=HG*(.9+.15*h1);else if(ar>4.5&&ar<5.5&&i<3.5)c=mix(GR,WS,smoothstep(2.4,3.0,i)*(1.-step(3.5,i))*.8);else{c=mix(SW,SG,h1);}}
  else if(g<3.5)c=mix(WS*.6,WS*.82,hs(vec2(z,5.)));
  else if(g<4.5){c=mix(SW,SG,h1);float w=max(step(4.5,i),step(3.5,i)*max(step(0.,x),1.-smoothstep(.45,.50,y)));float t=i<.5?.985:i<1.5?.95:i<2.5?.90:i<3.5?.82:.70;w=max(w,smoothstep(t-.012,t+.012,y));w=max(w,step(1.5,i)*(1.-smoothstep(.17,.21,y)));c=mix(c,WS,w);}
  else if(g<5.5)c=un?GB:SW;
`,
  schaft: [.03, .03, .032], bauch: [.70, .70, .68], lid: [[.03, .022, .018], [.14, .11, .09]], glanz: [.35, .35, .38], hornglanz: .34,
  rund: [.34, .34, .42, .45, .30, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
/* Haltung: Grundachse um die Hüfte gedreht (etwas flacher als beim Rotkehlchen) und tiefer gesetzt */
const dreh = 1 * Math.PI / 180, co = Math.cos(dreh), si = Math.sin(dreh), tief = 2.8, P = (x, y) => [co * x - si * (y - 14), 14 + si * x + co * (y - 14) - tief], R = (x, y) => [co * x - si * y, si * x + co * y];
const ACHSE = [[-11, 11.8, 1.8, 2.0, 2.1], [-8.8, 13.0, 3.5, 3.6, 3.7], [-6.0, 14.6, 5.2, 5.7, 5.6], [-2.6, 16.4, 6.7, 7.3, 6.9], [1.2, 18.3, 7.7, 8.6, 7.7], [4.4, 20.6, 8.0, 9.0, 7.9], [6.6, 23.4, 7.5, 8.0, 7.2], [7.5, 26.4, 6.5, 6.1, 5.9]].map(a => [...P(a[0], a[1]), a[2], a[3], a[4]]);
const G = drossel({
  achse: ACHSE, sk: { HUEFTE: [.2, 10.9], KNIE: [2.0, 9.3, 2.9], FERSE: [-1.3, 5.8, 2.3], HALS_A: P(5.0, 21.6), SCHWANZ: P(-10.4, 11.9) }, bug: P(5.4, 22.4), flrichtung: R(-.91, -.415), schwanzrichtung: R(-.93, -.368), schenkel: 1.35,
  kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 23,
  breit: .83, kopf: 1.28, kopfmitte: P(9.4, 29.6),
  auge: 1.14, augenort: [7.5, 33.4], iris: [50, 30, 20], pupille: .72, ring: [50, 44, 44], ringbreit: .28, augeextra: { glanz: 1.15 },
  schnabelform: { x: 9.3, lang: 3.15, hoch: 1.02, tief: .70, dick: .76, first: 2.6, kinn: 1.3, haken: .64 }, schnabelwurzel: 1.4, mundwinkel: 8.5, borsten: .8,
  schnabelfarbe: (t, h, oben) => oben ? V.mi([48, 46, 52], [18, 17, 20], auf(.4, .85, t)) : V.mi([108, 100, 100], [30, 28, 32], auf(.45, .85, t)),
  lippe: [66, 54, 52], beinfarbe: [50, 48, 52], lauf: .72, fuss: .94,
  flz: .66, hand: .70, spann: 38.25, schwanz: 26, schwanzbreit: 1.3, stufe: .28, faecher: 36,
  vh: { lied: "schwatz", flink: 2, schwanzzucken: 3, bogenflug: .4, schlag: 10 },
  ansichten: { seite: [0, 3, [-7, 17, 0], 31, {}], links: [180, 3, [-7, 17, 0], 31, {}], schraeg: [38, 6, [-6, 17, 0], 31, { kd: -.2 }] } }, kleid);
/* Unterschwanzdecken kürzer und anliegend (die ersten Reihen) */
const alt0 = G.GF.reihen;
G.GF = { ...G.GF, reihen: (feld, normal) => { const R = alt0(feld, normal); for (let i = 0; i < 49; i++) R[i][1].L *= i < 28 ? .75 : .88; return R; } };
G.fl.buerzelAr = 10;
/* Zungenspitze hinter die Schnabelspitze zurücknehmen, sonst sticht sie als rosa Punkt heraus */
const sn = G.schnabel, zmax = P(9.4, 29.6)[0] + 1.28 * (12.45 - 1.1 - 6.2);
G.schnabel = (f, n) => { const M = sn(f, n); M.P.forEach((p, i) => { const c = M.C[i]; if (c[0] - c[1] >= 28 && c[1] - c[2] >= 0 && c[1] - c[2] <= 5) p[0] = Math.min(p[0], zmax); }); return M; };
return { name: "Raubwürger", laenge_cm: 24, spannweite_cm: 34, mcm: 0.6667, ...G, glsl: GLSL };
};
