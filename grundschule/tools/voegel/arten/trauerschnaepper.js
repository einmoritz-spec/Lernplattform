/* braucht: gartenrotschwanz */
/* Trauerschnäpper. 13 cm, Spannweite 22 cm. Männchen schwarzweiß mit großem weißen Flügelfeld und Stirnfleck, Weibchen graubraun */
{
  const schwinge = (a, b) => schwingen({ HS: a, AS: a, TF: { c: (t, q) => q > -.1 && t < .85 ? "#e6e4de" : a }, GD: { c: t => t > .35 ? "#e6e4de" : a }, ST: (i) => i > 3 ? { c: (t, q) => q > 0 && t < .75 ? "#e2e0da" : a } : a, x: [a, b] }, { x: "#cfccc5" });
  art("trauerschnaepper", nach(ARTEN.gartenrotschwanz, .93, { name: "Trauerschnäpper", latein: "Ficedula hypoleuca", laenge: 13, bein: { lauf: 1.55, farbe: "#1c1b1c", hoseFarbe: "#dedbd5" }, schwanz: { winkel: 28, laengen: [5.0, 5.1, 5.1, 5.1, 5.0, 4.8] }, schwinge: schwinge("#1d1c1e", "#2b2a2c"),
    farbe: zonen([[p => p.kx > .72 && p.ky > .28 && p.ky < .72, "#e4e2dc", "#efede7"], [p => p.kx > -.8 && p.ky > -.28 || p.kx <= -.8 && p.ky > -1.0 && p.v > -.15 || p.v > .15, "#1a191b", "#2a292b"], [immer, "#dfddd7", "#ebe9e3"]], .5) }));
  art("trauerschnaepper-w", { ...ARTEN.trauerschnaepper, name: "Trauerschnäpper, Weibchen", schwinge: schwinge("#4b4036", "#6b5e50"), farbe: zonen([[fleck(.42, .10, .30, .28), "#b9ab96", "#c5b8a3"], [p => p.kx > -.9 && p.ky > -.32 || p.kx <= -.9 && p.ky > -1.0 && p.v > -.15 || p.v > .15, "#75685a", "#857767"], [p => p.x > .8 && p.z > .5, "#cfc4b2", "#dbd1c0"], [immer, "#dad5ca", "#e6e2d8"]], .5) });
}
