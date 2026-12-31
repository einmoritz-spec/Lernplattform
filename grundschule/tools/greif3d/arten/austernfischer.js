/* Austernfischer: schwarz-weiß, roter Lidring, langer orangeroter Schnabel; sitzend vom weißen Flügelstreif nur eine schmale Kante. Schlichtkleid: weißes Kehlband */
"use strict";
const ufer = require("./_ufer.js");
const SCHWARZ = "#131416", WEISS = "#eceae3";
module.exports = kleid => {
  const W = kleid === "winter";
  const farbe = (w, f) => {
    const g = { typ: 0, randb: 0 }, schwarz = [22, 23, 26], weiss = [232, 231, 226];
    /* Kehlband im Schlichtkleid: schmal um die Vorderseite des Halses */
    if (W && w.kx > -.35 && w.u > 4.8 && Math.abs(w.ky + 1.3 + .22 * (w.kx + .2)) < .2) return { ...f, ...g, c: weiss };
    /* Brust schwarz mit fast senkrechter Kante, davor zieht das Bauchweiß als Keil bis zur Schulter; kurze Fransen halten die Kanten glatt */
    const glatt = { ...f, ...g, franse: .12 }, brust = w.kopf > .5 || w.y > 21 || w.u > 3.8 && w.x > 11.4 - .25 * (w.y - 14);
    if (brust) return { ...glatt, c: schwarz };
    return { ...glatt, c: w.u > .9 && (w.u < 3.8 && w.v > -.02 || w.v > .8) ? schwarz : weiss };
  };
  const feder = (gr, i, n, seite) => {
    if (gr === "HS") return { c: i < 4 ? SCHWARZ : t => t > .12 && t < .28 + Math.min(4, i - 4) * .06 ? WEISS : SCHWARZ };
    if (gr === "AS") return { c: t => t < .58 ? WEISS : SCHWARZ };
    if (gr === "ST") return { c: t => t > .55 ? SCHWARZ : WEISS };
    if (/^U/.test(gr)) return { c: WEISS };
    return { c: SCHWARZ };
  };
  return { name: "Austernfischer", laenge_cm: 43, spannweite_cm: 83, ...ufer({ id: "austernfischer", kleid, typ: "wat", armruhe: SCHWARZ, oberschwanz: SCHWARZ, alt: A => { /* angelegt enden die Armschwingen unter den Decken */ A.fluegel.armEnde = .4; /* Flügelbug etwas zurück, damit der weiße Keil frei bleibt */ A.fluegel.schulter[0] -= 1.6; }, farbe, feder, tiefe: 1.1, vh: { schlag: 4.2, pick: { tief: 1.2, n: 5 } } }) };
};
