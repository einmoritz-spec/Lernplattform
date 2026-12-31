const { fluegel, mitMulde, nackenKurz } = require("./_sth");
/* Flügel ruhig graubraun in einem Ton, die Handschwingen dunkler mit sandfarbener Außenkante */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  kette: alt.kette,
  fluegel: { ...alt.fluegel, aussen: 1.3, armEnde: .66 }, schwanz: { ...alt.schwanz, dach: 1.1, breite: 2.6 },
  schwinge: fluegel(alt, (u, v, g) => g === "HS" ? null : X.M(X.M("#978d85", "#a19d99", X.weich(.3, .9, v)), "#94836f", X.weich(.5, .75, u) * X.weich(.7, .3, v)), { saum: ["#b3a08b", .07] }),
  /* Flankenfedern liegen in 3D längs der Binden, sonst zerfallen die Streifen in Flecken (jede Feder hat dort nur eine Farbe) */
  strich(p, s) { const v = X.weich(-6.2, -4.6, p[0]) * X.weich(4.6, 3.4, p[0]) * X.weich(5.4, 6.4, p[1]) * X.weich(13.4, 11.6, p[1]) * X.weich(.68, .6, s) * X.weich(1, 2, Math.abs(p[2])); return [-1.0 * v, -5 * v, 0]; },
  d3: { schlag: 9, gleiten: .35, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
