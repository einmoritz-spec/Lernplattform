/* braucht: gruenfink */
/* Kernbeißer. 17,5 cm, Spannweite 31 cm. Massiger Kopf mit mächtigem Kegelschnabel, stahlblau im Frühling, kurzer Schwanz, weißes Flügelfeld */
art("kernbeisser", nach(ARTEN.gruenfink, 1.16, {
  name: "Kernbeißer", latein: "Coccothraustes coccothraustes", laenge: 17, groesse: 52, singt: false, auge: { farbe: "#a8745a", ring: "#17130f", pupille: .5 },
  schnabel: { laenge: 2.05, unter: .95, form: [[0, .86, -.78, .72, -.08], [.25, .80, -.72, .62, -.10], [.55, .56, -.50, .42, -.10], [.82, .22, -.22, .17, -.07], [1, -.04, -.08, .02, -.05]], farbe: (t, h) => M(M("#5d7386", "#75899a", h), "#2c3740", weich(.5, 1, t)) },
  schwanz: { laengen: [4.9, 5.0, 5.1, 5.1, 5.0, 4.8], breite: 1.05 }, bein: { farbe: "#b08c80", hoseFarbe: "#c4a68c" },
  farbe: zonen([[p => p.kx > .55 && p.ky > -.95 && p.ky < .30 && !(p.ky > .1 && p.kx < .72) || p.kx > .05 && p.ky < -.62 && p.ky > -1.35 && p.kz < .55, "#18181a", "#28272a"], [p => p.kx < -.8 + .3 * p.r && p.kx > -1.9 && p.ky > -1.5, "#8b9197", "#999fa4"], [p => p.kx > -1.0 && p.ky > -1.1 + .5 * p.r, "#a9693a", "#b87a4a"], [p => p.x < -2.2 && p.v > 0, "#a97347", "#b58256"], [p => p.v > .2 + .1 * p.r, "#5b4032", "#6a4d3d"], [p => p.x < -2.4, "#dcd6cc", "#e6e1d8"], [immer, "#b5927a", "#c2a18a"]]),
  schwinge: schwingen({ HS: { c: t => t > .8 ? "#2a3a5a" : "#1c1d22", glanz: .8 }, AS: { c: "#20222b", glanz: .8 }, TF: ["#55392b", "#64473a"], HD: "#1c1d22", GD: (i) => i > 4 ? { c: "#d8cfc2" } : { c: "#8a5f42" }, MD: { c: "#d8d2c8" }, KD: "#4c3a31", ST: (i) => ({ c: t => t > .72 ? "#e8e5de" : i < 2 ? "#a3683c" : "#2a2422" }), x: ["#5b4032", "#6a4d3d"] }, { x: "#cfc4b6", HS: { c: t => t > .35 && t < .55 ? "#e8e5de" : "#4d4a4b" } }),
}));
