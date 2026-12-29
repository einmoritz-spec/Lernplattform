const { fluegel, gross, mitMulde } = require("./_sth");
/* blaugrau mit zwei kurzen schwarzen Flügelstrichen, dunkle Spitze */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: gross([[-11.4, 7.5, .8, 1.05], [-7.8, 8.7, 2.8, 1.02], [-2.8, 10.2, 4.9, 1.02], [2.2, 12, 5.5, 1], [5.6, 15.1, 3.9, .97], [7.0, 18.4, 2.5, .96], [8.1, 20.4, 2.1, .93]], .8),
  fluegel: { ...alt.fluegel, schulter: [5.5, 11.4], spitze: [-12.2, 5.1], hoehe: 6.4, aussen: 1.1, schulterfedern: .5, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-8.5, 6.1], winkel: 19 },
  schwinge: fluegel(alt, (u, v, g) => {
    const grau = X.M("#8e9bab", "#77828f", X.weich(.55, 1, v)), strich = (u0, v0, v1) => X.weich(.027, .006, Math.abs(u - u0 - (v - v0) * .08)) * X.weich(v0 - .09, v0 + .04, v) * X.weich(v1 + .09, v1 - .04, v);
    const dunkel = X.M(grau, "#2b2e36", g === "HS" ? X.weich(.42, .55, u) : X.weich(.62, .78, u));
    return X.M(dunkel, "#17191e", Math.max(strich(.40, .30, .46), strich(.50, .60, .76)) * .9);
  }),
  d3: { schlag: 5, wesen: { kopfruck: .22, gewichte: { lauern: 0, schreiten: 4, picken: 3 } } },
});
