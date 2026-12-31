/* Wasserralle */
"use strict";
const ufer = require("./_ufer.js");
/* Schwanz kurz, Hinterende höher und runder: sonst stehen die Federn über dem Schwanzansatz als Zacken vom Rücken ab */
const alt = A => { A.schwanz.laengen = [4.6, 4.3, 3.9, 3.4, 3.0]; A.kette[0][1] -= .6; A.kette[0][2] = 1.6; A.kette[1][2] = 3.4; };
/* Oberseite goldbraun mit schwarzer Mitte */
const feder = (g, i, n, seite) => seite === "o" && /^(GD|MD|KD|SF|TF|AS)$/.test(g) ? { c: (t, x) => Math.abs(x) < .5 ? "#1c130b" : "#9a733c" } : null;
const glatt = c => ({ c, typ: 0, mc: null, rand: null, randb: 0 });
function farbe(w, f) {
  if (w.bein > .3) return {};
  /* Kopf: goldbrauner Scheitel, schieferblaues Gesicht, dunkler Zügel zwischen Schnabel und Auge */
  if (w.kopf > .5) return w.ky > .42 ? {} : glatt(w.ky > -.02 && w.ky < .3 && w.kx > .5 ? [62, 66, 80] : [100, 116, 138]);
  /* Unterschwanz weißlich */
  if (w.u < .9 && w.v < -.1) return glatt([224, 214, 192]);
  /* Flanken: schmale weiße Querbinden auf Schwarz */
  if (w.u > .7 && w.u < 3.5 && w.v < .3 && w.v > -.8) return glatt([30, 28, 30]);
  if (w.u < 5.6 && w.v > .15) return { c: w.z > .5 ? [150, 112, 60] : [126, 92, 48], typ: 1, mc: [30, 21, 12], w: 1.6, rand: null, randb: 0 };
  if (w.u > 1.5) return glatt(w.z > .5 ? [96, 110, 130] : [90, 104, 124]);
  return {};
}
/* Schnabel rot, First dunkler */
const schnabelfarbe = (t, hoch, oben) => oben && hoch > .72 ? [112, 48, 38] : [198 - 70 * Math.max(0, t - .7), 56, 38];
/* hochgestelltes kurzes Schwänzchen: oben dunkelbraun, unten weißlich */
const schwaenzchen = ({ am, s }) => { const [x, y, r] = am(0); return [-2, -1, 0, 1, 2].flatMap(i => [[.95, .1, 2.7, [52, 38, 24]], [.75, -.3, 2.0, [216, 208, 190]]].map(([w, dy, l, c]) => [[x - r * .6, y + r * .5 + dy, i * .28], { d: [-Math.cos(w), Math.sin(w), i * .08], n: [Math.sin(w), Math.cos(w), i * .3], L: (l - Math.abs(i) * .35) * s, fall: 0, f: { c, typ: 0, randb: 0, franse: .6, breit: .2, heb: .03, kehle: 0 } }])); };
/* Flankenbinden: je Binde eine senkrechte Reihe kleiner Federn auf dem Grundton, so bleiben sie klar */
const binden = ({ feld, normal, am, s }) => { const Q = []; for (let u = 1.0; u <= 3.4; u += 0.36) for (let k = 0; k <= 13; k++) for (const q of [1, -1]) { const w = -1.05 + k * (.22 + 1.05) / 13, [x, y] = am(u + .07 * w), d = [0, Math.sin(w), q * Math.cos(w)]; let h = 12, p; do { h -= .05; p = [x, y + d[1] * h, d[2] * h]; } while (h > 0 && feld(p) > 0); const n = normal(p); Q.push([[p[0] + n[0] * .2, p[1] + n[1] * .2, p[2] + n[2] * .2], { d: [-.18, -Math.cos(w), q * Math.sin(w)], n, L: .7 * s, fall: 0, f: { c: [232, 230, 222], typ: 0, randb: 0, franse: .5, breit: .22, heb: .03, kehle: 0 } }]); } return Q; };
module.exports = kleid => ({ name: "Wasserralle", laenge_cm: 25, spannweite_cm: 42, ...ufer({ id: "wasserralle", kleid, typ: "wat", alt, oberschwanz: "#4a361f", buerzelruhe: "#4a361f", schwanzwinkel: -12, feder, farbe, reihen: A => [...schwaenzchen(A), ...binden(A)], schnabelfarbe, gewichte: { schreiten: 5, picken: 3, strecken: .3 }, vh: { schlag: 5.5, pick: { n: 4 }, gang: { schritt: 5.5, dauer: .28 } } }) });
