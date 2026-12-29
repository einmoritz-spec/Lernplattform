const { fluegel } = require("./_sth");
/* Hahn: Flügel ruhig dunkelbraun. Henne: rostbraun und fein gebändert. Balz nur beim Hahn */
module.exports = (alt, kleid, X) => ({
  schwinge: kleid === "w"
    ? fluegel(alt, (u, v, g) => g === "HS" ? "#6a5645" : X.M("#7c5336", "#8b603f", X.weich(.3, .9, v)), { saum: ["#c9b497", .07], muster: ["#4a2e1c", 2, 4] })
    : fluegel(alt, (u, v, g) => g === "HS" ? "#4a3c31" : X.M("#4f321f", "#62402a", X.weich(.3, .9, v)), { saum: ["#6e5848", .05] }),
  d3: { schlag: 4, gleiten: .35, wesen: { kopfruck: .15, gewichte: { lauern: 0, schreiten: 4, picken: 3, ...(kleid === "w" ? { balz: 0 } : { balz: 1, rufen: .8 }) } } },
});
