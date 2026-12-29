/* braucht: gartenrotschwanz */
/* Schwarzkehlchen. 12,5 cm, Spannweite 20 cm. Schwarzer Kopf, weißer Halsfleck, orange Brust, sitzt gern auf Pfosten. Weibchen mit braunem Kopf */
{
  const unten = [[p => p.x > .2 && p.v < .25 && p.y > 4, "#b5602f", "#c57140"], [immer, "#cfae8d", "#dcc3a7"]], schwinge = (a, b) => schwingen({ HS: "#2e2723", AS: saum("#332b26", "#7a614a", .1), TF: (i) => i < 2 ? { c: "#e2dfd8" } : saum("#2f2824", "#8a6d50", .14), GD: (i) => i > 6 ? { c: "#e2dfd8" } : saum("#332b26", "#80664c", .14), ST: "#26211f", x: [a, b] }, { x: "#a99a88" });
  art("schwarzkehlchen", nach(ARTEN.gartenrotschwanz, .92, {
    name: "Schwarzkehlchen", latein: "Saxicola rubicola", laenge: 12.5, groesse: 42, bein: { farbe: "#1d1b1c", hoseFarbe: "#c79a72" }, schwanz: { laengen: [4.3, 4.4, 4.4, 4.4, 4.3, 4.1], winkel: 30 }, bilder: wippend(12, 40), schwinge: schwinge("#3a2e26", "#4b3b2f"),
    farbe: zonen([[p => p.kx > -1.15 - .2 * p.ky + .25 * p.r && p.ky > -1.4 + .3 * p.r, "#17171a", "#26262a"], [p => oval(-1.15, -1.35, 1.0, .85, p.kx, p.ky, .5) > .25 + .4 * p.r && p.v < .55 && p.z > .5, "#dddad3", "#ebe8e1"], [p => p.x < -1.6 && p.v > 0, "#c9c0b3", "#dbd4c8"], [p => p.v > .2 + .1 * p.r, "#2c2521", "#3f342c", { saum: ["#6d5642", .1] }], ...unten], .5),
  }));
  art("schwarzkehlchen-w", { ...ARTEN.schwarzkehlchen, name: "Schwarzkehlchen, Weibchen", schwinge: schwinge("#5c4a3a", "#6d5945"), farbe: zonen([[strich([[.9, .3], [.3, .42], [-.6, .34]], .07), "#a38d70", "#b09b7e"], [p => p.kx > -1.1 && p.ky > -1.25, "#5a4838", "#6b5744"], [p => p.kx < -.4 && p.kx > -1.8 && p.ky < -.6 && p.ky > -1.7 && p.v < .5 && p.z > .5, "#c3b49d", "#cfc1ab"], [p => p.v > .2 + .1 * p.r, "#57473a", "#685646", { saum: ["#8d755b", .12] }], [p => p.x > .2 && p.v < .25 && p.y > 4, "#b9845a", "#c69469"], [immer, "#cbb395", "#d8c4aa"]], .5) });
}
