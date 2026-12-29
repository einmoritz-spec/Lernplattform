/* braucht: kiebitz */
/* Kiebitzregenpfeifer. 28 cm, Spannweite 60 cm. Prachtkleid: Gesicht und Bauch tiefschwarz, weiß gerahmt, Rücken silbern gefleckt; Winterkleid graubraun mit schwarzen Achseln */
{
  const b = { lang: 3.2, dick: 1.25, kopf: 1.08, hub: 1 }, bau = { latein: "Pluvialis squatarola", laenge: 28, groesse: 52, schnabel: { farbe: () => "#1b1b1c" }, bein: { farbe: "#3b3d40", dicke: .24 }, auge: { r: .19 } }, U = { HS: { c: t => t > .8 ? "#7d7c7b" : "#dcdbd7" }, UG: "#232325", x: "#e2e1dd" };
  art("kiebitzregenpfeifer", watvogel(.93, b, { name: "Kiebitzregenpfeifer", ...bau,
    zone: [[p => p.s > .56 && p.ky < .34 + (p.kx < -.2 ? -.35 + p.kx * .25 : 0) && p.v < .3 && (p.s > .74 || p.x > 6.2), "#1b1a1b", "#272627"], [p => p.x > -4.6 && p.y < 13 && p.v < -.05, "#1b1a1b", "#272627"], [p => p.x < -4.6 && p.v < .3 || p.s > .5 && p.v < .5, "#e2e1dc", "#ebeae6"], [p => p.s > .74, "#cbcac6", "#d8d7d3", { muster: ["#77787a", 1, .1] }], [immer, "#c3c3c0", "#d5d5d2", { muster: ["#2c2c2e", 4, .34] }]],
    schwinge: [{ HS: "#2c2c2e", HD: "#2c2c2e", AS: { c: t => t > .82 ? "#dddcd8" : "#5b5b5c" }, GD: { c: t => t > .85 ? "#dddcd8" : "#5b5b5c" }, ST: { c: "#dcdbd7", muster: ["#4b4b4d", 2, 5] }, x: { c: "#cfcfcc", muster: ["#29292b", 4, .36] } }, U] }));
  art("kiebitzregenpfeifer-winter", watvogel(.93, b, { name: "Kiebitzregenpfeifer im Winter", ...bau,
    zone: [[strich([[.95, .2], [.3, .42], [-.5, .36]], .11), "#cfccc6", "#dad7d1"], [p => p.s > .74 && p.ky > -.1 || p.v > .3, "#86817a", "#96918a", { muster: ["#5a5651", 1, .14] }], [p => p.s > .45 && p.y > 11, "#bcb8b1", "#cac6c0", { muster: ["#85807a", 1, .16] }], [immer, "#dddbd6", "#e7e5e1"]],
    schwinge: [{ HS: "#373534", HD: "#373534", AS: { c: t => t > .82 ? "#dddcd8" : "#66625e" }, GD: { c: t => t > .85 ? "#dddcd8" : "#7e7973" }, ST: { c: "#d5d3ce", muster: ["#66625e", 2, 5] }, x: ["#827d76", "#908b84", { saum: ["#c5c1ba", .13] }] }, U] }));
}
