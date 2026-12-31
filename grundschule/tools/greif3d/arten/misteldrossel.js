/* Misteldrossel: größte heimische Drossel, Körper der Amsel, aufrechter, langer Schwanz. Kühl graubraun, unten rahmweiß mit großen runden schwarzen Tropfen
   bis zum Bauch, helle Zügel und Augenring, helle Säume am Flügel, weiße Schwanzecken, weiße Unterflügel */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bauen, feder } = require("./amsel.js");
module.exports = kleid => {
const BR = [96, 85, 68], BRD = [78, 69, 56], WS = [240, 236, 224], GELB = [226, 205, 162], FL = [38, 32, 27];
const br = z => V.mi(BR, BRD, z), f = (c, ex = {}) => feder(c, { randb: .06, rand: V.mi(c, [160, 146, 118], .45), franse: .8, ...ex });
const tr = (c, z, p, ex = {}) => feder(c, { typ: z < p ? 3 : 0, mc: V.mi(FL, c, z * .12), breit: .42, franse: .5, ...ex });
const kopffarbe = ({ x, y, z, r }) => {
  const yy = y + (r - .5) * .4, xx = x + (r - .5) * .3;
  if (Math.hypot(x, y * 1.05) < 1.02) return feder(V.mi([214, 208, 190], [184, 176, 156], z), { breit: .12, franse: .7 });
  /* heller Zügel zwischen Auge und Schnabel */
  if (x > .7 && y > -1.0 && y < .55) return feder(V.mi([212, 204, 184], br(z), z * z), { breit: .15, franse: .8 });
  if (yy < -1.6 - .25 * Math.max(0, -xx) && x > -3.6) {
    const bart = Math.abs(yy - (-2.8 + .42 * xx)) < .27 && x > -2.4 && x < 1.2;
    if (bart) return feder(V.mi(FL, [92, 80, 64], z), { franse: .7, breit: .2, typ: 0 });
    return tr(V.mi(WS, [228, 220, 200], z), z, yy < -2.5 ? .45 : .06, { breit: .22, kehle: auf(-2.0, -2.8, y) });
  }
  /* Wange hell mit dunklem Fleck hinten an den Ohrdecken */
  const e = Math.hypot((xx + 1.6) / 1.9, (yy + .75) / 1.15);
  if (e < 1.2 && y < .25) { const fleck = Math.hypot((xx + 3.0) / .65, (yy + 1.0) / .9) < 1; return feder(fleck ? V.mi([70, 60, 48], br(z), z * .5) : V.mi([204, 196, 174], [150, 138, 116], z * z), { typ: !fleck && z < .3 ? 1 : 0, mc: FL, w: 2.0, breit: .17 }); }
  return feder(br(z), { breit: .19, franse: .8 });
};
const unten = ({ u, v, z, r }) => {
  const brust = auf(2.2, 4.0, u + (r - .5)), seite = auf(-.75, -.2, v), bauch = 1 - auf(.8, 2.4, u + (r - .5));
  const c = V.mi(V.mi(WS, [232, 228, 214], z), GELB, Math.max(brust * .6, seite * .8) * (1 - bauch) * (.6 + .4 * z));
  return tr(V.mi(c, [162, 144, 112], auf(-.3, .15, v) * .6), z, mi(mi(.45, .52, brust), .05, bauch), { breit: mi(.46, .38, auf(5.0, 6.5, u)), kehle: auf(5.6, 6.6, u) });
};
const S = {
  kopffarbe, unten, vh: { lied: "floete", flink: 1.8, schlag: 8.5, bogenflug: .6, bogentakt: .85, huepf: { weit: [13, 26] } },
  ruecken: ({ z }) => f(br(z)), hose: ({ z }) => f(V.mi([220, 208, 178], [192, 178, 150], z), { franse: 1 }), steiss: ({ z, r }) => tr(V.mi(WS, [224, 218, 200], z), r, .12, { franse: .8 }), buerzel: ({ z }) => f(V.mi([126, 108, 80], br(z), z), { franse: .6 }),
  iris: [48, 30, 18], pupille: .68, ring: [222, 212, 190], ringaussen: [180, 168, 144], ringbreit: .4, auge: .96, augeextra: { glanz: .8 },
  schnabelfarbe: (t, h, oben) => oben ? V.mi([104, 86, 66], [46, 40, 36], auf(.1, .55, t)) : V.mi([222, 182, 114], [74, 60, 48], auf(.6, .95, t)),
  lippe: [208, 170, 108], rachen: [218, 160, 88], beinfarbe: [180, 144, 112],
  dreh: 5, kopf: 1.08, kopfmitte: [11.2, 28.6], breit: 1.02, schnabelform: { lang: 4.5, hoch: .9, tief: .68, dick: .78, first: 1.7, kinn: 1.2, haken: .16 },
  schwanz: 20, schwanzbreit: 1.8, stufe: .04, flz: .77, hand: .76, lauf: .95
};
const F = { hand: [60, 52, 42], handS: [160, 148, 122], arm: [66, 58, 46], armS: [170, 156, 128], schirm: [70, 60, 48], schirmS: [190, 178, 148], deck: [64, 56, 44], deckS: [178, 164, 134], deckT: [218, 208, 180], klein: [92, 82, 65], buerzel: [126, 108, 80], unter: [244, 242, 234], schwinge: [182, 176, 164], schwanz: [86, 76, 62], schwanzS: [128, 116, 96], ecke: [236, 233, 224] };
return bauen({ name: "Misteldrossel", laenge_cm: 27.5, spannweite_cm: 45, saat: 24, S, F }, kleid);
};
