/* Höckerschwan. Gerüst in _schwaene.js. Hals in sanftem S, Schnabel orange und nach unten gerichtet, schwarzer Höcker, schwarzer Zügel und Nagel. */
"use strict";
const { V, auf } = require("../rechnen.js"), schwan = require("./_schwaene.js");
const SW = [30, 27, 27], ORANGE = [224, 96, 34];
module.exports = kleid => schwan({
  name: "Höckerschwan", spannweite_cm: 220, saat: 11, kopfmitte: [12.0, 37.3], kopfneig: -.40, warm: [234, 220, 192], kopf: .64,
  hals: { ta: [-.36, 1], th: [.82, .57], griff: .40 },
  schnabelform: { x: 9.0, lang: 6.8, ab: 9.5, kante: [[0, -.05], [.35, -.55], [.75, -.95], [1, -1.2]], oben: [[0, 2.35], [.2, 1.95], [.45, 1.25], [.7, .85], [.88, .66], [1, .45]], unten: [[0, 1.1], [.3, .8], [.7, .52], [1, .34]], breit: [[0, 1.5], [.35, 1.3], [.7, 1.25], [1, 1.15]] },
  /* schwarz: Grund, Saum an der Schneide, Nasenloch, Nagel */
  schnabelfarbe: ({ t, h, w, oben }) => !oben ? (t > .75 ? SW : [120, 52, 30]) : t > .88 && w < .5 || t < .19 || h < .10 || t < .2 + .2 * auf(.55, 1, h) || Math.hypot((t - .46) / .09, (h - .58) / .16) < 1 ? SW : V.mi(ORANGE, [208, 66, 36], auf(.5, .9, t)),
  kuppeln: [{ m: [10.15, 34.2, 0], r: [1.3, 1.05, .95], w: .1, farbe: SW }],
  /* Zügel: schwarzes Dreieck vom Auge zum Schnabelansatz */
  zuegel: (x, y, l) => x > -.3 && y < .25 + .45 * auf(1, 2.6, x) && y > -.35 - .72 * auf(-.2, 2.2, x) ? SW : null,
  extra: { flhoch: 1.45, hh: [[-5, 1.6], [-3, 2.5], [-1, 3.3], [1, 3.8], [3, 4.3], [6, 5.0], [9, 5.8], [14, 6.3], [18, 5.4], [22, 3.2], [27, 1.0], [40, .6]] },
}, kleid);
