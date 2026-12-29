/* braucht: rabenkraehe */
/* Nebelkrähe. 47 cm, Spannweite 96 cm. Schwester der Rabenkrähe, östlich der Elbe zu Hause: aschgrauer Rumpf, Kopf, Latz, Flügel und Schwanz schwarz */
art("nebelkraehe", nach(ARTEN.rabenkraehe, 1, {
  name: "Nebelkrähe", latein: "Corvus cornix", bein: { hoseFarbe: "#3a3b3f" },
  farbe: zonen([[p => p.s > .74 || p.x > 5.4 + .5 * p.w && p.y > 13 + .8 * p.w && p.y > 24 - p.x && p.v < .35, "#17181d", "#22242b", { glanz: .7, l: 1.35, b: .25 }], [p => p.x < -8.6, "#1b1c21", "#25262c"], [immer, "#8b8c8b", "#999a98", { l: 1.35, b: .25 }]]),
  schwinge: (g, i, n, seite) => g === "SF" && seite !== "u" ? { c: M("#868786", "#949593", i % 4 / 4), saum: ["#a5a6a4", .07] } : seite === "u" && g !== "HS" && g !== "AS" && g !== "ST" ? { c: "#5b5c5e" } : ARTEN.rabenkraehe.schwinge(g, i, n, seite),
}));
