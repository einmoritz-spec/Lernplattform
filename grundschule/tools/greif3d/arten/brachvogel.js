/* Großer Brachvogel */
"use strict";
const ufer = require("./_ufer.js");
/* Schnabelansatz vor den Schädel schieben, sonst bleibt ringsum kahle Haut (dunkler Fleck über dem Schnabel); die Länge bleibt außen gleich */
const ansatz = A => { const b = A.schnabel, d = .98 - b.ort[0]; if (d > 0) { b.laenge -= d * A.kette.at(-1)[2]; b.ort[0] = .98; } };
/* Deck-, Schulter- und Schirmfedern: braun mit dunkler Mitte, nur kleine helle Kerben am Rand statt heller Säume */
const deck = (rand, kerbe, dunkel) => (g, i, n, seite) => seite === "o" && /^(GD|MD|KD|SF|TF)$/.test(g) ? { c: (t, x) => Math.abs(x) < .5 && (g !== "TF" || Math.sin(t * 24) < .6) ? dunkel : Math.sin(t * 20 + Math.abs(x)) > .55 ? kerbe : rand } : null;
/* Kleingefieder etwas brauner, weniger gelb; Bauch bleibt weißlich */
const braun = c => c[0] - c[2] > 30 ? [c[0] * .94, c[1] * .93, c[2] * .95] : c;
/* weißer Keil auf Unterrücken und Bürzel: nur im Flug zu sehen, im Stehen decken ihn die Flügel */
const keil = w => !w.bein && w.kopf < .1 && w.u > .5 && w.u < 2.8 && w.v > .66 - .12 * Math.max(0, 1.6 - w.u);
const farbe = (w, f) => keil(w) ? { c: [228, 224, 214], typ: 0, rand: null, randb: 0 } : { c: braun(f.c), rand: f.rand && braun(f.rand) };
module.exports = kleid => ({ name: "Großer Brachvogel", laenge_cm: 55, spannweite_cm: 95, ...ufer({ id: "brachvogel", kleid, typ: "wat", alt: ansatz, halsflug: .8, hebung: .22, oberschwanz: "#8c785a", buerzelruhe: "#5a4730",
  feder: deck("#7d6647", "#a89372", "#37291c"), farbe,
  vh: { schlag: 3.4, segeln: .3, pick: { winkel: -1.1, takt: .8, tief: 3.0, stiche: 2, steil: .35, nick: .7 }, gang: { schritt: 9, dauer: .5 } } }) });
