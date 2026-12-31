const { fluegel, farbe, gross, mitMulde, nackenKurz } = require("./_sth");
/* Hahn: Flügel ruhig dunkelbraun. Henne: rostbraun und fein gebändert. Balz nur beim Hahn */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  /* grünes Schild nur auf der oberen Brust, darunter schwarz */
  ...(kleid === "w" ? {} : { farbe: farbe(alt, p => p.s > .72 && p.kx > -.35 && p.ky < -.55 && p.kz < .75 ? { c: X.M("#0e0f12", "#1b1d22", p.w), l: 3, b: .22, heb: .6 } : p.s <= .66 && p.x > 3 && p.y > 24 && p.y < 36.5 + 1.6 * p.r && p.v < .5 ? { c: X.M("#17181c", "#202227", p.w) } : p.s < .72 && p.x > 3 && p.y > 27 && p.y < 45 && p.v < .5 ? { c: X.M("#0f352d", "#164a3e", p.w), glanz: 1.1 } : null) }),
  ...(kleid === "w" ? {} : { auge: { ...alt.auge, r: .165, farbe: "#8a5528" } }),
  haltungen: { ...alt.haltungen, flug: { ...alt.haltungen.flug, faecher: 60 } }, /* so weit öffnet sich der Schwanz ganz: für das Rad der Balz, im Flug bleibt er schmal (flugfaecher) */
  /* der Hahn ist ein Koloss: tiefer Rumpf, dicker Hals */
  kette: kleid === "w" ? gross([[-34, 28.1, 1.7, 1.8], [-18, 30, 6.6, 1.08], [-7, 30.2, 11.8, 1.04], [3.5, 32.4, 12.8, 1.02], [11.6, 39, 9, .98], [15.8, 47, 5.8, .96], [18, 53.8, 4.4, .94], [20.4, 58, 4.3, .9]], .73) : [[-34, 28, 2.4, 1.9], [-18.5, 30.4, 8, 1.08], [-7, 30.4, 13.2, 1.04], [3.6, 32.6, 13.8, 1.02], [12, 40.2, 10.2, .98], [17, 49.4, 7.4, .96], [19.6, 57.4, 6.0, .94], [22.4, 62, 5.6, .92]],
  /* Hahn: kräftiger Kopf auf dickem, aufgerichtetem Hals, großer Hakenschnabel, sonst wirkt er wie eine Taube */
  ...(kleid === "w" ? {} : { plus: [[25.6, 61.6, 0, 3.4, 3.1, 2.6, 2.2], alt.plus[1], [23.8, 57.8, 0, 2.7, 3, 1.7, 2]], schnabel: { ...alt.schnabel, laenge: 6, form: alt.schnabel.form.map(([t, ...r]) => [t, ...r.map(x => x * 1.3)]) } }),
  fluegel: { ...alt.fluegel, schulter: kleid === "w" ? [8.6, 29.6] : [11.8, 40.5], spitze: kleid === "w" ? [-17.4, 20] : [-24, 27.4], hoehe: kleid === "w" ? 14 : 19, aussen: kleid === "w" ? 2.6 : 3.6, armEnde: .66 }, schwanz: { ...alt.schwanz, dach: kleid === "w" ? .9 : 1.5, ...(kleid === "w" ? {} : { breite: 9.5, weite: 5, ruhe: 12 }), ort: kleid === "w" ? [-16.6, 21.7] : [-22.6, 29.7] },
  schwinge: kleid === "w"
    ? fluegel(alt, (u, v, g) => g === "HS" ? "#6a5645" : X.M("#7c5336", "#8b603f", X.weich(.3, .9, v)), { saum: ["#c9b497", .07], muster: ["#4a2e1c", 2, 6] })
    : fluegel(alt, (u, v, g) => g === "HS" ? "#4a3c31" : X.M("#4f321f", "#62402a", X.weich(.3, .9, v)), { saum: ["#6e5848", .05] }),
  d3: { schlag: 4, gleiten: .35, wesen: { kopfruck: .15, radschlag: .9, flugfaecher: .1, gewichte: { lauern: 0, schreiten: 4, picken: 3, ...(kleid === "w" ? { balz: 0 } : { balz: 1, rufen: .8 }) } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
