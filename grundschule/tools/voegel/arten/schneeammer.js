/* braucht: feldlerche */
/* Schneeammer im Winterkleid. 17 cm, Spannweite 35 cm. Wirbelt in Trupps wie Schneeflocken über den Strand: weiße Flügelfelder, ockerfarbener Kopf, gelber Schnabel */
{
  const N = (e, k1, k2, weiss) => nach(ARTEN.feldlerche, .95, { latein: "Plectrophenax nivalis", laenge: 17, plus: skaliert(ARTEN.feldlerche, .95).plus.slice(0, 1), bein: { farbe: "#232122" }, schnabel: { laenge: .95, form: [[0, .40, -.38, .32, -.06], [.4, .28, -.28, .22, -.06], [.8, .10, -.12, .09, -.05], [1, -.03, -.05, .01, -.04]], farbe: t => t > .82 ? "#4a3a24" : "#cf9e3a" },
    farbe: zonen([[p => p.s > .78 && (p.ky > .42 || oval(-.25, -.12, .38, .26, p.kx, p.ky, .1) > .5), k1, k2], [p => p.s > .70, "#dccfb8", "#e6dbc7"], [p => p.v > .26, "#a08a68", "#b39d7b", { muster: ["#2f261e", 1, .30] }], [p => p.x > 1 && p.y > 4.4 && p.y < 6.6 && p.v > -.6, "#b98f5e", "#c9a273"], [immer, "#e2dfd8", "#ebe8e2"]], .56),
    schwinge: schwingen({ HS: { c: t => t > (weiss ? .45 : .3) ? "#232224" : "#e6e4de" }, HD: "#232224", AS: weiss ? "#e6e4de" : { c: t => t > .35 && t < .95 ? "#dcd9d2" : "#4a4038" }, GD: "#e4e2dc", MD: weiss ? "#e4e2dc" : ["#85705a", "#94806a"], TF: ["#33291f", "#43372b", { saum: ["#b98f5e", .2] }], ST: i => ({ c: i > 2 ? "#e2e0da" : "#2b2622" }), x: ["#6d5943", "#7f6a52", { saum: ["#cdb48f", .2] }] }, { HS: { c: t => t > .5 ? "#6b6966" : "#e4e2dd" }, x: "#e6e4df" }), ...e });
  art("schneeammer", N({ name: "Schneeammer" }, "#a3703f", "#b5834f", true)); art("schneeammer-w", N({ name: "Schneeammer, Weibchen", laenge: 16 }, "#8d7152", "#9e8364", false));
}
