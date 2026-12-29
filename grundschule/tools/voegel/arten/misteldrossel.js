/* braucht: singdrossel */
/* Misteldrossel. 28 cm, Spannweite 45 cm. Größte heimische Drossel, graubraun, Unterseite mit runden schwarzen Flecken, steht sehr aufrecht */
art("misteldrossel", nach(ARTEN.singdrossel, 1.24, {
  name: "Misteldrossel", latein: "Turdus viscivorus", laenge: 28, groesse: 60,
  farbe: zonen([[strich([[.2, -.05], [-.5, -.25], [-.65, -.7]], .1), "#4f463b", "#5f5548"], [p => p.kx > -1.1 && p.ky < .34 && p.ky > -1.4, "#c9c1b0", "#d6cfbf", p => p.w > .62 ? { muster: ["#5a4f42", 4, .3] } : {}], [p => p.v > .18 + .1 * p.r || p.kx > -1.3 && p.ky >= .34, "#746a5b", "#84796a"], [p => p.z > 2.2, "#cbbda0", "#d6caaf", { l: 1.35, b: .25 }], [immer, "#dcd8cd", "#e7e4da", { l: 1.35, b: .25 }]]),
  zusatz(v, h) { Vogel.tupfen(v, h, q => q.x < -5 || q.v > .24 || q.w > .62 ? null : { l: misch(.6, 1.05, q.w), b: misch(.34, .5, q.w) * misch(.6, 1, weich(16, 11, q.y)), c: M("#241c16", "#372c22", q.w), pfeil: .05 }); },
  schwinge: schwingen({ HS: saum("#524a3f", "#a59b88", .14), AS: saum("#5a5145", "#aea38f", .14), TF: saum("#5e5548", "#b7ac98", .14), GD: saum("#62594c", "#bcb29e", .16), MD: saum("#6a6052", "#b7ac98", .14), ST: (i) => i > 3 ? { c: t => t > .85 ? "#e4e1d9" : "#6d6455" } : saum("#6d6455", "#857b6b", .08), x: ["#6f6556", "#7f7566"] }, { x: "#dedbd2" }), schwanz: { winkel: 28 },
}));
