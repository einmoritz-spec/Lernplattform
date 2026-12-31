/* Löffler */
"use strict";
const ufer = require("./_ufer.js");
/* Löffel: vorn flach und deutlich breit, davor schmal eingezogen */
const alt = A => { A.schnabel.form = [[0, 1.2, -1, 1.1, -.2], [.2, .7, -.6, .85, -.1], [.5, .42, -.36, .66, 0], [.68, .32, -.28, .9, 0], [.78, .28, -.24, 2.6, 0], [.88, .3, -.26, 3.9, 0], [.96, .24, -.21, 3.3, 0], [1, .05, -.05, 1.1, 0]]; };
/* Schopf im Nacken */
const schmuck = [[.66, 205, 11, -.2, .14], [.46, 214, 10, -.2, .06], [.78, 198, 9, -.2, .06], [.3, 220, 8, -.16, .16]].map(([y, winkel, lang, auf, z]) => ({ x: -.62, y, z, winkel, lang, auf, breit: .07, c: [232, 224, 200] }));
/* Brustring nur zart */
const farbe = (w, f) => w.kopf < .3 && f.c[0] > 150 && f.c[2] < f.c[0] * .75 ? { c: [232, 214, 165], mc: [232, 214, 165], rand: null, randb: 0 } : {};
module.exports = kleid => ({ name: "Löffler", laenge_cm: 86, spannweite_cm: 125, ...ufer({ id: "loeffler", kleid, typ: "storch", sk: { HALS_LANG: false }, alt, schmuck, farbe, vh: { schlaf: { hh: -2.6 }, schlag: 2.6, pick: { winkel: -1.0, saebeln: .6, takt: .7, n: 7, g: 5 } } }) });
