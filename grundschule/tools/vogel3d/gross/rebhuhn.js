const { fluegel, farbe, mitMulde, nackenKurz } = require("./_sth");
/* brauner Flügel mit feinen hellen Schaftstrichen in einem Ton */
module.exports = (alt, kleid, X) => nackenKurz(alt, mitMulde(alt, {
  kette: [[-11.6, 6.35, .5, 1.5], [-6.6, 7.95, 2.25, 1.1], [-1.9, 9.3, 3.85, 1.08], [1.6, 10.3, 4.0, 1.07], [4.1, 13, 2.7, 1.03], [5.3, 15.6, 1.8, .98], [6, 17.4, 1.55, .96], [7.1, 18.6, 1.62, .92]],
  plus: [[8, 18.4, 0, 1.0, .95, .85, .7]], /* mit sichtbarem Hals: Kopf über der Brust statt davor in die Kugel gedrückt */
  fluegel: { ...alt.fluegel, schulter: [3.7, 12.6], spitze: [-8, 8], hoehe: 5.7, aussen: 1.3, armEnde: .66 }, schwanz: { ...alt.schwanz, ort: [-8.4, 7.3], winkel: 18, dach: .8, breite: 1.9 },
  schnabel: { ...alt.schnabel, laenge: 1.1 },
  /* rostbraune Binden auf den Flanken unter dem Flügel */
  bein: { ...alt.bein, hose: 1.15, hoseFarbe: "#b9ad99" },
  farbe: farbe(alt, p => p.s < .68 && p.x < 3.6 && p.v <= .3 && p.y > 6.2 && p.x > -6.5 ? { c: Math.sin(p.x * 3.6 + p.y * .9) > .15 ? X.M("#8a4526", "#9a5230", p.w) : X.M("#a9a496", "#b8b2a3", p.w), b: .42 } : p.s < .5 && p.x < -1.2 && p.v > -.5 && p.v <= .34 ? { c: X.M("#8d7a62", "#9a876d", p.w), b: .42 } : p.y < 8 && p.x > -.5 && p.x < 5 ? { c: X.M("#5d2f1f", "#6d3b29", p.w) } : null),
  schwinge: fluegel(alt, (u, v, g) => g === "HS" ? "#6b5c4c" : X.M("#75604b", "#84705a", X.weich(.3, .9, v)), { saum: ["#57432f", .1], muster: ["#d3c2a0", 1, .09] }),
  d3: { schlag: 8, gleiten: .35, wesen: { kopfruck: .18, gewichte: { lauern: 0, schreiten: 4, picken: 3.5 } } },
}));
/* Nacken beim Picken: sehr kurze, ganz anliegende Federn, sonst stehen sie dort als Buckel aus Stacheln hoch */
const rund = module.exports;
module.exports = (alt, kleid, X) => { const o = rund(alt, kleid, X), f = o.farbe; return { ...o, farbe(p) { const r = f.call(this, p); if (!r || p.v < .1 || p.s < .42 || p.s > .86) return r; const c = r.c ? r : { c: r }; return { ...c, l: (c.l ?? 1) * .18, heb: 0 }; } }; };
