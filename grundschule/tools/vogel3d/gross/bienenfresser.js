const { fluegel } = require("./_sth");
/* Sitzwartenjäger. Flügel: rotbraune Deckenfläche, grüne Armschwingen, blaugrüne Hand, ohne Kästchen */
module.exports = (alt, kleid, X) => ({
  schwinge: fluegel(alt, (u, v, g) => {
    if (g === "HS") return X.M("#3d7d6c", "#2c525a", X.weich(.55, .75, u));
    return X.M("#3f8168", "#8c4a2c", X.weich(.55, .35, u) * X.weich(.22, .45, v));
  }),
  d3: { schlag: 6, gleiten: .5, wesen: { gewichte: { schreiten: 0, picken: 0, lauern: 0, schauen: 5, kopfwippen: 1, rufen: 1 } } },
});
