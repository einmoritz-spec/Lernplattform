/* Wasserralle */
"use strict";
const ufer = require("./_ufer.js");
/* Schwanz kurz, Hinterende höher und runder: sonst stehen die Federn über dem Schwanzansatz als Zacken vom Rücken ab */
const alt = A => { A.schwanz.laengen = [4.6, 4.3, 3.9, 3.4, 3.0]; A.kette[0][1] -= .6; A.kette[0][2] = 1.6; A.kette[1][2] = 3.4; };
/* Oberseite olivbraun mit schwarzer Mitte */
const feder = (g, i, n, seite) => seite === "o" && /^(GD|MD|KD|SF|TF|AS)$/.test(g) ? { c: (t, x) => Math.abs(x) < .5 ? "#21180f" : "#6f5432" } : null;
function farbe(w, f) {
  if (w.kopf > .5 || w.bein > .3) return {};
  const glatt = c => ({ c, typ: 0, mc: null, rand: null, randb: 0 });
  /* Unterschwanz weißlich */
  if (w.u < .9 && w.v < -.1) return glatt([224, 212, 186]);
  /* Flanken schwarzweiß quer gebändert, bis unter den Flügel */
  if (w.u > .7 && w.u < 3.5 && w.v < .3 && w.v > -.8) return glatt(Math.sin(w.x * 4.6 + w.v * 1.2) > .25 ? [222, 220, 212] : [30, 28, 28]);
  if (w.u < 5.6 && w.v > .15) return { c: w.z > .5 ? [106, 82, 48] : [88, 66, 38], typ: 1, mc: [28, 20, 12], w: 1.6, rand: null, randb: 0 };
  return {};
}
/* Schnabel rot, First dunkler */
const schnabelfarbe = (t, hoch, oben) => oben && hoch > .72 ? [112, 48, 38] : [198 - 70 * Math.max(0, t - .7), 56, 38];
/* hochgestelltes kurzes Schwänzchen: dunkle Federn mit braunem Rand, darunter weißliche */
const reihen = ({ am, s }) => { const [x, y, r] = am(0); return [-2, -1, 0, 1, 2].flatMap(i => [[.95, .2, 4.0, [58, 44, 28]], [.7, -.5, 3.2, [214, 204, 180]]].map(([w, dy, l, c]) => [[x - r * .6, y + r * .5 + dy, i * .28], { d: [-Math.cos(w), Math.sin(w), i * .08], n: [Math.sin(w), Math.cos(w), i * .3], L: (l - Math.abs(i) * .35) * s, fall: 0, f: { c, typ: 0, randb: 0, franse: .6, breit: .24, heb: .05, kehle: 0 } }])); };
module.exports = kleid => ({ name: "Wasserralle", laenge_cm: 25, spannweite_cm: 42, ...ufer({ id: "wasserralle", kleid, typ: "wat", alt, schwanzwinkel: -12, feder, farbe, reihen, schnabelfarbe, gewichte: { schreiten: 5, picken: 3, strecken: .3 }, vh: { schlag: 5.5, pick: { n: 4 }, gang: { schritt: 5.5, dauer: .28 } } }) });
