/* Bekassine */
"use strict";
const ufer = require("./_ufer.js");
/* Schnabelansatz vor den Schädel; keine großen Schulterfedern, damit die vier hellen Längsstreifen des Rückens klar im Kleingefieder liegen */
const alt = A => { const b = A.schnabel, d = .98 - b.ort[0]; if (d > 0) { b.laenge -= d * A.kette.at(-1)[2]; b.ort[0] = .98; } A.fluegel.schulterfedern = 0; };
const glatt = c => ({ c, typ: 0, mc: null, rand: null, randb: 0 });
function farbe(w, f) {
  if (w.bein > .3) return {};
  if (w.kopf > .5 || w.u > 5) return { c: [f.c[0] * .86, f.c[1] * .83, f.c[2] * .89] };
  const phi = Math.acos(Math.max(-1, Math.min(1, w.v)));
  /* Rücken: je Seite zwei helle Streifen, dazwischen schwarzbraun mit rostbraunen Flecken */
  if (w.u > .7 && phi < 1.15) return phi > .2 && phi < .42 || phi > .78 && phi < 1.02 ? glatt([196, 166, 112]) : { c: w.z > .72 ? [128, 84, 44] : [52, 34, 20], typ: 0, mc: null, rand: null, randb: 0 };
  /* Bauch weiß, Flanken kräftig quer gebändert */
  if (w.u > .8 && w.u < 4.6 && w.v < -.62) return glatt([230, 226, 216]);
  if (w.u > .8 && w.u < 4.3 && w.v < .3) return glatt([222, 212, 190]);
  return { c: [f.c[0] * .91, f.c[1] * .89, f.c[2] * .93] };
}
/* Schwanz: glatte orangerote Binde vor dem hellen Ende */
const schwanz = t => t > .9 ? "#d8cbb0" : t > .84 ? "#2e2015" : t > .6 ? "#a65a30" : "#3a281a";
/* Flügeldecken gedeckt braun mit dunkler Mitte */
const feder = (g, i, n, seite) => g === "ST" ? { c: schwanz } : seite === "o" && /^(GD|MD|KD)$/.test(g) ? { c: (t, x) => Math.abs(x) < .45 ? "#2a1c10" : Math.sin(t * 18) > .6 ? "#a68a5c" : "#66492a" } : null;
/* Flankenbinden: je Binde eine senkrechte Reihe kleiner Federn auf dem Grundton, so bleiben sie klar */
const binden = ({ feld, normal, am, s }) => { const Q = []; for (let u = 1.0; u <= 3.9; u += .36) for (let k = 0; k <= 13; k++) for (const q of [1, -1]) { const w = -.72 + k * (.2 + .72) / 13, [x, y] = am(u + .1 * w + .07 * (k % 4 < 2 ? 1 : -1)), d = [0, Math.sin(w), q * Math.cos(w)]; let h = 12, p; do { h -= .05; p = [x, y + d[1] * h, d[2] * h]; } while (h > 0 && feld(p) > 0); const n = normal(p); Q.push([[p[0] + n[0] * .2, p[1] + n[1] * .2, p[2] + n[2] * .2], { d: [-.4, -Math.cos(w), q * Math.sin(w)], n, L: .6 * s, fall: 0, f: { c: [84, 62, 42], typ: 0, randb: 0, franse: .7, breit: .24, heb: .03, kehle: 0 } }]); } return Q; };
module.exports = kleid => ({ name: "Bekassine", laenge_cm: 26, spannweite_cm: 46, ...ufer({ id: "bekassine", kleid, typ: "wat", alt, oberschwanz: "#5a3c22", buerzelruhe: "#3a2817", farbe, feder, reihen: binden, gewichte: { picken: 5, schreiten: 2, strecken: .3, schlafen: .8 }, vh: { pick: { winkel: -1.0, takt: .7, n: 8, tief: .6, hoch: 1.0, stiche: 3, nick: .4, steil: .25 }, gang: { schritt: 4, dauer: .36, g: .8 } } }) });
