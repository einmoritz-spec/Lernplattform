/* Kiebitz: lange dünne Federhaube, oben dunkelgrün mit Bronze- und Purpurschimmer, schwarzes Brustband, rostorange Unterschwanzdecken, breite runde Flügel. Schlichtkleid: weißes Kinn, gelbbraunes Gesicht, helle Säume */
"use strict";
const ufer = require("./_ufer.js");
const SCHWARZ = "#141618", WEISS = "#eceae4", GRUEN = "#203a30", BRONZE = "#3e3c25", PURPUR = "#36243a";
/* Haube: eine schlanke Locke aus dicht liegenden Federn, schräg nach hinten oben, am Ende aufgebogen */
const schmuck = [[-.02, .8, 156, 9.8, .42], [-.03, .79, 157, 8.7, .40], [-.04, .78, 155, 7.3, .36]].map(([x, y, winkel, lang, auf]) => ({ x, y, z: 0, winkel, lang, auf, breit: .042, franse: .3, c: [16, 17, 20] }));
module.exports = kleid => {
  const W = kleid === "winter";
  const farbe = (w, f) => {
    const g = { typ: 0, randb: 0 }, z = w.zz();
    if (w.kopf > .5) {
      if (!W) return f;
      const hell = f.c[0] > 70;
      if (hell) return { ...f, c: w.ky < -.45 ? [228, 224, 212] : [186, 162, 122] };
      return w.ky < -.45 && w.kx > 0 ? { ...f, ...g, c: [226, 222, 212] } : f;
    }
    /* Mantel, Rücken und Bürzel dunkelgrün, nach vorn etwas Bronze */
    if (w.u > .9 && w.u < 4.9 && w.v > (w.u > 4 ? .5 : .38) + (z - .5) * .15) { const c = z > .75 ? [56, 60, 38] : [34, 58, 48]; return { ...f, ...g, c, ...(W && z < .2 ? { rand: [140, 116, 80], randb: .1 } : {}) }; }
    return f;
  };
  const feder = (gr, i, n) => {
    if (gr === "HS") return { c: i < 3 ? t => t > .9 ? "#cfc9bc" : SCHWARZ : SCHWARZ };
    if (gr === "AS") return { c: t => t < .2 && i > 3 ? WEISS : "#15211f" };
    if (gr === "ST") return { c: t => t > .93 ? WEISS : t > .6 && i < 5 ? SCHWARZ : WEISS };
    if (gr === "UG" || gr === "UM" || gr === "UK") return { c: WEISS };
    const c = gr === "SF" ? (i < 7 ? BRONZE : i < 12 ? PURPUR : GRUEN) : gr === "KD" ? (Math.floor(i / 8) > 1 ? GRUEN : i % 8 > 4 ? PURPUR : GRUEN) : gr === "MD" ? (i % 4 === 1 ? "#243f3c" : GRUEN) : gr === "TF" ? "#2b3527" : "#1d3632";
    return { c, saum: W ? ["#7d6844", .06] : [gr === "SF" ? "#4a4630" : "#2d5040", .1] };
  };
  return { name: "Kiebitz", laenge_cm: 30, spannweite_cm: 77, ...ufer({ id: "kiebitz", kleid, typ: "wat", armruhe: "#15211f", farbe, feder, schmuck, tiefe: 1.15, iris: [62, 36, 22], augeextra: {}, alt: A => { /* runde, breite Hand: äußere Schwingen kaum länger als die mittleren, tiefer Arm */ const h = A.offen.hs, m = Math.max(...h); A.offen.hs = h.map((x, i) => { const k = i - (h.length - 10); return k < 0 ? x : m * [.84, .90, .95, .97, .94, .90, .85, .80, .76, .73][k]; }); A.offen.tiefe *= 1.14; A.offen.breite *= 1.2; }, vh: { schlag: 2.9, schlagAbflug: 3.6, pick: { n: 2 }, gang: { schritt: 6, dauer: .18, max: 9 } } }) };
};
