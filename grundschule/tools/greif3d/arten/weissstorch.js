/* Weißstorch */
"use strict";
const ufer = require("./_ufer.js");
/* ruhige Grenze: Schwingen, Schirmfedern und große Decken einheitlich schwarz, darüber geschlossen weiß */
const feder = (g, i, n, seite) => seite === "o" ? g === "GD" && n === 9 ? { c: "#e9e8e4" } : /^(AS|TF|GD|HD)$/.test(g) ? { c: i % 2 ? "#1d1e22" : "#202126" } : /^(MD|KD|SF)$/.test(g) ? { c: i % 2 ? "#e9e8e4" : "#e6e5e1" } : null : null;
/* Brustfedern leicht lang und zottig am Halsansatz */
function reihen({ feld, am }) {
  const E = [];
  for (let k = 0; k < 44; k++) {
    const z = a => (k * a) % 1, u = 4.5 + z(.414) * 1.3, w = (z(.618) - .5) * 2.3, a = am(u - .15), b = am(u + .15), c = am(u), l = Math.hypot(b[0] - a[0], b[1] - a[1]), t = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [t[1] * Math.cos(w), -t[0] * Math.cos(w), Math.sin(w)];
    let r = 0; while (r < 12 && feld([c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r]) < 0) r += .05; r += .12;
    E.push([[c[0] + n[0] * r, c[1] + n[1] * r, n[2] * r], { d: [-t[0] + n[0] * .2, -t[1] - .4, n[2] * .1], n, L: 3.5 + z(.73) * 2.5, fall: .1, f: { typ: 0, randb: 0, c: [232, 231, 226], breit: .09, franse: .8, heb: .12 } }]);
  }
  return E;
}
module.exports = kleid => ({ name: "Weißstorch", laenge_cm: 102, spannweite_cm: 200, ...ufer({ id: "weissstorch", kleid, typ: "storch", sk: { HALS_LANG: false }, feder, reihen,  vh: { schlaf: { hh: -2.6 }, klappern: { g: 1.6 }, rufen: { stumm: 1 } }, gewichte: { rufen: 0 } }) });
