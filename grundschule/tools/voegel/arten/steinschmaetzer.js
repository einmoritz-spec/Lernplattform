/* braucht: gartenrotschwanz */
/* Steinschmätzer. 15,5 cm, Spannweite 29 cm. Grauer Rücken, schwarze Maske, schwarze Flügel, weißer Schwanz mit schwarzem T; steht aufrecht am Boden. Weibchen bräunlich ohne Maske */
{
  const schwanz = { c: (t) => t > .62 ? "#1b1b1d" : "#e8e6e1" }, schwinge = (a, b, c, d) => schwingen({ HS: c, AS: saum(c, d, .1), TF: saum(c, d, .14), GD: saum(c, d, .14), MD: saum(c, d, .12), HD: c, KD: c, ST: (i) => i < 1 ? { c: t => t > .3 ? "#1b1b1d" : "#e8e6e1" } : schwanz, x: [a, b] }, { x: "#8f8a84", ST: schwanz });
  art("steinschmaetzer", nach(ARTEN.gartenrotschwanz, 1.08, {
    name: "Steinschmätzer", latein: "Oenanthe oenanthe", laenge: 15.5, groesse: 48, bein: { lauf: 2.7, farbe: "#19181a", hoseFarbe: "#d9d1c4" }, schwanz: { laengen: [4.7, 4.8, 4.8, 4.8, 4.7, 4.5], winkel: 26, breite: .95 }, bilder: wippend(10, 36), schwinge: schwinge("#858a90", "#94999e", "#1d1c1e", "#5d564e"),
    farbe: zonen([[strich([[1.1, .34], [.5, .46], [-.3, .46], [-1.0, .30]], .095), "#dfddd8", "#ebe9e4"], [feld([[1.2, .24], [.6, .34], [-.2, .32], [-.95, .08], [-1.05, -.25], [-.55, -.36], [.2, -.20], [1.2, -.12]]), "#161618", "#252528"], [p => p.x < -1.9 && p.v > -.2, "#e2e0db", "#eeece7"], [p => p.kx > -1.4 && p.ky > .2 || p.v > .2 + .1 * p.r, "#81868c", "#90959a"], [p => p.x > .6 && p.y > 5.2, "#d3b48d", "#ddc3a0"], [immer, "#ddd8ce", "#e9e5dc"]], .5),
  }));
  art("steinschmaetzer-w", { ...ARTEN.steinschmaetzer, name: "Steinschmätzer, Weibchen", schwinge: schwinge("#8d8271", "#9b907e", "#40372f", "#a08c70"), farbe: zonen([[strich([[1.0, .32], [.4, .44], [-.7, .36]], .085), "#d3c7b1", "#ded4c0"], [strich([[1, .08], [.4, .12], [-.8, -.02]], .12), "#6d5d4b", "#7b6b58"], [p => p.x < -1.9 && p.v > -.2, "#e0ddd6", "#ece9e2"], [p => p.kx > -1.3 && p.ky > -.1 || p.v > .2 + .1 * p.r, "#8b806f", "#9a8f7d"], [p => p.y > 4.6, "#cdb08a", "#d8bf9c"], [immer, "#d9d0c0", "#e4ddd0"]], .5) });
}
