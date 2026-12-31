const { fluegel, gross, mitMulde } = require("./_sth");
/* sandfarben, ein weiches graues Flügelfeld, dunkelbraune Handschwingen */
/* Sitzt tiefer als in der Werkstatt, sonst steht der Vogel mit dicken Hosen auf Stelzen: alles außer den Füßen rückt nach unten */
const tiefer = (d, bau) => (alt, kleid, X) => { const o = bau(alt, kleid, X), ab = p => p && [p[0], p[1] - d, ...p.slice(2)], um = x => x && x.ort ? { ...x, ort: ab(x.ort) } : x, F = o.fluegel || alt.fluegel;
  return { ...o, kette: (o.kette || alt.kette).map(ab), plus: (o.plus || alt.plus || []).map(ab), schwanz: um(o.schwanz || alt.schwanz), offen: um(o.offen || alt.offen), bein: um(o.bein || alt.bein), fluegel: { ...F, schulter: ab(F.schulter), spitze: ab(F.spitze) },
    haltungen: Object.fromEntries(Object.entries(o.haltungen || alt.haltungen).map(([k, h]) => [k, h.kette ? { ...h, kette: h.kette.map(ab) } : h])) }; };
module.exports = tiefer(.8, (alt, kleid, X) => mitMulde(alt, {
  kette: gross([[-15.6, 6.3, .5, 1.7], [-8.8, 8.45, 2.15, 1.03], [-2.8, 10.2, 4.5, 1], [2.2, 12, 5.0, .98], [5.6, 15.3, 3.4, .96], [7.1, 18.9, 2.3, .95], [8.2, 21, 2.05, .93]], .7),
  fluegel: { ...alt.fluegel, schulter: [4.8, 10], spitze: [-10.4, 4.6], hoehe: 5.4, aussen: .9, schulterfedern: .5, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-7.8, 5.3], winkel: 17, dach: .8 },
  schwinge: fluegel(alt, (u, v, g) => {
    const sand = X.M("#aba29d", "#a39283", X.weich(.35, .65, v)), braun = g === "HS" ? X.weich(.45, .6, u) : X.weich(.6, .8, u) * X.weich(.6, .35, v);
    return X.M(sand, "#514940", braun);
  }),
  d3: { schlag: 5.2, gleiten: .15, wesen: { kopfruck: .22, ruf: 5, gewichte: { lauern: 0, schreiten: 4, picken: 3, rufen: .9 } } },
}, .24, .15));
