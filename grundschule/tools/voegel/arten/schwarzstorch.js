/* braucht: weissstorch */
/* Schwarzstorch. 97 cm, Spannweite 150 cm. Heimlicher Waldstorch: schwarz mit grünem und purpurnem Glanz, Bauch weiß, Schnabel und Beine rot */
art("schwarzstorch", nach(ARTEN.weissstorch, .96, {
  name: "Schwarzstorch", latein: "Ciconia nigra", laenge: 97, schnabel: { farbe: (t, h, z, ob) => ({ c: M(ob ? "#a52f22" : "#992b20", "#b8402f", t), glanz: .3 }) }, auge: { ring: "#a5332a" },
  farbe: zonen([[p => p.s > .86 && oval(.95, .14, .62, .34, p.kx, p.ky, .12) > .5, "#a5332a", "#b03c31", { kahl: true, glanz: .2 }], [p => p.s < .5 && p.v < .08 && p.x < 5.4, "#e3e1dc", "#ebe9e4"], [p => p.s > .5, "#1a2420", "#2a2233", { glanz: 1, l: 1.2 }], [immer, "#191d1f", "#24282b", { glanz: .8 }]], .8),
  schwinge: schwingen({ HS: "#17191b", AS: { c: "#1a1f1f", glanz: .7 }, x: ["#1b2422", "#26222e", { glanz: .9, saum: ["#33403b", .06] }] }, { HS: "#232527", AS: "#232527", ST: "#26282a", /* weiß nur die Achseln am Rumpf */ x: (i, n) => n > 12 && i > n * .74 ? "#d9d7d2" : "#222426" }),
}));
