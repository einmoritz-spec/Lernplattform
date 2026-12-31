/* Singschwan. Gerüst in _schwaene.js. Hals gerade und aufrecht, keilförmiger Kopf waagerecht, langer Schnabel: gelber Keil vom Grund bis unters Nasenloch, Spitze schwarz. Flacherer Rücken als beim Höckerschwan, ruft oft. */
"use strict";
const { V, auf, mi } = require("../rechnen.js"), schwan = require("./_schwaene.js");
const SW = [28, 27, 28], GELB = [240, 196, 40];
module.exports = kleid => schwan({
  name: "Singschwan", spannweite_cm: 230, saat: 23, kopfmitte: [12.0, 36.4], kopfneig: -.10, warm: [232, 221, 197],
  hals: { ta: [.06, 1], th: [.50, .87], griff: .36 },
  schnabelform: { x: 9.0, lang: 7.4, ab: 9.3, kante: [[0, .05], [.35, -.45], [.75, -.9], [1, -1.15]], oben: [[0, 2.45], [.25, 1.9], [.55, 1.25], [.8, .82], [1, .5]], unten: [[0, 1.1], [.3, .85], [.7, .55], [1, .35]], breit: [[0, 1.45], [.35, 1.25], [.7, 1.2], [1, 1.1]] },
  /* Gelb läuft unten an der Seite als Spitze weit nach vorn, oben früh schwarz */
  schnabelfarbe: ({ t, h, w, oben }) => oben && t < .66 - .40 * auf(.15, .85, h) && h > .07 ? V.mi(GELB, [226, 168, 30], auf(.2, .6, t) * .7) : SW,
  /* Stirn flach in den Schnabel: Keilkopf */
  kopfkugeln: [{ m: [8.9, 33.5, 0], r: [2.2, 1.25, 1.7], w: -.38, k: 1.3 }],
  /* gelbe nackte Haut vom Schnabel zum Auge */
  zuegel: (x, y, l) => x > .25 && y < .1 + .65 * auf(1, 2.6, x) && y > -.3 - .9 * auf(.2, 2.2, x) ? GELB : null,
  extra: { flhoch: 1.14, schulter: 1.04 },
  gewichte: { rufen: 1.4 }
}, kleid);
