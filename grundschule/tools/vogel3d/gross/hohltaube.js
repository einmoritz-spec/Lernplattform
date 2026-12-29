const { fluegel } = require("./_sth");
/* blaugrau mit zwei kurzen schwarzen Flügelstrichen, dunkle Spitze */
module.exports = (alt, kleid, X) => ({
  schwinge: fluegel(alt, (u, v, g) => {
    const grau = X.M("#8e9bab", "#77828f", X.weich(.55, 1, v)), strich = (u0, v0, v1) => X.weich(.04, .025, Math.abs(u - u0 - (v - v0) * .08)) * X.weich(v0 - .05, v0, v) * X.weich(v1 + .05, v1, v);
    const dunkel = X.M(grau, "#2b2e36", g === "HS" ? X.weich(.42, .55, u) : X.weich(.62, .78, u));
    return X.M(dunkel, "#17191e", Math.max(strich(.43, .22, .46), strich(.53, .58, .82)));
  }),
  d3: { schlag: 5, wesen: { kopfruck: .22, gewichte: { lauern: 0, schreiten: 4, picken: 3 } } },
});
