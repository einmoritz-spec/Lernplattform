/* Kranich */
"use strict";
const ufer = require("./_ufer.js");
/* die Schleppe: buschige, zerschlissene Schirmfedern fallen über den Schwanz, außen dunkel, obenauf graue mit dunkler Spitze */
function reihen({ feld, s }) {
  const E = [], farben = [[30, 31, 35], [44, 46, 51], [36, 37, 42], [80, 84, 92], [28, 29, 33]];
  for (const q of [1, -1]) for (let k = 0; k < 66; k++) {
    const z = a => (k * a + (q > 0 ? 0 : .31)) % 1, x = (-9 - z(.618) * 13) * s, y = (63.5 + z(.414) * 7 + (x / s + 9) * .2) * s;
    let w = 9; while (w > 0 && feld([x, y, q * w]) > 0) w -= .05; const o = Math.max(w, .8) + .5 + z(.73) * .5;
    const a = (200 + z(.29) * 26) * Math.PI / 180, hell = z(.414) > .62 && z(.618) < .6;
    E.push([[x, y, q * o], { d: [Math.cos(a), Math.sin(a), q * (z(.87) - .5) * .22], n: [-.25, .7, q * .7], L: 9 + z(.53) * 3.8, fall: .24 + z(.91) * .34, f: { typ: 0, randb: 0, c: hell ? farben[3] : farben[k % 3], breit: .13 + z(.37) * .06, franse: .75, heb: .06 } }]);
  }
  return E;
}
module.exports = kleid => ({ name: "Kranich", laenge_cm: 115, spannweite_cm: 210, ...ufer({ id: "kranich", kleid, typ: "storch", reihen, vh: { schlaf: { hh: -3.5 }, rufen: { offen: .3, n: 4 } },
  feder: (g, i, n, seite) => g === "TF" && seite === "o" ? { c: t => t < .35 ? "#80848b" : "#2a2b30" } : null }) });
