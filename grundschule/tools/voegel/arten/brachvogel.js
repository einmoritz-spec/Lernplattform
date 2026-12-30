/* braucht: kiebitz */
/* Großer Brachvogel. 56 cm, Spannweite 98 cm. Unser größter Watvogel mit langem, abwärts gebogenem Schnabel; der des Weibchens ist noch länger */
{
  const eigen = { latein: "Numenius arquata", offen: { arm: 15.8, hand: 10.6, hs: [25.5, 24.3, 22.2, 19.8, 17.5, 15.7, 14.3, 13.2, 12.5, 12.0], breite: 2.44, tiefe: 12.8, winkel: [5, 85, 1.35], knick: [.13, 15] }, laenge: 56, groesse: 76, schnabel: { farbe: (t, h, z, ob) => ob ? M("#5e4b40", "#2b2422", t) : M("#a87e6e", "#2f2725", weich(.2, .7, t)) }, bein: { farbe: "#7f868a" },
    zone: [[p => p.x < -5 && p.v > .1, "#dfdcd4", "#e7e4dd", { muster: ["#7b6a57", 1, .1] }], [p => p.v > .3 && p.s < .7, "#8a7458", "#9c866a", { muster: ["#3b2d20", 1, .3] }], [p => p.y > 10.4 || p.s > .5, "#ae9a7d", "#beab90", { muster: ["#54412f", 1, .22], l: 1.1 }], [immer, "#dad3c5", "#e3dccf", { muster: ["#75624f", 1, .14] }]],
    schwinge: [{ HS: "#362d25", HD: "#362d25", AS: { c: "#74624e", muster: ["#c0ab8c", 2, 6] }, ST: { c: "#c4b299", muster: ["#54442f", 2, 7] }, x: { c: "#7a6549", muster: ["#37291d", 1, .28], saum: ["#bfa985", .15] } }, { AS: { c: "#c9c2b5", muster: ["#8a7d6d", 2, 6] }, ST: { c: "#d8cdb8", muster: ["#7d6b55", 2, 7] }, HS: { c: "#c9c2b5", muster: ["#8a7d6d", 2, 6] }, x: "#e2ded5" }] };
  art("brachvogel", watvogel(1.52, { lang: 8.4, bogen: -.24, winkel: -4, dick: 1.05, hub: 2.4, schlank: .95, kopf: .92, beinDick: .26 }, { name: "Großer Brachvogel", ...eigen }));
  art("brachvogel-w", watvogel(1.60, { lang: 10, bogen: -.27, winkel: -3, dick: 1.05, hub: 2.4, schlank: .95, kopf: .92, beinDick: .26 }, { name: "Großer Brachvogel, Weibchen", ...eigen, laenge: 58 }));
}
