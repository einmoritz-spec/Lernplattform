/* Waldschnepfe: rotbraun wie Falllaub mit grauen und schwarzen Zeichnungen */
"use strict";
const ufer = require("./_ufer.js");
/* Schnabelansatz vor den Schädel, Auge weit hinten und oben */
const alt = A => { const b = A.schnabel, d = .98 - b.ort[0]; if (d > 0) { b.laenge -= d * A.kette.at(-1)[2]; b.ort[0] = .98; } A.auge.ort = [-.12, .46]; };
const rost = "#6c3c22", schwarz = "#1c110a", grau = "#8d8172";
const binde = (c, mu, zahl) => ({ c, muster: [mu, 2, zahl] });
function feder(g, i, n, seite) {
  if (seite !== "o") return null;
  if (g === "SF") return i % 6 < 2 ? binde(grau, "#33231a", 2) : i % 2 ? binde(schwarz, "#70401f", 2.6) : binde(rost, schwarz, 3);
  if (g === "TF") return binde(rost, schwarz, 6);
  if (/^(GD|MD|KD)$/.test(g)) return i % 4 === 1 ? binde("#7d705f", "#35261a", 2.6) : i % 4 === 3 ? binde(schwarz, "#7a4724", 2.4) : binde(rost, "#26170d", 2.6);
  return null;
}
/* Kleingefieder: Kopf und Unterseite graubraun statt gelb, Oberseite dunkles Rostbraun */
function farbe(w, f) {
  const misch = c => c && (w.kopf > .5 || w.v < -.05 || w.u > 5 ? [c[0] * .78, c[1] * .76, c[2] * .83] : [c[0] * .76, c[1] * .66, c[2] * .70]);
  return { c: misch(f.c), mc: misch(f.mc), rand: misch(f.rand) };
}
module.exports = kleid => ({ name: "Waldschnepfe", laenge_cm: 35, spannweite_cm: 58, ...ufer({ id: "waldschnepfe", kleid, typ: "wat", alt, feder, farbe, gewichte: { picken: 2, schreiten: 1.6, schlafen: 2, rufen: .1, wippen: 1.2 }, ring: [172, 152, 122], vh: { schlag: 4, flink: 1, wippen: { takt: 1.1, weit: .05, g: 2 }, pick: { winkel: -1.35, takt: .8, n: 5, tief: 1.6, stiche: 2, nick: .55, steil: .55 }, gang: { schritt: 4, dauer: .5, g: 1.2 } } }) });
