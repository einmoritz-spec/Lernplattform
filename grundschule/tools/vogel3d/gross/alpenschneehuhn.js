const { mitMulde, nackenKurz } = require("./_sth");
/* Weiße Schwingen, braune Schulterfedern darüber: die Farben je Feder aus der Werkstatt passen hier schon, weil die Grenze der Reihen auch in der Natur die Farbgrenze ist */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  kette: alt.kette,
  fluegel: { ...alt.fluegel, aussen: 1.4, armEnde: .66 }, schwanz: { ...alt.schwanz, dach: 1.2, breite: 2.7 },
  d3: { schlag: 8, gleiten: .4, wesen: { kopfruck: .16, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
}));
