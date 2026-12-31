/* Hausrotschwanz. Gerüst in _drosseln.js: schlank und aufrecht auf langen dünnen schwarzen Beinen, rostroter Schwanz (mittleres Federpaar dunkel) und Bürzel,
   feiner schwarzer Schnabel. Männchen schiefergrau mit rußschwarzem Gesicht und Brust, weißes Flügelfeld; Weibchen einheitlich graubraun; Winterkleid gedämpft */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js");
module.exports = kleid => {
/* so tief sitzt der Körper; die Muster nach der Höhe p rechnen ohne diesen Versatz */
const TIEF = 1.2;
const teile = String(kleid).split("-"), W_ = teile.includes("w"), WI = teile.includes("winter") && !W_;
const ROST = [190, 88, 38], ROSTD = [166, 74, 30];
const F = W_ ? { OB: [112, 100, 88], OBD: [98, 87, 77], SCH: [108, 96, 84], BRUST: [134, 122, 108], BAUCH: [164, 152, 136], FLANKE: [128, 114, 100], STEISS: [208, 146, 94], RUSS: null }
  : WI ? { OB: [82, 82, 86], OBD: [70, 68, 70], SCH: [92, 90, 90], BRUST: [74, 72, 74], BAUCH: [144, 138, 134], FLANKE: [98, 92, 90], STEISS: [204, 138, 90], RUSS: [42, 40, 43] }
  : { OB: [72, 77, 88], OBD: [58, 62, 72], SCH: [112, 119, 132], BRUST: [46, 46, 52], BAUCH: [138, 137, 140], FLANKE: [80, 82, 90], STEISS: [206, 138, 86], RUSS: [24, 24, 28] };
const feder = (c, extra = {}) => ({ c, typ: 0, randb: 0, rand: c, franse: .9, breit: .19, heb: .06, ...extra });
const oben = (z, u) => V.mi(V.mi(F.OB, F.OBD, z), V.mi(ROST, ROSTD, z), auf(2.6, 1.3, u));
/* rußschwarzes Gesicht und Brust des Männchens: 0 außen bis 1 innen, nach der Lage der Feder */
const russ = (p0, r) => { if (!F.RUSS) return 0; const p = [p0[0], p0[1] + TIEF, p0[2]]; const vorn = p[0] - (p[1] > 24 ? mi(8.2, 9.6, (p[1] - 24) / 6) : mi(6.6, 8.2, (p[1] - 18) / 6)) + Math.abs(p[2]) * .1 + (r - .5) * 1.6; return auf(-.5, .6, vorn) * auf(18.2, 21.8, p[1] + (r - .5) * 3) * auf(32.4, 31.2, p[1] + (r - .5)); };
const dunkel = (c, p, r, z) => { const k = russ(p, r) * (WI ? .85 : 1); return k <= 0 ? c : V.mi(c, V.mi(F.RUSS, V.m(F.RUSS, 1.3), z), k); };
/* x, y vom Auge aus im Kopfmaß */
const kopffarbe = ({ p, x, y, z, r }) => {
  const q = (r - .5) * .4;
  let c = V.mi(F.OB, F.OBD, z);
  c = V.mi(c, V.mi(F.SCH, F.OB, z * .5), auf(.2, 1.0, y + q));
  if (y < -.6) c = V.mi(c, F.BRUST, auf(-1.2, -2.4, y + q) * auf(-3.4, -1.4, x));
  if (F.RUSS) { const m = Math.hypot((x - 1.1) / (WI ? 3.0 : 3.6), (y + .7) / (WI ? 1.35 : 1.6)) - 1 + q * .5; c = V.mi(c, V.mi(F.RUSS, V.m(F.RUSS, 1.3), z), auf(.25, -.15, m)); }
  return feder(dunkel(c, p, r, z), { breit: .17, kehle: auf(-1.8, -2.6, y) });
};
const ruecken = ({ p, u, z, r, v }) => feder(dunkel(oben(z, u), p, r - .25, z), { franse: .85 });
const unten = ({ p, u, z, r, v }) => {
  let c = V.mi(F.BAUCH, F.BRUST, auf(3.0, 5.0, u + (r - .5)));
  c = V.mi(c, V.mi(F.FLANKE, F.OB, z), auf(-.8, -.1, v + (r - .5) * .3) * auf(2.5, 4, u));
  c = V.mi(c, F.STEISS, auf(2.9, 1.4, u + (r - .5) * .5));
  if (v > .0 + .12 * (r - .5)) c = V.mi(c, oben(z, u), auf(-.05, .25, v));
  return feder(dunkel(c, p, r, z), { kehle: auf(5.8, 6.8, u) });
};
const hose = ({ z }) => feder(V.mi(F.FLANKE, F.OB, z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(F.STEISS, [186, 112, 66], z));
const buerzel = ({ z }) => feder(V.mi(ROST, ROSTD, z), { franse: .7 });
/* Flügel: dunkel, beim Männchen weißes Feld aus den Außenfahnen der Armschwingen und Schirmfedern */
const farben = W_ ? "BR=vec3(.074,.054,.040),OL=vec3(.150,.112,.082),SAUM=vec3(.250,.190,.135),FELD=vec3(.250,.190,.135),GB=vec3(.21,.175,.15)"
  : WI ? "BR=vec3(.031,.026,.025),OL=vec3(.078,.074,.076),SAUM=vec3(.190,.165,.140),FELD=vec3(.480,.450,.400),GB=vec3(.14,.13,.13)"
  : "BR=vec3(.022,.019,.021),OL=vec3(.064,.070,.092),SAUM=vec3(.150,.150,.165),FELD=vec3(.830,.820,.780),GB=vec3(.12,.12,.13)";
const GLSL = {
  konst: `const vec3 ${farben},RO=vec3(.390,.078,.012),ROD=vec3(.040,.022,.015);`,
  muster: `
  float h1=hs(vec2(z,3.));
  if(g<.5){if(un)c=mix(GB,GB*.6,smoothstep(.5,1.,y));else{c=BR*(.9+.2*h1);c=mix(c,SAUM*.8,step(0.,x)*smoothstep(.6,.9,r)*(1.-smoothstep(.75,.95,y)));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GB,GB*.7,smoothstep(.5,1.,y));else{c=BR*(.95+.25*h1);c=mix(c,SAUM,step(0.,x)*smoothstep(.55,.85,r)*.8);${W_ ? "" : "c=mix(c,FELD,smoothstep(-.6,-.2,x)*smoothstep(.2,.4,y)*(1.-smoothstep(.82,.95,y))*step(1.5,i));"}}}
  else if(g<2.5){if(un)c=GB;else if(ar>9.5)c=RO*(.8+.3*h1);else if(ar<1.5)c=BR*(.85+.2*h1);else if(ar<2.5){c=mix(BR,OL,.4);c=mix(c,SAUM,smoothstep(.55,.9,r)*.6);}else{c=OL*(.9+.2*h1);c=mix(c,BR,smoothstep(.45,.15,r)*.4);}}
  else if(g<3.5)c=mix(GB*1.1,GB*1.45,hs(vec2(z,5.)));
  else if(g<4.5){/* Schwanz rostrot, das mittlere Federpaar dunkelbraun, feine dunkle Spitzen */c=mix(RO,ROD,smoothstep(.90,.97,y)*.7);c=mix(c,ROD,step(i,.5));c*=.85+.3*h1;if(un)c=mix(c,GB,.12);}
  else if(g<5.5)c=un?GB:BR;
`,
  schaft: [.04, .03, .025], bauch: W_ ? [.28, .22, .17] : [.16, .15, .15], lid: [[.04, .03, .025], [.20, .16, .13]], glanz: [.35, .35, .35], hornglanz: .3,
  rund: [.34, .34, .42, .45, .28, .40], kerbe: [.70, .68, .60, .76, .86], atem: [20, 13]
};
const H = .9 - TIEF;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 15,
  achse: [[-11, 11.8 + H, 1.7, 1.8, 1.9], [-8.8, 13.0 + H, 3.3, 3.4, 3.4], [-6.0, 14.5 + H, 4.8, 5.1, 5.0], [-2.6, 16.3 + H, 6.0, 6.6, 6.2], [1.2, 18.4 + H, 6.6, 7.6, 6.9], [4.4, 20.8 + H, 6.5, 7.7, 6.8], [6.5, 23.6 + H, 5.9, 6.6, 6.0], [7.5, 26.6 + H, 5.0, 4.9, 4.8]],
  kopf: 1.19, kopfmitte: [9.2, 29.9 - TIEF], flbreit: 1.04, bug: [5.2, 22.1 - TIEF], flz: .77, spann: 46.6, flschulter: [1.8, 2.7, 3.4],
  sk: { HUEFTE: [.2, 14.0 - TIEF], KNIE: [2.0, 11.7, 2.8], FERSE: [-2.2, 7.4, 2.4], FUSS: [1.0, .5, 2.3], HALS_A: [5.0, 21.6 + H], SCHWANZ: [-10.4, 11.9 + H] },
  schenkel: 1.2, lauf: .56, fuss: .96, schwanz: 18.5, schwanzbreit: 2.0, stufe: .06, faecher: 46,
  auge: 1.04, augenort: [7.5, 33.4], iris: [34, 22, 16], pupille: .75, ring: W_ ? [178, 162, 142] : [104, 98, 100], ringaussen: W_ ? [134, 118, 102] : [58, 54, 58], ringbreit: W_ ? .42 : .34,
  schnabelform: { lang: 4.1, hoch: .64, tief: .50, dick: .58, first: 1.6 }, horn: [30, 28, 31], spitz: [20, 19, 22], lippe: W_ ? [150, 112, 76] : [70, 52, 42],
  beinfarbe: [46, 40, 40],
  vh: { lied: "knarren", knicksen: 2, schwanzzittern: 1 } }, kleid);
/* Unterschwanzdecken kürzer und anliegend */
const reihen = G.GF.reihen;
G.GF = { ...G.GF, reihen: (f, n) => reihen(f, n).map((e, i) => i < 49 ? [e[0], { ...e[1], L: e[1].L * .72 }] : e) };
G.fl.buerzelAr = 10;
return { name: "Hausrotschwanz", laenge_cm: 14.5, spannweite_cm: 25, mcm: 1.1034, ...G, glsl: GLSL };
};
