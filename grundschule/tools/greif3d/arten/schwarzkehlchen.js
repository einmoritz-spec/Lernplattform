/* Schwarzkehlchen. Gerüst in _drosseln.js, Helfer in braunkehlchen.js: rundlich, großköpfig, kurzschwänzig, sehr aufrecht; Männchen mit schwarzem Kopf,
   weißem Halsseitenfleck, orangeroter Brust und dunklem gesäumtem Rücken, Weibchen braun und gestrichelt */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { haltung, amkopf, weg, feder, gefieder, zurichten } = require("./braunkehlchen.js");
module.exports = kleid => {
const w = kleid === "w";
const H = haltung({ dreh: 11, heb: -1.2, kopf: 1.40, kopfmitte: [9.0, 29.7] }), E = amkopf(H);
const C = w ? { kopf: [106, 80, 58], maske: [80, 60, 46], kehle: [150, 120, 94], brust: [214, 134, 76], bauch: [236, 214, 184], flanke: [218, 160, 108], ruecken: [130, 98, 70], fleck: [48, 36, 27], saum: [178, 140, 100], hals: [222, 196, 162] }
  : { kopf: [24, 22, 23], maske: [16, 15, 17], kehle: [20, 18, 19], brust: [206, 92, 36], bauch: [242, 228, 206], flanke: [224, 140, 80], ruecken: [42, 33, 28], fleck: [22, 18, 16], saum: [134, 100, 70], hals: [250, 248, 242] };
const dunkel = (z, r, extra = {}) => feder(V.mi(C.ruecken, V.m(C.ruecken, .8), z), { typ: w ? 1 : 0, mc: C.fleck, w: 1.3 + (z * 7) % 1, breit: .28, franse: .75, randb: w ? .06 : .14 * auf(.35, .65, r + (z - .5) * .6), rand: C.saum, ...extra });
const farbe = (p, z, r, grund) => {
  const [x, y] = E(p), j = (r - .5) * .35;
  /* weißer Halsseitenfleck: großer Keil hinter dem Ohr, zur Brust hin spitz */
  const hals = weg(x, y, [[-4.2, -.9, .5], [-3.2, -2.0, .95], [-2.2, -3.0, .55], [-1.5, -3.6, .1]]) + j;
  if (!w && hals < 0 && Math.abs(p[2]) > 1.2) return feder(C.hals, { breit: .2, franse: .8 });
  /* Kehle: die Brust beginnt unter dem Kehlfleck */
  const kehlrand = linie(x, [[-3.2, -1.6], [-2.2, -3.0], [-.8, -4.3], [.8, -4.6], [2.6, -4.4]]) + j * .7;
  if (y > kehlrand && x > -3.6) { const [a, b] = w ? [auf(-1.0, -2.2, y), 0] : [0, 0];
    const maske = weg(x, y, [[1.8, -.3, .4], [.3, -.3, .75], [-1.7, -.6, .8]]) + j * .5;
    if (w) { if (weg(x, y, [[1.6, .75, .06], [.2, 1.15, .18], [-1.4, .95, .14], [-2.4, .6, .03]]) + j * .4 < 0 && Math.abs(p[2]) > .5) return feder(V.m(C.hals, .94 + .08 * z), { breit: .14, franse: .7 });
      if (maske < 0) return feder(V.mi(C.maske, C.kopf, z), { breit: .17 });
      return feder(V.mi(V.mi(C.kopf, V.m(C.kopf, .8), z), C.kehle, a), { typ: a < .5 && z < .55 ? 1 : 0, mc: C.fleck, w: 1.5, breit: .18, randb: a < .5 ? .06 : 0, rand: C.saum, kehle: auf(-1.5, -2.5, y) }); }
    return feder(V.mi(C.kopf, C.maske, z), { breit: .19, franse: .75, kehle: auf(-1.5, -2.5, y) * auf(-4.5, -3, y) }); }
  /* Brust und Bauch gegen Nacken und Rücken */
  if (x > -2.4 + .55 * (y + 3) * (y > -3 ? 1.8 : .3) + (r - .5) * .9 && y < -1.8) { let c = V.mi([232, 150, 90], C.brust, auf(-3.6, -4.8, y) * (w ? .4 : 1)); if (w) c = V.mi(c, C.brust, .7); c = V.mi(c, C.flanke, auf(-6.0, -7.4, y)); c = V.mi(c, C.bauch, auf(-7.4, -10.0, y + j * 3)); return feder(V.m(c, .94 + .1 * z), { franse: .9 }); }
  return grund(x, y);
};
const kopffarbe = ({ p, z, r }) => farbe(p, z, r, () => dunkel(z, r, { breit: .19 }));
const ruecken = ({ p, z, r, u }) => farbe(p, z, r, () => u < 2.2 ? feder(V.mi(w ? [186, 124, 74] : [240, 232, 218], w ? [160, 108, 68] : [214, 190, 160], z), { typ: z < .3 ? 3 : 0, mc: C.fleck }) : dunkel(z, r));
const unten = ({ p, z, r, u, v }) => farbe(p, z, r, () => v + (r - .5) * .3 > 0 ? dunkel(z, r) : feder(V.mi(V.mi(C.bauch, C.flanke, auf(-.8, -.25, v)), C.bauch, auf(2.8, 1.8, u)), { franse: .9 }));
const hose = ({ z }) => feder(V.mi(C.flanke, C.bauch, z), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(C.bauch, [232, 204, 168], z));
const buerzel = ({ z }) => feder(V.mi(w ? [180, 122, 76] : [238, 230, 216], w ? [146, 104, 70] : [200, 176, 146], z), { typ: z < .3 ? 3 : 0, mc: C.fleck, franse: .7 });
const linie = (x, P) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return u + (v - u) * (x - a) / (b - a); } return P[P.length - 1][1]; };
const F = w ? { hand: [68, 54, 43], handsaum: [142, 114, 84], arm: [72, 57, 44], armsaum: [170, 134, 94], schirm: [58, 45, 35], schirmsaum: [184, 148, 106], handdecken: [62, 49, 39], grosse: [64, 50, 39], grossesaum: [170, 136, 98], mittlere: [70, 55, 42], kleine: [96, 74, 54], daumen: [52, 42, 34], unter: [152, 134, 116], schwanz: [58, 46, 37], schulter: [[142, 108, 76], [50, 38, 28]] }
  : { hand: [44, 36, 30], handsaum: [112, 86, 62], arm: [42, 33, 28], armsaum: [140, 102, 68], schirm: [34, 27, 24], schirmsaum: [164, 122, 82], handdecken: [30, 25, 23], grosse: [32, 26, 23], grossesaum: [112, 82, 58], mittlere: [28, 23, 22], kleine: [30, 25, 23], daumen: [28, 24, 22], unter: [96, 84, 76], schwanz: [34, 29, 27], schulter: [[112, 82, 58], [28, 22, 20]] };
/* weißes Flügelfeld: innerste Armdecken (beim Weibchen nur angedeutet) */
F.extra = `if(!un&&g>1.5&&g<2.5&&ar>2.5&&ar<4.5&&i>${w ? "5.5" : "3.5"})c=mix(c,WS,${w ? ".55" : "1."});if(!un&&g>5.5&&i<10.5&&y<.45)c=WS;`;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 13,
  ...H, breit: .90, auge: 1.08, iris: [44, 26, 16], pupille: .72, ring: w ? [156, 124, 96] : [70, 54, 46],
  schnabelform: { lang: 3.6, hoch: .72, tief: .54, dick: .66, first: 1.6 }, lippe: [52, 42, 40], horn: [30, 28, 29], spitz: [20, 19, 21], beinfarbe: [44, 38, 38], lauf: .66,
  schwanz: 14, schwanzbreit: 1.4, stufe: .02, flz: .79, hand: .68, spann: 21 * 27 / 12.5, vh: { nick: H.nick, lied: "schwatz", flink: 2.3, knicksen: 1.2, schwanzwippen: 1.6, fluegelzucken: 1, bogenflug: .4 } }, kleid);
G.fl.buerzelAr = 10; zurichten(G);
return { name: "Schwarzkehlchen", laenge_cm: 12.5, spannweite_cm: 21, mcm: 1.28, ...G, glsl: gefieder(F) };
};
