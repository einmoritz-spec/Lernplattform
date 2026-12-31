/* Regenbrachvogel */
"use strict";
const ufer = require("./_ufer.js");
/* Schnabelansatz vor den Schädel schieben, sonst bleibt ringsum kahle Haut (dunkler Fleck über dem Schnabel); die Länge bleibt außen gleich */
const ansatz = A => { const b = A.schnabel, d = .98 - b.ort[0]; if (d > 0) { b.laenge -= d * A.kette.at(-1)[2]; b.ort[0] = .98; } };
/* Deck-, Schulter- und Schirmfedern: braun mit dunkler Mitte, nur kleine helle Kerben am Rand statt heller Säume */
const deck = (rand, kerbe, dunkel) => (g, i, n, seite) => seite === "o" && /^(GD|MD|KD|SF|TF)$/.test(g) ? { c: (t, x) => Math.abs(x) < .5 && (g !== "TF" || Math.sin(t * 24) < .6) ? dunkel : Math.sin(t * 20 + Math.abs(x)) > .55 ? kerbe : rand } : null;
/* Kleingefieder etwas brauner, weniger gelb; Bauch bleibt weißlich */
const braun = c => c[0] - c[2] > 30 ? [c[0] * .94, c[1] * .93, c[2] * .95] : c;
module.exports = kleid => ({ name: "Regenbrachvogel", laenge_cm: 42, spannweite_cm: 79, ...ufer({ id: "regenbrachvogel", kleid, typ: "wat", alt: ansatz, halsflug: .8, hebung: .22,
  feder: deck("#6a563c", "#968262", "#2d2117"), farbe: (w, f) => ({ c: braun(f.c), rand: f.rand && braun(f.rand) }),
  vh: { schlag: 4, pick: { takt: .7, tief: 3.6, stiche: 2, steil: .55, nick: .95 }, gang: { schritt: 8, dauer: .42 } } }) });
