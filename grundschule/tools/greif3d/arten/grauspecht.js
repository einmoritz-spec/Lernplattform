/* Grauspecht. Gerüst in _spechte.js, Farben und Flügelmuster hier.
   Kleiner als der Grünspecht: grauer Kopf, schmaler schwarzer Zügel und Bartstrich, rötliches Auge, olivgrüner Rücken, gelbgrüner Bürzel, graue Unterseite ohne Zeichnung.
   Nur das Männchen hat einen kleinen roten Stirnfleck */
"use strict";
const { klemm, mi, auf, V } = require("../rechnen.js"), spechte = require("./_spechte.js");
module.exports = kleid => {
const mann = !kleid;
const k = (c, extra) => ({ c, typ: 0, randb: 0, franse: .35, breit: .42, heb: .06, kehle: 0, ...extra });
const paar = (a, z) => V.mi(a[0], a[1], z);
const OLIV = [[94, 90, 38], [106, 100, 46]], BUERZ = [[144, 140, 44], [160, 154, 56]], GRAU = [[110, 107, 94], [124, 121, 107]], BAUCH = [[138, 141, 116], [152, 154, 128]], KEHLE = [[156, 154, 136], [170, 168, 150]], SCHWARZ = [[22, 21, 22], [36, 34, 34]], ROT = [[170, 22, 24], [200, 40, 32]];
const band = (B, x, y) => { let d = 9; for (let i = 1; i < B.length; i++) { const a = B[i - 1], b = B[i], ux = b[0] - a[0], uy = b[1] - a[1], t = klemm(((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy)); d = Math.min(d, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t) - mi(a[2], b[2], t)); } return d; };
const ZUEGEL = [[3.5, -.55, .32], [1.7, -.20, .62], [.5, 0, .55]], BART = [[2.5, -1.55, .28], [1.0, -2.3, .44], [-.5, -3.0, .40], [-1.6, -3.3, .12]];
const kopffarbe = Q => { const { x, y, q, z, r } = Q, rn = (r - .5) * .14, glatt = { franse: .12, breit: .44, heb: .03 };
  if (mann && x > .3 && x < 3.3 && y > 1.2 + rn && q < 2.4) return k(paar(ROT, z), { franse: .2, breit: .32, heb: .05 });
  if (band(ZUEGEL, x, y) < rn * .5 || band(BART, x, y) < rn * .5) return k(paar(SCHWARZ, z), glatt);
  if (x > -1.5 && y < -1.6 - .2 * x && !(y > -2 && x < 1)) return k(paar(KEHLE, z), { franse: .3, kehle: auf(-2, -3.5, y) });
  /* Scheitel fein dunkel gestrichelt */
  const strich = y > 1.6 && x < .4 && x > -4 && Q.zz() < .12;
  return k(V.mi(paar(GRAU, z), [132, 134, 98], auf(-4.5, -6.5, x)), { franse: .25, kehle: auf(-2, -3.5, y), ...(strich ? { typ: 1, mc: [80, 82, 76], w: 1.1 } : {}) }); };
const unten = Q => { const { u, v, z } = Q;
  if (u > 6.8) return kopffarbe(Q);
  if (u > 5.8 && v > .1) return k(V.mi(paar(GRAU, z), paar(OLIV, z), auf(.1, .55, v)), { franse: .6 });
  return k(V.mi(paar(BAUCH, z), [130, 136, 92], auf(0, .45, v)), { franse: .9, breit: .30, heb: .11, kehle: auf(5.6, 6.6, u) }); };
const ruecken = Q => k(paar(Q.u < 1.6 ? BUERZ : OLIV, Q.z), { franse: .6, breit: .40, heb: .08, rand: Q.u < 1.6 ? [172, 166, 70] : [118, 116, 56], randb: .08 });
const farben = { kopffarbe, unten, ruecken, hose: Q => k(paar(BAUCH, Q.z), { franse: 1, breit: .26, heb: .14 }), steiss: Q => k(paar([[136, 140, 108], [150, 154, 120]], Q.z), { franse: .7, breit: .34 }),
  buerzel: Q => k(paar(BUERZ, Q.z), { franse: .7 }), borste: ({ z }) => k(paar([[96, 94, 82], [128, 124, 108]], z), { franse: .8, breit: .15, heb: .04 }) };
const basis = spechte.muster({ schwarz: [.022, .017, .010], glanz: [.038, .030, .017], hell: [.58, .56, .42], unten: [.16, .155, .11] });
return { name: "Grauspecht", laenge_cm: 28, spannweite_cm: 39, mcm: 0.5553,
  ...spechte({ ...farben, saat: 43, spann: 38, stauch: [.62, .66], schwanz: 17.2,
    achse: [[-10.6, 5.9, 1.4, 1.5, 2.1], [-7.6, 6.9, 2.4, 3.3, 3.3], [-4.4, 8.0, 3.5, 5.2, 4.7], [-.8, 9.0, 4.7, 6.5, 5.6], [2.8, 10.0, 5.6, 7.4, 6.0], [6.2, 11.1, 5.7, 7.8, 5.9], [9.4, 12.4, 5.0, 6.7, 5.1], [12.3, 13.7, 4.0, 4.8, 3.9]],
    kopf: 1.02, kopfmitte: [18.4, 14.8], auge: .84, iris: [120, 36, 32], pupille: .50, ring: [66, 62, 58],
    schnabelform: { lang: 6.0, hoch: 1.3, tief: .95, dick: .9, first: 1.2, meissel: .12 },
    schnabelfarbe: (t, h, oben) => V.m(V.mi(oben ? [108, 108, 100] : [178, 166, 108], [52, 52, 54], oben ? auf(.15, .7, t) : auf(.45, .9, t)), mi(1.08, .85, h)),
    horn: [128, 124, 100], spitz: [52, 52, 54], lippe: [130, 122, 100], borsten: 1.2, beinfarbe: [120, 122, 106],
    /* Wellenflug; absteigende Reihe weicher Pfiffe, trommelt öfter als der Grünspecht */
    vh: { schlag: 5.9, wellen: { takt: 1.5, zu: [.50, .64, .84, .98], hoch: 3.6, nick: .11 }, rufen: { offen: .30, takt: .46, laut: .28, n: 8, kehle: .25, kn: .20, wirbel: 1.5, schlaege: 27 } }, gewichte: { rufen: 1.6, trommeln: 1.1 } }, kleid),
  glsl: { ...basis, konst: basis.konst + `
    const vec3 OL=vec3(.118,.108,.022),OD=vec3(.055,.048,.014),BZ=vec3(.30,.28,.035);`, muster: `
  if(g<.5){c=mix(SW,GL,.5*hs(vec2(z,2.)));float a=fleck(y+.02*i,x,7.,.22+.10*(1.-falt),.10,.99)*smoothstep(.02+.24*falt,.14+.24*falt,ax)*(x<0.?1.-.25*falt:.6*(1.-falt))*(1.-falt*(.3+.7*smoothstep(.55,.75,ax)));
    if(un){c=mix(UN,UN*.6,smoothstep(.3,1.,y));c=mix(c,HE*.8,a);}else{if(x<0.)c=mix(c,OD,smoothstep(.45,.2,y));c=mix(c,HE*.8,a);}}
  else if(g<1.5||g>5.5){c=mix(SW,OL*.8,(x<0.?.9:.7)*(1.-.5*smoothstep(.7,1.,y)));c*=.95+.10*hs(vec2(z,2.));if(un)c=mix(UN,UN*.6,smoothstep(.3,1.,y));}
  else if(g<2.5){
    if(ar>3.5&&ar<4.5&&falt<.5&&vL>5.5)c=BZ*(.9+.2*hs(vec2(z,4.)));
    else{c=mix(OD*1.3,OL,smoothstep(.05,.45,ax)*.5+.5)*(.90+.20*hs(vec2(z,3.)));c=mix(c,OL*1.35,smoothstep(.80,.96,kr)*.4);}}
  else if(g<3.5){c=mix(vec3(.30,.31,.22),vec3(.42,.43,.32),hs(vec2(z,5.)));if(ar>4.5)c=mix(c,UN,.6);}
  else if(g<4.5){c=mix(SW,OD,.6)*(.9+.2*hs(vec2(z,2.)));float s=y*6.+.3*x,k=abs(fract(s)-.5),w=fwidth(s)+.05;c=mix(c,OL*.7,smoothstep(.18+w,.18-w,k)*.3*step(.12,y)*(1.-smoothstep(.75,.9,y)));if(un)c=c*1.8+.02;}
  else if(g<5.5)c=mix(SW,GL,.5*(1.-r));
`, schaft: [.06, .05, .02], bauch: [.36, .37, .28], lid: [[.08, .075, .07], [.20, .19, .17]], glanz: [1.0, 1.0, .9] } };
};
