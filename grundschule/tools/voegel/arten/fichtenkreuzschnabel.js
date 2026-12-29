/* braucht: gruenfink */
/* Fichtenkreuzschnabel. 16,5 cm, Spannweite 29 cm. Männchen ziegelrot, Weibchen grüngelb; die Schnabelspitzen kreuzen sich, damit öffnet er Zapfen */
{
  const schwinge = schwingen({ HS: "#2f2725", HD: "#2f2725", AS: saum("#372d2a", "#5f4c45", .1), TF: saum("#372d2a", "#675249", .1), GD: saum("#3b302c", "#6a544a", .1), ST: "#2f2725", x: ["#4a3a34", "#594740"] }, { x: "#a39a90" });
  art("fichtenkreuzschnabel", nach(ARTEN.gruenfink, 1.1, { name: "Fichtenkreuzschnabel", latein: "Loxia curvirostra", laenge: 16.5, groesse: 48, schwinge, bein: { farbe: "#4b3a34", hoseFarbe: "#9b5648" },
    schnabel: { laenge: 1.95, unter: .88, form: [[0, .58, -.50, .46, -.05], [.3, .54, -.46, .38, -.06], [.6, .38, -.38, .26, -.06], [.84, .10, -.22, .13, -.08], [.93, -.14, -.30, .07, -.24], [1, -.42, -.50, .03, -.46]], farbe: (t, h) => M("#4d4a48", "#6d6864", h) },
    farbe: zonen([[strich([[.2, -.05], [-.5, -.15], [-.75, -.55]], .15), "#5f3a33", "#714740"], [p => p.kx > -1.3 && p.ky > -1.2, "#83342b", "#943f34"], [p => p.x < -2.0 && p.v > -.1, "#932f29", "#a33d34"], [p => p.v > .22 + .1 * p.r, "#6b3a32", "#7e4a3f"], [p => p.x < -1.6, "#b3a79b", "#c0b5aa"], [immer, "#883b31", "#994a3f"]]) }));
  art("fichtenkreuzschnabel-w", { ...ARTEN.fichtenkreuzschnabel, name: "Fichtenkreuzschnabel, Weibchen", bein: { ...ARTEN.fichtenkreuzschnabel.bein, hoseFarbe: "#8d8a5e" }, farbe: zonen([[strich([[.2, -.05], [-.5, -.15], [-.75, -.55]], .15), "#5c5a45", "#6b6952"], [p => p.x < -2.0 && p.v > -.1, "#99934a", "#a8a258"], [p => p.kx > -1.3 && p.ky > .1 || p.v > .22 + .1 * p.r, "#66633f", "#77744c", { muster: ["#4c492f", 1, .22] }], [p => p.x < -1.6, "#b5b09c", "#c2beab"], [immer, "#8f8b57", "#9f9b66"]]) });
}
