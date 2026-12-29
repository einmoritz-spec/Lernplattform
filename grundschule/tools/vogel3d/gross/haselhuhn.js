const { fluegel } = require("./_sth");
/* graubraun gefleckt, ein heller Schulterstreif am Rücken statt weißer Zacken quer über den Flügel */
module.exports = (alt, kleid, X) => ({
  schwinge: fluegel(alt, (u, v, g) => {
    if (g === "HS") return Math.sin(u * 46) > .45 ? "#a8977e" : "#6d5f52";
    const grund = X.M("#765d48", "#7f6a56", X.weich(.3, .9, v));
    return X.M(grund, "#e4ddcc", X.weich(.06, .03, Math.abs(v - .9 + u * .25)) * X.weich(.55, .4, u));
  }, { saum: ["#c4b398", .08], muster: ["#3a2a1e", 1, .14] }),
  d3: { schlag: 8, gleiten: .3, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
});
