/* Pfuhlschnepfe */
"use strict";
const ufer = require("./_ufer.js");
/* Schnabelansatz vor den Schädel schieben, sonst bleibt ringsum kahle Haut (dunkler Fleck); die Länge bleibt außen gleich */
const ansatz = A => { const b = A.schnabel, d = .98 - b.ort[0]; if (d > 0) { b.laenge -= d * A.kette.at(-1)[2]; b.ort[0] = .98; } };
/* Deckfedern mit dunkler Mitte und kleinen Kerben statt heller Säume */
const deck = (rand, kerbe, dunkel) => (g, i, n, seite) => seite === "o" && /^(GD|MD|KD|SF|TF)$/.test(g) ? { c: (t, x) => Math.abs(x) < .45 && (g !== "TF" || Math.sin(t * 24) < .6) ? dunkel : Math.sin(t * 20 + Math.abs(x)) > .55 ? kerbe : rand } : null;
/* Prachtkleid ziegelrot statt orange */
const ziegel = c => c[0] - c[2] > 60 && c[1] < c[0] * .62 ? [c[0] * .80, c[1] * .75, c[2] * .98] : [c[0] * .92, c[1] * .90, c[2] * .88];
module.exports = kleid => ({ name: "Pfuhlschnepfe", laenge_cm: 38, spannweite_cm: 73, ...ufer({ id: "pfuhlschnepfe", kleid, typ: "wat", alt: ansatz, halsflug: .8, hebung: .22,
  feder: kleid ? deck("#85735e", "#c4b59e", "#43362a") : deck("#6b5139", "#a98560", "#25180f"), farbe: kleid ? undefined : (w, f) => ({ c: ziegel(f.c), mc: f.mc && ziegel(f.mc), rand: f.rand && ziegel(f.rand) }),
  vh: { schlag: 4.2, pick: { winkel: -1.1, takt: .8, n: 6, tief: 2.2, stiche: 3, steil: .3, nick: .6 }, gang: { schritt: 8, dauer: .42 } } }) });
