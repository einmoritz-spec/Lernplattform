/* braucht: bachstelze */
/* Schafstelze (Wiesenschafstelze). 17 cm, Spannweite 26 cm. Unten leuchtend gelb, Kopf blaugrau mit weißem Überaugenstreif; läuft auf der Weide zwischen den Tieren. Weibchen blasser */
{
  const schwinge = (r) => schwingen({ HS: saum("#302c28", "#6d6857", .1), AS: { c: (t, q) => q > .5 ? "#b9b79c" : "#322e29" }, TF: saum("#322e29", "#c3bf9f", .2), GD: { c: t => t > .84 ? "#cfcbaa" : "#3b372f" }, MD: { c: t => t > .74 ? "#cfcbaa" : "#4a4738" }, ST: (i) => i > 3 ? { c: "#e4e2de" } : "#222022", x: r }, { x: "#d9cf7a", ST: "#d9d7d2" });
  art("schafstelze", nach(ARTEN.bachstelze, .97, { name: "Wiesenschafstelze", latein: "Motacilla flava", laenge: 17, groesse: 48, schwinge: schwinge(["#66683f", "#757750"]), schwanz: { laengen: [7.0, 7.1, 7.2, 7.2, 7.1, 6.8] }, bein: { hoseFarbe: "#cbb93f" },
    farbe: zonen([[strich([[.95, .28], [.35, .44], [-.5, .40], [-1.0, .18]], .095), "#e0dfda", "#ecebe6"], [strich([[.85, -.40], [.2, -.62], [-.2, -.80]], .07), "#dcdbd0", "#e8e7dc"], [p => p.kx > -1.35 && p.ky > -.52, "#5f6e7c", "#6f7e8b"], [p => p.v > .16 + .1 * p.r, "#66683f", "#757750"], [immer, "#c8b02a", "#d6bf3c"]]) }));
  art("schafstelze-w", { ...ARTEN.schafstelze, name: "Wiesenschafstelze, Weibchen", schwinge: schwinge(["#6d6a50", "#7c795e"]), farbe: zonen([[strich([[.95, .28], [.35, .44], [-.5, .40], [-1.0, .18]], .09), "#d6d1bd", "#e1ddca"], [p => p.kx > -1.35 && p.ky > -.5, "#75776f", "#84867d"], [p => p.kx > -.6 && p.ky > -1.8, "#d5cfae", "#e0dabb"], [p => p.v > .16 + .1 * p.r, "#6d6a50", "#7c795e"], [immer, "#c9ba60", "#d5c873"]]) });
}
