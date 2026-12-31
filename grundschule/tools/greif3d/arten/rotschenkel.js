/* Rotschenkel: oben dunkel erdbraun mit dunklen Flecken, unten weiß mit Längsstrichen; Schlichtkleid graubraun und einfarbig. Im Flug breiter weißer Hinterrand und weißer Rückenkeil */
"use strict";
const ufer = require("./_ufer.js");
const WEISS = "#e8e6df", DUNKEL = "#2b2520";
module.exports = kleid => {
  const W = kleid === "winter";
  const farbe = (w, f) => {
    const g = { typ: 0, randb: 0 }, z = w.zz(), oben = W ? [112, 102, 90] : [110, 91, 70];
    if (w.kopf > .5) {
      /* Zügelstreif vom Schnabel zum Auge, schmaler heller Überaugenstrich davor, weißes Kinn */
      const t = (w.kx - .3) / .6, zuegel = w.kx > .3 && w.kx < 1.1 && Math.abs(w.ky - (.14 - .28 * t)) < .075, braue = w.kx > .32 && w.kx < .95 && Math.abs(w.ky - (.38 - .2 * t)) < .07, kinn = w.ky < -.42 - .1 * (w.kx - .5) && w.kx > 0;
      if (zuegel) return { ...f, ...g, c: [62, 50, 40] };
      if (braue) return { ...f, ...g, c: [196, 188, 172] };
      if (kinn) return { ...f, ...g, c: [224, 220, 210] };
      if (w.ky > .25) return { ...f, ...g, c: z > .7 ? oben.map(x => x * .72) : oben };
      return { ...f, ...g, c: W ? [142, 133, 120] : [150, 134, 112], typ: W ? 0 : 1, mc: [72, 58, 44], w: 3.2 };
    }
    /* weißer Keil auf Unterrücken und Bürzel (sitzend vom Flügel verdeckt) */
    if (w.u > 1.2 && w.u < 2.6 && w.v > .9) return { ...f, ...g, c: [226, 224, 216] };
    const grenze = w.u > 5 ? -.25 : w.u > 3.6 ? -.05 : .2;
    if (w.v > grenze + (z - .5) * .25) return { ...f, ...g, c: z > .6 ? oben.map(x => x * .86) : oben, typ: !W && z < .45 ? 1 : 0, mc: [42, 33, 26], w: 2.6 };
    const brust = w.u > 3.7;
    if (W) return { ...f, ...g, c: brust ? (w.v > -.55 ? [158, 150, 138] : [196, 191, 180]) : [222, 220, 212], typ: brust && z < .35 ? 1 : 0, mc: [110, 100, 88], w: 4.5 };
    return { ...f, ...g, c: brust ? [204, 195, 176] : [218, 213, 200], typ: brust || (w.v > -.6 && z < .6) ? 1 : 0, mc: [66, 52, 40], w: brust ? 2.8 : 3.6 };
  };
  const feder = (gr, i) => {
    if (gr === "HS") return { c: i < 6 ? DUNKEL : t => t > .72 - (i - 6) * .08 ? WEISS : "#3a322a" };
    if (gr === "AS") return { c: t => t > .6 ? WEISS : "#5a5046" };
    if (gr === "ST") return { c: "#dcd9d0", muster: [DUNKEL, 2, 4] };
    if (/^U/.test(gr)) return { c: "#dedcd4" };
    const c = W ? "#7b7165" : gr === "TF" || gr === "SF" ? "#76614a" : "#715e49";
    return W ? { c, saum: ["#a39a8c", .08] } : { c, muster: ["#2c231b", gr === "KD" ? 3 : 2, gr === "TF" ? 5 : 3], saum: ["#958067", .08] };
  };
  /* Wurzel gedeckt orangerot, Spitze dunkel */
  const schnabelfarbe = t => t < .52 ? (W ? [172, 86, 58] : [180, 74, 50]) : t < .59 ? [110, 56, 42] : [38, 30, 28];
  return { name: "Rotschenkel", laenge_cm: 27, spannweite_cm: 62, ...ufer({ id: "rotschenkel", kleid, typ: "wat", armruhe: W ? "#4a443c" : "#2b241d", oberschwanz: W ? "#6d655a" : "#54483a", beinfarbe: W ? [188, 98, 62] : [196, 82, 50], schnabelfarbe, saat: 1, alt: A => { /* angelegt enden die Armschwingen unter den Decken */ A.fluegel.armEnde = .4; A.fluegel.gd = .34; }, farbe, feder, tiefe: 1.25, ring: [214, 208, 196], ringbreit: .6, iris: [74, 40, 24], vh: { wippen: { knicks: 1, takt: 1.1, g: 1.6 }, pick: { tief: .8 } } }) };
};
