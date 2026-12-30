/* braucht: zwergtaucher */
/* Schwarzhalstaucher. 31 cm, Spannweite 58 cm. Steile Stirn, leicht aufgeworfener Schnabel, rotes Auge; im Prachtkleid goldene Federbüschel hinter dem Auge, im Winter grau und weiß */
{
  const Z = ARTEN.zwergtaucher, m = 1.2, B = skaliert(Z, m), kette = B.kette.map((p, i) => [p[0] * (i < 5 ? 1.06 : 1) + (i > 4 ? .3 : 0), p[1] + [0, 0, 0, 0, 0, .8, 2.4, 3.6, 4.2][i], p[2] * [1, 1, .96, .96, .96, .88, .84, .98, 1.02][i], p[3]]), bau = { latein: "Podiceps nigricollis", laenge: 31, groesse: 46, kette, plus: [[8.9, 13.6, 0, 1.4, 1.2, 1.1, 1], [7.7, 15.0, 0, 1.6, 1.0, 1.2, 1.1]], auge: { farbe: "#b8221b", pupille: .3, r: .17 }, schnabel: { laenge: 2.4, bogen: .06, farbe: () => "#2a2b2e" } };
  const BAUCH = -1.4; /* weißer Bauch unter der Wasserlinie, nur im Flug zu sehen */
  const S = schwingen({ HS: "#35302d", AS: "#e2e0db", x: ["#26221f", "#35302c", { saum: ["#4a443f", .08] }] }, { x: "#dedcd7" });
  art("schwarzhalstaucher", nach(Z, m, { name: "Schwarzhalstaucher", ...bau,
    farbe: zonen([[p => p.s > .72 && Math.abs(p.kz) > .3 && p.kx < .24 && p.kx > -1.05 && Math.abs(p.ky - .06 - p.kx * .36) < .19 - p.kx * .26, "#b98a34", "#cfa44c", { l: 2.6, b: .15, heb: .2 }], [p => p.s < .56 && p.y < BAUCH + p.w * .5, "#e2dfd9", "#d6d2cb"], [p => p.s > .52, "#17171a", "#242428", { glanz: .3 }], [p => p.v > .45, "#1f1c1b", "#2d2927"], [immer, "#7a4028", "#8b5036", { l: 1.4, b: .2 }]], .56), schwinge: S }));
  art("schwarzhalstaucher-winter", nach(Z, m, { name: "Schwarzhalstaucher im Winter", ...bau,
    farbe: zonen([[p => p.s > .78 && p.ky > .02 - Math.max(0, -p.kx) * .35 && p.kx > -1.3, "#2a2a2d", "#38383b"], [p => p.s > .80 && p.ky < -.1, "#dfddd8", "#e8e6e2"], [p => p.s > .52 && p.v < .5, "#8d8b8a", "#a09e9c"], [p => p.v > .3, "#2c2a2a", "#3a3838"], [immer, "#b1aeab", "#c3c0bd"]], .56), schwinge: S }));
}
