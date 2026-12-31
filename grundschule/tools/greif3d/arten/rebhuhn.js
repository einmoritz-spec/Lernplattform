/* Rebhuhn. Gemeinsames Gerüst in _huehner.js. Rundes Feldhuhn: orangebraunes Gesicht, grau fein gewellte Brust und Halsseiten, braune Oberseite mit feinen Querwellen,
   Flügeldecken mit hellen Schaftstrichen, breite rostrote Flankenbänder, dunkelbrauner Hufeisenfleck auf dem hellen Bauch, rostroter Schwanz, kurzer Schnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), huhn = require("./_huehner.js");
module.exports = kleid => {
const GRAU = [138, 141, 143], GRAU_D = [104, 108, 114], BRAUN = [132, 108, 82], BRAUN_D = [78, 58, 40], ROST = [126, 56, 30], ORANGE = [184, 104, 52], HELL = [216, 210, 196], HUF = [72, 36, 24];
/* x, y vom Auge aus im Kopfmaß: Gesicht und Kehle orange, Scheitel braun mit hellen Strichen, Nacken und Halsseiten grau */
function kopffarbe({ x, y, z, r }) {
  const g = x + (r - .5) * .5, gesicht = g > -1.0 + .5 * auf(0, -2, y) - 1.3 * auf(-2.6, -.6, y) * auf(.6, -.4, y) && y < .95 + (r - .5) * .4 && y > -4.6;
  const zuegel = g > -3.0 && g <= -.6 && Math.abs(y - .25 + .12 * g) < .55, scheitel = y >= .95 + (r - .5) * .4 || y > 0 && x < -1.6 && !zuegel;
  if (gesicht || zuegel) return { c: V.mi(ORANGE, [164, 84, 40], z), typ: 0, randb: 0, franse: .5, breit: .26, heb: .12, kehle: auf(-1, -2, y) };
  if (scheitel && x > -5.5) return { c: V.mi([112, 94, 74], [90, 74, 58], z), typ: z > .55 ? 1 : 0, w: .45, mc: [146, 126, 100], franse: .7, breit: .24, heb: .15, kehle: 0 };
  const nacken = auf(-2.0, -3.4, x + (r - .5)) * auf(-2.0, .4, y);
  if (nacken > .5) return { c: V.mi([124, 110, 92], [104, 92, 76], z), typ: 2, w: 3, mc: [84, 70, 56], franse: .7, breit: .26, heb: .12, kehle: 0 };
  return { c: V.mi(GRAU, GRAU_D, z * .5), typ: 2, w: 3.0, mc: GRAU_D, franse: .7, breit: .26, heb: .12, kehle: auf(-.8, -2, y) };
}
const ruecken = ({ u, v, z, r }) => {
  if (u > 6.2 + (r - .5)) return { c: V.mi([128, 112, 90], [134, 126, 112], auf(6.4, 7.4, u)), typ: 2, w: 3, mc: [92, 78, 62], franse: .6, breit: .28, heb: .1 };
  return { c: V.mi(BRAUN, [150, 126, 96], z), typ: z > .86 ? 1 : 2, w: z > .86 ? .7 : 2.5 + r, mc: z > .86 ? [208, 188, 148] : BRAUN_D, randb: 0, franse: .45, breit: .38, heb: .12 };
};
/* Brust grau gewellt, Flanke hell mit rostroten Querbändern (liegen als Lage darüber), Bauch weißlich mit dunklem Hufeisen */
function unten({ p, u, v, z, r }) {
  const x = p[0] + (r - .5) * 1.1, y = p[1] + (r - .5) * 1.0;
  const huf = Math.hypot((x - 7.2) / 4.6, (y - 11.6) / 4.0) < 1 && v < -.2 && !(x < 5.2 && y > 12.2);
  if (huf) return { c: V.mi(HUF, [96, 48, 30], z), typ: 0, franse: .6, breit: .4, heb: .08, randb: z > .7 ? .14 : 0, rand: [170, 130, 100] };
  const brust = x > 5.2 + .25 * (y - 18) && y > 14.6 - .1 * x;
  if (brust) return { c: V.mi(GRAU, [152, 154, 154], z), typ: 2, w: 3.4 + r, mc: GRAU_D, franse: .55, breit: .36, heb: .1, kehle: auf(5.6, 6.8, u) };
  if (y < 11.2 + .12 * Math.max(0, -x) || v < -.8) return { c: V.mi(HELL, [236, 232, 222], z), typ: 0, franse: .8, breit: .34, heb: .14 };
  if (x < -7) return { c: V.mi([170, 150, 122], [190, 172, 144], z), typ: 2, w: 2.2, mc: BRAUN_D, franse: .7, breit: .34, heb: .1 };
  return { c: V.mi([172, 170, 164], [188, 184, 174], z), typ: 2, w: 3, mc: [128, 126, 124], franse: .6, breit: .36, heb: .1 };
}
const hose = ({ z }) => ({ c: V.mi(HELL, [190, 176, 152], z), franse: 1, breit: .24, heb: .2, typ: 0 });
const steiss = ({ z }) => ({ c: V.mi([200, 184, 154], [222, 210, 184], z), typ: z > .6 ? 1 : 0, w: .6, mc: [150, 110, 76], franse: .7, breit: .32, heb: .08 });
const buerzel = ({ z }) => ({ c: V.mi([140, 114, 86], [158, 132, 100], z), typ: 2, w: 2.6, mc: [92, 58, 38], franse: .45, breit: .34, heb: .08 });
/* Flankenfedern in Reihen: in jeder dritten Spalte rostrot, so entstehen die senkrechten Bänder */
function lagen({ lege, seite, z }) {
  for (const s of [1, -1]) for (let r = 0; r < 9; r++) for (let i = 0; i < 27; i++) {
    const y = 11.0 + r * 1.05 + (i % 2) * .5, x = -5.4 + i * .52 + (y - 14) * .22, vorn = 7.6 + .2 * (y - 14); if (x > vorn || y > 19.6 - Math.max(0, -x) * .25) continue;
    const q = (i + Math.floor(r / 3)) % 7, rot = q < 3 && x > -4.8 && y > 11.4, a = z();
    lege(seite(x, y, s), [-1, -.34 + .02 * r, 0], rot ? 2.5 : 2.9, rot ? { c: V.mi(ROST, [146, 68, 34], a), typ: 0, franse: .25, breit: .24, heb: .18, randb: 0 } : { c: V.mi([180, 178, 172], [202, 198, 188], a), typ: a > .8 ? 1 : 2, w: a > .8 ? .5 : 3, mc: a > .8 ? [236, 228, 208] : [140, 138, 136], franse: .45, breit: .25, heb: .14, randb: 0 });
  }
}
const GLSL = {
  konst: huhn.HUHN_GLSL + `const vec3 BR=vec3(.155,.098,.052),BD=vec3(.052,.030,.017),HB=vec3(.56,.43,.25),RO=vec3(.30,.062,.018),RD=vec3(.13,.028,.010),GR=vec3(.16,.13,.10);`,
  muster: `
  if(g<.5){/* Handschwingen braun mit blassen Querbinden */if(un)c=mix(GR*1.1,HB*.7,band(y,7.,.3,z)*.5);else{c=mix(BD*1.5,BR*.9,hs(vec2(z,2.)));c=mix(c,HB*.8,band(y,7.,.28,z)*.8*smoothstep(.95,.8,y));}}
  else if(g<1.5||g>5.5){if(un)c=mix(GR,HB*.7,band(y,6.,.3,z)*.5);else{c=mix(BD*1.6,BR,welle(x,y,9.,z)*.7+.1);c=mix(c,HB,band(y,4.,.14,z)*.7);c=mix(c,HB*1.15,strich(ax,y,.07)*.8);}}
  else if(g<2.5){/* Decken: fein gewellt, heller Schaftstrich, einzelne mit rostrotem Fleck */float h1=hs(vec2(z,3.));c=mix(BR*(.8+.5*h1),BD,welle(x,y,8.,z)*.65);
    float fl=step(.55,hs(vec2(z,7.)))*smoothstep(.35,.55,y)*smoothstep(.95,.75,y)*step(x,.15);c=mix(c,RD*1.2,fl*.85);c=mix(c,HB*1.25,strich(ax,y,.10));c=mix(c,BD,smoothstep(.10,.16,ax)*smoothstep(.24,.16,ax)*.35);}
  else if(g<3.5){c=mix(GR,HB*.85,hs(vec2(z,5.))*.6);c=mix(c,GR*.8,band(y,3.,.3,z));}
  else if(g<4.5){/* Schwanz rostrot, die mittleren braun gebändert */if(i<1.5){c=mix(BR*1.1,BD,welle(x,y,11.,z)*.7);c=mix(c,HB,band(y,5.,.12,z)*.6);}else{c=mix(RO,RD,hs(vec2(z,2.))*.5+.2*welle(x,y,5.,z));c=mix(c,HB*.9,smoothstep(.93,1.,kr)*.6);}if(un)c*=.85;}
  else if(g<5.5){c=mix(BD*1.4,BR,.5*(1.-r));c=mix(c,HB,strich(ax,y,.08));}
`,
  schaft: [.30, .22, .12], bauch: [.45, .40, .32], lid: [[.20, .075, .028], [.34, .15, .06]], glanz: [.55, .52, .48], hornglanz: .6,
  rund: [.40, .45, .55, .50, .85, .50], kerbe: [.70, .66, .60, .75, .85], atem: [12, 8]
};
return { name: "Rebhuhn", laenge_cm: 30, spannweite_cm: 46, bezug_cm: 34.5, mcm: 0.3563,
  ...huhn({ kopffarbe, ruecken, unten, hose, steiss, buerzel, lagen, saat: 1,
    schwanzform: "kurz", schwanz: 10.6, faecher: 55, schwanzbreit: 2.3, schwanzrichtung: [-.992, -.126],
    horn: [156, 160, 148], spitz: [112, 108, 96], iris: [66, 36, 22], ring: [160, 90, 60], beinfarbe: [142, 132, 120],
    spann: 46 * 27 / 34.5,
    gewichte: { picken: 5, sichern: 2.5, rufen: 1.2 } }, kleid),
  glsl: GLSL };
};
