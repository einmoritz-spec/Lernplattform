/* Flussuferläufer: oben olivbraun und glatt, braune Brustseiten, weißer Keil vor dem Flügelbug, unten reinweiß; im Flug weißer Flügelstreif */
"use strict";
const ufer = require("./_ufer.js");
const DUNKEL = "#3a3127", WEISS = "#e8e6df", OBEN = "#776549";
module.exports = kleid => {
  const farbe = (w, f) => {
    const g = { typ: 0, randb: 0 }, z = w.zz(), oben = [122, 103, 74];
    if (w.kopf > .5) {
      const t = (w.kx - .3) / .6, zuegel = w.kx > -.55 && w.kx < 1.1 && Math.abs(w.ky - (w.kx > .3 ? .17 - .28 * t : .17 + .1 * (w.kx - .3))) < .08, braue = w.kx > -.4 && w.kx < .9 && Math.abs(w.ky - (.45 - .2 * Math.max(0, t))) < .075;
      if (zuegel) return { ...f, ...g, c: [70, 56, 40] };
      if (braue) return { ...f, ...g, c: [200, 192, 172] };
      if (w.ky < -.38 - .1 * (w.kx - .5) && w.kx > 0) return { ...f, ...g, c: [226, 223, 213] };
      if (w.ky > .1) return { ...f, ...g, c: z > .6 ? [108, 90, 64] : oben };
      return { ...f, ...g, c: [156, 142, 118], typ: 1, mc: [98, 82, 60], w: 4 };
    }
    /* weißer Keil: vom Bauch hinauf zwischen Brust und Flügelbug */
    const keil = w.u > 3.2 && w.u < 4.5 && w.v < .55 - Math.abs(w.u - 3.95) * .9;
    const grenze = w.u > 4.5 ? -.35 - (w.u > 5 ? .1 : 0) : .2;
    if (!keil && w.v > grenze) return { ...f, ...g, c: w.u > 4.3 && w.v < .35 ? [142, 126, 100] : oben, typ: w.u > 4.3 && w.v < .4 || z < .2 ? 1 : 0, mc: [80, 66, 46], w: 4.5 };
    return { ...f, ...g, c: [232, 231, 225] };
  };
  const feder = (gr, i, n, seite) => {
    if (gr === "HS") return { c: i < 3 ? DUNKEL : t => t > .24 && t < .42 ? WEISS : DUNKEL };
    if (gr === "AS") return { c: t => t > .94 || t > .18 && t < .46 ? WEISS : "#4a3f30" };
    if (gr === "ST") return { c: i < 3 ? OBEN : t => t > .9 ? WEISS : "#d8d5ca", muster: i < 3 ? [DUNKEL, 2, 3] : [DUNKEL, 2, 4] };
    if (/^U/.test(gr)) return { c: gr === "UG" ? "#6a6258" : "#dddbd3" };
    return { c: OBEN, muster: ["#4a3c2a", 2, gr === "TF" ? 6 : 2], saum: ["#8f7e60", .07] };
  };
  return { name: "Flussuferläufer", laenge_cm: 20, spannweite_cm: 38, ...ufer({ id: "flussuferlaeufer", kleid, typ: "wat", alt: A => { /* angelegt enden die Armschwingen unter den Decken */ A.fluegel.armEnde = .4; }, farbe, feder, tiefe: 1.2, ring: [214, 209, 194], ringbreit: .65, iris: [66, 38, 22], vh: { flink: 1.5, wippen: { takt: 2.1, weit: .12, g: 6 }, gang: { schritt: 4.5, dauer: .20 } } }) };
};
