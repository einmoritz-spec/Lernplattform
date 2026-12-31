/* Zwergdommel */
"use strict";
const ufer = require("./_ufer.js");
/* großes helles Flügelfeld gegen dunklen Rücken, Schwingen schwarz */
const feder = kleid => (g, i, n, seite) => {
  if (seite !== "o") return null; const w = kleid === "w";
  if (g === "HS" || g === "HD") return { c: i % 2 ? "#17181c" : "#1b1d22" };
  if (g === "AS") return { c: t => t < .66 ? w ? "#b58f62" : "#ddc9a2" : "#1a1c21" };
  if (g === "SF") return w ? { c: "#4a3526", saum: ["#96744f", .12] } : { c: i % 2 ? "#16191f" : "#1b1f26" };
  if (g === "TF") return { c: t => t < .86 ? w ? "#bb9465" : "#e0cda6" : w ? "#3a2b1f" : "#1a1c21" };
  if (g === "GD" || g === "MD" || g === "KD") return { c: w ? i % 2 ? "#c49d6c" : "#bc9363" : i % 2 ? "#e8d9b6" : "#e2d0aa" };
  return null;
};
module.exports = kleid => ({ name: "Zwergdommel", laenge_cm: 35, spannweite_cm: 55, ...ufer({ id: "zwergdommel", kleid, typ: "reiher", feder: feder(kleid), vh: { schlag: 4, lauern: { g: 3.4 }, pfahl: { g: 3 }, gang: { schritt: 7, dauer: .7 } } }) });
