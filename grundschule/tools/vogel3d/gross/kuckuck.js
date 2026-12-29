const { fluegel, farbe, mitMulde } = require("./_sth");
/* Ansitzer: sitzt waagerecht mit leicht hängenden Flügeln und ruft, läuft kaum. Unterseite mit echten Querbinden, die über die Federn durchlaufen */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: [[-8, 4.6, .6, 1], [-5.6, 5.2, 1.9, 1], [-2.3, 6.2, 2.9, 1.02], [1, 7.4, 3.05, 1.02], [3.6, 9.1, 2.35, 1], [5.2, 10.7, 1.8, .98], [6.2, 11.6, 1.66, .95]],
  fluegel: { ...alt.fluegel, schulter: [3.6, 9.2], spitze: [-14.4, 3], hoehe: 4.4, aussen: .7, schulterfedern: .5, armEnde: .6 },
  schwanz: { ...alt.schwanz, ort: [-7.6, 4.7], winkel: 9 },
  schwinge: fluegel(alt, (u, v, g) => X.M(X.M("#626972", "#5a616b", v), "#40454c", g === "HS" ? X.weich(.4, .6, u) : X.weich(.6, .85, u) * .6), { saum: ["#727983", .05] }),
  farbe: farbe(alt, p => p.s < .2 && p.v > -.35 ? { c: X.M("#636a73", "#595f68", p.w), b: .36 } : p.v <= .2 && p.s <= .63 - .08 * p.v && p.s >= .16 ? { c: Math.sin(p.x * 7.4 - p.y * 2.2) > .42 ? "#54585d" : X.M("#dad7ce", "#cfccc2", p.w), b: .5, l: .7 } : null),
  d3: { schlag: 5, wesen: { ruf: 6, gewichte: { schreiten: 0, lauern: 0, picken: .3, schauen: 5, rufen: 2.5 } } },
});
