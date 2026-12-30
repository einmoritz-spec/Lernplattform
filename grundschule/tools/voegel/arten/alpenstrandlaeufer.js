/* braucht: kiebitz */
/* Alpenstrandläufer. 19 cm, Spannweite 34 cm. Prachtkleid mit schwarzem Bauchfleck und rostrotem Rücken, Winterkleid grau und weiß; riesige Schwärme im Watt */
{
  const b = { lang: 5.6, bogen: -.07, kurz: true }, bau = { latein: "Calidris alpina", offen: { arm: 6.3, hand: 4.3, hs: [10.2, 9.8, 8.9, 7.9, 7.0, 6.3, 5.7, 5.3, 5.0, 4.8], breite: 0.97, tiefe: 4.8, winkel: [5, 85, 1.35], knick: [.13, 15] }, laenge: 19, groesse: 44, schnabel: { farbe: () => "#1c1b1c" }, bein: { farbe: "#26272a" } };
  art("alpenstrandlaeufer", watvogel(.61, b, { name: "Alpenstrandläufer", ...bau,
    zone: [[p => p.x > -4.5 && p.x < 4.2 && p.y < 10.6 && p.v < .1, "#1d1b1a", "#2a2725"], [p => p.s > .74 && p.ky > .42, "#7c5a3c", "#8d6a49", { muster: ["#3a2a1e", 1, .26] }], [p => p.v > .3 && p.x < 5, "#8a5230", "#9c6340", { muster: ["#241a14", 4, .3] }], [p => p.s > .52 && p.y > 11, "#bdb5a8", "#cac3b7", { muster: ["#5e5248", 1, .2] }], [immer, "#dedbd4", "#e8e5df"]],
    schwinge: [{ HS: "#4a433c", HD: "#4a433c", AS: { c: t => t > .8 ? "#e6e4de" : "#5b534b" }, GD: { c: t => t > .95 ? "#e6e4de" : "#776a5d" }, SF: ["#8f5531", "#9d6440", { muster: ["#211813", 4, .34], saum: ["#d8c9b0", .1] }], TF: ["#5f5044", "#6e5d4f", { saum: ["#b07b52", .12] }], ST: i => ({ c: i < 2 ? "#38322d" : "#a7a19a" }), x: ["#7b6d60", "#887a6c", { saum: ["#bdb2a3", .12] }] }, { AS: "#a5a09a", ST: "#dcd9d3", HS: "#a5a09a", x: "#e4e2dd" }] }));
  art("alpenstrandlaeufer-winter", watvogel(.61, b, { name: "Alpenstrandläufer im Winter", ...bau,
    zone: [[strich([[.95, .14], [.4, .42], [-.4, .40]], .10), "#d5d1ca", "#dedbd5"], [p => p.s > .74 && p.ky > -.2 || p.v > .3, "#86807a", "#948e87", { muster: ["#5f5a54", 1, .1] }], [p => p.s > .52 && p.y > 12, "#b5b0a9", "#c3bfb8", { muster: ["#837d76", 1, .12] }], [immer, "#e1dfda", "#eae8e4"]],
    schwinge: [{ HS: "#4a4642", HD: "#4a4642", AS: { c: t => t > .8 ? "#e6e4de" : "#5d5853" }, GD: { c: t => t > .95 ? "#e6e4de" : "#827c75" }, ST: i => ({ c: i < 2 ? "#3a3632" : "#a7a29c" }), x: ["#857f78", "#928c85", { saum: ["#b9b4ad", .1] }] }, { AS: "#a5a09a", ST: "#dcd9d3", HS: "#a5a09a", x: "#e4e2dd" }] }));
}
