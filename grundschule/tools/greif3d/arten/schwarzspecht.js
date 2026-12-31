/* Schwarzspecht. Gerüst in _spechte.js, Farben und Flügelmuster hier.
   Krähengroß und ganz schwarz mit leichtem Glanz, langer dünner Hals, eckiger Hinterkopf, kräftiger elfenbeinfarbener Meißelschnabel mit dunkler Spitze, weißliches Auge.
   Männchen rote Kappe von der Stirn bis in den Nacken, Weibchen nur roter Fleck am Hinterkopf, Junge matt mit grauer Kehle und kürzerem Schnabel */
"use strict";
const { klemm, mi, auf, V } = require("../rechnen.js"), spechte = require("./_spechte.js");
module.exports = kleid => {
const jung = kleid === "jung", w = kleid === "w";
const k = (c, extra) => ({ c, typ: 0, randb: 0, franse: .3, breit: .42, heb: .06, kehle: 0, ...extra });
const paar = (a, z) => V.mi(a[0], a[1], z), SCHW = jung ? [[27, 25, 24], [36, 33, 31]] : [[18, 18, 21], [30, 30, 34]], ROT = jung ? [[146, 36, 28], [172, 50, 36]] : [[140, 16, 22], [174, 28, 30]];
const S = (Q, extra) => k(paar(SCHW, Q.z), extra);
const kopffarbe = Q => { const { x, y, q, z, r } = Q, rn = (r - .5) * .25;
  /* Grenze der Kappe: über dem Auge, hinten etwas tiefer in den Nacken */
  const kappe = y > 1.02 - .10 * klemm(-x - 2, 0, 3) + rn && x > (w ? -2.4 - 9 : -5.9) && (!w || x < -1.8 + rn);
  if (kappe && (!w || y > 1.1)) return k(paar(ROT, z), { franse: .25, breit: .34, heb: .08 });
  if (jung && y < -2.1) return k(V.mi(paar(SCHW, z), paar([[62, 60, 60], [84, 81, 78]], z), auf(-2.2, .2, x + rn * 4) * auf(-2.1, -3.0, y)), { franse: .7 });
  return S(Q, { franse: .12, breit: .46, heb: .03 }); };
const koerper = Q => S(Q, { franse: .5, breit: .40, heb: .07, rand: [34, 36, 46], randb: jung ? 0 : .05, kehle: Q.u > 6 ? .4 : 0 });
const farben = { kopffarbe, unten: koerper, ruecken: koerper, hose: Q => S(Q, { franse: 1, breit: .26, heb: .12 }), steiss: koerper, buerzel: koerper, borste: ({ z }) => k(paar([[34, 32, 30], [52, 48, 42]], z), { franse: .8, breit: .15, heb: .03 }) };
const HORN = jung ? [176, 178, 180] : [214, 205, 178], DUNKEL = jung ? [78, 84, 94] : [58, 62, 68];
const basis = spechte.muster({}), B = jung ? "vec3(.0115,.0100,.0092)" : "vec3(.0075,.0076,.0092)", G = jung ? "vec3(.018,.016,.015)" : "vec3(.012,.014,.022)";
return { name: "Schwarzspecht", laenge_cm: 46, spannweite_cm: 70, mcm: 0.3417,
  ...spechte({ ...farben, saat: 41, spann: 41, stauch: [.65, .69], schwanz: 19.2, schwanzbreit: 1.3,
    /* Rumpf schlanker als beim Buntspecht, Hals lang und dünn */
    achse: [[-10.6, 5.9, 1.4, 1.5, 2.0], [-7.6, 6.8, 2.4, 3.2, 3.2], [-4.4, 7.8, 3.4, 5.0, 4.5], [-.8, 8.8, 4.5, 6.3, 5.3], [2.8, 9.8, 5.3, 7.1, 5.7], [6.4, 11.0, 5.3, 7.0, 5.3], [9.8, 12.7, 4.0, 4.8, 3.9], [13.3, 14.6, 2.75, 3.0, 2.7]],
    kopf: 1.0, kopfmitte: [19.8, 16.6], kopfneig: -66, kopfbreit: .94, haube: 1.3,
    auge: .82, iris: jung ? [128, 134, 140] : [228, 222, 196], pupille: jung ? .55 : .42, ring: [44, 42, 44],
    schnabelform: { lang: jung ? 7.0 : 8.4, hoch: 1.5, tief: 1.12, dick: 1.05, first: 1.5, meissel: .28, kinn: 1.35 },
    /* elfenbein, First und Spitze dunkel */
    schnabelfarbe: (t, h) => V.m(V.mi(V.mi(HORN, [128, 130, 130], auf(.72, .98, h) * auf(.05, .4, t)), DUNKEL, auf(.70, .90, t)), mi(1.06, .9, h)),
    horn: HORN, spitz: DUNKEL, lippe: jung ? [214, 190, 150] : [150, 144, 126], sperren: jung ? 1 : 0, borsten: .9, fuss: 1.08, beinfarbe: [96, 100, 108],
    /* gerader, eher ruderartiger Flug; lange einzelne Rufe, langer lauter Trommelwirbel */
    vh: { schlag: 4.4, schlagAbflug: 5.2, bremsschlag: 5, wellen: { takt: 1.0, zu: [.78, .86, .94, 1], hoch: .9, nick: .03 }, rufen: { offen: .46, takt: 1.5, laut: .85, n: 4, kehle: .3, kn: .2, wirbel: 2.3, schlaege: 17 }, klettern: { takt: .56, schritt: 3.4, zurueck: 2.8 } }, gewichte: { trommeln: 1.5, rufen: 1.3 } }, kleid),
  glsl: { ...basis, konst: basis.konst, muster: `
  { vec3 K=${B},L=${G};
  if(g<3.5&&g>2.5){c=mix(K*1.6,L*1.4,hs(vec2(z,5.)));}
  else{c=mix(K,L,.55*hs(vec2(z,2.))*(1.-.7*r));c=mix(c,L*1.8,smoothstep(.82,.97,kr)*.22);
    if(g<.5)c=mix(c,vec3(.010,.0075,.0062),.55);
    if(g<.5||g>3.5&&g<4.5)c=mix(c,K*.6,smoothstep(.6,1.,y)*.6);
    if(un)c=c*1.5+.004;} }
`, schaft: [.012, .012, .014], bauch: [.03, .03, .035], lid: [[.03, .03, .035], [.07, .07, .08]], glanz: jung ? [.4, .4, .42] : [.62, .72, 1.0], hornglanz: .5 } };
};
