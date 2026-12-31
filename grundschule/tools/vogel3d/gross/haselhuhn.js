const { fluegel, farbe, gross, mitMulde, nackenKurz } = require("./_sth");
/* graubraun gefleckt, ein heller Schulterstreif am Rücken statt weißer Zacken quer über den Flügel */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  zusatz: null, /* der Schopf entsteht aus längeren Scheitelfedern */
  farbe: farbe(alt, p => p.s > .8 && p.ky > .62 && p.kx < .45 && p.kx > -.8 ? { c: X.M("#4e382a", "#735640", p.w), l: 2.1, heb: .45, b: .3 } : null),
  kette: gross([[-12, 6.6, .5, 1.5], [-6.6, 7.95, 2.25, 1.1], [-1.9, 9.2, 3.9, 1.08], [1.7, 10.2, 4.1, 1.07], [4.2, 12.9, 2.8, 1.03], [5.4, 15.4, 1.85, .98], [6, 17.1, 1.55, .96], [7.1, 18.3, 1.62, .92]], 1.14),
  plus: [[9.1, 20.7, 0, 1.14, 1.08, .97, .8]],
  fluegel: { ...alt.fluegel, schulter: [4.9, 13.7], spitze: [-9.2, 8.4], hoehe: 8, aussen: 1.5, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-9.4, 8.3], winkel: 14, dach: .8, breite: 2.4 },
  bein: { ...alt.bein, hose: 1.3, hoseFarbe: "#a39786" },
  schwinge: fluegel(alt, (u, v, g) => {
    if (g === "HS") return Math.sin(u * 46) > .6 ? "#8c7c68" : "#6d5f52";
    const grund = X.M("#765d48", "#7f6a56", X.weich(.3, .9, v));
    return X.M(grund, "#e4ddcc", X.weich(.06, .03, Math.abs(v - .9 + u * .25)) * X.weich(.55, .4, u));
  }, { saum: ["#c4b398", .08], muster: ["#3a2a1e", 1, .14] }),
  d3: { schlag: 8, gleiten: .3, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
