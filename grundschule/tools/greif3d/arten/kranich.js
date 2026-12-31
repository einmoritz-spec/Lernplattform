/* Kranich */
"use strict";
const ufer = require("./_ufer.js");
/* die Schleppe: buschige, zerschlissene Schirmfedern fallen über den Schwanz, außen dunkel, obenauf graue mit dunkler Spitze */
function reihen({ feld, s }) {
  const E = [], grau = [124, 128, 137], schwarz = [[22, 23, 27], [32, 33, 38], [26, 27, 31]];
  for (const q of [1, -1]) for (let k = 0; k < 80; k++) {
    const z = a => (k * a + (q > 0 ? 0 : .31)) % 1, xc = -8 - z(.618) * 14, x = xc * s, y = (63.5 + z(.414) * 7 + (xc + 9) * .2) * s;
    let w = 9; while (w > 0 && feld([x, y, q * w]) > 0) w -= .05; const o = Math.max(w, .8) + .5 + z(.73) * .5;
    /* vorn grau wie der Flügel, nach hinten weich ins Schwarze */
    const t = Math.max(0, Math.min(1, (-9.5 - xc) / 7 + (z(.414) - .5) * .5)), c = grau.map((g, i) => g + (schwarz[k % 3][i] - g) * t * t * (3 - 2 * t));
    const a = (196 + z(.29) * 24) * Math.PI / 180;
    E.push([[x, y, q * o], { d: [Math.cos(a), Math.sin(a), q * (z(.87) - .5) * .18], n: [-.15, .75, q * .65], L: 6 + t * 4.5 + z(.53) * 2.3, fall: .42 + z(.91) * .28, f: { typ: 0, c, rand: schwarz[k % 3], randb: t < .9 ? .3 : 0, breit: .15 + z(.37) * .06, franse: .55, heb: .08 } }]);
  }
  return E;
}
/* Kopfzeichnung mit glatten Kanten; zur Brutzeit nur zart braun */
const farbe = kleid => (w, f) => {
  const r = w.kopf > .4 || w.u > 6 ? { franse: .15, breit: .36, heb: .02 } : {}, y = .3 * f.c[0] + .59 * f.c[1] + .11 * f.c[2];
  if (kleid === "pracht" && w.u < 6 && f.c[0] - f.c[2] > 8) r.c = f.c.map((x, i) => x * .4 + y * [.98, 1, 1.03][i] * .6);
  return r;
};
module.exports = kleid => ({ name: "Kranich", laenge_cm: 115, spannweite_cm: 210, ...ufer({ id: "kranich", kleid, typ: "storch", sk: { HALS_LANG: false }, reihen, farbe: farbe(kleid), vh: { schlaf: { hh: -3.5 }, rufen: { offen: .3, n: 4 } },
  feder: (g, i, n, seite) => seite !== "o" ? null : g === "TF" ? { c: t => { const u = Math.max(0, Math.min(1, (t - .15) / .55)); return "#" + [128, 132, 139].map((g, i) => Math.round(g + ([34, 35, 40][i] - g) * u).toString(16).padStart(2, "0")).join(""); } } : kleid === "pracht" && /^(SF|KD|MD|GD)$/.test(g) ? { c: i % 2 ? "#938e88" : "#98948f", saum: ["#a5a29e", .06] } : null }) });
