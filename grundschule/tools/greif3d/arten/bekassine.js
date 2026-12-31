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
  if (w.u > .8 && w.u < 4.3 && w.v < .3) return { c: Math.sin(w.x * 5.2 + w.v * 1.5) > .1 ? [66, 49, 34] : [222, 212, 190], typ: 0, mc: null, rand: null, randb: 0 };
  return { c: [f.c[0] * .91, f.c[1] * .89, f.c[2] * .93] };
}
/* Flügeldecken gedeckt braun mit dunkler Mitte */
const feder = (g, i, n, seite) => seite === "o" && /^(GD|MD|KD)$/.test(g) ? { c: (t, x) => Math.abs(x) < .45 ? "#2a1c10" : Math.sin(t * 18) > .6 ? "#a68a5c" : "#66492a" } : null;
module.exports = kleid => ({ name: "Bekassine", laenge_cm: 26, spannweite_cm: 46, ...ufer({ id: "bekassine", kleid, typ: "wat", alt, farbe, feder, gewichte: { picken: 5, schreiten: 2, strecken: .3, schlafen: .8 }, vh: { pick: { winkel: -.95, takt: .7, n: 8, tief: .6, hoch: 1.0, stiche: 3, nick: .55, steil: .5 }, gang: { schritt: 4, dauer: .36, g: .8 } } }) });
