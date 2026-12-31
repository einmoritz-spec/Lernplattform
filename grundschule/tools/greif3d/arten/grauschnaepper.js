/* Grauschnäpper. Gerüst in _drosseln.js, Helfer in braunkehlchen.js: schlanker Ansitzjäger mit langen Flügeln, langem Schwanz und sehr kurzen Beinen;
   schlicht graubraun, gestrichelte Stirn und Scheitel, verwaschene Längsstriche auf hellem Kehl- und Brustgefieder, helle Säume im Flügel, kräftiger Schnabel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), drossel = require("./_drosseln.js"), { haltung, amkopf, weg, feder, gefieder, zurichten } = require("./braunkehlchen.js");
module.exports = kleid => {
const H = haltung({ dreh: 4, heb: -1.0, kopf: 1.27, kopfmitte: [9.3, 29.5] }), E = amkopf(H);
const GR = [120, 116, 108], DUNKEL = [52, 48, 44], HELL = [226, 224, 216], BAUCH = [242, 241, 236];
const zuf = (z, k) => (z * k + k * .137) % 1;
const grau = (z, extra = {}) => feder(V.mi(GR, V.m(GR, .9), z), { breit: .2, franse: .85, ...extra });
/* Brust: heller Grund, weich gestrichelt */
const strich = (z, p, extra = {}) => feder(V.mi(HELL, [214, 210, 200], z), { typ: zuf(z, 7) < p ? 1 : 0, mc: V.mi([92, 85, 76], HELL, zuf(z, 23) * .2), w: 1.3 + .6 * zuf(z, 11), breit: .23, franse: .85, ...extra });
const farbe = (p, z, r, grund) => {
  const [x, y] = E(p), j = (r - .5) * .7;
  if (Math.abs(Math.hypot(x * .95, y) - .9) < .2 && x > -1.0) return feder([196, 191, 178], { breit: .12 });
  const rand = x > 1.6 ? -.6 : x > -.4 ? -1.0 : -1.3 + (x + .4) * .7;
  const vorn = y < rand + j * .5 && x > -3.4 + .7 * (y + 3) * (y > -3 ? 1.3 : .2) + j;
  if (vorn) { if (y > -2.3 && x > -.8) return strich(z, .2, { c: V.mi(HELL, BAUCH, z), kehle: auf(-1.5, -2.5, y) });
    const b = auf(-7.0, -10.0, y + j); return b > .7 ? feder(V.mi(BAUCH, HELL, z * .5), { franse: .9 }) : strich(z, .65 - .4 * b, { kehle: auf(-1.5, -2.5, y) * auf(-4.5, -3, y) }); }
  return grund(x, y);
};
const kopffarbe = ({ p, z, r }) => farbe(p, z, r, (x, y) => y > .75 - .15 * Math.min(0, x) && x > -4
  ? feder(V.mi([144, 140, 130], [126, 121, 112], z), { typ: zuf(z, 5) < .75 ? 1 : 0, mc: DUNKEL, w: 1.0 + .5 * zuf(z, 11), breit: .19, franse: .8 })
  : grau(z, y < -.2 && x > -2.2 ? { c: V.mi([146, 142, 132], [176, 172, 160], z) } : {}));
const ruecken = ({ p, z, r }) => farbe(p, z, r, () => grau(z, { breit: .28, franse: .8 }));
const unten = ({ p, z, r, u, v }) => farbe(p, z, r, () => v + (r - .5) * .25 > .1 ? grau(z) : v > -.55 && u > 3 ? strich(z, .55, { c: V.mi([192, 188, 178], HELL, z) }) : feder(V.mi(BAUCH, [216, 213, 203], auf(-.8, -.2, v)), { franse: .9 }));
const hose = ({ z }) => feder(V.mi(HELL, GR, z * .4), { franse: 1 });
const steiss = ({ z }) => feder(V.mi(BAUCH, HELL, z), { franse: .9 });
const buerzel = ({ z }) => grau(z, { breit: .26, franse: .7 });
const F = { hand: [66, 61, 55], handsaum: [104, 98, 88], arm: [72, 67, 60], armsaum: [136, 130, 118], schirm: [68, 63, 57], schirmsaum: [176, 171, 158], handdecken: [70, 65, 58], grosse: [74, 69, 62], grossesaum: [158, 152, 139], mittlere: [86, 81, 73], kleine: [108, 103, 94], daumen: [62, 57, 52], unter: [182, 176, 164], schwanz: [74, 68, 60], schulter: [GR, V.m(GR, .9)], glatt: 1 };
const G = drossel({ kopffarbe, ruecken, unten, hose, steiss, buerzel, saat: 16,
  ...H, breit: .79, auge: 1.18, iris: [46, 30, 20], pupille: .76, ring: [178, 164, 142],
  schnabelform: { lang: 4.2, hoch: .66, tief: .52, dick: .84, first: 1.6 }, lippe: [130, 96, 70], horn: [44, 38, 36], spitz: [26, 23, 24], schnabelfarbe: (t, hoch, oben) => oben ? V.mi([50, 42, 39], [26, 23, 24], auf(.3, 1, t)) : V.mi([160, 122, 90], [40, 34, 32], auf(.25, .85, t)),
  beinfarbe: [38, 33, 32], lauf: .62, fuss: .80,
  schwanz: 17, schwanzbreit: 1.3, stufe: -.02, flz: .95, hand: .80, spann: 24.5 * 27 / 14.5, vh: { nick: H.nick, lied: "fein", flink: 2.3, fluegelzucken: 2, schwanzzucken: 2, bogenflug: .2 }, gewichte: { schauen: 7, huepfen: .2, picken: .1, singen: .5 } }, kleid);
G.fl.buerzelAr = 10; zurichten(G);
return { name: "Grauschnäpper", laenge_cm: 14.5, spannweite_cm: 24.5, mcm: 1.1034, ...G, glsl: gefieder(F) };
};
