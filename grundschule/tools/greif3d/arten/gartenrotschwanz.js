/* Gartenrotschwanz. Gerüst in _drosseln.js: schlank und aufrecht auf langen dünnen dunklen Beinen, rostroter Schwanz (mittleres Federpaar dunkel) und Bürzel.
   Männchen mit weißer Stirn, schwarzem Gesicht und Kehle, orangeroter Brust und braungrau-schiefergrauem Rücken; Weibchen warm graubraun mit hellem, orangebeigem Bauch;
   Winterkleid: dieselben Farben, von hellen Federsäumen verschleiert */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
/* so tief sitzt der Körper; die Muster nach der Höhe p rechnen ohne diesen Versatz */
const TIEF = 1.2;
const teile = String(kleid).split("-"), W_ = teile.includes("w"), WI = teile.includes("winter") && !W_;
const ROST = [198, 90, 36], ROSTD = [172, 76, 28];
const F = W_ ? { OB: [132, 112, 92], OBD: [118, 100, 82], BRUST: [204, 162, 122], BRUSTD: [190, 146, 106], KEHLE: [234, 222, 202], BAUCH: [236, 228, 212], FLANKE: [210, 170, 126], STEISS: [228, 178, 122] }
  : WI ? { OB: [134, 122, 110], OBD: [120, 108, 96], BRUST: [208, 122, 62], BRUSTD: [192, 104, 48], KEHLE: null, BAUCH: [234, 222, 204], FLANKE: [212, 146, 90], STEISS: [228, 174, 114] }
  : { OB: [122, 114, 108], OBD: [106, 98, 92], SCH: [126, 126, 132], BRUST: [224, 108, 38], BRUSTD: [204, 88, 28], KEHLE: null, BAUCH: [240, 232, 218], FLANKE: [224, 134, 64], STEISS: [236, 178, 116] };
const SCHW = [30, 27, 29], SAUM = [186, 166, 146];
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .19, heb: .06, ...extra });
const oben = (z, u) => V.mi(V.mi(F.OB, F.OBD, z), V.mi(ROST, ROSTD, z), auf(2.6, 1.3, u));
const brust = z => V.mi(F.BRUST, F.BRUSTD, z);
/* schwarze Kehle des Männchens: Vorderseite bis zum Brustansatz, unten rund begrenzt */
const kehlfleck = (p0, r, p = [p0[0], p0[1] + TIEF, p0[2]]) => !W_ && p[0] - (p[1] > 24 ? mi(8.4, 10.2, (p[1] - 24) / 5) : 8.4) + (r - .5) * .7 > 0 && p[1] - .12 * p[2] * p[2] + (r - .5) * .7 > 22.8 && p[1] < 30;
/* im Winter tragen die dunklen und bunten Federn helle Säume */
const maske = z => !WI ? V.mi(SCHW, [46, 40, 42], z * z) : z < .2 ? SAUM : V.mi([52, 44, 42], [96, 82, 72], z * z);
/* x, y vom Auge aus im Kopfmaß */
const kopffarbe = ({ p, x, y, z, r }) => {
  const q = (r - .5) * .3, extra = { breit: .16, kehle: auf(-1.8, -2.6, y) };
  let c = V.mi(F.OB, F.OBD, z);
  if (F.SCH) c = V.mi(c, V.mi(F.SCH, F.OB, z * .4), auf(-.2, .9, y + q));
  if (W_) {
    if (y < -.3 + q) c = V.mi(c, [178, 156, 132], auf(-.3, -1.1, y + q));
    c = V.mi(c, V.mi(F.KEHLE, [220, 206, 184], z), auf(-1.1, -1.7, y + q) * auf(-2.8, -1.4, x + q));
    if (y < -2.6) c = V.mi(c, brust(z), auf(-2.6, -3.6, y + q) * auf(-2.4, -.8, x));
    return feder(c, extra);
  }
  /* weiße Stirn, die als Streif bis hinter das Auge läuft */
  const unterkante = .42 + .22 * auf(.9, 2.2, x), dicke = .42 + .75 * auf(.2, 2.0, x);
  const stirn = x > -1.7 + q * 2 && y + q * .4 > unterkante && y + q * .4 < unterkante + dicke;
  const schwarz = (x > -2.3 + q * 2 && y + q * .5 <= unterkante && Math.hypot((x - 1.2) / 3.9, (y + .5) / 2.3) < 1.06 + q * .3) || (x > 2.55 && y < unterkante + .4) || kehlfleck(p, r);
  if (stirn) return feder(V.mi([246, 244, 238], WI ? [196, 180, 162] : [222, 222, 222], z * z), extra);
  if (schwarz) return feder(maske(z), extra);
  if (y < -1.6 + q && x > -3.4 + q * 2) return feder(brust(z), extra);
  return feder(c, extra);
};
const ruecken = ({ p, u, z, r }) => kehlfleck(p, r - .3) && u > 5 ? feder(maske(z)) : feder(oben(z, u), { franse: .85 });
const unten = ({ p, u, z, r, v }) => {
  if (kehlfleck(p, r) && v < .5) return feder(maske(z), { kehle: auf(5.8, 6.8, u) });
  let c = V.mi(F.BAUCH, brust(z), auf(2.4, 4.2, u + (r - .5) * 1.4 + v * .5));
  c = V.mi(c, V.mi(F.FLANKE, F.BAUCH, z * .3), auf(-.85, -.2, v + (r - .5) * .3) * auf(2.0, 3.5, u));
  c = V.mi(c, F.STEISS, auf(2.6, 1.4, u + (r - .5) * .5));
  if (W_) c = V.mi(c, F.KEHLE, auf(6.8, 7.8, u + (r - .5)));
  if (WI && u > 3 && z < .2) c = V.mi(c, [236, 218, 194], .7);
  if (v > .0 + .12 * (r - .5)) c = V.mi(c, oben(z, u), auf(-.05, .25, v));
  return feder(c, { kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(F.FLANKE, F.BAUCH, z * .5), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(F.STEISS, F.BAUCH, z * .3));
const buerzel = ({ z }) => feder(V.mi(ROST, ROSTD, z), { franse: .7 });
/* Flügel graubraun mit helleren Säumen an den Schirmfedern */
const farben = W_ ? "BR=vec3(.074,.049,.031),OL=vec3(.190,.130,.084),SAUM=vec3(.350,.245,.150),GB=vec3(.33,.21,.12)"
  : WI ? "BR=vec3(.052,.038,.028),OL=vec3(.150,.122,.100),SAUM=vec3(.370,.270,.180),GB=vec3(.42,.22,.09)"
  : "BR=vec3(.050,.038,.030),OL=vec3(.158,.130,.112),SAUM=vec3(.270,.205,.150),GB=vec3(.45,.21,.07)";
const GLSL = {
  konst: `const vec3 GR=vec3(.20,.16,.125),${farben},RO=vec3(.430,.082,.010),ROD=vec3(.040,.022,.015);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GR,GR*.65,smoothstep(.5,1.,y));else{c=BR*(.9+.2*h1);c=mix(c,SAUM*.8,step(0.,x)*smoothstep(.55,.85,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GR,GR*.75,smoothstep(.5,1.,y));else{c=BR*(.95+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.45,.85,r)*.85);if(g>5.5)c=mix(c,SAUM,smoothstep(.5,.9,r)*.6);}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=RO*(.8+.3*h1);else if(ar<1.5)c=BR*(.85+.2*h1);else if(ar<2.5){c=mix(BR,OL,.35);c=mix(c,SAUM,smoothstep(.55,.9,r)*.7);}else{c=OL*(.9+.2*h1);c=mix(c,BR,smoothstep(.45,.15,r)*.4);}}
  else if(g<3.5)c=mix(GB,GB*1.35,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz rostrot, das mittlere Federpaar dunkelbraun */c=mix(RO,ROD,smoothstep(.90,.97,y)*.6);c=mix(c,ROD,step(i,.5));c*=.85+.3*h1;if(un)c=mix(c,SAUM,.1);}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.05, .035, .025], bauch: W_ || WI ? [.55, .40, .25] : [.55, .30, .14], lid: [[.04, .03, .025], [.22, .16, .12]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const H = .9 - TIEF;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 16,
  achse: [[-11, 11.8 + H, 1.7, 1.8, 1.9], [-8.8, 13.0 + H, 3.3, 3.4, 3.4], [-6.0, 14.5 + H, 4.8, 5.1, 5.0], [-2.6, 16.3 + H, 6.0, 6.6, 6.2], [1.2, 18.4 + H, 6.6, 7.6, 6.9], [4.4, 20.8 + H, 6.5, 7.7, 6.8], [6.5, 23.6 + H, 5.9, 6.6, 6.0], [7.5, 26.6 + H, 5.0, 4.9, 4.8]],
  kopf: 1.19, kopfmitte: [9.2, 29.9 - TIEF], flbreit: 1.04, bug: [5.2, 22.1 - TIEF], flz: .78, spann: 44.4, flschulter: [1.8, 2.7, 3.4],
  sk: { HUEFTE: [.2, 14.0 - TIEF], KNIE: [2.0, 11.7, 2.8], FERSE: [-2.2, 7.4, 2.4], FUSS: [1.0, .5, 2.3], HALS_A: [5.0, 21.6 + H], SCHWANZ: [-10.4, 11.9 + H] },
  schenkel: 1.2, lauf: .56, fuss: .96, schwanz: 18.5, schwanzbreit: 2.0, stufe: .06, faecher: 46,
  auge: 1.04, augenort: [7.5, 33.4], iris: [34, 22, 16], pupille: .75, ring: W_ ? [178, 162, 142] : [104, 98, 100], ringaussen: W_ ? [134, 118, 102] : [58, 54, 58], ringbreit: W_ ? .42 : .34,
  schnabelform: { lang: 4.1, hoch: .64, tief: .50, dick: .58, first: 1.6 }, horn: [30, 28, 31], spitz: [20, 19, 22], lippe: W_ ? [150, 112, 76] : [70, 52, 42],
  beinfarbe: [58, 46, 42],
  vh: { lied: "strophe", knicksen: 1.2, schwanzzittern: 1 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend */
const reihen = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .72 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Gartenrotschwanz", laenge_cm: 14, spannweite_cm: 23, mcm: 1.1429, ...G, glsl: GLSL };
};
