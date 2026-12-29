const { fluegel } = require("./_sth");
/* sandfarben, ein weiches graues Flügelfeld, dunkelbraune Handschwingen */
module.exports = (alt, kleid, X) => ({
  schwinge: fluegel(alt, (u, v, g) => {
    const sand = X.M("#aba29d", "#a39283", X.weich(.35, .65, v)), braun = g === "HS" ? X.weich(.45, .6, u) : X.weich(.6, .8, u) * X.weich(.6, .35, v);
    return X.M(sand, "#514940", braun);
  }),
  d3: { schlag: 5.2, gleiten: .15, wesen: { kopfruck: .22, ruf: 5, gewichte: { lauern: 0, schreiten: 4, picken: 3, rufen: .9 } } },
});
