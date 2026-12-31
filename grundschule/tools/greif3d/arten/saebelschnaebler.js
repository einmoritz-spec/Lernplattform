/* Säbelschnäbler: weiß, schwarze Kappe bis in den Nacken, klares schwarzes Schulterband und Flügelband, schwarze Flügelspitze, dünner aufgebogener Schnabel */
"use strict";
const ufer = require("./_ufer.js");
const SCHWARZ = "#17181b", WEISS = "#efeee9";
module.exports = kleid => {
  const jung = kleid === "jung", S = jung ? "#4a3f35" : SCHWARZ;
  const farbe = (w, f) => w.kopf > .5 || w.u > 4.7 ? f : { ...f, typ: 0, randb: 0, c: [232, 232, 228] };
  const feder = (gr, i) => {
    if (gr === "HS") return { c: i < 5 ? S : i === 5 ? t => t > .5 ? S : WEISS : WEISS };
    /* Schulterband: die Schulterfedern neben der weißen Rückenmitte */
    if (gr === "SF") return { c: S };
    /* zweites Band: unterer Teil der Decken bis zur schwarzen Flügelspitze */
    if (gr === "MD") return { c: i < 3 ? S : WEISS };
    if (gr === "KD") return { c: i % 8 < 4 ? S : WEISS };
    if (gr === "GD") return { c: i === 2 ? S : WEISS };
    if (gr === "TF") return { c: i === 0 ? S : WEISS };
    return { c: WEISS };
  };
  return { name: "Säbelschnäbler", laenge_cm: 44, spannweite_cm: 72, ...ufer({ id: "saebelschnaebler", kleid, typ: "wat", armruhe: SCHWARZ, schwimmhaut: .5, farbe, feder, tiefe: 1.1, alt: A => { /* schmales Schulterband */ A.fluegel.schulterfedern = .7; }, iris: [84, 34, 20], vh: { schlag: 4, pick: { winkel: -.75, saebeln: .55, takt: .62, n: 7, g: 5 }, gang: { schritt: 9, dauer: .44 } } }) };
};
