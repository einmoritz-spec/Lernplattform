/* braucht: sperber */
/* Habicht. 55 cm, Spannweite 105 cm. Wie ein bussardgroßer Sperber: dunkle Kappe, weißer Brauenstreif, Unterseite fein grau gebändert, starke Beine */
art("habicht", nach(ARTEN.sperber, 1.68, {
  name: "Habicht", latein: "Accipiter gentilis", laenge: 55, groesse: 74, kreist: true, bein: { dicke: .52, zehe: 4.2, lauf: 5, hoseFarbe: q => ({ c: "#dcd9d1", muster: ["#8d8d8c", 2, 3] }) }, auge: { farbe: "#d8742a" },
  farbe: zonen([[strich([[.95, .42], [.3, .50], [-.5, .40], [-1.15, .14]], .13), "#e2dfd6", "#ebe8e0"], [p => p.s > .74 && p.ky > -.34 + .1 * p.kx, "#3e454c", "#49515a"], [p => p.v > (p.s > .6 ? -.05 : .26), "#59616a", "#656e77", { saum: ["#78828b", .08] }], [p => p.s < .2, "#e6e4dc", "#efede6"], [immer, "#dad7cf", "#e3e0d9", { muster: ["#83858a", 2, 3.4] }]], .56),
  schwinge: (g, i, n, seite) => seite === "u" ? { c: g === "HS" || g === "AS" || g === "ST" ? "#d3d1cb" : "#dedbd4", muster: ["#83858a", 2, g === "ST" ? 4 : 5] } : ARTEN.sperber.schwinge(g, i, n, seite),
}));
