const { fluegel, mitMulde, nackenKurz } = require("./_sth");
/* Hahn: Flügel ein Ton Schwarzbraun, die weiße Binde liegt auf den Armschwingen und bleibt am offenen Flügel. Leier und weißes Polster sind feste Bauteile am Schwanz und klappen bei der Balz mit hoch.
   Henne: Binden der Werkstatt, Flügel nach Ort gefärbt, damit keine Blöcke entstehen */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  kette: alt.kette,
  fluegel: { ...alt.fluegel, aussen: kleid === "w" ? 1.7 : 2, armEnde: .66 }, schwanz: { ...alt.schwanz, dach: 1.1, breite: kleid === "w" ? 3.1 : 3.4 },
  ...(kleid === "w" ? { schwinge: fluegel(alt, (u, v, g, i, t) => g === "HS" ? "#75604c" : g === "AS" && t > .5 && t < .6 ? "#e0d8c6" : X.M("#7b583a", "#8f6b47", X.weich(.3, .9, v)), { saum: ["#b99f78", .08], muster: ["#523a29", 2, 3.4] }) } : {}),
  d3: { schlag: 6, gleiten: .45, wesen: { kopfruck: .15, radschlag: .85, flugfaecher: .1, gewichte: { lauern: 0, schreiten: 4, picken: 3, ...(kleid === "w" ? { balz: 0 } : { balz: 1.2, rufen: .6 }) } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
