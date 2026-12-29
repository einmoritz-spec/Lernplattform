const { fluegel, gross, mitMulde } = require("./_sth");
/* blaugrau mit zwei kurzen schwarzen Flügelstrichen, dunkle Spitze */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: gross([[-14.8, 6.2, .5, 1.6], [-8.6, 8.55, 2.4, 1.05], [-2.8, 10.2, 4.9, 1.02], [2.2, 12, 5.5, 1], [5.6, 15.1, 3.9, .97], [7.0, 18.4, 2.5, .96], [8.1, 20.4, 2.1, .93]], .8),
  fluegel: { ...alt.fluegel, schulter: [5.5, 11.4], spitze: [-12.2, 5.1], hoehe: 6.4, aussen: 1.1, schulterfedern: .5, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-8.5, 6.1], winkel: 19, dach: .8 },
  schwinge: fluegel(alt, (u, v, g, i, t, q) => {
    const grau = X.M("#8e9bab", "#77828f", X.weich(.55, 1, v)), 
      /* die Striche sind einzelne dunkle Flecken auf den inneren Decken und Schirmfedern, jeder endet vor der Federspitze */
      fleck = (t0, l) => X.weich(l, 0, Math.abs(t - t0 + q * q * .5)) * X.weich(1, .3, Math.abs(q));
    const dunkel = X.M(grau, "#2b2e36", g === "HS" ? X.weich(.42, .55, u) : X.weich(.44 + v * .3, .60 + v * .3, u));
    return X.M(dunkel, "#17191e", g === "GD" && i > 3 ? fleck(.80, .12) * [.35, .7, .85, .8, .6][i - 4] : g === "TF" && i < 3 ? fleck(.70, .09) * [.75, .6, .3][i] : 0);
  }),
  d3: { schlag: 5, wesen: { kopfruck: .22, gewichte: { lauern: 0, schreiten: 4, picken: 3 } } },
}, .24, .15);
