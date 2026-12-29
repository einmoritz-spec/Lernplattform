const { fluegel } = require("./_sth");
/* Hahn: Decken weich von graubraun zu kastanienrot am Rücken. Henne: überall dasselbe Fleckenmuster, keine Blöcke */
module.exports = (alt, kleid, X) => ({
  schwinge: kleid === "w"
    ? fluegel(alt, (u, v, g) => g === "HS" ? "#7b6c59" : X.M("#75604a", "#8a7259", X.weich(.3, .9, v)), { saum: ["#c3ab87", .14], muster: ["#4a3828", 5, .55] })
    : fluegel(alt, (u, v, g) => {
      if (g === "HS") return Math.sin(u * 44) > .4 ? "#a8977a" : "#6c5b47";
      const decke = X.M("#9b9187", "#8b4a27", X.weich(.55, .85, v));
      return X.M(decke, "#806040", X.weich(.45, .65, u));
    }, { saum: ["#6e533c", .07] }),
  d3: { schlag: 5.5, gleiten: .3, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
});
