/* Blaukehlchen (weißsternig). Gerüst in _drosseln.js: schlank auf langen dunklen Beinen, dunkel graubraune Oberseite, heller Überaugenstreif,
   Männchen mit leuchtend blauer Kehle und kleinem weißen Fleck ("Stern"), darunter schwarzes, weißes und rostrotes Band; Schwanzwurzel und Bürzel rostrot, Schwanzende dunkel.
   Weibchen: weißliche Kehle, dunkler Bartstreif, Band aus dunklen Flecken */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
/* so tief sitzt der Körper; die Muster nach der Höhe p rechnen ohne diesen Versatz */
const TIEF = 1.2;
const W_ = String(kleid).split("-").includes("w");
const OB = [112, 92, 72], OBD = [96, 78, 61], ROST = [188, 92, 40], ROSTD = [162, 76, 32], BAUCH = [226, 219, 204], FLANKE = [176, 148, 116], STEISS = [228, 182, 128], BRAUEN = [236, 222, 196];
const BLAU = [30, 98, 206], BLAUH = [52, 130, 224], SCHW = [30, 30, 40], WEISS = [240, 237, 228], RBAND = [164, 72, 30];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .19, heb: .06, ...extra });
const oben = (z, u) => V.mi(V.mi(OB, OBD, z), V.mi(ROST, ROSTD, z), auf(2.4, 1.2, u));
/* Vorderseite von Kehle und Brust: > 0 davor. r macht den Rand leicht ausgefranst */
const vorn = (p0, r, p = [p0[0], p0[1] + TIEF, p0[2]]) => p[0] - (p[1] > 24 ? mi(8.6, 10.6, (p[1] - 24) / 5) : mi(6.0, 8.6, (p[1] - 18) / 6)) + Math.abs(p[2]) * .12 + (r - .5) * .8;
/* Band und Kehle nach der Höhe der Feder; an den Seiten steigen die Bänder an. grund = Farbe außerhalb */
const latz = (p0, r, z, grund, extra = {}) => {
  const p = [p0[0], p0[1] + TIEF, p0[2]];
  const az = Math.abs(p[2]), h = p[1] - .07 * az * az + (r - .5) * .35;
  if (vorn(p0, r) < 0 || h > 29.3 || h < 16.8 + (r - .5) * 1.2) return null;
  if (W_) {
    const bart = Math.abs(az - (1.15 + (28.6 - p[1]) * .42)) + (r - .5) * .35;
    if (h > 23.9) return feder(bart < .45 && h < 28.4 ? [66, 52, 42] : V.mi(WEISS, [226, 214, 192], z), extra);
    if (h > 22.2) return feder(z < .62 ? V.mi([64, 50, 40], [96, 76, 58], z) : [196, 176, 148], extra);
    if (h > 20.6) return feder(V.mi([188, 128, 80], [200, 168, 132], z), extra);
    return null;
  }
  if (h < 19.7) return h < 19.0 + (r - .5) ? null : feder(V.mi(RBAND, grund, .4), extra);
  if (h < 21.9) return feder(V.mi(RBAND, [140, 56, 24], z), extra);
  if (h < 22.7) return feder(V.mi(WEISS, [220, 214, 204], z), extra);
  if (h < 23.8) return feder(V.mi(SCHW, [34, 46, 92], z * auf(23.3, 23.8, h)), extra);
  /* kleiner ovaler weißer Fleck */
  if (Math.hypot(p[2] / .95, (p[1] - 25.9) / 1.25) < 1 + (r - .5) * .35) return feder(WEISS, { ...extra, franse: .85 });
  return feder(V.mi(V.mi(BLAU, BLAUH, z), [20, 66, 150], auf(24.8, 23.8, h)), extra);
};
/* x, y vom Auge aus im Kopfmaß */
const kopffarbe = ({ p, x, y, z, r }) => {
  const q = (r - .5) * .35, l = latz(p, r, z, FLANKE, { breit: .17, kehle: auf(-1.8, -2.6, y) });
  if (l && y < -.75) return l;
  let c = V.mi(OB, OBD, z), extra = {};
  if (y + q > .7 && x < 2.4) { c = V.mi([82, 66, 52], [66, 52, 42], z); extra = { typ: z < .5 ? 1 : 0, mc: [44, 34, 28], w: 2.2 }; }
  if (y < .2) c = V.mi([126, 102, 80], [108, 86, 68], z); /* Wange */
  if (Math.hypot((x + 1.5) / 1.35, (y + .45) / .8) < 1 + q) c = V.mi([104, 74, 52], [88, 62, 44], z); /* Ohrdecken */
  const braue = y + q * .6 - (.82 - .10 * Math.max(0, -x - 1));
  if (Math.abs(braue) < (x > .5 ? .36 : .30) && x > -4.2 && x < 2.9) c = x > .8 ? V.mi(BRAUEN, [222, 196, 156], z) : BRAUEN;
  if (x > .7 && x < 3.2 && Math.abs(y + .12 - .08 * x) < .38 + q) c = [54, 44, 38]; /* Zügel */
  if (y < -1.3 + q) c = V.mi([128, 108, 88], FLANKE, auf(-2.5, -4, y));
  return feder(c, { breit: .18, ...extra });
};
const ruecken = ({ p, u, z, r }) => latz(p, r, z, OB, { kehle: 0 }) || feder(oben(z, u), { franse: .8, typ: u > 3 && z < .3 ? 1 : 0, mc: [66, 52, 40], w: 2.0 });
const unten = ({ p, u, z, r, v }) => {
  const l = latz(p, r, z, FLANKE, { kehle: auf(5.8, 6.8, u) }); if (l && v < .35) return l;
  let c = V.mi(BAUCH, [190, 174, 154], auf(6.6, 7.8, u));
  c = V.mi(c, V.mi(FLANKE, [156, 130, 100], z), auf(-.8, -.15, v + (r - .5) * .25));
  c = V.mi(c, STEISS, auf(2.8, 1.4, u));
  if (v > .0 + .12 * (r - .5)) c = V.mi(c, oben(z, u), auf(-.05, .25, v));
  return feder(c, { kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(FLANKE, [150, 126, 98], z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(STEISS, [216, 160, 104], z));
const buerzel = ({ z }) => feder(V.mi(ROST, ROSTD, z), { franse: .7 });
const GLSL = {
  konst: `const vec3 BR=vec3(.058,.040,.026),OL=vec3(.142,.095,.057),SAUM=vec3(.270,.180,.105),GB=vec3(.21,.175,.14),RO=vec3(.470,.110,.016),ROD=vec3(.034,.022,.015);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.9+.2*h1);c=mix(c,SAUM*.8,step(0.,x)*smoothstep(.55,.85,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.95+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.55,.85,r)*.85);if(g>5.5)c=mix(c,OL,.35);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=RO*(.8+.3*h1);else if(ar<1.5)c=BR*(.85+.2*h1);else if(ar<2.5){c=mix(BR,OL,.45);c=mix(c,SAUM,smoothstep(.55,.9,r)*.7);}else{c=mix(BR,OL,.75)*(.9+.2*h1);c=mix(c,BR,smoothstep(.45,.15,r)*.5);}}
  else if(g<3.5)c=mix(GB*1.1,GB*1.45,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz: Wurzel rostrot, Ende breit dunkelbraun, das mittlere Paar ganz dunkel */float e=smoothstep(.60,.66,y);c=mix(RO,ROD,e);c=mix(c,mix(BR,OL,.2),step(i,.5));c*=.85+.3*h1;if(un)c=mix(c,GB,.15);}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.05, .035, .025], bauch: [.50, .42, .32], lid: [[.07, .045, .03], [.28, .20, .13]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const H = .9 - TIEF;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 14,
  achse: [[-11, 11.8 + H, 1.7, 1.8, 1.9], [-8.8, 13.0 + H, 3.3, 3.4, 3.4], [-6.0, 14.5 + H, 4.8, 5.1, 5.0], [-2.6, 16.3 + H, 6.0, 6.6, 6.2], [1.2, 18.4 + H, 6.6, 7.6, 6.9], [4.4, 20.8 + H, 6.5, 7.7, 6.8], [6.5, 23.6 + H, 5.9, 6.6, 6.0], [7.5, 26.6 + H, 5.0, 4.9, 4.8]],
  kopf: 1.19, kopfmitte: [9.2, 29.9 - TIEF], flbreit: 1.04, bug: [5.2, 22.1 - TIEF], flz: .76, spann: 42.4, flschulter: [1.8, 2.7, 3.4],
  sk: { HUEFTE: [.2, 14.0 - TIEF], KNIE: [2.0, 11.7, 2.8], FERSE: [-2.2, 7.4, 2.4], FUSS: [1.0, .5, 2.3], HALS_A: [5.0, 21.6 + H], SCHWANZ: [-10.4, 11.9 + H] },
  schenkel: 1.2, lauf: .56, fuss: .96, schwanz: 18, schwanzbreit: 2.0, stufe: .06, faecher: 46,
  auge: 1.08, augenort: [7.5, 33.4], iris: [40, 24, 16], pupille: .75, ring: [150, 126, 100], ringaussen: [112, 90, 72], ringbreit: .40,
  schnabelform: { lang: 4.2, hoch: .70, tief: .55, dick: .62, first: 1.6 }, horn: [36, 32, 34], spitz: [24, 22, 24], lippe: W_ ? [170, 130, 80] : [96, 72, 52],
  beinfarbe: [78, 58, 48],
  vh: { lied: "schwatz", schwanzwippen: 1, wippweit: .22 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend */
const reihen = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .72 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Blaukehlchen", laenge_cm: 14, spannweite_cm: 22, mcm: 1.1429, ...G, glsl: GLSL };
};
