/* Steinschmätzer. Gerüst in _drosseln.js, Helfer in braunkehlchen.js: schlank, aufrecht auf langen schwarzen Beinen, kleiner Kopf, lange Flügel;
   Männchen oben aschgrau mit weißem Überaugenstreif, schwarzer Maske und schwarzen Flügeln, unten rahmweiß mit ockerfarbener Kehle,
   weißer Bürzel, weißer Schwanz mit schwarzem umgedrehtem T. Weibchen graubraun mit dunkelbraunen Flügeln */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { haltung, amkopf, weg, feder, gefieder, zurichten } = require("./braunkehlchen.js");
module.exports = kleid => {
const w = kleid === "w";
const H = haltung({ dreh: 7, heb: 2.8, kopf: 1.27, kopfmitte: [9.6, 30.4] }), E = amkopf(H);
const C = w ? { grau: [158, 134, 108], stirn: [176, 154, 128], maske: [92, 70, 54], streif: [236, 222, 196], kehle: [230, 182, 122], brust: [228, 180, 122], bauch: [243, 232, 210] }
  : { grau: [128, 139, 154], stirn: [236, 236, 232], maske: [20, 19, 21], streif: [248, 247, 243], kehle: [238, 196, 138], brust: [240, 208, 158], bauch: [246, 243, 235] };
const weiss = z => feder(V.mi([248, 246, 240], [232, 228, 218], z), { franse: .75 });
const grau = (z, extra = {}) => feder(V.mi(C.grau, V.m(C.grau, .9), z), { breit: .2, franse: .85, ...extra });
const farbe = (p, z, r, grund) => {
  const [x, y] = E(p), j = (r - .5) * .16;
  const streif = weg(x, y, [[2.1, .55, .18], [.9, .95, .28], [-.5, 1.05, .32], [-2.0, .85, .25], [-3.0, .55, .06]]) + j * .5;
  if (streif < 0 && Math.abs(p[2]) > .4) return feder(V.mi(C.streif, V.m(C.streif, .96), z), { breit: .15, franse: .55 });
  const maske = weg(x, y, [[2.0, -.3, .28], [.6, -.15, .58], [-.7, -.5, .90], [-2.0, -.95, .85], [-2.9, -1.2, .35]]) + j;
  if (maske < 0) return feder(V.mi(C.maske, V.m(C.maske, .85), z), { breit: .16, franse: .6 });
  if (x > 1.2 && y > .35 && y < 1.8) return feder(C.stirn, { breit: .15 });
  const vorn = x > -3.0 + .5 * (y + 2) * (y > -2 ? 1.7 : .35) + (r - .5) * .6 && y < -.7;
  if (vorn) { let c = V.mi(C.kehle, C.brust, auf(-3.5, -5.5, y)); c = V.mi(c, C.bauch, auf(-5.2, -9.5, y + (r - .5) * 2)); return feder(V.m(c, .95 + .08 * z), { franse: .9, kehle: auf(-1.5, -2.5, y) * auf(-4.5, -3, y) }); }
  return grund(x, y);
};
const kopffarbe = ({ p, z, r }) => farbe(p, z, r, () => grau(z, { breit: .18 }));
const ruecken = ({ p, z, r, u }) => u + (r - .5) * .7 < 2.7 ? weiss(z) : farbe(p, z, r, () => grau(z, { breit: .28, franse: .8 }));
const unten = ({ p, z, r, u, v }) => farbe(p, z, r, () => v + (r - .5) * .25 > .12 && u > 2.5 ? grau(z) : feder(V.mi(C.bauch, C.brust, auf(-.3, .2, v) * auf(2, 4, u)), { franse: .9 }));
const hose = ({ z }) => feder(V.mi(C.bauch, [224, 208, 180], z), { franse: 1 });
const steiss = ({ z }) => weiss(z), buerzel = ({ z }) => weiss(z);
const F = w ? { hand: [66, 52, 42], handsaum: [132, 108, 84], arm: [70, 56, 44], armsaum: [164, 134, 100], schirm: [62, 48, 38], schirmsaum: [186, 154, 116], handdecken: [62, 49, 39], grosse: [68, 53, 41], grossesaum: [166, 136, 102], mittlere: [74, 58, 45], kleine: [118, 96, 74], daumen: [54, 43, 34], unter: [160, 144, 126], schwanz: [48, 38, 32], schulter: [C.grau, V.m(C.grau, .9)] }
  : { hand: [27, 25, 27], handsaum: [66, 60, 58], arm: [28, 26, 28], armsaum: [88, 80, 74], schirm: [28, 26, 27], schirmsaum: [104, 92, 82], handdecken: [20, 19, 22], grosse: [22, 21, 24], grossesaum: [48, 45, 46], mittlere: [21, 20, 23], kleine: [23, 22, 25], daumen: [20, 19, 21], unter: [130, 126, 122], schwanz: [24, 22, 24], schulter: [C.grau, V.m(C.grau, .92)] };
F.glatt = 1;
/* Schwanz: weiß, breite schwarze Endbinde, die mittleren beiden Federn fast ganz schwarz */
F.extra = `if(!un&&g>1.5&&g<2.5&&ar>9.5)c=WS;if(g>3.5&&g<4.5){float grenze=i<.5?.30:.68;c=mix(WS,c,smoothstep(grenze-.01,grenze+.01,y));}`;
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 14,
  ...H, breit: .83, auge: 1.08, iris: [40, 26, 16], pupille: .72, ring: w ? [190, 166, 134] : [60, 54, 52],
  schnabelform: { lang: 4.7, hoch: .70, tief: .52, dick: .60, first: 1.6 }, lippe: [50, 42, 42], horn: [30, 29, 31], spitz: [20, 19, 21], beinfarbe: [42, 38, 38], lauf: .70, fuss: 1.0, schenkel: 1.45,
  schwanz: 13.5, schwanzbreit: 1.5, stufe: 0, flz: .87, hand: .76, spann: 29 * 27 / 15.5, vh: { nick: H.nick, lied: "schwatz", flink: 2.3, laufen: 1, schritt: { takt: .09, nick: 0 }, knicksen: 2, schwanzwippen: 1, bogenflug: .25 } }, kleid);
G.fl.buerzelAr = 10; zurichten(G);
return { name: "Steinschmätzer", laenge_cm: 15.5, spannweite_cm: 29, mcm: 1.0323, ...G, glsl: gefieder(F) };
};
