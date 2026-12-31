/* Farben der Kopffedern, x und y vom Auge aus in cm */
"use strict";
const { klemm, mi, auf, V } = require("./rechnen.js");
function kopffarbe(p, n, A, z, r) {
  const x = p[0] - A.ort[0], y = p[1] - A.ort[1], a = Math.hypot(x, y), q = Math.abs(p[2]);
  /* kühles Schokobraun, fein gestrichelt: dunkler Schaft, wenig hellerer Rand */
  let c = V.mi([87, 67, 57], [132, 107, 90], z * z), rand = V.mi([120, 101, 86], [148, 127, 108], z * z), randb = z > .7 ? .10 : 0, typ = 1, mc = [58, 43, 37], w = 1.3, franse = .92, breit = .19, heb = .16;
  c = V.mi(c, [146, 116, 94], auf(.45, .75, r) * auf(.35, .8, z) * .6);
  /* Zügel: grauweiße Borstenfedern zwischen Auge und Schnabel, unter dem Auge auslaufend */
  const zuegel = auf(.3, 1.3, x) * auf(.70, -.25, y + .06 * x + (z - .5) * .9) * auf(-2.0, -1.5, y), wange = auf(-1.0, .2, x) * auf(-.4, -.8, y) * auf(-2.0, -1.4, y);
  const kinn = auf(-1.7, -2.3, y) * auf(-2.6, .2, x + .3 * y + 1); c = V.mi(c, z < .42 ? [168, 152, 132] : z < .7 ? [128, 108, 90] : [92, 72, 60], kinn * .9); if (kinn > .4) { randb = 0; typ = z < .42 ? 0 : 1; breit = .15; }
  /* dunkler Strich über und hinter dem Auge */ const strich = Math.max(auf(.42, .1, Math.abs(y - .85 - .03 * x)) * auf(-3.4, -1.2, x) * auf(1.7, .9, x), auf(.75, .3, Math.abs(y - .15 - .12 * x)) * auf(-4.2, -2.4, x) * auf(-.4, -.8, x)); c = V.mi(c, [50, 37, 31], strich * .9); if (strich > .3) randb = 0;
  /* heller Überaugenstreif */ const ueber = auf(.45, .1, Math.abs(y - 1.55 - .02 * x)) * auf(-3.5, -1.5, x) * auf(3, 1.8, x); c = V.mi(c, [150, 122, 100], ueber * .4);
  const hof = auf(1.45, 1.0, a) * (1 - strich); c = V.mi(c, [120, 110, 102], hof * .7); if (hof > .3) { typ = 0; randb = 0; }
  const hell = Math.max(zuegel, wange * .5); c = V.mi(c, V.mi([92, 83, 77], V.mi([134, 126, 119], [174, 166, 157], auf(1.4, 3, x)), z * (.6 + .4 * auf(.6, -.4, y))), hell * .85); if (hell > .35) { typ = 0; randb = 0; franse = .95; breit = .17; heb = .15; }
  /* Stirn: helle Ansätze an der Wachshaut */ const stirn = auf(2.5, 3.1, x) * auf(.3, .8, y); c = V.mi(c, [176, 160, 146], stirn * (z > .5 ? .7 : .15));
  /* Fotos kühler: Rot herausnehmen */ const kuehl = c => { const k = klemm((c[0] - c[2]) / c[0] * 3.2); return [c[0] * (1 - .05 * k), c[1] * (1 + .035 * k), c[2] * (1 + .07 * k)]; }; c = kuehl(c); rand = kuehl(rand); mc = kuehl(mc);
  return { c, rand, randb, typ, mc, w, franse, breit, heb, kehle: kinn };
}
module.exports = { kopffarbe };
