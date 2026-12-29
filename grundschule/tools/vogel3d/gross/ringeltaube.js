const { fluegel, mitMulde } = require("./_sth");
/* weißes Flügelband am Bug, sonst ruhiges Grau, dunkle Handschwingen */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: [[-14.8, 6.2, .5, 1.6], [-8.6, 8.55, 2.4, 1.05], [-2.8, 10.2, 4.9, 1.02], [2.2, 12, 5.5, 1], [5.6, 15.2, 3.8, .97], [7.0, 18.7, 2.45, .96], [8.1, 20.9, 2.1, .93]],
  fluegel: { ...alt.fluegel, schulter: [6.9, 14.2], spitze: [-15.2, 6.4], hoehe: 8, aussen: 1.4, schulterfedern: .5, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-10.6, 7.6], winkel: 19, dach: .8 },
  schwinge: fluegel(alt, (u, v, g, i) => {
    if (g === "HS") return X.M("#565b62", "#2c2f34", X.weich(.45, .65, u));
    /* weißes Feld: die äußeren Decken am Flügelbug. Im Flug ein Band quer über den Flügel, im Sitzen ein Streifen am unteren Flügelrand */
    const aussen = g === "GD" ? i <= 2 : g === "MD" ? i <= 2 : g === "KD" ? i % 8 <= 1 : false;
    return aussen ? "#ecebe6" : X.M(X.M("#7e858c", "#8b9298", v), "#54595f", X.weich(.5, .72, u) * X.weich(.75, .45, v));
  }),
  d3: { schlag: 4.2, gleiten: .12, wesen: { kopfruck: .22, gewichte: { lauern: 0, schreiten: 4, picken: 3 } } },
}, .24, .15);
