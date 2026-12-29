const { fluegel } = require("./_sth");
/* weißes Flügelband als glatter Bogen nahe der Vorderkante, sonst ruhiges Grau, dunkle Handschwingen */
module.exports = (alt, kleid, X) => ({
  schwinge: fluegel(alt, (u, v, g) => {
    if (g === "HS") return X.M("#565b62", "#2c2f34", X.weich(.45, .65, u));
    const band = Math.abs(u - (.17 + .17 * v - .06 * Math.sin(Math.PI * v))), grau = X.M(X.M("#7e858c", "#8b9298", v), "#54595f", X.weich(.5, .72, u) * X.weich(.75, .45, v));
    return v < .9 ? X.M(grau, "#ecebe6", X.weich(.075, .045, band)) : grau;
  }),
  d3: { schlag: 4.2, gleiten: .12, wesen: { kopfruck: .22, gewichte: { lauern: 0, schreiten: 4, picken: 3 } } },
});
