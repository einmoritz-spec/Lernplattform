const { fluegel, gross, mitMulde } = require("./_sth");
/* sandfarben, ein weiches graues Flügelfeld, dunkelbraune Handschwingen */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: gross([[-11.8, 7.4, .7, 1.05], [-8, 8.6, 2.5, 1], [-2.8, 10.2, 4.5, 1], [2.2, 12, 5.0, .98], [5.6, 15.3, 3.4, .96], [7.1, 18.9, 2.3, .95], [8.2, 21, 2.05, .93]], .7),
  fluegel: { ...alt.fluegel, schulter: [4.8, 10], spitze: [-10.4, 4.6], hoehe: 5.4, aussen: .9, schulterfedern: .5, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-7.8, 5.3], winkel: 17 },
  schwinge: fluegel(alt, (u, v, g) => {
    const sand = X.M("#aba29d", "#a39283", X.weich(.35, .65, v)), braun = g === "HS" ? X.weich(.45, .6, u) : X.weich(.6, .8, u) * X.weich(.6, .35, v);
    return X.M(sand, "#514940", braun);
  }),
  d3: { schlag: 5.2, gleiten: .15, wesen: { kopfruck: .22, ruf: 5, gewichte: { lauern: 0, schreiten: 4, picken: 3, rufen: .9 } } },
});
