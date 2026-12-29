/* braucht: feldlerche */
/* Wiesenpieper. 15 cm, Spannweite 24 cm. Olivbraun gestrichelt, dünner Schnabel, rosa Beine; steigt singend auf und gleitet wie ein Papierflieger zu Boden */
{
  const P = (m, e, o1, o2, st, u1, u2, dicht) => nach(ARTEN.feldlerche, m, { plus: skaliert(ARTEN.feldlerche, m).plus.slice(0, 1), schnabel: { form: [[0, .17, -.16, .15, -.02], [.4, .13, -.12, .10, -.02], [.8, .05, -.06, .05, -.02], [1, -.02, -.02, .01, -.02]], farbe: (t, h, z, ob) => ob ? "#3f3730" : "#a58a6a" },
    farbe: zonen([[strich([[.95, .20], [.3, .34], [-.6, .30]], .08), u1, u2], [p => p.s > .78 && p.ky > -.28, o1, o2, { muster: [st, 1, .2] }], [p => p.v > .26, o1, o2, { muster: [st, 1, .34] }], [p => p.y > 4.2 * m, u1, u2, p => p.w > dicht ? { muster: [st, 1, .3], l: 1.5, b: .24 } : { l: 1.3 }], [immer, u1, u2, { l: 1.4 }]], .56),
    schwinge: schwingen({ HS: ["#4b4034", "#574b3e", { saum: ["#8f8268", .1] }], AS: ["#52463a", "#5e5244", { saum: ["#9c8d70", .1] }], ST: i => ({ c: i > 4 ? "#dcd8ce" : "#3f362c" }), GD: { c: t => t > .84 ? "#c3b597" : "#4b4034" }, x: [o1, o2, { muster: [st, 1, .3], saum: ["#a89a7c", .12] }] }, { HS: "#958c80", x: "#c6bca9" }), ...e });
  art("wiesenpieper", P(.84, { name: "Wiesenpieper", latein: "Anthus pratensis", laenge: 15, bein: { farbe: "#b98a78" }, bilder: wippend(4, 22) }, "#7b6b4c", "#8b7b5a", "#3a2e20", "#cdc09f", "#dacfb3", .5));
}
