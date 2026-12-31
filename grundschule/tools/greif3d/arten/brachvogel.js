/* Großer Brachvogel */
"use strict";
const ufer = require("./_ufer.js");
/* Schnabelansatz vor den Schädel schieben, sonst bleibt ringsum kahle Haut (dunkler Fleck über dem Schnabel); die Länge bleibt außen gleich */
const ansatz = A => { const b = A.schnabel, d = .98 - b.ort[0]; if (d > 0) { b.laenge -= d * A.kette.at(-1)[2]; b.ort[0] = .98; } };
/* Deck-, Schulter- und Schirmfedern: braun mit dunkler Mitte, nur kleine helle Kerben am Rand statt heller Säume */
const deck = (rand, kerbe, dunkel) => (g, i, n, seite) => seite === "o" && /^(GD|MD|KD|SF|TF)$/.test(g) ? { c: (t, x) => Math.abs(x) < .5 && (g !== "TF" || Math.sin(t * 24) < .6) ? dunkel : Math.sin(t * 20 + Math.abs(x)) > .55 ? kerbe : rand } : null;
/* Kleingefieder etwas brauner, weniger gelb; Bauch bleibt weißlich */
const braun = c => c[0] - c[2] > 30 ? [c[0] * .94, c[1] * .93, c[2] * .95] : c;
module.exports = kleid => ({ name: "Großer Brachvogel", laenge_cm: 55, spannweite_cm: 95, ...ufer({ id: "brachvogel", kleid, typ: "wat", alt: ansatz, halsflug: .8, hebung: .22,
  feder: deck("#7d6647", "#a89372", "#37291c"), farbe: (w, f) => ({ c: braun(f.c), rand: f.rand && braun(f.rand) }),
  vh: { schlag: 3.4, segeln: .3, pick: { takt: .8, tief: 3.2, stiche: 2, steil: .62 }, gang: { schritt: 9, dauer: .5 } } }) });
