/* Trauerschnäpper. Gerüst in _drosseln.js, Helfer in braunkehlchen.js: aufrechter Ansitzjäger mit runder Stirn, kurzem breitem Schnabel, langen Flügeln
   und kurzen schwarzen Beinen. Männchen oben schwarz, unten rein weiß, weißer Stirnfleck, großes weißes Flügelfeld, weiße Schwanzkanten; Weibchen graubraun */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { haltung, amkopf, weg, feder, gefieder, zurichten } = require("./braunkehlchen.js");
module.exports = kleid => {
const w = kleid === "w";
const H = haltung({ dreh: 9, heb: -1.1, kopf: 1.34, kopfmitte: [9.0, 29.6] }), E = amkopf(H);
const C = w ? { oben: [112, 93, 74], wange: [134, 114, 92], kehle: [238, 228, 208], bauch: [242, 237, 224], flanke: [208, 190, 162] }
  : { oben: [24, 23, 27], wange: [24, 23, 27], kehle: [250, 249, 244], bauch: [250, 249, 244], flanke: [236, 233, 226] };
const oben = (z, extra = {}) => feder(V.mi(C.oben, V.m(C.oben, .85), z), { breit: .2, franse: .8, ...extra });
const hell = (c, z, extra = {}) => feder(V.m(c, .96 + .06 * z), { franse: .85, ...extra });
const farbe = (p, z, r, grund) => {
  const [x, y] = E(p), j = (r - .5) * (w ? 1.0 : .25);
  if (!w && weg(x, y, [[1.95, .9, .42], [1.55, 1.25, .42]]) + (r - .5) * .12 < 0 && Math.abs(p[2]) < 3.4) return hell([250, 249, 245], z, { breit: .16, franse: .6 });
  /* eine Grenze vom Schnabelwinkel unter dem Auge durch zum Flügelbug */
  const rand = linie(x, [[-4.5, -4.2], [-3.0, -3.0], [-1.6, -1.5], [0, -1.15], [1.2, -1.0], [2.6, -.8]]) + j;
  const vorn = y < rand && x > -3.3 + .7 * (y + 3) * (y > -3 ? 1.3 : .2) + (r - .5) * .8;
  if (vorn) { const c = V.mi(C.kehle, C.bauch, auf(-4, -7, y)); return hell(c, z, { kehle: auf(-1.5, -2.5, y) * auf(-4.5, -3, y) }); }
  return grund(x, y);
};
const linie = (x, P) => { if (x <= P[0][0]) return P[0][1]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const [a, u] = P[i - 1], [b, v] = P[i]; return u + (v - u) * (x - a) / (b - a); } return P[P.length - 1][1]; };
const kopffarbe = ({ p, z, r }) => farbe(p, z, r, (x, y) => {
  if (w && Math.abs(Math.hypot(x, y) - .95) < .22 && x > -.9) return hell([182, 165, 142], z, { breit: .14 });
  return oben(z, { breit: .18, ...(w ? { c: V.mi(V.mi(C.oben, C.wange, auf(.6, -.2, y)), V.m(C.oben, .88), z) } : {}) }); });
const ruecken = ({ p, z, r, u }) => farbe(p, z, r, () => u < 2.3 && !w ? feder(V.mi([62, 60, 66], C.oben, z), {}) : oben(z, { breit: .28 }));
const unten = ({ p, z, r, u, v }) => farbe(p, z, r, () => v + (r - .5) * .25 > .15 ? oben(z) : hell(V.mi(C.bauch, C.flanke, auf(-.7, -.15, v) * auf(1.5, 3, u)), z, { franse: .9 }));
const hose = ({ z }) => feder(V.mi(C.flanke, C.oben, z * .5), { franse: 1 });
const steiss = ({ z }) => hell(C.bauch, z), buerzel = ({ z }) => feder(V.mi(w ? [122, 100, 80] : [54, 52, 58], C.oben, z), { franse: .7 });
const F = w ? { hand: [74, 60, 48], handsaum: [132, 112, 90], arm: [78, 64, 50], armsaum: [160, 138, 110], schirm: [72, 58, 46], schirmsaum: [228, 214, 190], handdecken: [78, 63, 50], grosse: [82, 66, 52], grossesaum: [232, 220, 198], mittlere: [110, 90, 72], kleine: [122, 102, 82], daumen: [66, 53, 43], unter: [184, 172, 156], schwanz: [66, 53, 43] }
  : { hand: [52, 42, 38], handsaum: [78, 66, 58], arm: [34, 30, 32], armsaum: [62, 54, 52], schirm: [30, 27, 30], schirmsaum: [240, 238, 232], handdecken: [28, 25, 28], grosse: [28, 26, 29], grossesaum: [52, 48, 50], mittlere: [24, 23, 27], kleine: [23, 22, 26], daumen: [28, 25, 28], unter: [176, 174, 172], schwanz: [27, 25, 29] };
F.glatt = 1;
/* Flügelfeld: die inneren großen Armdecken und breite Außensäume der Schirmfedern, dazu die Wurzel der Armschwingen; Schwanz außen weiß gekantet */
F.extra = (w ? `if(!un&&g>1.5&&g<2.5&&ar>1.5&&ar<2.5&&i>4.5&&y>.62)c=WS;if(!un&&g>5.5&&au>0.&&r>.45&&y<.85)c=mix(c,WS,.85);`
  : `if(!un&&g>1.5&&g<2.5&&i<99.&&((ar>1.5&&ar<2.5&&i>2.5)||(ar>2.5&&ar<3.5&&i>3.5)))c=WS;if(!un&&g>5.5&&i<11.5&&y<.74)c=WS;if(!un&&g>.5&&g<1.5&&i>4.5&&y<.5)c=WS;if(!un&&c.r>.5&&g<5.9)c*=1.+1.1*smoothstep(.06,.02,ax);`)
  + `if(g>3.5&&g<4.5&&i>3.5&&au>0.&&y<${w ? ".75" : ".82"}&&r>.2)c=WS;`;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 15,
  ...H, breit: .83, auge: 1.18, iris: [42, 26, 16], pupille: .74, ring: w ? [150, 130, 108] : [52, 46, 48],
  schnabelform: { lang: 3.7, hoch: .66, tief: .48, dick: .84, first: 1.6 }, lippe: [50, 40, 40], horn: [28, 27, 29], spitz: [19, 18, 20], beinfarbe: [36, 32, 33], lauf: .64, fuss: .82,
  schwanz: 15.5, schwanzbreit: 1.35, stufe: -.03, flz: .90, hand: .76, spann: 23 * 27 / 13, vh: { nick: H.nick, lied: "strophe", flink: 2.3, fluegelzucken: 1, schwanzwippen: 1, bogenflug: .3 }, gewichte: { schauen: 6, huepfen: .3, picken: .2 } }, kleid);
G.fl.buerzelAr = 10; zurichten(G);
return { name: "Trauerschnäpper", laenge_cm: 13, spannweite_cm: 23, mcm: 1.2308, ...G, glsl: gefieder(F) };
};
