/* braucht: schellente */
/* Eisente. 42 cm, mit Schwanzspießen 55 cm, Spannweite 75 cm. Männchen im Winter weiß mit dunklem Wangenfleck und sehr langem Schwanz, Weibchen braun mit hellem Gesicht */
{
  const m = .90, bau = { latein: "Clangula hyemalis", schnabel: { laenge: 3.0, farbe: t => t > .32 && t < .78 ? "#c98a88" : "#232225" }, auge: { farbe: "#a8622c", ring: "#8a8784", pupille: .4 } };
  art("eisente", nach(ARTEN.schellente, m, { name: "Eisente", laenge: 52, ...bau, schwanz: { laengen: [21, 9.5, 6.4, 5.4, 4.8, 4.2], breite: 1.1, spitz: true, winkel: -16, ruhe: 6, bogen: .10 },
    farbe: zonen([[p => p.s > .66 && oval(-.42, -.72, .46, .62, p.kx, p.ky, .12) > .5, "#4a3830", "#5b473d"], [p => p.s > .74 && p.kx > .15 && p.ky < .42 && p.ky > -.5, "#b9aca2", "#c7bbb2"], [p => p.s > .60, "#e5e3de", "#eeece8"], [p => p.x > 2.4, "#33261f", "#42332a"], [p => p.v > .5, "#33261f", "#42332a"], [p => p.x < -11 && p.v < .3, "#e3e1dc", "#ebe9e5"], [immer, "#d3d2ce", "#dfdedb"]], .6),
    schwinge: schwingen({ HS: "#33261f", AS: "#4a3528", SF: ["#c9c7c2", "#d8d6d2", { saum: ["#b3b0aa", .08] }], ST: (i) => i < 2 ? "#231d1a" : "#dcdad5", x: ["#33261f", "#42332a"] }, { HS: "#6b5e55", x: "#5b4d44" }) }));
  art("eisente-w", nach(ARTEN["schellente-w"], m * .93, { name: "Eisente, Weibchen", laenge: 40, ...bau, schnabel: { laenge: 2.8, farbe: () => "#4b5054" },
    farbe: zonen([[p => p.s > .74 && p.ky > .52, "#4a382d", "#5a473a"], [p => p.s > .66 && oval(-.40, -.62, .36, .42, p.kx, p.ky, .15) > .5, "#54402f", "#65503d"], [p => p.s > .64, "#dedad3", "#e8e5df"], [p => p.x > 5, "#8d7866", "#9d8876"], [p => p.v > .4, "#4f3b2d", "#5f4a3a", { saum: ["#a08468", .16] }], [p => p.y > 0 && p.x > -9, "#8b7866", "#9b8876", { saum: ["#b5a492", .12] }], [immer, "#dfddd7", "#e8e6e1"]], .6),
    schwinge: schwingen({ HS: "#3a2d25", AS: "#4f3d31", x: ["#4f3b2d", "#604b3b", { saum: ["#a58a6f", .16] }] }, { HS: "#6b5e55", x: "#6d6056" }) }));
}
