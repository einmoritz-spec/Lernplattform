const { fluegel, mitMulde } = require("./_sth");
/* Stochert zu Fuß am Boden, wippender Schmetterlingsflug. Flügel: rahmweiße Binden laufen in einem Zug über alle Federn */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: [[-6.2, 3.7, .5, 1], [-4.3, 4.5, 1.6, 1], [-1.5, 5.7, 2.45, 1.02], [1.4, 7.1, 2.45, 1.02], [3.6, 8.9, 1.75, 1], [4.8, 10.5, 1.36, .98], [5.6, 11.5, 1.32, .95]],
  fluegel: { ...alt.fluegel, schulter: [3.2, 8.2], spitze: [-9.6, 2.8], hoehe: 5, aussen: .75, armEnde: .68 }, schwanz: { ...alt.schwanz, ort: [-5.8, 3.8] },
  haltungen: { ...alt.haltungen, picken: { kette: [[-6, 5.6], [-4.2, 5.7], [-1.5, 5.9], [1.4, 5.9], [3.9, 5.5, 1.7], [5.7, 4.7, 1.36], [6.9, 3.9]], kopf: -46, schwanz: 4 } },
  schwinge: fluegel(alt, (u, v, g) => {
    const k = u + (v - .5) * .10, sand = X.M("#b08c74", "#a27e67", v); if (k < .15) return sand;
    const S = "#1f1c1e", W = v > .75 ? "#e2cdb0" : "#e9e2d4"; if (g === "HS") return Math.abs(u - .84) < .02 ? W : S;
    return [.23, .35, .47, .59, .71].some(x => Math.abs(k - x) < .025) ? W : S;
  }),
  d3: { schlag: 4, wesen: { kopfruck: .15, ruf: 3, picktempo: 2.4, gewichte: { lauern: 0, schreiten: 4, picken: 4.5 } } },
});
