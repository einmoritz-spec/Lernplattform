const { fluegel, farbe, mitMulde } = require("./_sth");
/* brauner Flügel mit feinen hellen Schaftstrichen in einem Ton */
module.exports = (alt, kleid, X) => mitMulde(alt, {
  kette: [[-8.6, 7.3, .85, 1], [-5.8, 8.1, 2.3, 1.05], [-1.9, 9.1, 4.2, 1.05], [2, 10, 4.5, 1.04], [4.6, 12.4, 3.1, 1.02], [5.8, 14.5, 2.1, .98], [6.2, 16, 1.65, .96], [7, 17.1, 1.6, .92]],
  fluegel: { ...alt.fluegel, schulter: [4.3, 12], spitze: [-7.8, 7.4], hoehe: 7, aussen: 1.3, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-7.8, 7.4], winkel: 18 },
  schnabel: { ...alt.schnabel, laenge: 1.1 },
  /* rostbraune Binden auf den Flanken unter dem Flügel */
  farbe: farbe(alt, p => p.s < .5 && p.x < -1.2 && p.v > -.5 && p.v <= .34 ? { c: X.M("#8d7a62", "#9a876d", p.w), muster: ["#7d4a30", 2, 1.2], b: .42 } : p.s < .66 && p.x > -3 && p.x < 2.4 && p.y > 6.6 && p.y < 9.6 && Math.sin(p.x * 3.4 + p.y * 1.2) > .35 ? { c: X.M("#7d4227", "#8f5232", p.w) } : null),
  schwinge: fluegel(alt, (u, v, g) => g === "HS" ? "#6b5c4c" : X.M("#75604b", "#84705a", X.weich(.3, .9, v)), { saum: ["#57432f", .1], muster: ["#d3c2a0", 1, .09] }),
  d3: { schlag: 8, gleiten: .35, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
});
