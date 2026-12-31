/* Singdrossel: Körper der Amsel, etwas kompakter mit kürzerem Schwanz. Warmbraun, Brust rahmgelb, unten weiß, dunkle Tropfen an der Spitze jeder Brustfeder,
   heller Augenring, gefleckte Wange, dunkler Kehlstreif, helle Spitzenbinden auf dem Flügel, rötliche Beine */
"use strict";
const { mi, auf, V } = require("../rechnen.js"), { bauen, feder } = require("./amsel.js");
module.exports = kleid => {
const BR = [112, 88, 62], BRD = [94, 74, 53], WS = [242, 237, 224], CREME = [224, 194, 142], FL = [52, 36, 26];
const br = z => V.mi(BR, BRD, z), f = (c, ex = {}) => feder(c, { randb: .05, rand: V.mi(c, [160, 126, 84], .4), franse: .8, ...ex });
/* Flecken: Tropfen an der Spitze und spitz zulaufende Schaftkeile gemischt, zusammen wirken sie wie Pfeilspitzen */
const tr = (c, z, p, ex = {}) => feder(c, { typ: z < p * .55 ? 3 : z < p ? 1 : 0, mc: V.mi(FL, c, z * .2), w: 1.45, breit: .31, franse: .6, ...ex });
const kopffarbe = ({ x, y, z, r }) => {
  const yy = y + (r - .5) * .4, xx = x + (r - .5) * .3;
  /* Augenring (Federn), Zügel */
  if (Math.hypot(x, y * 1.05) < .98) return feder(V.mi([200, 178, 140], [164, 140, 104], z), { breit: .12, franse: .7 });
  if (yy < -1.5 - .28 * Math.max(0, -xx) && x > -3.6) {
    const kinnstreif = Math.abs(yy - (-2.75 + .42 * xx)) < .3 && x > -2.6 && x < 1.4;
    if (kinnstreif) return feder(V.mi(FL, [86, 64, 44], z), { franse: .7, breit: .2 });
    return tr(V.mi(WS, [236, 222, 192], z), z, yy < -2.6 ? .42 : 0, { breit: .2, kehle: auf(-2.0, -2.8, y) });
  }
  /* Ohrdecken: hell und dunkel gesprenkelt mit dunklem Saum unten und hinten */
  const e = Math.hypot((xx + 1.8) / 1.7, (yy + .65) / 1.15);
  if (e < 1.2 && y < .5) return feder(e > .82 ? V.mi([96, 70, 46], br(z), z * .6) : V.mi([196, 164, 118], [132, 102, 68], z), { typ: z < .35 ? 1 : 0, mc: FL, w: 2.0, breit: .17, franse: .8 });
  return feder(V.mi(br(z), [152, 118, 80], auf(1.2, .3, Math.abs(y - 1.0)) * .4), { breit: .19, franse: .8 });
};
const unten = ({ u, v, z, r }) => {
  const brust = auf(2.4, 4.2, u + (r - .5)), seite = auf(-.75, -.2, v), bauch = 1 - auf(1.6, 3.4, u + (r - .5));
  const c = V.mi(V.mi(WS, [234, 228, 212], z), CREME, Math.max(brust * .9, seite * .75) * (1 - .6 * bauch) * (.7 + .3 * z));
  const flanke = V.mi(c, [176, 138, 90], auf(-.3, .15, v) * .55);
  return tr(flanke, z, mi(mi(.34, .55, brust), .06, bauch * (1 - seite * .7)), { breit: mi(.28, .36, brust), kehle: auf(5.6, 6.6, u) });
};
const S = {
  kopffarbe, unten, vh: { lied: "strophe", flink: 2, schlag: 11, bogenflug: .3, huepf: { weit: [10, 22], hoch: [4.5, 8.5] }, fluegelzucken: 2 },
  ruecken: ({ z }) => f(br(z)), hose: ({ z }) => f(V.mi([214, 184, 136], [190, 160, 118], z), { franse: 1 }), steiss: ({ z }) => feder(V.mi(WS, [224, 214, 190], z)), buerzel: ({ z }) => f(V.mi([114, 92, 66], br(z), z), { franse: .6 }),
  iris: [52, 30, 18], pupille: .68, ring: [214, 190, 148], ringaussen: [170, 142, 104], ringbreit: .42, auge: 1.02, augeextra: { glanz: .8 },
  schnabelfarbe: (t, h, oben) => oben ? V.mi([96, 74, 56], [50, 40, 34], auf(.1, .6, t)) : V.mi([224, 172, 108], [78, 60, 46], auf(.6, .95, t)),
  lippe: [210, 164, 100], rachen: [220, 156, 84], beinfarbe: [188, 142, 116],
  kopf: 1.2, kopfmitte: [11.0, 28.2], breit: 1.02, schnabelform: { lang: 4.1, hoch: .8, tief: .62, dick: .7, first: 1.7, kinn: 1.2, haken: .14 },
  schwanz: 16.8, schwanzbreit: 1.7, stufe: .03, flz: .74, lauf: .9
};
const F = { hand: [86, 66, 48], handS: [140, 110, 76], arm: [94, 72, 52], armS: [136, 106, 74], schirm: [102, 79, 56], schirmS: [132, 104, 74], deck: [100, 78, 56], deckS: [124, 98, 68], deckT: [204, 170, 118], klein: [108, 85, 60], unter: [224, 164, 92], schwinge: [164, 140, 112], schwanz: [96, 74, 52], schwanzS: [124, 98, 68] };
return bauen({ name: "Singdrossel", laenge_cm: 21, spannweite_cm: 35, saat: 23, S, F }, kleid);
};
