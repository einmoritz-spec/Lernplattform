/* Waldwasserläufer: oben schwarzbraun mit feinen hellen Punkten, Brust dunkel gestrichelt und scharf gegen den weißen Bauch; weißer Lidring, weißer Bürzel, dunkler Unterflügel */
"use strict";
const ufer = require("./_ufer.js");
const DUNKEL = "#3a322a", WEISS = "#e6e5df";
module.exports = kleid => {
  const farbe = (w, f) => {
    const g = { typ: 0, randb: 0 }, z = w.zz(), oben = [70, 60, 49];
    if (w.kopf > .5) {
      /* heller Strich nur vor dem Auge, dunkler Zügel darunter, weißes Kinn */
      const t = (w.kx - .3) / .6, zuegel = w.kx > .3 && w.kx < 1.1 && Math.abs(w.ky - (.1 - .24 * t)) < .1, braue = w.kx > .42 && w.kx < .9 && Math.abs(w.ky - (.34 - .2 * t)) < .075;
      if (zuegel) return { ...f, ...g, c: [48, 40, 32] };
      if (braue) return { ...f, ...g, c: [206, 202, 190] };
      if (w.ky < -.48 - .1 * (w.kx - .5) && w.kx > 0) return { ...f, ...g, c: [222, 220, 212] };
      if (w.ky > .15) return { ...f, ...g, c: oben };
      return { ...f, ...g, c: [128, 118, 104], typ: 1, mc: [60, 50, 40], w: 2.8 };
    }
    if (w.u > 1.2 && w.u < 2.4 && w.v > .9) return { ...f, ...g, c: [226, 225, 218] };
    const brust = w.u > 3.9, grenze = w.u > 5 ? -.3 : brust ? -.25 : .15;
    if (w.v > grenze) return { ...f, ...g, c: z > .6 ? [62, 53, 43] : oben, typ: z < .09 && w.u > 2.2 ? 3 : 0, mc: [158, 150, 130], w: 3.6 };
    if (brust && (w.u > 4.35 || w.v > -.35)) return { ...f, ...g, c: [190, 184, 170], typ: 1, mc: [66, 56, 46], w: 3 };
    return { ...f, ...g, c: [228, 228, 223] };
  };
  const feder = (gr, i) => {
    if (gr === "ST") return { c: i < 3 ? t => t > .45 && t < .62 || t > .76 && t < .9 ? DUNKEL : WEISS : WEISS };
    if (/^U/.test(gr)) return { c: "#39342e" };
    if (gr === "HS" || gr === "AS") return { c: "#29231d" };
    const c = gr === "SF" || gr === "TF" ? "#463b2f" : "#3f362b";
    return gr === "SF" ? { c, muster: ["#7d7560", 3, 3] } : { c, saum: ["#564b3d", .06] };
  };
  return { name: "Waldwasserläufer", laenge_cm: 22, spannweite_cm: 44, ...ufer({ id: "waldwasserlaeufer", kleid, typ: "wat", armruhe: "#29231d", oberschwanz: "#3f362b", farbe, feder, tiefe: 1.2, ring: [226, 223, 212], ringbreit: .75, iris: [70, 38, 22], vh: { wippen: { takt: 1.7, weit: .09, g: 3 }, gang: { schritt: 5, dauer: .24 } } }) };
};
