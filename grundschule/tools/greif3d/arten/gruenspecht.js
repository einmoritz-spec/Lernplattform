/* Grünspecht. Gerüst in _spechte.js, Farben und Flügelmuster hier.
   Olivgrüner Rücken, gelbgrüner Bürzel, rote Kappe von der Stirn bis in den Nacken, schwarze Maske um das helle Auge, blasse Unterseite, dunkle Handschwingen mit weißen Querflecken.
   Bartstreif beim Männchen schwarz mit rotem Kern, beim Weibchen ganz schwarz */
"use strict";
const { klemm, mi, auf, V } = require("../rechnen.js"), spechte = require("./_spechte.js");
module.exports = kleid => {
const mann = !kleid;
const k = (c, extra) => ({ c, typ: 0, randb: 0, franse: .35, breit: .42, heb: .06, kehle: 0, ...extra });
const paar = (a, z) => V.mi(a[0], a[1], z);
const OLIV = [[90, 102, 42], [104, 116, 50]], BUERZ = [[154, 160, 48], [172, 174, 60]], HELL = [[178, 188, 146], [192, 200, 160]], WANGE = [[192, 200, 168], [206, 212, 182]], SCHWARZ = [[17, 17, 19], [30, 29, 31]], ROT = [[166, 16, 24], [198, 30, 32]];
/* Abstand zu einem Streifen [x, y, halbe Breite], unter 0 liegt darin */
const band = (B, x, y) => { let d = 9; for (let i = 1; i < B.length; i++) { const a = B[i - 1], b = B[i], ux = b[0] - a[0], uy = b[1] - a[1], t = klemm(((x - a[0]) * ux + (y - a[1]) * uy) / (ux * ux + uy * uy)); d = Math.min(d, Math.hypot(x - a[0] - ux * t, y - a[1] - uy * t) - mi(a[2], b[2], t)); } return d; };
const MASKE = [[3.6, -.20, .95], [1.6, -.05, 1.45], [.2, -.05, 1.40], [-1.0, -.20, .75]], BART = [[2.9, -1.35, .55], [1.3, -2.15, .80], [-.2, -2.95, .80], [-1.5, -3.45, .30]], KERN = [[2.0, -1.8, .22], [1.1, -2.25, .46], [-.2, -2.9, .46], [-.8, -3.15, .16]];
const kopffarbe = Q => { const { x, y, z, r } = Q, rn = (r - .5) * .16, glatt = { franse: .12, breit: .44, heb: .03 };
  /* Kappe: über Maske und Auge, hinten weit in den Nacken hinab */
  if (y > .98 - .45 * klemm(-x - 2.2, 0, 4.5) + rn && x < 3.6 && x > -7.2 && (x > -5.6 || y > -1.2)) return k(paar(ROT, z), { franse: .2, breit: .34, heb: .06 });
  if (mann && band(KERN, x, y) < rn * .5) return k(paar(ROT, z), glatt);
  if (band(MASKE, x, y) < rn || band(BART, x, y) < rn) return k(paar(SCHWARZ, z), glatt);
  if (x < -4.6 || y < -5.0) return k(V.mi(paar(HELL, z), paar(OLIV, z), auf(-4.4, -6.0, x)), { franse: .6, kehle: auf(-3, -5, y) });
  return k(paar(WANGE, z), { franse: .25, kehle: auf(-2, -3.5, y) }); };
const unten = Q => { const { x, u, v, z, y } = Q;
  if (u > 5.8 && v > .1) return kopffarbe(Q).c && u > 7.6 ? kopffarbe(Q) : k(V.mi(paar(HELL, z), paar(OLIV, z), auf(.1, .5, v)), { franse: .6 });
  if (u > 6.6) return kopffarbe(Q);
  return k(V.mi(paar(HELL, z), [164, 176, 118], auf(0, .45, v)), { franse: .9, breit: .30, heb: .11, kehle: auf(5.6, 6.6, u) }); };
const ruecken = Q => k(paar(Q.u < 1.6 ? BUERZ : OLIV, Q.z), { franse: .6, breit: .40, heb: .08, rand: Q.u < 1.6 ? [186, 186, 80] : [118, 128, 58], randb: .08 });
const farben = { kopffarbe, unten, ruecken, hose: Q => k(paar(HELL, Q.z), { franse: 1, breit: .26, heb: .14 }),
  /* Steiß mit feinen dunklen Winkeln */ steiss: Q => k(paar([[160, 170, 128], [176, 184, 142]], Q.z), { franse: .7, breit: .34, ...(Q.zz() < .22 ? { typ: 1, mc: [92, 98, 62], w: 1.2 } : {}) }),
  buerzel: Q => k(paar(BUERZ, Q.z), { franse: .7 }), borste: ({ z }) => k(paar(SCHWARZ, z), { franse: .8, breit: .15, heb: .04 }) };
const basis = spechte.muster({ schwarz: [.024, .019, .010], glanz: [.040, .033, .017], hell: [.66, .66, .52], unten: [.17, .17, .11] });
return { name: "Grünspecht", laenge_cm: 32, spannweite_cm: 51, mcm: 0.4839,
  ...spechte({ ...farben, saat: 42, spann: 43, schwanz: 17.0,
    achse: [[-10.6, 5.9, 1.4, 1.5, 2.1], [-7.6, 6.9, 2.5, 3.3, 3.3], [-4.4, 8.0, 3.5, 5.3, 4.8], [-.8, 9.0, 4.8, 6.7, 5.8], [2.8, 10.0, 5.7, 7.6, 6.2], [6.2, 11.1, 5.8, 8.0, 6.0], [9.4, 12.4, 5.0, 6.8, 5.1], [12.4, 13.8, 3.9, 4.7, 3.8]],
    kopf: 1.0, kopfmitte: [18.7, 15.0], auge: .84, iris: [168, 184, 190], pupille: .48, ring: [30, 30, 32],
    schnabelform: { lang: 7.4, hoch: 1.45, tief: 1.05, dick: .98, first: 1.2, meissel: .14 },
    /* dunkel bleigrau, Unterschnabel am Grund gelblich */
    schnabelfarbe: (t, h, oben) => V.m(V.mi(oben ? [112, 116, 112] : [186, 182, 132], [42, 44, 48], oben ? auf(.15, .7, t) : auf(.4, .85, t)), mi(1.08, .85, h)),
    horn: [128, 128, 110], spitz: [44, 46, 50], lippe: [116, 110, 92], borsten: 1.2, beinfarbe: [122, 128, 108],
    /* tiefer Wellenflug; lachende Rufreihe, trommelt selten */
    vh: { schlag: 5.4, wellen: { takt: 1.7, zu: [.45, .60, .82, .96], hoch: 4.4, nick: .13 }, rufen: { offen: .34, takt: .22, laut: .15, n: 16, kehle: .25, kn: .18, wirbel: .8, schlaege: 14 } }, gewichte: { rufen: 1.7, trommeln: .15 } }, kleid),
  glsl: { ...basis, konst: basis.konst + `
    const vec3 OL=vec3(.112,.138,.026),OD=vec3(.055,.064,.016),BZ=vec3(.36,.36,.045);`, muster: `
  if(g<.5){c=mix(SW,GL,.5*hs(vec2(z,2.)));float a=fleck(y+.02*i,x,7.5,.28+.10*(1.-falt),.10,.99)*smoothstep(.02+.24*falt,.14+.24*falt,ax)*(x<0.?1.-.25*falt:.6*(1.-falt))*(1.-falt*(.3+.7*smoothstep(.55,.75,ax)));
    if(un){c=mix(UN,UN*.6,smoothstep(.3,1.,y));c=mix(c,HE*.8,a);}else{if(x<0.)c=mix(c,OD,smoothstep(.45,.2,y));c=mix(c,HE,a);}}
  else if(g<1.5||g>5.5){c=mix(SW,OL*.8,(x<0.?.9:.7)*(1.-.5*smoothstep(.7,1.,y)));c*=.95+.10*hs(vec2(z,2.));if(un)c=mix(UN,UN*.6,smoothstep(.3,1.,y));}
  else if(g<2.5){
    if(ar>3.5&&ar<4.5&&falt<.5&&vL>5.5)c=BZ*(.9+.2*hs(vec2(z,4.)));
    else{c=mix(OD*1.3,OL,smoothstep(.05,.45,ax)*.5+.5)*(.90+.20*hs(vec2(z,3.)));c=mix(c,OL*1.35,smoothstep(.80,.96,kr)*.4);}}
  else if(g<3.5){c=mix(vec3(.36,.38,.22),vec3(.50,.52,.34),hs(vec2(z,5.)));if(ar>4.5)c=mix(c,UN,.6);}
  else if(g<4.5){c=mix(SW,OD,.55)*(.9+.2*hs(vec2(z,2.)));float s=y*7.+.3*x,k=abs(fract(s)-.5),w=fwidth(s)+.05;c=mix(c,OL*.75,smoothstep(.18+w,.18-w,k)*.55*step(.12,y)*(1.-smoothstep(.75,.9,y)));if(un)c=c*1.8+.02;}
  else if(g<5.5)c=mix(SW,GL,.5*(1.-r));
`, schaft: [.06, .055, .02], bauch: [.42, .45, .28], lid: [[.04, .04, .04], [.12, .12, .12]], glanz: [1.0, 1.0, .85] } };
};
