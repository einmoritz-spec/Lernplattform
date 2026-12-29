const { fluegel, gross, mitMulde } = require("./_sth");
/* Hahn: Flügel ruhig dunkelbraun. Henne: rostbraun und fein gebändert. Balz nur beim Hahn */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  ...(kleid === "w" ? {} : { auge: { ...alt.auge, r: .165, farbe: "#8a5528" } }),
  haltungen: { ...alt.haltungen, flug: { ...alt.haltungen.flug, faecher: 60 } }, /* so weit öffnet sich der Schwanz ganz: für das Rad der Balz, im Flug bleibt er schmal (flugfaecher) */
  kette: gross([[-25, 29.6, 2.8, 1.05], [-16.5, 30, 6.8, 1.06], [-7, 30.2, 11.8, 1.04], [3.5, 32.4, 12.8, 1.02], [11.6, 39, 9, .98], [15.8, 47, 5.8, .96], [18, 53.8, 4.4, .94], [20.4, 58, 4.3, .9]], kleid === "w" ? .73 : 1),
  fluegel: { ...alt.fluegel, schulter: kleid === "w" ? [8.6, 29.6] : [11.8, 40.5], spitze: kleid === "w" ? [-17.4, 20] : [-24, 27.4], hoehe: kleid === "w" ? 14 : 19, aussen: kleid === "w" ? 2.6 : 3.6, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: kleid === "w" ? [-16.6, 21.7] : [-22.6, 29.7] },
  schwinge: kleid === "w"
    ? fluegel(alt, (u, v, g) => g === "HS" ? "#6a5645" : X.M("#7c5336", "#8b603f", X.weich(.3, .9, v)), { saum: ["#c9b497", .07], muster: ["#4a2e1c", 2, 6] })
    : fluegel(alt, (u, v, g) => g === "HS" ? "#4a3c31" : X.M("#4f321f", "#62402a", X.weich(.3, .9, v)), { saum: ["#6e5848", .05] }),
  d3: { schlag: 4, gleiten: .35, wesen: { kopfruck: .15, radschlag: .9, flugfaecher: .1, gewichte: { lauern: 0, schreiten: 4, picken: 3, ...(kleid === "w" ? { balz: 0 } : { balz: 1, rufen: .8 }) } } },
});
