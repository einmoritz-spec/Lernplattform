const { mitMulde, nackenKurz } = require("./_sth");
/* Weiße Schwingen, braune Schulterfedern darüber: die Farben je Feder aus der Werkstatt passen hier schon, weil die Grenze der Reihen auch in der Natur die Farbgrenze ist */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  kette: alt.kette,
  fluegel: { ...alt.fluegel, aussen: 1.4, armEnde: .66 }, schwanz: { ...alt.schwanz, dach: 1.2, breite: 2.7 },
  d3: { schlag: 8, gleiten: .4, wesen: { kopfruck: .16, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
