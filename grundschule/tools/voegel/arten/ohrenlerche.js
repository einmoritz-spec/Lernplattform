/* braucht: feldlerche */
/* Ohrenlerche. 17 cm, Spannweite 33 cm. Gelbes Gesicht mit schwarzer Maske und Brustband, zur Brutzeit zwei kleine Federhörnchen; Wintergast am Strand */
{
  const O = (e, sw, s2, gelb) => nach(ARTEN.feldlerche, .97, { latein: "Eremophila alpestris", laenge: 17, plus: skaliert(ARTEN.feldlerche, .97).plus.slice(0, 1), bein: { farbe: "#26231f" }, schnabel: { farbe: () => "#4a4a4c" },
    farbe: zonen([[strich([[1.0, .04], [.5, -.02], [.18, -.45], [.0, -.62]], .20), sw, s2], [p => p.s > .8 && p.ky > .50 && p.ky < .78 && p.kx > -.2 && p.kx < .72, sw, s2], [p => p.s > .8 && p.kx > -.48 && p.ky < .62, gelb, "#dcc873"], [p => p.x > 2.0 && p.y > 5.3 && p.y < 6.5 && p.v < .5, sw, s2], [p => p.s > .74 || p.v > .26, "#94765c", "#a5876c", { muster: ["#5b4535", 1, .16] }], [p => p.y > 4.6, "#c9b7a0", "#d6c6b1"], [immer, "#e0ddd5", "#e9e6df"]], .56),
    schwinge: schwingen({ HS: ["#4f443a", "#5a4f44", { saum: ["#a8957d", .08] }], AS: ["#5b4e41", "#66594b", { saum: ["#a8957d", .1] }], ST: i => ({ c: i > 4 ? "#dcd8ce" : i > 0 ? "#2b2624" : "#7a6552" }), x: ["#8a6d54", "#9b7d63", { saum: ["#bba68c", .12] }] }, { HS: "#a39a8e", x: "#dcd6cb" }), ...e });
  art("ohrenlerche", O({ name: "Ohrenlerche" }, "#201e1e", "#2d2a2a", "#d0b94f")); art("ohrenlerche-w", O({ name: "Ohrenlerche, Weibchen", laenge: 16 }, "#4a4038", "#5b5047", "#d2c27a"));
}
