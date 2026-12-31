/* Silberreiher */
"use strict";
const ufer = require("./_ufer.js");
/* Prachtkleid: lange zarte Schmuckfedern vom Rücken über den Schwanz hinaus */
function reihen({ feld, am }) {
  const E = [];
  for (let k = 0; k < 150; k++) {
    const z = a => (k * a) % 1, u = .5 + z(.618) * 3.3, w = (z(.414) - .5) * 2.4, a = am(u - .2), b = am(u + .2), c = am(u), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-t[1] * Math.cos(w), t[0] * Math.cos(w), Math.sin(w)];
    let r = 0; while (r < 12 && feld([c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r]) < 0) r += .05; r += .7 + z(.87) * .5;
    E.push([[c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r], { d: [-t[0], -t[1] - .04 + z(.73) * .2, Math.sin(w) * .1], n, L: 10 + z(.29) * 2.8, fall: .12 + z(.51) * .14, f: { typ: 0, randb: 0, c: [234, 233, 226], breit: .045, franse: .9, heb: .03 } }]);
  }
  return E;
}
module.exports = kleid => ({ name: "Silberreiher", laenge_cm: 95, spannweite_cm: 155, ...ufer({ id: "silberreiher", kleid, typ: "reiher", halsflug: .3, hebung: .8, vh: { schlaf: { hh: -4 }, lauern: { g: 2.6, vor: .74, hoch: .28 } },
  ...(kleid === "pracht" ? { reihen, schnabelfarbe: (t, h) => t < .1 ? [176, 150, 60] : [34, 32, 32] } : {}) }) });
