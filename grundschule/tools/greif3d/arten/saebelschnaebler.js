/* Säbelschnäbler: weiß, schwarze Kappe bis in den Nacken, klares schwarzes Schulterband und Flügelband, schwarze Flügelspitze, dünner aufgebogener Schnabel */
"use strict";
const ufer = require("./_ufer.js");
const SCHWARZ = "#17181b", WEISS = "#efeee9";
module.exports = kleid => {
  const jung = kleid === "jung", S = jung ? "#4a3f35" : SCHWARZ;
  const farbe = (w, f) => w.kopf > .5 || w.u > 4.7 ? f : { ...f, typ: 0, randb: 0, c: [232, 232, 228] };
  const feder = (gr, i) => {
    if (gr === "HS") return { c: i < 5 ? S : i === 5 ? t => t > .5 ? S : WEISS : WEISS };
    if (gr === "SF") return { c: i > 1 ? S : WEISS };
    if (gr === "KD" || gr === "MD") return { c: S };
    return { c: WEISS };
  };
  return { name: "Säbelschnäbler", laenge_cm: 44, spannweite_cm: 72, ...ufer({ id: "saebelschnaebler", kleid, typ: "wat", schwimmhaut: .5, farbe, feder, tiefe: 1.1, iris: [84, 34, 20], vh: { schlag: 4, pick: { winkel: -.75, saebeln: .55, takt: .62, n: 7, g: 5 }, gang: { schritt: 9, dauer: .44 } } }) };
};
