const { fluegel } = require("./_sth");
/* Sitzwartenjäger. Flügel: rotbraune Deckenfläche, grüne Armschwingen, blaugrüne Hand, ohne Kästchen */
const TIEF = 1.2, ab = P => P.map(p => [p[0], p[1] - TIEF, ...p.slice(2)]), um = o => o && ({ ...o, ort: [o.ort[0], o.ort[1] - TIEF, ...o.ort.slice(2)] });
module.exports = (alt, kleid, X) => ({
  /* winzige Füße: der ganze Vogel sitzt tiefer, die Hose verschwindet fast im Bauch */
  kette: ab(alt.kette), plus: ab(alt.plus || []), schwanz: um(alt.schwanz), offen: um(alt.offen),
  fluegel: { ...alt.fluegel, schulter: ab([alt.fluegel.schulter])[0], spitze: ab([alt.fluegel.spitze])[0] },
  bein: { ...um(alt.bein), lauf: .6, hose: (alt.bein.hose || 0) * .7 },
  auge: { ...alt.auge, r: .21, farbe: "#c8382a", ring: "#4a4a4e", pupille: .5 },
  schwinge: fluegel(alt, (u, v, g) => {
    if (g === "HS") return X.M("#3d7d6c", "#2c525a", X.weich(.55, .75, u));
    return X.M("#3f8168", "#8c4a2c", X.weich(.55, .35, u) * X.weich(.22, .45, v));
  }),
  d3: { schlag: 6, gleiten: .5, wesen: { schlank: .3, gewichte: { schreiten: 0, picken: 0, lauern: 0, schauen: 5, kopfwippen: 1, rufen: 1 } } },
});
