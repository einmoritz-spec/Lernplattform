/* Farben der Kopffedern, x und y vom Auge aus in cm */
"use strict";
const { klemm, mi, auf, V } = require("./rechnen.js");
function kopffarbe(p, n, A, z, r) {
  const x = p[0] - A.ort[0], y = p[1] - A.ort[1], a = Math.hypot(x, y), zuegel = auf(.7, 1.6, x) * auf(1.05, .5, Math.abs(y + .35)) * auf(4.0, 2.6, x) * auf(-.1, .15, Math.abs(p[2]) - .3);
  let c = V.mi([88, 64, 48], [112, 84, 62], z), rand = [164, 126, 92], randb = .22, typ = 1, mc = [62, 44, 34], w = 1.2, franse = .7, breit = .30;
  const kinn = auf(-1.5, -2.5, y + .12 * x) * auf(-2.5, .5, x); c = V.mi(c, z < .6 ? [216, 200, 172] : [140, 112, 86], kinn * .9);
  /* dunkler Strich über und hinter dem Auge */ const strich = Math.max(auf(.42, .1, Math.abs(y - .92 - .04 * x)) * auf(-3.6, -1.2, x) * auf(2.4, 1.2, x), auf(.75, .2, Math.abs(y + .25 - .12 * x)) * auf(-3.6, -2.4, x) * auf(-.4, -1, x)); c = V.mi(c, [52, 37, 29], strich * .85); if (strich > .4) { randb = .05; }
  /* heller Überaugenstreif darüber */ const ueber = auf(.4, .1, Math.abs(y - 1.6 - .05 * x)) * auf(-3.5, -1.5, x) * auf(2.6, 1.4, x); c = V.mi(c, [168, 136, 104], ueber * .5);
  if (a < 1.35) { c = V.mi([128, 118, 106], c, auf(.9, 1.35, a) * .8 + strich * .5); randb = .05; typ = 0; }
  c = V.mi(c, [162, 156, 148], zuegel * .9); if (zuegel > .4) { typ = 0; randb = 0; franse = .9; breit = .2; }
  return { c, rand, randb, typ, mc, w, franse, breit, heb: .25, kehle: kinn };
}
module.exports = { kopffarbe };
