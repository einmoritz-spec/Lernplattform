/* braucht: feldlerche haussperling */
/* Schneesperling. 18 cm, Spannweite 36 cm. Grauer Kopf, brauner Rücken, viel Weiß in Flügel und Schwanz; bleibt auch im Winter oben. Prachtkleid: schwarzer Schnabel und Kehlfleck, Winter: gelber Schnabel */
{
  const N = (e, pracht) => nach(ARTEN.feldlerche, 1.0, { latein: "Montifringilla nivalis", laenge: 18, plus: skaliert(ARTEN.feldlerche, 1.0).plus.slice(0, 1), bein: { farbe: "#242122" },
    schnabel: { laenge: 1.35, form: [[0, .46, -.40, .36, -.06], [.35, .34, -.32, .26, -.06], [.75, .14, -.15, .11, -.05], [1, -.03, -.05, .01, -.04]], farbe: t => pracht ? "#232123" : t > .84 ? "#5b4526" : "#e09a34" },
    farbe: zonen([[p => pracht && oval(.62, -.72, .52, .46, p.kx, p.ky, .1) > .5 + .3 * (p.r - .5) && Math.abs(p.kz) < .62, "#26252a", "#34333a"], [p => p.kx > .5 && Math.abs(p.ky) < .2, "#5b5c60", "#67686c"], [p => p.s > .74 && p.ky > -.62 - .3 * p.kx + .5 * (p.r - .5) + .2 * (p.w - .5), pracht ? "#8b9096" : "#99958f", pracht ? "#9aa0a6" : "#a8a49d"], [p => p.v > .26 && p.x < 3.2, "#6e4f36", "#82603f", { muster: ["#3f2d20", 1, .22] }], [immer, "#e4e1da", "#eeebe5"]], .56),
    schwinge: schwingen({ HS: { c: "#232224", saum: ["#55504a", .06] }, HD: "#232224", AS: (i) => i < 7 ? { c: "#eeece6" } : { c: "#2b2624" }, GD: "#eeece6", MD: "#eeece6", TF: ["#33291f", "#3d3127", { saum: ["#a98a64", .16] }], ST: i => ({ c: i > 0 ? (t => t > .93 ? "#232224" : "#efede8") : "#232224" }), SF: ["#6b4c34", "#7c5b3f", { muster: ["#3a2a1e", 1, .2] }], x: ["#7a6a58", "#8a7a66"] }, { HS: { c: t => t > .35 ? "#5c5a58" : "#e9e7e2" }, AS: "#efede8", ST: "#efede8", x: "#f0eee9" }), ...e });
  art("schneesperling", N({ name: "Schneesperling" }, true)); art("schneesperling-winter", N({ name: "Schneesperling, Winterkleid" }, false));
}
