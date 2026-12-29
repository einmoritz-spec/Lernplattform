const { fluegel } = require("./_sth");
/* brauner Flügel mit feinen hellen Schaftstrichen in einem Ton */
module.exports = (alt, kleid, X) => ({
  schwinge: fluegel(alt, (u, v, g) => g === "HS" ? "#6b5c4c" : X.M("#75604b", "#84705a", X.weich(.3, .9, v)), { saum: ["#57432f", .1], muster: ["#d3c2a0", 1, .09] }),
  d3: { schlag: 8, gleiten: .35, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
});
