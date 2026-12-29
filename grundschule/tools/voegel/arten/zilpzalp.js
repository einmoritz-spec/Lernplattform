/* braucht: gartenrotschwanz */
/* Zilpzalp. 11 cm, Spannweite 18 cm. Olivbraun, heller Überaugenstreif, dunkle dünne Beine; ruft den eigenen Namen */
art("zilpzalp", nach(ARTEN.gartenrotschwanz, .8, {
  name: "Zilpzalp", latein: "Phylloscopus collybita", laenge: 11, groesse: 38, bein: { farbe: "#2d2927", hoseFarbe: "#bdb694" },
  schnabel: { laenge: .82, farbe: (t, h) => M("#2a2521", "#4a4138", h) },
  farbe: zonen([[strich([[.95, .30], [.35, .42], [-.4, .36], [-.8, .22]], .085), "#bdb78e", "#cac49d"], [strich([[1, .06], [.4, .12], [-.7, .02]], .11), "#5a563e", "#66614a"], [p => p.kx > -1.3 && p.ky > .1, "#6e6c4c", "#7c7a58"], [p => p.kx > -1.1 && p.ky > -.6, "#9a9674", "#a7a381"], [p => p.v > .15 + .15 * p.r, "#6e6e4d", "#7d7c5a"], [p => p.z > .8 || p.x > 1, "#bfb691", "#ccc4a2"], [immer, "#d0cbb2", "#dcd8c3"]]),
  schwinge: schwingen({ HS: saum("#45432f", "#858459", .16), AS: saum("#48462f", "#8b8a5e", .18), TF: saum("#4a4834", "#83815c", .16), ST: saum("#4c4a37", "#7c7a55", .14), x: ["#6b6a4a", "#7a7957"] }, { x: "#d5d1b4" }), schwanz: { winkel: 26 },
  bilder: wippend(16, 26),
}));
