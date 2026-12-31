/* Silberreiher */
"use strict";
const ufer = require("./_ufer.js");
/* Prachtkleid: lange zarte Schmuckfedern vom Rücken über den Schwanz hinaus */
function reihen({ feld, am }) {
  const E = [];
  for (let k = 0; k < 190; k++) {
    const z = a => (k * a) % 1, u = .2 + z(.618) * 3.2, w = (z(.414) - .5) * 2.4, a = am(Math.max(0, u - .2)), b = am(u + .2), c = am(u), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-t[1] * Math.cos(w), t[0] * Math.cos(w), Math.sin(w)];
    let r = 0; while (r < 12 && feld([c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r]) < 0) r += .05; r += .7 + z(.87) * .7;
    /* jede dritte setzt weiter hinten an und verlängert den Schleier über den Schwanz hinaus */
    const d = [-t[0], -t[1] - .1 + z(.73) * .24, Math.sin(w) * .12], weit = k % 3 ? 0 : 3 + z(.29) * 4;
    E.push([[c[0] + n[0] * r + d[0] * weit, c[1] + n[1] * r + d[1] * weit - weit * weit * .03, n[2] * r], { d: [d[0], d[1] - weit * .04, d[2]], n, L: 11 + z(.29) * 1.8, fall: .14 + z(.51) * .18, f: { typ: 0, randb: 0, c: [236, 235, 229], breit: .026, franse: .9, heb: .05 } }]);
  }
  return E;
}
module.exports = kleid => ({ name: "Silberreiher", laenge_cm: 95, spannweite_cm: 155, ...ufer({ id: "silberreiher", kleid, typ: "reiher", sk: { HALS_LANG: false }, halsflug: .3, hebung: .8, vh: { schlaf: { hh: -4 }, lauern: { g: 2.6, vor: .74, hoch: .28 } },
  ...(kleid === "pracht" ? { reihen, schnabelfarbe: (t, h) => t < .1 ? [176, 150, 60] : [34, 32, 32] } : {}) }) });
