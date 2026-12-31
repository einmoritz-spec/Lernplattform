const { fluegel, farbe, mitMulde } = require("./_sth");
/* Ansitzer: sitzt waagerecht mit leicht hängenden Flügeln und ruft, läuft kaum. Unterseite mit echten Querbinden, die über die Federn durchlaufen */
/* Sitzt tiefer als in der Werkstatt, sonst steht der Vogel mit dicken Hosen auf Stelzen: alles außer den Füßen rückt nach unten */
const tiefer = (d, bau) => (alt, kleid, X) => { const o = bau(alt, kleid, X), ab = p => p && [p[0], p[1] - d, ...p.slice(2)], um = x => x && x.ort ? { ...x, ort: ab(x.ort) } : x, F = o.fluegel || alt.fluegel;
  return { ...o, kette: (o.kette || alt.kette).map(ab), plus: (o.plus || alt.plus || []).map(ab), schwanz: um(o.schwanz || alt.schwanz), offen: um(o.offen || alt.offen), bein: um(o.bein || alt.bein), fluegel: { ...F, schulter: ab(F.schulter), spitze: ab(F.spitze) },
    haltungen: Object.fromEntries(Object.entries(o.haltungen || alt.haltungen).map(([k, h]) => [k, h.kette ? { ...h, kette: h.kette.map(ab) } : h])) }; };
module.exports = tiefer(1.2, (alt, kleid, X) => mitMulde(alt, {
  kette: [[-8, 4.6, .6, 1], [-5.6, 5.2, 1.9, 1], [-2.3, 6.2, 2.9, 1.02], [1, 7.4, 3.05, 1.02], [3.6, 9.1, 2.35, 1], [5.2, 10.7, 1.8, .98], [6.2, 11.6, 1.66, .95]],
  fluegel: { ...alt.fluegel, schulter: [3.6, 9.2], spitze: [-14.4, 3], hoehe: 4.4, aussen: .7, schulterfedern: .5, armEnde: .6 },
  schwanz: { ...alt.schwanz, ort: [-7.6, 4.7], winkel: 9 },
  schwinge: fluegel(alt, (u, v, g) => X.M(X.M("#626972", "#5a616b", v), "#40454c", g === "HS" ? X.weich(.4, .6, u) : X.weich(.6, .85, u) * .6), { saum: ["#727983", .05] }),
  farbe: farbe(alt, p => p.s < .2 && p.v > -.35 ? { c: X.M("#636a73", "#595f68", p.w), b: .36 } : p.v <= .2 && p.s <= .63 - .08 * p.v && p.s >= .16 ? { c: Math.sin(p.x * 9.6 - p.y * 2.6) > .5 ? "#54585d" : X.M("#dad7ce", "#cfccc2", p.w), b: .5, l: .5 } : null),
  d3: { schlag: 5, wesen: { ruf: 6, gewichte: { schreiten: 0, lauern: 0, picken: .3, schauen: 5, rufen: 2.5 } } },
}));
