/* braucht: neuntoeter */
/* Raubwürger. 24 cm, Spannweite 33 cm. Hellgrau mit schwarzer Maske, schwarze Flügel mit weißem Fleck, langer schwarzweißer Schwanz; sitzt frei auf der Spitze */
art("raubwuerger", nach(ARTEN.neuntoeter, 1.36, {
  name: "Raubwürger", latein: "Lanius excubitor", laenge: 24, groesse: 60, singt: false, bein: { hoseFarbe: "#d9d7d2" },
  farbe: zonen([[feld([[1.5, .26], [.6, .32], [-.2, .26], [-1.0, .04], [-1.15, -.24], [-.6, -.38], [.25, -.20], [1.5, -.12]]), "#151517", "#232325"], [p => p.kx > .1 && p.ky > .28 && p.ky < .46, "#dcdbd7", "#e8e7e3"], [p => p.kx > -1.35 && p.ky > .1 || p.v > .18 + .1 * p.r, "#8a9096", "#989ea3"], [immer, "#dcdad5", "#e8e6e1"]], .5),
  schwinge: schwingen({ HS: { c: t => t < .42 && t > .1 ? "#e6e5e1" : "#18181a" }, AS: { c: t => t > .93 ? "#e6e5e1" : "#18181a" }, TF: { c: t => t > .9 ? "#e6e5e1" : "#18181a" }, HD: "#18181a", GD: "#19191b", MD: "#1c1c1e", KD: ["#8a9096", "#989ea3"], SF: (i) => i > 12 ? { c: "#dcdbd7" } : ["#8a9096", "#989ea3"], ST: (i) => i > 3 ? { c: "#e6e5e1" } : { c: t => t > .93 && i ? "#e6e5e1" : "#161618" }, x: ["#8a9096", "#989ea3"] }, { HS: { c: t => t < .45 ? "#e2e1dd" : "#4d4c4d" }, AS: "#5c5b5b", x: "#d9d8d4", ST: (i) => i > 1 ? "#dddcd8" : "#2a2a2c" }),
  schwanz: { laengen: [8.6, 8.5, 8.2, 7.7, 7.0, 6.2] },
}));
