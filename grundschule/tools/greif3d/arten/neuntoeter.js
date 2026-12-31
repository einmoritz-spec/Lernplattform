/* Neuntöter. Gerüst in _drosseln.js: aufrecht, großer Kopf, kräftiger Hakenschnabel, langer schmaler Schwanz.
   Männchen: blaugrauer Scheitel und Nacken, schwarze Augenmaske, rotbrauner Mantel und Flügeldecken, grauer Bürzel, rosa Unterseite, weiße Kehle,
   schwarzer Schwanz mit weißen Seitenwurzeln. Weibchen (-w): braun, brauner Ohrfleck, Unterseite cremeweiß mit dunklen Bogenrändern, rotbrauner Schwanz */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
const W = kleid.startsWith("w");
const GRAU = [150, 160, 176], GRAUD = [132, 142, 158], RB = [158, 84, 46], RBD = [136, 70, 40], SW = [24, 22, 25], WS = [240, 237, 231], ROSA = [231, 212, 201], ROSAD = [216, 192, 178];
const BR = [118, 90, 70], BRD = [96, 74, 58], RS = [130, 88, 60], CR = [224, 212, 190], CRD = [200, 182, 154], BOG = [86, 66, 52];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .8, breit: .2, heb: .08, ...extra });
/* Abstand zum Vieleck, innen negativ. x, y vom Auge aus im Kopfmaß */
const vieleck = (P, x, y) => { let d = 9, innen = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [a, b] = P[i], [c, e] = P[j], u = c - a, v = e - b, t = Math.max(0, Math.min(1, ((x - a) * u + (y - b) * v) / (u * u + v * v))); d = Math.min(d, Math.hypot(x - a - u * t, y - b - v * t)); if ((b > y) !== (e > y) && x < a + u * (y - b) / v) innen = !innen; } return innen ? -d : d; };
const MASKE = [[2.3, -.25], [1.6, .55], [.6, .85], [-.8, .82], [-2.2, .55], [-3.5, .0], [-3.3, -.75], [-2.2, -1.2], [-.9, -1.05], [.5, -1.0], [2.2, -1.0]];
/* Bogenmuster der Weibchen: heller Grund, dunkler Federrand */
const bogen = (c, z, staerke) => feder(c, { randb: staerke * (.75 + .5 * z), rand: BOG, franse: .35, breit: .26 });
function kopffarbe({ x, y, z, r }) {
  const n = (r - .5) * .16;
  if (!W) {
    if (vieleck(MASKE, x, y) + n * .5 < 0) return feder(V.mi(SW, [34, 30, 32], z), { franse: .45, breit: .18, heb: .05 });
    /* feiner weißer Überaugenstreif */
    if (y > .7 && y < 1.2 - .06 * x * x + n && x > -1.6 && x < 2.3) return feder(WS, { franse: .6, breit: .15 });
    /* der Nacken gehört zu Scheitel und Rücken: hinten reicht das Grau weit herab, die Kehle endet unter der Wange */
    if (y + n > -.55 - .9 * Math.max(0, -2.6 - x)) return feder(V.mi(GRAU, GRAUD, z), { franse: .7 });
    return feder(V.mi(WS, [232, 226, 218], z), { franse: .9, kehle: auf(-2, -3, y) });
  }
  if (Math.hypot((x + 1.5) / 2.1, (y + .25 + .06 * x) / .78) + n * 1.2 < 1) return feder(V.mi([78, 52, 38], [96, 66, 46], z), { franse: .6, breit: .18, heb: .05 });
  if (y > .72 && y < 1.3 - .05 * x * x + n && x > -2.4 && x < 2.4) return feder(CR, { franse: .7, breit: .16 });
  if (y + n * 2 > .1 - .9 * Math.max(0, -2.4 - x)) return feder(V.mi(RS, BR, auf(.6, -2.5, x) + (z - .5) * .4), { franse: .75 });
  if (y + n * 3 > -1.7) return bogen(V.mi(CR, CRD, z), z, x < -.5 ? .22 : .08);
  return bogen(V.mi(WS, CR, z), z, x < -1.2 ? .16 : 0);
}
const ruecken = ({ u, z, r }) => {
  const uu = u + (r - .5) * .7;
  if (W) return uu > 5.8 ? feder(V.mi(BR, [128, 108, 90], z)) : uu < 2.0 ? feder(V.mi(RS, BR, z), { franse: .6 }) : feder(V.mi(BR, BRD, z), { franse: .65, breit: .26 });
  return uu > 5.6 ? feder(V.mi(GRAU, GRAUD, z), { franse: .65 }) : uu < 2.1 ? feder(V.mi([138, 142, 156], GRAUD, z), { franse: .6 }) : feder(V.mi(RB, RBD, z), { franse: .65, breit: .26 });
};
const unten = ({ u, z, r, v }) => {
  if (W) { const hell = V.mi(CR, WS, auf(-.3, -.9, v)); const seite = auf(-.8, -.25, v + (r - .5) * .3); return bogen(V.mi(hell, CRD, seite * .8), z, u > 6.3 ? .1 : mi(.1, .3, seite)); }
  const kehle = auf(6.0, 6.6, u + (r - .5) * .8), bauch = auf(-.6, -.95, v + (r - .5) * .2) * auf(5.2, 3.8, u);
  return feder(V.mi(V.mi(V.mi(ROSA, ROSAD, z), WS, bauch), WS, kehle), { franse: .85, breit: .22, kehle: auf(5.6, 6.6, u) });
};
const hose = ({ z }) => feder(V.mi(W ? CRD : ROSAD, W ? BR : [190, 178, 170], z * .6), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(WS, [226, 218, 204], z), { franse: .85 });
const buerzel = ({ z }) => feder(W ? V.mi(RS, BR, z) : V.mi([138, 142, 156], GRAUD, z), { franse: .6 });
const borste = ({ z }) => feder(V.mi([40, 34, 32], [22, 20, 22], z), { franse: .9, breit: .1, heb: .03 });
const GLSL = {
  konst: W ? `const vec3 DK=vec3(.052,.030,.018),RB=vec3(.170,.075,.032),SAUM=vec3(.29,.16,.072),HS=vec3(.55,.42,.26),SW=vec3(.040,.022,.014),SC=vec3(.120,.045,.020),WS=vec3(.56,.47,.34),BZ=vec3(.25,.105,.040),GB=vec3(.21,.18,.14);`
    : `const vec3 DK=vec3(.036,.021,.014),RB=vec3(.330,.080,.022),SAUM=vec3(.420,.145,.045),HS=vec3(.66,.47,.27),SW=vec3(.0065,.0060,.0072),SC=vec3(.0065,.0060,.0072),WS=vec3(.84,.82,.78),BZ=vec3(.235,.255,.320),GB=vec3(.25,.23,.22);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.55,smoothstep(.5,1.,y));else{c=DK*(.75+.3*h1);c=mix(c,SAUM*.6,step(0.,x)*smoothstep(.6,.9,r)*(1.-smoothstep(.65,.9,y))*step(2.5,i));}}
  else if(g<1.5){if(un)c=mix(GB,GB*.65,smoothstep(.5,1.,y));else{c=DK*(.85+.3*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.45,.75,r));c=mix(c,HS,smoothstep(.93,.98,y)*.7);}}
  else if(g>5.5){if(un)c=GB;else{c=DK*(.85+.3*h1);c=mix(c,mix(SAUM,HS,step(0.,x)*.7),smoothstep(.45,.68,r));}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=BZ*(.9+.2*h1);else if(ar<1.5){c=DK*(.8+.25*h1);c=mix(c,SAUM*.8,smoothstep(.7,.95,r)*.6);}
    else if(ar<2.5){c=DK*(.85+.3*h1);c=mix(c,mix(SAUM,HS,smoothstep(.75,.95,y)*.6),max(smoothstep(.48,.72,r),smoothstep(.86,.95,y)));}
    else if(ar<3.5){c=mix(DK,RB,max(smoothstep(.25,.6,r),1.-smoothstep(.45,.65,y)));}
    else c=RB*(.85+.3*h1);}
  else if(g<3.5)c=mix(GB*1.6,GB*2.4,hs(vec2(z,5.)));
  else if(g<4.5){${W ? `c=SC*(.8+.25*h1);if(un)c=mix(c,GB*1.3,.5);c=mix(c,WS*.7,step(4.5,i)*step(0.,x));c=mix(c,WS*.75,smoothstep(.92,.95,y)*step(1.5,i));c*=1.-.12*smoothstep(.45,.55,abs(fract(y*13.)-.5)*2.);`
    : `c=SW*(1.+.8*h1);float w=step(1.5,i)*(1.-smoothstep(.46,.50,y+(2.5-min(i,2.5))*.12));w=max(w,step(4.5,i)*step(0.,x));w=max(w,smoothstep(.945,.965,y)*step(1.5,i));c=mix(c,WS,w);if(un)c=mix(c,GB,.18);`}}
  else if(g<5.5)c=un?GB:DK;
`,
  schaft: [.03, .022, .018], bauch: W ? [.55, .46, .33] : [.62, .50, .43], lid: [[.04, .025, .018], [.16, .11, .08]], glanz: [.35, .35, .35], hornglanz: .34,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
/* Haltung: Grundachse etwas aufrechter gedreht (um die Hüfte) und tiefer gesetzt, damit die Beine kurz bleiben */
const dreh = 5 * Math.PI / 180, co = Math.cos(dreh), si = Math.sin(dreh), tief = 2.7, P = (x, y) => [co * x - si * (y - 14), 14 + si * x + co * (y - 14) - tief], R = (x, y) => [co * x - si * y, si * x + co * y];
const ACHSE = [[-11, 11.8, 1.8, 2.0, 2.1], [-8.8, 13.0, 3.6, 3.8, 3.9], [-6.0, 14.6, 5.4, 6.0, 5.9], [-2.6, 16.4, 7.0, 7.7, 7.3], [1.2, 18.3, 8.0, 9.0, 8.1], [4.4, 20.6, 8.2, 9.3, 8.2], [6.6, 23.4, 7.7, 8.2, 7.4], [7.5, 26.4, 6.6, 6.2, 6.0]].map(a => [...P(a[0], a[1]), a[2], a[3], a[4]]);
const G = drossel({
  achse: ACHSE, sk: { HUEFTE: [.2, 11.0], KNIE: [2.0, 9.4, 3.0], FERSE: [-1.3, 5.8, 2.4], HALS_A: P(5.0, 21.6), SCHWANZ: P(-10.4, 11.9) }, bug: P(5.4, 22.4), flrichtung: R(-.896, -.443), schwanzrichtung: R(-.90, -.436), schenkel: 1.4, kopffarbe, ruecken, unten, hose, steiss, buerzel, borste, saat: 17,
  breit: .87, kopf: 1.36, kopfmitte: P(9.4, 29.6),
  auge: 1.14, augenort: [7.5, 33.45], iris: [52, 30, 20], pupille: .72, ring: W ? [120, 90, 70] : [46, 40, 40], ringbreit: .28, augeextra: { glanz: 1.15 },
  schnabelform: { x: 9.4, lang: 2.85, hoch: .98, tief: .68, dick: .76, first: 2.5, kinn: 1.3, haken: .55 }, schnabelwurzel: 1.4, mundwinkel: 8.5, borsten: .8,
  schnabelfarbe: W ? (t, h, oben) => oben ? V.mi([108, 90, 82], [42, 36, 34], auf(.35, .85, t)) : V.mi([180, 150, 130], [60, 50, 46], auf(.6, .95, t))
    : (t, h, oben) => oben ? V.mi([50, 50, 58], [20, 19, 22], auf(.45, .9, t)) : V.mi([112, 112, 122], [30, 28, 32], auf(.55, .9, t)),
  lippe: [70, 56, 54], beinfarbe: [66, 58, 58], lauf: .76, fuss: .96,
  flz: .72, hand: .68, spann: 40.1, schwanz: 20.5, schwanzbreit: 1.25, stufe: .11, faecher: 36,
  vh: { lied: "schwatz", flink: 2, schwanzzucken: 3, bogenflug: .25, schlag: 12 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend (die ersten Reihen) */
const alt0 = G.GF.reihen;
G.GF = { ...G.GF, reihen: (feld, normal) => { const R = alt0(feld, normal); for (let i = 0; i < 49; i++) R[i][1].L *= i < 28 ? .75 : .88; return R; } };
G.fl.buerzelAr = 10;
/* Zungenspitze hinter die Schnabelspitze zurücknehmen, sonst sticht sie als rosa Punkt heraus */
const sn = G.schnabel, zmax = P(9.4, 29.6)[0] + 1.36 * (12.25 - 1.1 - 6.2);
G.schnabel = (f, n) => { const M = sn(f, n); M.P.forEach((p, i) => { const c = M.C[i]; if (c[0] - c[1] >= 28 && c[1] - c[2] >= 0 && c[1] - c[2] <= 5) p[0] = Math.min(p[0], zmax); }); return M; };
return { name: "Neuntöter", laenge_cm: 17.5, spannweite_cm: 26, mcm: 0.9143, ...G, glsl: GLSL };
};
